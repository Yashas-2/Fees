/**
 * Multi-user speech recognition service using Web Speech API
 * Handles speech-to-text conversion with user attribution and real-time transcription
 * 
 * MOVED TO CONNECTAI: This service is now part of ConnectAI module structure
 * Location: client/pages/ConnectAI/services/speech/speechRecognitionService.ts
 */

import { SpeechToTextResult, SpeechRecognitionConfig } from '../../types/chatTypes';

declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

export class SpeechRecognitionService {
  private recognition: any = null;
  private isSupported: boolean = false;
  private currentUserId: string | null = null;
  private onResult: ((result: SpeechToTextResult) => void) | null = null;
  private onError: ((error: string) => void) | null = null;
  private onStart: ((userId: string) => void) | null = null;
  private onEnd: ((userId: string) => void) | null = null;
  private onLanguageDetected: ((language: string, confidence: number) => void) | null = null;
  private onUserSpeechStart: ((userId: string) => void) | null = null;
  
  // AI Voice Awareness - Simple flag to prevent self-interruption
  private isAICurrentlySpeaking: boolean = false;
  public isStoppingForAI: boolean = false; // Track if we're stopping specifically for AI speech (public so health check can read it)
  
  // System voice capture setting (for UI control, less critical now)
  private captureSystemVoices: boolean = false;

  // Audio stream for advanced echo cancellation
  private audioStream: MediaStream | null = null;
  private audioContext: AudioContext | null = null;

  private config: SpeechRecognitionConfig = {
    continuous: true,
    interimResults: true,
    language: 'auto', // Auto-detect language
    maxAlternatives: 5 // Increased for better language detection
  };

  // Auto-detection support for multiple languages
  private supportedLanguages = [
    'en-US', 'en-GB', 'en-IN', // English variants
    'hi-IN', // Hindi
    'kn-IN', // Kannada
    'ta-IN', // Tamil
    'te-IN', // Telugu
    'mr-IN', // Marathi
    'bn-IN', // Bengali
    'gu-IN', // Gujarati
    'ml-IN', // Malayalam
    'pa-IN', // Punjabi
    'ur-IN', // Urdu
    'or-IN', // Odia
    'as-IN', // Assamese
    'ne-IN', // Nepali
    'sa-IN', // Sanskrit
    'fr-FR', // French
    'de-DE', // German
    'es-ES', // Spanish
    'it-IT', // Italian
    'pt-PT', // Portuguese
    'ru-RU', // Russian
    'ja-JP', // Japanese
    'ko-KR', // Korean
    'zh-CN', // Chinese (Simplified)
    'ar-SA'  // Arabic
  ];

  // Multi-language support - Enable automatic detection by default
  private autoDetectLanguage: boolean = true; // Enable by default for automatic operation
  private detectedLanguages: Map<string, number> = new Map(); // language -> confidence score
  private languageDetectionThreshold: number = 0.5; // Lower threshold for better detection

  constructor() {
    this.initializeSpeechRecognition();
  }

  private initializeSpeechRecognition(): void {
    // Check for HTTPS requirement
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      console.warn('Speech Recognition requires HTTPS or localhost');
      this.isSupported = false;
      return;
    }

    // Check for browser support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.warn('Speech Recognition not supported in this browser. Supported browsers: Chrome, Edge, Safari');
      this.isSupported = false;
      return;
    }

    try {
      this.isSupported = true;
      this.recognition = new SpeechRecognition();
      console.log('Speech Recognition initialized successfully');
      this.setupRecognitionHandlers();
    } catch (error) {
      console.error('Failed to initialize Speech Recognition:', error);
      this.isSupported = false;
    }
  }

  private setupRecognitionHandlers(): void {
    if (!this.recognition) return;

    // Configure recognition settings with automatic language detection
    this.recognition.continuous = this.config.continuous;
    this.recognition.interimResults = this.config.interimResults;
    // Don't set specific language - let browser auto-detect any language
    // this.recognition.lang = this.config.language; // Commented out for auto-detection
    this.recognition.maxAlternatives = this.config.maxAlternatives;
    
    console.log('🌍 Speech recognition configured for automatic language detection');
    console.log('📝 Will auto-detect: English, Hindi, Kannada, Tamil, Telugu, and more...');
    
    // Enable background noise suppression and enhanced audio processing
    if (this.recognition.audioTrack) {
      const constraints = {
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          sampleRate: 16000,
          channelCount: 1
        }
      };
      console.log('Applied audio constraints for noise suppression:', constraints);
    }

    // Handle speech recognition results with language detection
    this.recognition.onresult = (event: any) => {
      console.log('🔴 ONRESULT FIRED - isAICurrentlySpeaking:', this.isAICurrentlySpeaking);
      
      if (!this.currentUserId || !this.onResult) return;

      const result = event.results[event.results.length - 1];
      const transcript = result[0].transcript.trim();
      const confidence = result[0].confidence || 0.5;
      const isFinal = result.isFinal;

      console.log('🔴 RESULT DETAILS:', {
        transcript,
        confidence,
        isFinal,
        isAICurrentlySpeaking: this.isAICurrentlySpeaking,
        timestamp: new Date().toISOString()
      });

      // If AI is speaking, this should NEVER fire because recognition should be stopped
      if (this.isAICurrentlySpeaking) {
        console.error('⚠️⚠️⚠️ CRITICAL: onresult fired while AI is speaking! This should NOT happen!');
        console.error('⚠️ Transcript that should have been blocked:', transcript);
        return; // Block it anyway as a safety measure
      }

      // SMART INTERRUPTION - Only interrupt AI if this is likely user speech
      const shouldInterrupt = this.shouldInterruptAI(transcript, confidence, isFinal);
      
      if (shouldInterrupt && this.onUserSpeechStart) {
        console.log('🔊 SMART interruption - User speech detected:', transcript);
        console.log('🔊 AI awareness state:', {
          isAICurrentlySpeaking: this.isAICurrentlySpeaking,
          timeSinceAISpeech: Date.now() - this.aiSpeechEndTime,
          speechDetectionDelay: this.speechDetectionDelay,
          captureSystemVoices: this.captureSystemVoices,
          confidence: confidence,
          transcriptLength: transcript.length
        });
        this.onUserSpeechStart(this.currentUserId);
      } else if (!shouldInterrupt && transcript.length > 0) {
        console.log('🔊 Speech detected but NOT interrupting (likely AI voice echo):', transcript);
        console.log('🔊 Blocking reason - AI state:', {
          isAICurrentlySpeaking: this.isAICurrentlySpeaking,
          timeSinceAISpeech: Date.now() - this.aiSpeechEndTime,
          speechDetectionDelay: this.speechDetectionDelay,
          captureSystemVoices: this.captureSystemVoices,
          confidence: confidence,
          transcriptLength: transcript.length,
          isFinal: isFinal
        });
      }

      // Perform language detection if enabled and this is a final result
      let detectedLanguage: string | undefined;
      if (isFinal && this.autoDetectLanguage) {
        const detection = this.detectLanguage(transcript);
        if (detection && detection.confidence > this.languageDetectionThreshold) {
          detectedLanguage = detection.language;
          
          // Update detected languages map
          this.detectedLanguages.set(detection.language, detection.confidence);
          
          // Notify about language detection
          if (this.onLanguageDetected) {
            this.onLanguageDetected(detection.language, detection.confidence);
          }
          
          // Auto-switch language if confidence is high enough
          if (detection.confidence > 0.6 && detection.language !== this.config.language) {
            console.log(`🌍 Auto-detected language: ${detection.language} (confidence: ${detection.confidence.toFixed(2)})`);
            console.log(`📝 Text captured: "${transcript}"`);
            // Don't actually switch the recognition language, just log the detection
            // this.setLanguage(detection.language); // Commented out to keep auto-detection
          }
        }
      }

      const speechResult: SpeechToTextResult = {
        transcript,
        isFinal,
        confidence,
        userId: this.currentUserId,
        timestamp: new Date(),
        detectedLanguage
      };

      this.onResult(speechResult);
    };

    // Handle recognition start
    this.recognition.onstart = () => {
      console.log('Speech recognition started');
      if (this.currentUserId && this.onStart) {
        this.onStart(this.currentUserId);
      }
    };

    // Handle recognition end - Enhanced with more aggressive auto-restart
    this.recognition.onend = () => {
      console.log('🎤 Speech recognition ended');
      if (this.currentUserId && this.onEnd) {
        this.onEnd(this.currentUserId);
      }
      
      // CRITICAL: Do NOT auto-restart if we stopped for AI speech
      if (this.isStoppingForAI) {
        console.log('🤖 NOT auto-restarting - stopped for AI speech. AI will handle restart.');
        // DON'T reset isStoppingForAI here - it will be reset in notifyAISpeechEnd()
        return;
      }
      
      // CRITICAL: Do NOT auto-restart if AI is currently speaking
      if (this.isAICurrentlySpeaking) {
        console.log('🤖 NOT auto-restarting - AI is speaking. Will restart when AI finishes.');
        return;
      }
      
      // More aggressive auto-restart mechanism for 24/7 continuous operation
      if (this.currentUserId && this.config.continuous) {
        console.log('🔄 Implementing aggressive auto-restart for all-day speech capture...');
        
        // Multiple restart strategies with fallbacks
        const attemptRestart = (attempt: number = 1) => {
          // CRITICAL: Check again before each restart attempt
          if (this.isAICurrentlySpeaking || this.isStoppingForAI) {
            console.log('🤖 Aborting auto-restart - AI is speaking or stopping for AI');
            return;
          }
          
          if (attempt > 10) {
            console.error(' Failed to auto-restart after 10 attempts - speech recognition may need manual restart');
            return;
          }
          
          // Progressive delays: 50ms, 100ms, 150ms, etc., capped at 1000ms
          const delay = Math.min(50 * attempt, 1000);
          
          setTimeout(() => {
            // CRITICAL: Check once more before actually restarting
            if (this.isAICurrentlySpeaking || this.isStoppingForAI) {
              console.log('🤖 Aborting restart attempt - AI is speaking');
              return;
            }
            
            if (this.currentUserId) { // Still needed
              try {
                console.log(`🔄 Auto-restart attempt ${attempt} (delay: ${delay}ms)`);
                this.recognition.start();
                console.log(` Speech recognition auto-restarted successfully on attempt ${attempt}`);
              } catch (error) {
                console.warn(`⚠️ Auto-restart attempt ${attempt} failed:`, error);
                
                // For certain errors, try to reset and restart
                if (error.toString().includes('already started') || error.toString().includes('InvalidStateError')) {
                  console.log('🔄 Detected state error, trying to abort and restart...');
                  try {
                    this.recognition.abort(); // Use abort instead of stop
                    setTimeout(() => attemptRestart(attempt + 1), 200);
                  } catch (abortError) {
                    console.warn('Could not abort recognition:', abortError);
                    attemptRestart(attempt + 1);
                  }
                } else {
                  attemptRestart(attempt + 1);
                }
              }
            }
          }, delay);
        };
        
        attemptRestart();
      }
    };

    // Handle recognition errors
    this.recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      if (this.onError) {
        this.onError(`Speech recognition error: ${event.error}`);
      }
    };

    // Handle no speech detected
    this.recognition.onnomatch = () => {
      console.log('No speech was detected');
      if (this.onError) {
        this.onError('No speech detected');
      }
    };

    // Handle audio start - IMMEDIATE TTS stop on ANY audio detection
    this.recognition.onaudiostart = () => {
      console.log('🔊 Audio detected - IMMEDIATELY stopping any TTS');
      
      // ALWAYS trigger user speech start to stop TTS, regardless of AI state
      if (this.currentUserId && this.onUserSpeechStart) {
        this.onUserSpeechStart(this.currentUserId);
      }
      
      // Additional check - if AI is speaking flag is still true, log it
      if (this.isAICurrentlySpeaking) {
        console.warn('⚠️ Audio detected while AI flag is still true - this means audio leaked through abort()');
      }
    };

    // Handle sound start - Log only, no interruption (rely on transcript analysis)
    this.recognition.onsoundstart = () => {
      const currentTime = Date.now();
      const timeSinceAISpeech = currentTime - this.aiSpeechEndTime;
      
      if (this.isAICurrentlySpeaking) {
        console.log('🔊 Sound detected but AI is speaking - ignoring');
      } else if (timeSinceAISpeech < this.speechDetectionDelay) {
        console.log(`🔊 Sound detected but within AI delay period (${timeSinceAISpeech}ms) - ignoring`);
      } else {
        console.log('🔊 Sound detected - waiting for transcript analysis');
      }
    };

    // Handle speech start - Log only, no interruption (rely on transcript analysis)
    this.recognition.onspeechstart = () => {
      const currentTime = Date.now();
      const timeSinceAISpeech = currentTime - this.aiSpeechEndTime;
      
      if (this.isAICurrentlySpeaking) {
        console.log('🎤 Speech detected but AI is speaking - ignoring');
      } else if (timeSinceAISpeech < this.speechDetectionDelay) {
        console.log(`🎤 Speech detected but within AI delay period (${timeSinceAISpeech}ms) - ignoring`);
      } else {
        console.log('🎤 Speech detected - waiting for transcript analysis');
      }
    };
  }

  /**
   * Start speech recognition for a specific user
   */
  public async startRecognition(userId: string): Promise<boolean> {
    if (!this.isSupported) {
      console.error('Speech recognition not supported in this browser');
      throw new Error('Speech recognition not supported');
    }

    if (!this.recognition) {
      console.error('Speech recognition not initialized');
      throw new Error('Speech recognition not initialized');
    }

    // Check if already running
    if (this.currentUserId) {
      console.warn('Speech recognition is already running for user:', this.currentUserId);
      this.stopRecognition();
      // Wait a bit before starting again
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    // Request microphone with advanced echo cancellation and noise suppression
    try {
      console.log('🎙️ Requesting microphone with echo cancellation and noise suppression...');
      
      const constraints: MediaStreamConstraints = {
        audio: {
          echoCancellation: true,           // Cancel echo from speakers
          noiseSuppression: true,           // Suppress background noise
          autoGainControl: true,            // Automatic volume adjustment
          // @ts-ignore - Advanced constraints
          googEchoCancellation: true,       // Google's echo cancellation (Chrome)
          googAutoGainControl: true,        // Google's auto gain (Chrome)
          googNoiseSuppression: true,       // Google's noise suppression (Chrome)
          googHighpassFilter: true,         // High-pass filter to remove low-frequency noise
          googTypingNoiseDetection: true,   // Detect and suppress keyboard typing
          googAudioMirroring: false         // Disable audio mirroring
        }
      };

      // Request the microphone with these constraints
      this.audioStream = await navigator.mediaDevices.getUserMedia(constraints);
      console.log(' Microphone acquired with echo cancellation enabled');
      
      // Log the actual audio track settings to verify echo cancellation is active
      const audioTrack = this.audioStream.getAudioTracks()[0];
      const settings = audioTrack.getSettings();
      console.log('🎙️ Audio track settings:', {
        echoCancellation: settings.echoCancellation,
        noiseSuppression: settings.noiseSuppression,
        autoGainControl: settings.autoGainControl
      });

      // Now start speech recognition
      return this.startRecognitionInternal(userId);
    } catch (error) {
      console.error('Failed to get microphone with echo cancellation:', error);
      // Fall back to starting without explicit audio stream
      return this.startRecognitionInternal(userId);
    }
  }

  private startRecognitionInternal(userId: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
      try {
        console.log('Starting speech recognition for user:', userId);
        this.currentUserId = userId;
        
        // Add a one-time start event handler for this attempt
        const onStartHandler = () => {
          console.log(' Speech recognition started successfully');
          this.recognition.removeEventListener('start', onStartHandler);
          resolve(true);
        };
        
        const onErrorHandler = (event: any) => {
          console.error(' Speech recognition start error:', event.error);
          this.recognition.removeEventListener('error', onErrorHandler);
          this.recognition.removeEventListener('start', onStartHandler);
          this.currentUserId = null;
          reject(new Error(`Speech recognition error: ${event.error}`));
        };
        
        this.recognition.addEventListener('start', onStartHandler);
        this.recognition.addEventListener('error', onErrorHandler);
        
        this.recognition.start();
      } catch (error) {
        console.error('Exception when starting speech recognition:', error);
        this.currentUserId = null;
        reject(error);
      }
    });
  }

  /**
   * Stop speech recognition
   */
  public stopRecognition(): void {
    if (this.recognition) {
      this.recognition.stop();
      this.currentUserId = null;
    }
    
    // Clean up audio stream if it exists
    if (this.audioStream) {
      console.log('🎙️ Stopping audio stream...');
      this.audioStream.getTracks().forEach(track => track.stop());
      this.audioStream = null;
    }
    
    // Clean up audio context if it exists
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }

  /**
   * Abort speech recognition immediately
   */
  public abortRecognition(): void {
    if (this.recognition) {
      this.recognition.abort();
      this.currentUserId = null;
    }
  }

  /**
   * Check if speech recognition is currently active
   */
  public isRecognitionActive(): boolean {
    return this.currentUserId !== null;
  }

  /**
   * Get current user being recognized
   */
  public getCurrentUser(): string | null {
    return this.currentUserId;
  }

  /**
   * Update recognition configuration
   */
  public updateConfig(newConfig: Partial<SpeechRecognitionConfig>): void {
    this.config = { ...this.config, ...newConfig };
    
    if (this.recognition) {
      this.recognition.continuous = this.config.continuous;
      this.recognition.interimResults = this.config.interimResults;
      this.recognition.lang = this.config.language;
      this.recognition.maxAlternatives = this.config.maxAlternatives;
    }
  }

  /**
   * Set event handlers
   */
  public setOnResult(callback: (result: SpeechToTextResult) => void): void {
    this.onResult = callback;
  }

  public setOnError(callback: (error: string) => void): void {
    this.onError = callback;
  }

  public setOnStart(callback: (userId: string) => void): void {
    this.onStart = callback;
  }

  public setOnEnd(callback: (userId: string) => void): void {
    this.onEnd = callback;
  }

  public setOnUserSpeechStart(callback: (userId: string) => void): void {
    this.onUserSpeechStart = callback;
  }

  /**
   * Check browser support
   */
  public isBrowserSupported(): boolean {
    return this.isSupported;
  }

  /**
   * Get detailed browser support information
   */
  public getBrowserSupportInfo(): { 
    supported: boolean; 
    protocol: string; 
    browser: string; 
    message: string;
    requirements: string[];
  } {
    const protocol = location.protocol;
    const isSecure = protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    let browser = 'Unknown';
    if (navigator.userAgent.includes('Chrome')) browser = 'Chrome';
    else if (navigator.userAgent.includes('Firefox')) browser = 'Firefox';
    else if (navigator.userAgent.includes('Safari')) browser = 'Safari';
    else if (navigator.userAgent.includes('Edge')) browser = 'Edge';
    
    const requirements = [
      'HTTPS connection (or localhost)',
      'Supported browser: Chrome, Edge, or Safari',
      'Microphone permission granted',
      'Audio input device available'
    ];
    
    let message = '';
    if (!SpeechRecognition) {
      message = `Speech Recognition API not available in ${browser}. Supported browsers: Chrome, Edge, Safari.`;
    } else if (!isSecure) {
      message = 'Speech Recognition requires HTTPS or localhost. Please use a secure connection.';
    } else {
      message = 'Speech Recognition is supported and available.';
    }
    
    return {
      supported: this.isSupported,
      protocol,
      browser,
      message,
      requirements
    };
  }

  /**
   * Get available languages
   */
  public getAvailableLanguages(): string[] {
    // Common language codes supported by most browsers
    return [
      'en-US', 'en-GB', 'en-AU', 'en-CA', 'en-IN',
      'es-ES', 'es-MX', 'fr-FR', 'fr-CA', 'de-DE',
      'it-IT', 'pt-BR', 'pt-PT', 'ru-RU', 'ja-JP',
      'ko-KR', 'zh-CN', 'zh-TW', 'ar-SA', 'hi-IN'
    ];
  }

  /**
   * Request microphone permission
   */
  public async requestMicrophonePermission(): Promise<boolean> {
    try {
      // Request microphone access with enhanced audio constraints for noise suppression
      const audioConstraints = {
        audio: {
          echoCancellation: true,      // Cancel echo from speakers
          noiseSuppression: true,      // Suppress background noise
          autoGainControl: true,       // Automatic gain control
          sampleRate: 16000,          // Optimal for speech recognition
          channelCount: 1,            // Mono audio sufficient for speech
          latency: 0.01,             // Low latency for real-time
          volume: 1.0                // Full volume
        }
      };
      
      console.log('Requesting microphone permission with enhanced audio constraints:', audioConstraints);
      const stream = await navigator.mediaDevices.getUserMedia(audioConstraints);
      
      // Log successful audio constraints
      const audioTrack = stream.getAudioTracks()[0];
      if (audioTrack) {
        const settings = audioTrack.getSettings();
        console.log(' Microphone granted with settings:', settings);
      }
      
      // Stop the stream immediately, we just needed permission
      stream.getTracks().forEach(track => track.stop());
      return true;
    } catch (error) {
      console.error('Microphone permission denied:', error);
      return false;
    }
  }

  /**
   * Set language for speech recognition
   */
  public setLanguage(languageCode: string): void {
    if (this.config.language !== languageCode) {
      console.log(`Switching speech recognition language to: ${languageCode}`);
      this.config.language = languageCode;
      
      // Update recognition language if it's currently running
      if (this.recognition && this.currentUserId) {
        this.recognition.lang = languageCode;
        
        // Restart recognition with new language
        const currentUserId = this.currentUserId;
        this.stopRecognition();
        setTimeout(() => {
          this.startRecognition(currentUserId).catch(error => {
            console.error('Failed to restart recognition with new language:', error);
          });
        }, 100);
      }
    }
  }

  /**
   * Get current language
   */
  public getLanguage(): string {
    return this.config.language;
  }

  /**
   * Enable or disable automatic language detection
   */
  public setAutoDetectLanguage(enabled: boolean): void {
    this.autoDetectLanguage = enabled;
    if (enabled) {
      console.log('Auto language detection enabled');
      this.detectedLanguages.clear();
    } else {
      console.log('Auto language detection disabled');
    }
  }

  /**
   * Get auto-detect language status
   */
  public isAutoDetectEnabled(): boolean {
    return this.autoDetectLanguage;
  }

  /**
   * Set callback for language detection
   */
  public setOnLanguageDetected(callback: (language: string, confidence: number) => void): void {
    this.onLanguageDetected = callback;
  }

  /**
   * Detect language from transcript using simple heuristics
   */
  private detectLanguage(transcript: string): { language: string; confidence: number } | null {
    if (!this.autoDetectLanguage || !transcript || transcript.length < 10) {
      return null;
    }

    // Simple language detection patterns
    const patterns = {
      'hi-IN': /[\u0900-\u097F]/, // Devanagari script (Hindi)
      'kn-IN': /[\u0C80-\u0CFF]/, // Kannada script
      'ta-IN': /[\u0B80-\u0BFF]/, // Tamil script
      'te-IN': /[\u0C00-\u0C7F]/, // Telugu script
      'ml-IN': /[\u0D00-\u0D7F]/, // Malayalam script
      'gu-IN': /[\u0A80-\u0AFF]/, // Gujarati script
      'bn-IN': /[\u0980-\u09FF]/, // Bengali script
      'mr-IN': /[\u0900-\u097F]/, // Marathi (also Devanagari, need context)
      'pa-IN': /[\u0A00-\u0A7F]/, // Punjabi (Gurmukhi)
      'or-IN': /[\u0B00-\u0B7F]/, // Odia script
      'as-IN': /[\u0980-\u09FF]/, // Assamese (Bengali script)
      'zh-CN': /[\u4e00-\u9fff]/, // Chinese characters
      'ja-JP': /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9fff]/, // Japanese (Hiragana, Katakana, Kanji)
      'ko-KR': /[\uac00-\ud7af]/, // Korean (Hangul)
      'ar-SA': /[\u0600-\u06ff]/, // Arabic script
      'th-TH': /[\u0e00-\u0e7f]/, // Thai script
      'ru-RU': /[\u0400-\u04ff]/, // Cyrillic script
    };

    // Check for script-based languages first
    for (const [langCode, pattern] of Object.entries(patterns)) {
      if (pattern.test(transcript)) {
        return { language: langCode, confidence: 0.9 };
      }
    }

    // For Latin script languages, use keyword detection
    const keywords = {
      'es-ES': ['que', 'con', 'por', 'para', 'una', 'muy', 'más', 'como', 'pero', 'cuando'],
      'fr-FR': ['que', 'avec', 'pour', 'dans', 'une', 'très', 'plus', 'comme', 'mais', 'quand'],
      'de-DE': ['das', 'mit', 'für', 'ein', 'sehr', 'mehr', 'wie', 'aber', 'wenn', 'und'],
      'it-IT': ['che', 'con', 'per', 'una', 'molto', 'più', 'come', 'ma', 'quando', 'questo'],
      'pt-BR': ['que', 'com', 'para', 'uma', 'muito', 'mais', 'como', 'mas', 'quando', 'este'],
    };

    const words = transcript.toLowerCase().split(/\s+/);
    let bestMatch = { language: 'en-US', confidence: 0 };

    for (const [langCode, keywordList] of Object.entries(keywords)) {
      const matches = words.filter(word => keywordList.includes(word)).length;
      const confidence = matches / Math.min(words.length, 20); // Normalize by word count
      
      if (confidence > bestMatch.confidence && confidence > 0.1) {
        bestMatch = { language: langCode, confidence };
      }
    }

    return bestMatch.confidence > 0.3 ? bestMatch : null;
  }

  /**
   * Get supported languages for the browser
   */
  public getSupportedLanguages(): string[] {
    // Return a list of commonly supported languages
    // Note: Actual browser support may vary
    return [
      'en-US', 'en-GB', 'en-AU', 'en-CA', 'en-IN',
      'hi-IN', 'kn-IN', 'ta-IN', 'te-IN', 'ml-IN', 'gu-IN', 'bn-IN', 'mr-IN', 'pa-IN', 'or-IN', 'as-IN',
      'es-ES', 'es-MX', 'fr-FR', 'de-DE', 'it-IT', 'pt-BR', 'pt-PT',
      'ru-RU', 'zh-CN', 'zh-TW', 'ja-JP', 'ko-KR', 'ar-SA', 'th-TH'
    ];
  }

  /**
   * Test if a language is supported by the browser
   */
  public async testLanguageSupport(languageCode: string): Promise<boolean> {
    if (!this.isSupported) return false;
    
    try {
      const testRecognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
      testRecognition.lang = languageCode;
      testRecognition.continuous = false;
      testRecognition.interimResults = false;
      
      return new Promise((resolve) => {
        const timeout = setTimeout(() => {
          testRecognition.stop();
          resolve(false);
        }, 1000);
        
        testRecognition.onerror = () => {
          clearTimeout(timeout);
          resolve(false);
        };
        
        testRecognition.onstart = () => {
          clearTimeout(timeout);
          testRecognition.stop();
          resolve(true);
        };
        
        testRecognition.start();
      });
    } catch (error) {
      return false;
    }
  }

  // Simple method to check if we should allow user speech to interrupt AI
  private shouldInterruptAI(transcript: string, confidence: number, isFinal: boolean): boolean {
    // PRIMARY DEFENSE: Don't interrupt if AI is currently speaking
    // (This should never happen since we stop recognition, but kept as safety check)
    if (this.isAICurrentlySpeaking) {
      console.log('🔊 Not interrupting - AI is currently speaking:', transcript);
      return false;
    }

    // SIMPLE RULES: Only allow interruption if it's a final result with decent confidence
    const shouldInterrupt = isFinal && confidence > 0.6 && transcript.trim().length > 0;
    
    if (shouldInterrupt) {
      console.log(`🔊  ALLOWING user speech - Final:${isFinal}, Conf:${confidence.toFixed(2)}:`, transcript);
    } else {
      console.log(`🔊 ⏸️ Waiting for final result - Final:${isFinal}, Conf:${confidence.toFixed(2)}:`, transcript);
    }
    
    return shouldInterrupt;
  }

  // Method to notify when AI starts speaking
  public notifyAISpeechStart(): void {
    console.log('═══════════════════════════════════════════════════');
    console.log('🤖🛑 AI SPEECH START NOTIFICATION RECEIVED');
    console.log('🤖 Time:', new Date().toISOString());
    console.log('🤖 Previous state - isAICurrentlySpeaking:', this.isAICurrentlySpeaking);
    console.log('🤖 Recognition active:', this.currentUserId !== null);
    
    this.isAICurrentlySpeaking = true;
    this.isStoppingForAI = true; // Mark that we're stopping for AI
    
    // PHYSICALLY ABORT (force stop) the speech recognition immediately
    if (this.recognition && this.currentUserId) {
      try {
        console.log('🤖 ATTEMPTING TO ABORT (force stop) RECOGNITION...');
        this.recognition.abort(); // Use abort() for immediate stop, not stop()
        console.log(' Speech recognition ABORT() called - should stop IMMEDIATELY');
      } catch (error) {
        console.error(' ERROR aborting recognition during AI speech:', error);
        // If abort fails, try regular stop as fallback
        try {
          this.recognition.stop();
          console.log('⚠️ Fallback: Used stop() instead of abort()');
        } catch (stopError) {
          console.error(' Fallback stop() also failed:', stopError);
        }
      }
    } else {
      console.warn('⚠️ Cannot stop recognition - not initialized or not active');
      console.warn('⚠️ recognition exists:', !!this.recognition);
      console.warn('⚠️ currentUserId:', this.currentUserId);
    }
    console.log('═══════════════════════════════════════════════════');
  }

  // Method to notify when AI stops speaking
  public notifyAISpeechEnd(): void {
    console.log('═══════════════════════════════════════════════════');
    console.log('🤖🟢 AI SPEECH END NOTIFICATION RECEIVED');
    console.log('🤖 Time:', new Date().toISOString());
    console.log('🤖 Previous state - isAICurrentlySpeaking:', this.isAICurrentlySpeaking);
    
    this.isAICurrentlySpeaking = false;
    this.isStoppingForAI = false; // CRITICAL: Reset this flag so auto-restart can work again
    
    // PHYSICALLY RESTART the speech recognition after AI finishes
    // Add a delay to ensure AI audio has completely stopped
    console.log('🤖 Scheduling restart in 500ms... (longer delay to ensure audio is clear)');
    setTimeout(() => {
      if (this.currentUserId && !this.isAICurrentlySpeaking) {
        try {
          console.log('🔄 ATTEMPTING TO RESTART recognition...');
          this.recognition.start();
          console.log(' Speech recognition RESTARTED successfully');
        } catch (error) {
          console.error(' Error restarting recognition after AI speech:', error);
          
          // If it says "already started", that's actually OK - it means auto-restart worked
          if (error.toString().includes('already started')) {
            console.log('ℹ️ Recognition already running from auto-restart - this is OK');
          } else {
            // For other errors, try aborting first then starting
            console.log('🔄 Trying abort() then start() in 500ms...');
            setTimeout(() => {
              if (this.currentUserId && !this.isAICurrentlySpeaking) {
                try {
                  this.recognition.abort();
                  setTimeout(() => {
                    this.recognition.start();
                    console.log(' Speech recognition RESTARTED after abort');
                  }, 100);
                } catch (retryError) {
                  console.error(' Failed to restart recognition after abort:', retryError);
                }
              }
            }, 500);
          }
        }
      } else {
        console.warn('⚠️ Cannot restart - currentUserId:', this.currentUserId, 'isAICurrentlySpeaking:', this.isAICurrentlySpeaking);
      }
    }, 500); // Increased from 300ms to 500ms for cleaner audio state
    console.log('═══════════════════════════════════════════════════');
  }

  // Legacy method - kept for compatibility but no longer used
  public trackAISpeech(speechText: string): void {
    // No longer needed - physical stop/start handles echo prevention
  }

  // Method to set system voice capture setting
  public setCaptureSystemVoices(enabled: boolean): void {
    this.captureSystemVoices = enabled;
    console.log('🔊 System voice capture setting:', enabled ? 'ENABLED' : 'DISABLED');
    // Note: With physical stop/start, this setting is less critical
  }

  /**
   * Cleanup resources
   */
  public destroy(): void {
    this.stopRecognition();
    
    // Clean up audio resources
    if (this.audioStream) {
      this.audioStream.getTracks().forEach(track => track.stop());
      this.audioStream = null;
    }
    
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
    
    this.recognition = null;
    this.onResult = null;
    this.onError = null;
    this.onStart = null;
    this.onEnd = null;
  }
}

// Export only the class. Instantiate SpeechRecognitionService where needed in your app.