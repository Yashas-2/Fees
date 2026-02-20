/**
 * Text-to-Speech service using Web Speech API
 * Enhanced to work with AudioSettings configuration
 * 
 * MOVED TO CONNECTAI: This service is now part of ConnectAI module structure
 * Location: client/pages/ConnectAI/services/speech/textToSpeechService.ts
 */

import { TextToSpeechConfig } from '../../types/chatTypes';
import { AudioSettings } from '../../types/audioSettingsTypes';
import type { SpeechRecognitionService } from './speechRecognitionService';

export class TextToSpeechService {
  private synthesis: SpeechSynthesis;
  private isSupported: boolean = false;
  private isSpeaking: boolean = false;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private onSpeechStart: ((text: string) => void) | null = null;
  private onSpeechEnd: (() => void) | null = null;
  private onSpeechError: ((error: string) => void) | null = null;
  private onUserInterruption: (() => void) | null = null;

  // Speech recognition service for AI voice awareness
  private speechRecognitionService: SpeechRecognitionService | null = null;

  // Enhanced configuration with AudioSettings support
  private config: TextToSpeechConfig = {
    rate: 1.0,
    pitch: 1.0,
    volume: 0.8
  };

  // Audio settings integration
  private audioSettings: AudioSettings | null = null;

  constructor() {
    this.initializeSpeechSynthesis();
  }

  private initializeSpeechSynthesis(): void {
    if ('speechSynthesis' in window) {
      this.synthesis = window.speechSynthesis;
      this.isSupported = true;
    } else {
      console.warn('Speech Synthesis not supported in this browser');
      this.isSupported = false;
    }
  }

  /**
   * Set reference to speech recognition service for AI voice awareness
   */
  public setSpeechRecognitionService(service: SpeechRecognitionService): void {
    this.speechRecognitionService = service;
  }

  /**
   * Set audio settings from AudioSettings component
   */
  public setAudioSettings(settings: AudioSettings): void {
    console.log('🔊 TTS Service: Setting audio settings:', settings);
    console.log('🔊 TTS Service: Voice selected:', settings.selectedVoice?.name || 'None');
    console.log('🔊 TTS Service: Rate:', settings.rate, 'Pitch:', settings.pitch, 'Volume:', settings.volume);
    
    this.audioSettings = settings;
    
    // Update config with settings
    this.config = {
      ...this.config,
      rate: settings.rate,
      pitch: settings.pitch,
      volume: settings.volume,
      voice: settings.selectedVoice || undefined
    };
    
    console.log('🔊 TTS Service: Updated config:', this.config);
    console.log('🔊 TTS Service: Audio settings stored successfully');
  }

  /**
   * Clear any cached settings and force refresh
   */
  public clearCachedSettings(): void {
    this.audioSettings = null;
    this.config = {
      rate: 1.0,
      pitch: 1.0,
      volume: 0.8
    };
    console.log('TTS Service: Cleared cached settings');
  }

  /**
   * Get current audio settings
   */
  public getAudioSettings(): AudioSettings | null {
    return this.audioSettings;
  }

  /**
   * Speak the given text using configured voice settings
   */
  public async speak(text: string): Promise<void> {
    if (!this.isSupported) {
      throw new Error('Speech synthesis not supported');
    }

    // Check if TTS is enabled
    if (this.audioSettings && !this.audioSettings.enabled) {
      console.log('Text-to-speech is disabled in settings');
      return;
    }

    // Stop any currently speaking utterance
    this.stop();

    return new Promise((resolve, reject) => {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        this.currentUtterance = utterance;

        // Configure voice settings
        this.applyConfiguration(utterance);

        // Set up event handlers
        utterance.onstart = () => {
          this.isSpeaking = true;
          // Notify speech recognition that AI is speaking and track the content
          if (this.speechRecognitionService) {
            console.log('🤖 TTS: Notifying AI speech start for text:', text.substring(0, 50) + '...');
            this.speechRecognitionService.notifyAISpeechStart();
            this.speechRecognitionService.trackAISpeech(text);
          }
          this.onSpeechStart?.(text);
        };

        utterance.onend = () => {
          this.isSpeaking = false;
          this.currentUtterance = null;
          // Notify speech recognition that AI has stopped speaking
          if (this.speechRecognitionService) {
            console.log('🤖 TTS: Notifying AI speech end');
            this.speechRecognitionService.notifyAISpeechEnd();
          }
          this.onSpeechEnd?.();
          resolve();
        };

        utterance.onerror = (event) => {
          this.isSpeaking = false;
          this.currentUtterance = null;
          const error = `Speech synthesis error: ${event.error}`;
          this.onSpeechError?.(error);
          reject(new Error(error));
        };

        // Start speaking
        this.synthesis.speak(utterance);
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Test voice with settings (for AudioSettings component)
   */
  public async testVoice(text: string = "Hello! This is a test of the voice settings."): Promise<void> {
    return this.speak(text);
  }

  /**
   * Apply configuration to utterance (enhanced for AudioSettings)
   */
  private applyConfiguration(utterance: SpeechSynthesisUtterance): void {
    // Use audio settings if available, otherwise fall back to config
    if (this.audioSettings) {
      console.log('🔊 Applying audio settings to utterance:', this.audioSettings);
      utterance.rate = this.audioSettings.rate;
      utterance.pitch = this.audioSettings.pitch;
      utterance.volume = this.audioSettings.volume;
      
      // Set voice from audio settings
      if (this.audioSettings.selectedVoice) {
        console.log('🔊 Setting voice to:', this.audioSettings.selectedVoice.name);
        utterance.voice = this.audioSettings.selectedVoice;
      } else {
        console.log('🔊 No selectedVoice in audio settings, checking voiceURI');
        // Try to find voice by URI if selectedVoice is not set
        if (this.audioSettings.voiceURI) {
          const voices = this.synthesis.getVoices();
          const voice = voices.find(v => v.voiceURI === this.audioSettings.voiceURI);
          if (voice) {
            console.log('🔊 Found voice by URI:', voice.name);
            utterance.voice = voice;
          } else {
            console.log('🔊 Voice URI not found in available voices');
          }
        }
      }
      
      // Set language if specified
      if (this.audioSettings.language) {
        utterance.lang = this.audioSettings.language;
      }
    } else {
      console.log('🔊 No audio settings, using fallback config');
      // Fallback to basic config
      utterance.rate = this.config.rate;
      utterance.pitch = this.config.pitch;
      utterance.volume = this.config.volume;
      
      if (this.config.voice) {
        utterance.voice = this.config.voice;
      } else {
        // Auto-select best AI voice
        const aiVoices = this.getAIVoices();
        if (aiVoices.length > 0) {
          utterance.voice = aiVoices[0];
        }
      }
    }
    
    console.log('🔊 Final utterance configuration:');
    console.log('🔊 Voice:', utterance.voice?.name || 'Default');
    console.log('🔊 Rate:', utterance.rate, 'Pitch:', utterance.pitch, 'Volume:', utterance.volume);
    console.log('🔊 Language:', utterance.lang || 'Default');
  }

  /**
   * Add voice expressions and emotions to text (without SSML markup)
   */
  private addVoiceExpressions(text: string): string {
    // Don't add SSML markup since browsers read it literally
    // Instead, just return clean text and rely on emotion-based voice settings
    let expressiveText = text;

    // Only add natural pauses with periods, no SSML
    expressiveText = expressiveText.replace(/\. /g, '. ');
    expressiveText = expressiveText.replace(/! /g, '! ');
    expressiveText = expressiveText.replace(/\? /g, '? ');

    // Remove any existing SSML markup to prevent literal reading
    expressiveText = expressiveText.replace(/<[^>]*>/g, '');
    
    return expressiveText;
  }

  /**
   * Speak with voice expressions and emotions
   */
  public async speakWithExpression(text: string, emotion?: 'happy' | 'excited' | 'calm' | 'professional' | 'friendly'): Promise<void> {
    if (!this.isSupported) {
      throw new Error('Speech synthesis not supported');
    }

    // Check if TTS is enabled
    if (this.audioSettings && !this.audioSettings.enabled) {
      console.log('Text-to-speech is disabled in settings');
      return;
    }

    // Stop any currently speaking utterance
    this.stop();

    return new Promise((resolve, reject) => {
      try {
        // Add voice expressions to text
        const expressiveText = this.addVoiceExpressions(text);
        
        const utterance = new SpeechSynthesisUtterance(expressiveText);
        this.currentUtterance = utterance;

        // Apply emotion-based adjustments
        this.applyConfiguration(utterance);
        this.applyEmotionSettings(utterance, emotion);

        console.log('Speaking with expression:', expressiveText);
        console.log('Emotion:', emotion);

        // Set up event handlers
        utterance.onstart = () => {
          this.isSpeaking = true;
          // Notify speech recognition that AI is speaking and track the content
          if (this.speechRecognitionService) {
            console.log('🤖 TTS (Expression): Notifying AI speech start for text:', text.substring(0, 50) + '...');
            this.speechRecognitionService.notifyAISpeechStart();
            this.speechRecognitionService.trackAISpeech(text);
          }
          this.onSpeechStart?.(text);
        };

        utterance.onend = () => {
          this.isSpeaking = false;
          this.currentUtterance = null;
          // Notify speech recognition that AI has stopped speaking
          if (this.speechRecognitionService) {
            console.log('🤖 TTS (Expression): Notifying AI speech end');
            this.speechRecognitionService.notifyAISpeechEnd();
          }
          this.onSpeechEnd?.();
          resolve();
        };

        utterance.onerror = (event) => {
          this.isSpeaking = false;
          this.currentUtterance = null;
          const error = `Speech synthesis error: ${event.error}`;
          this.onSpeechError?.(error);
          reject(new Error(error));
        };

        // Start speaking
        this.synthesis.speak(utterance);
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Apply emotion-based voice settings
   */
  private applyEmotionSettings(utterance: SpeechSynthesisUtterance, emotion?: string): void {
    if (!emotion || !this.audioSettings?.useExpressions) return;

    const baseRate = this.audioSettings?.rate || this.config.rate;
    const basePitch = this.audioSettings?.pitch || this.config.pitch;
    const baseVolume = this.audioSettings?.volume || this.config.volume;
    const intensity = this.audioSettings?.emotionIntensity || 1.2;

    switch (emotion) {
      case 'happy':
        utterance.rate = Math.min(baseRate * (1.0 + (0.1 * intensity)), 2.0);
        utterance.pitch = Math.min(basePitch * (1.0 + (0.15 * intensity)), 2.0);
        utterance.volume = Math.min(baseVolume * (1.0 + (0.05 * intensity)), 1.0);
        break;
      case 'excited':
        utterance.rate = Math.min(baseRate * (1.0 + (0.2 * intensity)), 2.0);
        utterance.pitch = Math.min(basePitch * (1.0 + (0.25 * intensity)), 2.0);
        utterance.volume = Math.min(baseVolume * (1.0 + (0.1 * intensity)), 1.0);
        break;
      case 'calm':
        utterance.rate = Math.max(baseRate * (1.0 - (0.1 * intensity)), 0.1);
        utterance.pitch = Math.max(basePitch * (1.0 - (0.05 * intensity)), 0.1);
        utterance.volume = Math.max(baseVolume * (1.0 - (0.05 * intensity)), 0.1);
        break;
      case 'professional':
        utterance.rate = baseRate; // Keep normal rate
        utterance.pitch = Math.max(basePitch * (1.0 - (0.02 * intensity)), 0.1);
        utterance.volume = baseVolume;
        break;
      case 'friendly':
        utterance.rate = Math.min(baseRate * (1.0 + (0.05 * intensity)), 2.0);
        utterance.pitch = Math.min(basePitch * (1.0 + (0.08 * intensity)), 2.0);
        utterance.volume = baseVolume;
        break;
    }

    console.log(`Applied ${emotion} emotion (intensity: ${intensity}): rate=${utterance.rate}, pitch=${utterance.pitch}, volume=${utterance.volume}`);
  }

  /**
   * Detect emotion from AI response text
   */
  public detectEmotionFromText(text: string): 'happy' | 'excited' | 'calm' | 'professional' | 'friendly' {
    const lowerText = text.toLowerCase();

    // Excited indicators
    if (lowerText.includes('!') && (lowerText.includes('amazing') || lowerText.includes('excellent') || lowerText.includes('fantastic'))) {
      return 'excited';
    }

    // Happy indicators
    if (lowerText.includes('great') || lowerText.includes('wonderful') || lowerText.includes('glad') || lowerText.includes('happy')) {
      return 'happy';
    }

    // Calm indicators
    if (lowerText.includes('understand') || lowerText.includes('let me') || lowerText.includes('take your time')) {
      return 'calm';
    }

    // Professional indicators
    if (lowerText.includes('however') || lowerText.includes('furthermore') || lowerText.includes('analysis') || lowerText.includes('conclusion')) {
      return 'professional';
    }

    // Default to friendly
    return 'friendly';
  }

  /**
   * Get available voices with metadata
   */
  public getAvailableVoicesWithMetadata(): Array<{
    voice: SpeechSynthesisVoice;
    name: string;
    language: string;
    isLocal: boolean;
    isDefault: boolean;
  }> {
    if (!this.isSupported) return [];
    
    const voices = this.synthesis.getVoices();
    
    return voices.map(voice => ({
      voice,
      name: voice.name,
      language: voice.lang,
      isLocal: voice.localService,
      isDefault: voice.default
    }));
  }

  /**
   * Find best voice for language
   */
  public findVoiceForLanguage(languageCode: string): SpeechSynthesisVoice | null {
    const voices = this.getAvailableVoices();
    
    // Exact match first
    let voice = voices.find(v => v.lang === languageCode);
    if (voice) return voice;
    
    // Partial match (e.g., 'en' matches 'en-US')
    voice = voices.find(v => v.lang.startsWith(languageCode.split('-')[0]));
    if (voice) return voice;
    
    // Default fallback
    return voices.find(v => v.default) || voices[0] || null;
  }

  /**
   * Update voice settings from external source
   */
  public updateVoiceSettings(settings: {
    voice?: SpeechSynthesisVoice;
    rate?: number;
    pitch?: number;
    volume?: number;
    language?: string;
  }): void {
    if (this.audioSettings) {
      // Update audio settings if available
      Object.assign(this.audioSettings, settings);
    } else {
      // Update basic config
      this.config = { ...this.config, ...settings };
    }
  }

  /**
   * Get current voice settings summary
   */
  public getCurrentSettings(): {
    voiceName: string;
    language: string;
    rate: number;
    pitch: number;
    volume: number;
    isEnabled: boolean;
  } {
    if (this.audioSettings) {
      return {
        voiceName: this.audioSettings.selectedVoice?.name || 'Default',
        language: this.audioSettings.language || 'en-US',
        rate: this.audioSettings.rate,
        pitch: this.audioSettings.pitch,
        volume: this.audioSettings.volume,
        isEnabled: this.audioSettings.enabled
      };
    }
    
    return {
      voiceName: this.config.voice?.name || 'Default',
      language: 'en-US',
      rate: this.config.rate,
      pitch: this.config.pitch,
      volume: this.config.volume,
      isEnabled: true
    };
  }

  /**
   * Stop current speech synthesis
   */
  public stop(): void {
    if (this.synthesis && this.isSpeaking) {
      this.synthesis.cancel();
      this.isSpeaking = false;
      this.currentUtterance = null;
    }
  }

  /**
   * Interrupt current speech (called when user starts speaking)
   */
  public interrupt(): void {
    if (this.isSpeaking) {
      console.log('🔊 Interrupting AI voice - user is speaking');
      this.stop();
      this.onUserInterruption?.();
    }
  }

  /**
   * Pause current speech synthesis
   */
  public pause(): void {
    if (this.synthesis && this.isSpeaking) {
      this.synthesis.pause();
    }
  }

  /**
   * Resume paused speech synthesis
   */
  public resume(): void {
    if (this.synthesis) {
      this.synthesis.resume();
    }
  }

  /**
   * Check if currently speaking
   */
  public getIsSpeaking(): boolean {
    return this.isSpeaking;
  }

  /**
   * Check browser support
   */
  public isBrowserSupported(): boolean {
    return this.isSupported;
  }

  /**
   * Get available voices
   */
  public getAvailableVoices(): SpeechSynthesisVoice[] {
    if (!this.isSupported) return [];
    
    return this.synthesis.getVoices();
  }

  /**
   * Get AI-suitable voices (prefer female, English)
   */
  public getAIVoices(): SpeechSynthesisVoice[] {
    const voices = this.getAvailableVoices();
    
    // Filter for English voices
    const englishVoices = voices.filter(voice => 
      voice.lang.startsWith('en-') && !voice.name.includes('Google')
    );

    // Prefer female voices for AI assistant
    const femaleVoices = englishVoices.filter(voice => 
      voice.name.toLowerCase().includes('female') ||
      voice.name.toLowerCase().includes('woman') ||
      voice.name.toLowerCase().includes('samantha') ||
      voice.name.toLowerCase().includes('karen') ||
      voice.name.toLowerCase().includes('susan')
    );

    return femaleVoices.length > 0 ? femaleVoices : englishVoices;
  }

  /**
   * Set AI voice configuration
   */
  public updateConfig(newConfig: Partial<TextToSpeechConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }

  /**
   * Set event handlers
   */
  public setOnSpeechStart(callback: (text: string) => void): void {
    this.onSpeechStart = callback;
  }

  public setOnSpeechEnd(callback: () => void): void {
    this.onSpeechEnd = callback;
  }

  public setOnSpeechError(callback: (error: string) => void): void {
    this.onSpeechError = callback;
  }

  public setOnUserInterruption(callback: () => void): void {
    this.onUserInterruption = callback;
  }

  /**
   * Preload voices (some browsers need this)
   */
  public preloadVoices(): Promise<void> {
    return new Promise((resolve) => {
      if (!this.isSupported) {
        resolve();
        return;
      }

      const voices = this.synthesis.getVoices();
      if (voices.length > 0) {
        resolve();
        return;
      }

      // Wait for voices to load
      const handleVoicesChanged = () => {
        this.synthesis.removeEventListener('voiceschanged', handleVoicesChanged);
        resolve();
      };

      this.synthesis.addEventListener('voiceschanged', handleVoicesChanged);
    });
  }

  /**
   * Break long text into chunks for better speech synthesis
   */
  private chunkText(text: string, maxLength: number = 200): string[] {
    if (text.length <= maxLength) {
      return [text];
    }

    const chunks: string[] = [];
    let currentChunk = '';

    const sentences = text.split(/[.!?]+/);
    
    for (const sentence of sentences) {
      const trimmedSentence = sentence.trim();
      if (!trimmedSentence) continue;

      if (currentChunk.length + trimmedSentence.length + 1 <= maxLength) {
        currentChunk += (currentChunk ? '. ' : '') + trimmedSentence;
      } else {
        if (currentChunk) {
          chunks.push(currentChunk + '.');
        }
        currentChunk = trimmedSentence;
      }
    }

    if (currentChunk) {
      chunks.push(currentChunk + '.');
    }

    return chunks;
  }

  /**
   * Speak long text in chunks
   */
  public async speakLongText(text: string): Promise<void> {
    const chunks = this.chunkText(text);
    
    for (const chunk of chunks) {
      await this.speak(chunk);
      // Small pause between chunks
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }

  /**
   * Get speech estimate duration (rough calculation)
   */
  public estimateDuration(text: string): number {
    // Rough estimate: average speaking rate is ~150 words per minute
    const wordsPerMinute = 150;
    const words = text.split(/\s+/).length;
    const minutes = words / wordsPerMinute;
    return Math.round(minutes * 60 * 1000); // Return milliseconds
  }

  /**
   * Safe speech method that handles interruptions gracefully
   * Use this for AI responses to prevent conversation flow disruption
   */
  public async speakSafely(text: string, emotion?: 'happy' | 'excited' | 'calm' | 'professional' | 'friendly'): Promise<void> {
    if (!this.isSupported) {
      console.warn('Speech synthesis not supported - continuing without speech');
      return Promise.resolve();
    }

    // Check if TTS is enabled
    if (this.audioSettings && !this.audioSettings.enabled) {
      console.log('Text-to-speech is disabled in settings');
      return Promise.resolve();
    }

    // Stop any currently speaking utterance
    this.stop();

    return new Promise((resolve) => { // Always resolve, never reject
      try {
        const expressiveText = this.addVoiceExpressions(text);
        const utterance = new SpeechSynthesisUtterance(expressiveText);
        this.currentUtterance = utterance;

        // Apply configuration and emotion
        this.applyConfiguration(utterance);
        this.applyEmotionSettings(utterance, emotion);

        // Set up event handlers that never reject
        utterance.onstart = () => {
          this.isSpeaking = true;
          // Notify speech recognition that AI is speaking and track the content
          if (this.speechRecognitionService) {
            console.log('🤖 TTS (Safe): Notifying AI speech start for text:', text.substring(0, 50) + '...');
            this.speechRecognitionService.notifyAISpeechStart();
            this.speechRecognitionService.trackAISpeech(text);
          }
          this.onSpeechStart?.(text);
        };

        utterance.onend = () => {
          this.isSpeaking = false;
          this.currentUtterance = null;
          // Notify speech recognition that AI has stopped speaking
          if (this.speechRecognitionService) {
            console.log('🤖 TTS (Safe): Notifying AI speech end');
            this.speechRecognitionService.notifyAISpeechEnd();
          }
          this.onSpeechEnd?.();
          resolve();
        };

        utterance.onerror = (event) => {
          this.isSpeaking = false;
          this.currentUtterance = null;
          
          const errorType = event.error;
          console.log(`Speech synthesis event: ${errorType} (not treating as error)`);
          
          // Log but don't fail for any speech errors
          this.onSpeechError?.(`Speech event: ${errorType}`);
          resolve(); // Always resolve to keep conversation flowing
        };

        // Start speaking
        this.synthesis.speak(utterance);
      } catch (error) {
        console.warn('Speech synthesis failed safely:', error);
        resolve(); // Still resolve to continue conversation
      }
    });
  }

  /**
   * Cleanup resources
   */
  public destroy(): void {
    this.stop();
    this.onSpeechStart = null;
    this.onSpeechEnd = null;
    this.onSpeechError = null;
  }
}

// Create and export singleton instance
export const textToSpeechService = new TextToSpeechService();