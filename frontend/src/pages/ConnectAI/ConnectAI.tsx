
  import React, { useState, useRef, useCallback } from 'react';
  import TopBar from './components/TopBar/TopBar';
  import MainWindow from './components/MainWindow/MainWindow';
  import FunctionWindow from './components/FunctionWindow/FunctionWindow';
  import MobileDrawer from './components/MobileDrawer/MobileDrawer';
  import LanguageSelector from './components/LanguageSelector/LanguageSelector';
  import { ChatMessage, UserSpeechState, SpeechToTextResult } from './types/chatTypes';
  import { AudioSettings } from './types/audioSettingsTypes';
  import { llmService } from './services/ai/llmService';
  import { textToSpeechService } from './services/speech/textToSpeechService';
  import { SpeechRecognitionService } from './services/speech/speechRecognitionService';
  import { conversationLogger } from './services/logging/conversationLogger';
  import './ConnectAI.css';

export type FeatureType = 'chat' | 'people' | 'raise' | 'react' | 'agenda' | 'mom' | 'settings' | 'analyser' | 'more' | 'camera' | 'mic' | 'share' | 'leave' | null;

// Mode types from backend
export type SessionMode = 'meeting' | 'connectAI';

interface ConnectAIProps {
  mode?: SessionMode;
  sessionId?: string;
  sessionTitle?: string;
  participantCount?: number;
  enableAIAssistance?: boolean;
  aiModel?: string;
  meetingType?: 'regular' | 'training' | 'interview' | 'presentation';
}

const ConnectAI: React.FC<ConnectAIProps> = ({
  mode = 'connectAI', // Default to AI assistance mode
  sessionId,
  sessionTitle = 'ConnectAI Session',
  participantCount = 1,
  enableAIAssistance,
  aiModel = 'gpt-4',
  meetingType = 'regular'
}) => {
  // Determine if AI assistance should be enabled based on mode and prop
  const isAIAssistanceEnabled = mode === 'connectAI' || enableAIAssistance === true;
  const [mainWindowWidth, setMainWindowWidth] = useState(70); // Default 70% for main window
  const [isResizing, setIsResizing] = useState(false);
  const [activeFeature, setActiveFeature] = useState<FeatureType>('chat'); // Default to chat open
  const [isFunctionWindowOpen, setIsFunctionWindowOpen] = useState(true);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  
  // Camera and Mic state for current user


  // Camera and Mic state for current user
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isMicEnabled, setIsMicEnabled] = useState(true);
  const currentUserId = 'user1'; // This should come from auth context in real app
  const currentUserName = 'You'; // This should come from auth context in real app

  // Instantiate speech recognition service locally
  const speechRecognitionServiceRef = React.useRef<SpeechRecognitionService | null>(null);
  if (!speechRecognitionServiceRef.current) {
    speechRecognitionServiceRef.current = new SpeechRecognitionService();
  }
  const speechRecognitionService = speechRecognitionServiceRef.current;

  // Effect: Immediately start/stop STT when mic is toggled
  React.useEffect(() => {
    if (!speechRecognitionService) return;
    if (isMicEnabled) {
      speechRecognitionService.startRecognition(currentUserId).catch(console.error);
    } else {
      speechRecognitionService.stopRecognition();
      setIsGlobalSpeechActive(false);
      setCurrentTranscript('');
      setUserSpeechStates(prev => {
        const newStates = new Map(prev);
        newStates.set(currentUserId, {
          userId: currentUserId,
          userName: currentUserName,
          isCurrentlySpeaking: false,
          hasPermission: true,
          isTranscribing: false,
          currentTranscript: '',
          speechRecognitionActive: false
        });
        return newStates;
      });
    }
  }, [isMicEnabled, speechRecognitionService, currentUserId, currentUserName]);
  
  // Multi-user chat and speech state with performance optimizations
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [userSpeechStates, setUserSpeechStates] = useState<Map<string, UserSpeechState>>(new Map());
  const [isAIProcessing, setIsAIProcessing] = useState(false);
  const [isAISpeaking, setIsAISpeaking] = useState(false);
  
  // Performance management - limit message history for optimal performance
  const MAX_MESSAGES_IN_MEMORY = 100; // Keep only last 100 messages in UI
  const MESSAGE_CLEANUP_INTERVAL = 60000; // Clean up every minute
  
  // Global speech recognition state - runs continuously
  const [isGlobalSpeechActive, setIsGlobalSpeechActive] = useState(false);
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [speechHasAutoStarted, setSpeechHasAutoStarted] = useState(false);
  const [isRestartingRecognition, setIsRestartingRecognition] = useState(false); // Prevent concurrent restarts
  
  // System voice capture control - with localStorage persistence
  const [captureSystemVoices, setCaptureSystemVoices] = useState(() => {
    const saved = localStorage.getItem('captureSystemVoices');
    return saved ? JSON.parse(saved) : false;
  });
  
  // Multi-language speech recognition
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const [autoDetectLanguage, setAutoDetectLanguage] = useState(false);
  const [detectedLanguage, setDetectedLanguage] = useState<string | null>(null);
  const [languageConfidence, setLanguageConfidence] = useState<number>(0);
  
  // AI speech timing tracking to prevent feedback
  const [lastAISpeechEnd, setLastAISpeechEnd] = useState<number>(0);
  const AI_SPEECH_COOLDOWN = 3000; // 3 seconds cooldown after AI speech ends
  
  // Audio settings state
  const [audioSettings, setAudioSettings] = useState<AudioSettings | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Initialize AI services and conversation logging
  // Instantiate speech recognition service locally

  React.useEffect(() => {
    // Start conversation logging session
    const sessionLogId = sessionId || `session_${Date.now()}`;
    conversationLogger.startSession(sessionLogId, sessionTitle);

    // Initialize global speech recognition for continuous capture
    if (speechRecognitionService.isBrowserSupported()) {
      console.log('🎤 Initializing global speech recognition...');

      // Set up speech recognition handlers with performance optimizations
      speechRecognitionService.setOnResult((result: SpeechToTextResult) => {
        if (result.userId === currentUserId) {
          setCurrentTranscript(result.transcript);

          // INTERRUPT AI WHEN USER STARTS SPEAKING - NO LENGTH CHECKS, IMMEDIATE ACTION
          if (isAISpeaking && result.transcript.length > 0) { // ANY transcript triggers interruption
            console.log('🗣️ INSTANT interruption on ANY speech:', result.transcript);
            textToSpeechService.interrupt();
            setIsAISpeaking(false);

            // Update AI message to show it's no longer speaking
            setChatMessages(prev =>
              prev.map(msg => ({ ...msg, isSpeaking: false }))
            );
          }

          // Non-blocking speech state updates
          requestAnimationFrame(() => {
            setUserSpeechStates(prev => {
              const newStates = new Map(prev);
              newStates.set(currentUserId, {
                userId: currentUserId,
                userName: currentUserName,
                isCurrentlySpeaking: true,
                hasPermission: true,
                isTranscribing: !result.isFinal,
                currentTranscript: result.transcript,
                speechRecognitionActive: true
              });
              return newStates;
            });
          });
          
          // Process final results immediately - ALWAYS process user speech
          if (result.isFinal && result.transcript.trim()) {
            // IMMEDIATE PROCESSING - no filtering, no delays
            const processMessage = async () => {
              console.log('🎤 Processing final user speech immediately:', result.transcript.trim());
              
              const message: ChatMessage = {
                id: `speech_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                userId: currentUserId,
                userName: currentUserName,
                content: result.transcript.trim(),
                type: 'speech',
                timestamp: new Date(),
                confidence: result.confidence || 0.8,
                language: result.detectedLanguage || 'auto-detected'
              };
              
              handleNewChatMessage(message);
              setCurrentTranscript('');
              
              // IMMEDIATELY clear the live capture display after adding message
              setUserSpeechStates(prev => {
                const newStates = new Map(prev);
                newStates.set(currentUserId, {
                  userId: currentUserId,
                  userName: currentUserName,
                  isCurrentlySpeaking: false,
                  hasPermission: true,
                  isTranscribing: false,
                  currentTranscript: '',
                  speechRecognitionActive: true
                });
                return newStates;
              });
              
              console.log('🎤 Live capture cleared after message added');
            };
            
            // Process in next tick to keep speech recognition responsive
            setTimeout(processMessage, 0);
          }
        }
      });
      
      speechRecognitionService.setOnStart((userId: string) => {
        console.log('🎤 Global speech recognition started for:', userId);
        setIsGlobalSpeechActive(true);
      });
      
      // Set up language detection callback
      speechRecognitionService.setOnLanguageDetected((language: string, confidence: number) => {
        console.log(`🌐 Language detected: ${language} (confidence: ${confidence})`);
        setDetectedLanguage(language);
        setLanguageConfidence(confidence);
      });
      
      speechRecognitionService.setOnEnd((userId: string) => {
        console.log('🎤 Global speech recognition ended for:', userId);
        setIsGlobalSpeechActive(false);
        
        // Don't auto-restart if we're stopping for AI speech - AI will handle restart
        if (speechRecognitionService.isStoppingForAI) {
          console.log('🤖 Speech recognition ended for AI speech - skipping auto-restart (AI will restart when done)');
          return;
        }
        
        // Immediate and more aggressive auto-restart for continuous capture
        // Use multiple restart attempts with increasing delays
        const attemptRestart = (attempt: number = 1) => {
          if (attempt > 15) { // Increased from 5 to 15 attempts
            console.error(' Failed to restart speech recognition after 15 attempts - will try again in 10 seconds');
            // Even after max attempts, try again after a longer delay
            setTimeout(() => {
              console.log('🔄 Attempting final restart after cooldown...');
              speechRecognitionService.startRecognition(currentUserId).catch(console.error);
            }, 10000);
            return;
          }
          
          const delay = Math.min(50 * attempt, 500); // Faster attempts: 50ms, 100ms, 150ms, etc., max 500ms
          setTimeout(() => {
            if (speechRecognitionService.isBrowserSupported()) {
              console.log(`🔄 Restart attempt ${attempt} for continuous speech capture...`);
              speechRecognitionService.startRecognition(currentUserId)
                .then(() => {
                  console.log(` Speech recognition restarted successfully on attempt ${attempt}`);
                })
                .catch((error) => {
                  console.warn(`⚠️ Restart attempt ${attempt} failed:`, error);
                  attemptRestart(attempt + 1);
                });
            }
          }, delay);
        };
        
        attemptRestart();
      });
      
      // INSTANT TTS INTERRUPTION - triggered by ANY audio/sound/speech detection
      speechRecognitionService.setOnUserSpeechStart((userId: string) => {
        console.log('� EMERGENCY TTS STOP - User audio detected');
        
        // INSTANT STOP - no delays, no checks, no conditions
        textToSpeechService.interrupt();
        setIsAISpeaking(false);
        
        // Immediate UI updates
        setChatMessages(prev => 
          prev.map(msg => ({ ...msg, isSpeaking: false }))
        );
        
        setUserSpeechStates(prev => {
          const newStates = new Map(prev);
          const aiState = newStates.get('ai-assistant');
          if (aiState) {
            newStates.set('ai-assistant', { ...aiState, isCurrentlySpeaking: false });
          }
          return newStates;
        });
      });
      
      speechRecognitionService.setOnError((error: string) => {
        console.error('Global speech recognition error:', error);
        setIsGlobalSpeechActive(false);
        
        // Enhanced error handling with smart restart logic
        const handleErrorRestart = () => {
          // Don't restart for permission errors
          if (error.includes('not-allowed') || error.includes('permission')) {
            console.error(' Microphone permission denied - cannot restart speech recognition');
            return;
          }
          
          // CRITICAL: Don't restart for "aborted" error - that's intentional when AI starts speaking
          if (error.includes('aborted')) {
            console.log('ℹ️ Speech recognition was intentionally aborted (likely for AI speech) - not restarting');
            return;
          }
          
          // Don't restart for "no-speech" errors - these are normal
          if (error.includes('no-speech')) {
            console.log('ℹ️ No speech detected - this is normal, not restarting');
            return;
          }
          
          // For other errors, attempt restart with progressive delays
          const attemptRestart = (attempt: number = 1) => {
            if (attempt > 3) {
              console.error(' Failed to restart speech recognition after error, max attempts reached');
              return;
            }
            
            const delay = 1000 * attempt; // 1s, 2s, 3s delays
            setTimeout(() => {
              // Check if recognition is already running before attempting restart
              if (!speechRecognitionService.isRecognitionActive()) {
                if (speechRecognitionService.isBrowserSupported()) {
                  console.log(`🔄 Error recovery attempt ${attempt}...`);
                  speechRecognitionService.startRecognition(currentUserId)
                    .then(() => {
                      console.log(` Speech recognition recovered from error on attempt ${attempt}`);
                    })
                    .catch((restartError) => {
                      console.warn(`⚠️ Error recovery attempt ${attempt} failed:`, restartError);
                      attemptRestart(attempt + 1);
                    });
                }
              } else {
                console.log('ℹ️ Recognition already running, skipping restart');
              }
            }, delay);
          };
          
          attemptRestart();
        };
        
        handleErrorRestart();
      });
    }
    
    // Preload TTS voices
    textToSpeechService.preloadVoices();
    
    // Connect TTS service to speech recognition for AI voice awareness
    textToSpeechService.setSpeechRecognitionService(speechRecognitionService);
    
    // Initialize speech recognition with current system voice capture setting
    speechRecognitionService.setCaptureSystemVoices(captureSystemVoices);
    
    // Load saved audio settings
    const loadAudioSettings = () => {
      const savedSettings = localStorage.getItem('audioSettings');
      if (savedSettings) {
        try {
          const parsed = JSON.parse(savedSettings);
          console.log('ConnectAI: Loading saved audio settings:', parsed);
          
          // Restore voice from voiceURI
          if (parsed.voiceURI && !parsed.selectedVoice) {
            const voices = speechSynthesis.getVoices();
            const voice = voices.find(v => v.voiceURI === parsed.voiceURI);
            if (voice) {
              parsed.selectedVoice = voice;
              console.log('ConnectAI: Restored voice:', voice.name);
            }
          }
          
          setAudioSettings(parsed);
          textToSpeechService.setAudioSettings(parsed);
        } catch (error) {
          console.error('ConnectAI: Failed to load audio settings:', error);
          setDefaultAudioSettings();
        }
      } else {
        // No saved settings, set defaults with TTS enabled
        setDefaultAudioSettings();
      }
    };

    // Set default audio settings to ensure TTS works out of the box
    const setDefaultAudioSettings = () => {
      const defaultSettings: AudioSettings = {
        enabled: true, // Enable TTS by default
        rate: 1.0,
        pitch: 1.0,
        volume: 0.8,
        selectedVoice: null,
        useExpressions: true,
        emotionIntensity: 1.2,
        pauseBetweenSentences: 200,
        language: 'en-US',
        autoDetectLanguage: false,
  quality: 'normal'
      };
      
      console.log('ConnectAI: Setting default audio settings (TTS enabled)');
      setAudioSettings(defaultSettings);
      textToSpeechService.setAudioSettings(defaultSettings);
      
      // Save the default settings
      try {
        localStorage.setItem('audioSettings', JSON.stringify(defaultSettings));
      } catch (error) {
        console.error('Failed to save default audio settings:', error);
      }
    };

    // Load immediately
    loadAudioSettings();

    // Also listen for voices to load
    const handleVoicesChanged = () => {
      loadAudioSettings();
    };
    
    speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
    
    // Set up TTS event handlers - NEVER stop STT, keep monitoring for interruptions
    textToSpeechService.setOnSpeechStart((text: string) => {
      setIsAISpeaking(true);
      
      // STT runs COMPLETELY INDEPENDENTLY - no interaction with TTS
      console.log('� AI started speaking - keeping STT active for continuous monitoring');
      
      // NO STT MANAGEMENT - STT is completely separate thread
      
      // Update AI user speech state
      setUserSpeechStates(prev => {
        const newStates = new Map(prev);
        newStates.set('ai-assistant', {
          userId: 'ai-assistant',
          userName: 'AI Assistant',
          isCurrentlySpeaking: true,
          hasPermission: true,
          isTranscribing: false,
          currentTranscript: '',
          speechRecognitionActive: false
        });
        return newStates;
      });
    });
    
    textToSpeechService.setOnSpeechEnd(() => {
      setIsAISpeaking(false);
      setLastAISpeechEnd(Date.now()); // Track when AI speech ended
      
      // STT runs independently - no management needed
      console.log('🔊 AI speech ended - STT continues running independently');
      
      // Update AI user speech state
      setUserSpeechStates(prev => {
        const newStates = new Map(prev);
        const aiState = newStates.get('ai-assistant');
        if (aiState) {
          newStates.set('ai-assistant', { ...aiState, isCurrentlySpeaking: false });
        }
        return newStates;
      });
    });

    // Handle TTS interruption when user starts speaking
    textToSpeechService.setOnUserInterruption(() => {
      console.log('🔊 TTS interrupted by user - STT continues independently');
      setIsAISpeaking(false);
      
      // NO STT MANAGEMENT - it runs independently
      
      // Update AI user speech state
      setUserSpeechStates(prev => {
        const newStates = new Map(prev);
        const aiState = newStates.get('ai-assistant');
        if (aiState) {
          newStates.set('ai-assistant', { ...aiState, isCurrentlySpeaking: false });
        }
        return newStates;
      });
    });

    return () => {
      speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
      textToSpeechService.destroy();
      speechRecognitionService.destroy();
      conversationLogger.stopSession();
    };
  }, []);

  // Auto-start global speech recognition when component mounts
  React.useEffect(() => {
    if (!speechHasAutoStarted && speechRecognitionService.isBrowserSupported()) {
      console.log('🚀 Auto-starting global speech recognition...');
      
      const startGlobalSpeech = async () => {
        try {
          const hasPermission = await speechRecognitionService.requestMicrophonePermission();
          if (hasPermission) {
            await speechRecognitionService.startRecognition(currentUserId);
            setSpeechHasAutoStarted(true);
            console.log(' Global speech recognition started successfully');
          } else {
            console.warn('⚠️ Microphone permission denied - speech recognition disabled');
          }
        } catch (error) {
          console.error(' Failed to start global speech recognition:', error);
        }
      };
      
      // Start with small delay to ensure everything is initialized
      const timer = setTimeout(startGlobalSpeech, 1000);
      return () => clearTimeout(timer);
    }
  }, [speechHasAutoStarted, currentUserId]);

  // Health check system for continuous speech recognition
  React.useEffect(() => {
    if (!speechHasAutoStarted) return;
    
    // AGGRESSIVE health check every 5 seconds - STT must ALWAYS be running (only if mic is enabled)
    const healthCheckInterval = setInterval(() => {
      if (
        isMicEnabled &&
        !isGlobalSpeechActive &&
        !isRestartingRecognition &&
        speechRecognitionService.isBrowserSupported() &&
        !speechRecognitionService.isStoppingForAI
      ) {
        console.log('� URGENT: STT is down - immediate restart required');
        setIsRestartingRecognition(true);
        speechRecognitionService.startRecognition(currentUserId)
          .then(() => {
            console.log(' URGENT restart: STT restored successfully');
            setIsGlobalSpeechActive(true);
            setIsRestartingRecognition(false);
          })
          .catch((error) => {
            console.warn('⚠️ URGENT restart failed:', error);
            // Immediate retry for critical STT functionality
            setTimeout(() => {
              speechRecognitionService.startRecognition(currentUserId)
                .then(() => {
                  console.log(' URGENT retry: STT restored');
                  setIsGlobalSpeechActive(true);
                  setIsRestartingRecognition(false);
                })
                .catch((retryError) => {
                  console.error(' CRITICAL: STT restart failed completely:', retryError);
                  setIsRestartingRecognition(false);
                });
            }, 500); // Immediate retry
          });
      } else if (isGlobalSpeechActive) {
        console.log('💚 STT active and monitoring');
      } else if (isRestartingRecognition) {
        console.log('🔄 STT restart in progress...');
      } else if (speechRecognitionService.isStoppingForAI) {
        console.log('🤖 STT paused for AI speech - will auto-restart when AI finishes');
      }
    }, 5000); // AGGRESSIVE: Check every 5 seconds
    
    return () => clearInterval(healthCheckInterval);
  }, [speechHasAutoStarted, isGlobalSpeechActive, isRestartingRecognition, isMicEnabled, currentUserId]);

  // Memory management and performance optimization
  React.useEffect(() => {
    const cleanupInterval = setInterval(() => {
      setChatMessages(prev => {
        if (prev.length > MAX_MESSAGES_IN_MEMORY) {
          console.log(`🧹 Memory cleanup: Trimming message history from ${prev.length} to ${MAX_MESSAGES_IN_MEMORY} messages`);
          // Keep only the most recent messages in UI, but all are still logged to conversationLogger
          return prev.slice(-MAX_MESSAGES_IN_MEMORY);
        }
        return prev;
      });
      
      // Force garbage collection hint for browsers that support it
      if ('gc' in window && typeof window.gc === 'function') {
        try {
          window.gc();
          console.log('🧹 Manual garbage collection triggered');
        } catch (e) {
          // Silently ignore if not available
        }
      }
    }, MESSAGE_CLEANUP_INTERVAL);
    
    return () => clearInterval(cleanupInterval);
  }, []);

  // Handle AI response generation
  const generateAIResponse = useCallback(async (messages: ChatMessage[]) => {
    if (isAIProcessing || !llmService.shouldRespond(messages, currentUserId)) {
      return;
    }

    setIsAIProcessing(true);

    try {
      const response = await llmService.generateResponse(messages, currentUserId);
      
      // Detect emotion for expressive speech
      const emotion = textToSpeechService.detectEmotionFromText(response.response);
      
      // Create AI message
      const aiMessage: ChatMessage = {
        id: `ai_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId: 'ai-assistant',
        userName: 'AI Assistant',
        content: response.response,
        type: 'ai',
        timestamp: new Date(),
        confidence: response.confidence,
        emotion: emotion,
        isSpeaking: false
      };

      // Add AI message to chat
      setChatMessages(prev => [...prev, aiMessage]);

      // Mark message as speaking and speak with expression
      if (textToSpeechService.isBrowserSupported()) {
        console.log('AI Response - Detected emotion:', emotion);
        console.log('AI Response - Text:', response.response);
        console.log('AI Response - Audio settings enabled:', audioSettings?.enabled !== false);
        
        // Update message to show it's speaking
        setChatMessages(prev => 
          prev.map(msg => 
            msg.id === aiMessage.id 
              ? { ...msg, isSpeaking: true }
              : { ...msg, isSpeaking: false } // Only one message can be speaking at a time
          )
        );
        
        // Use safe expressive speech for AI responses (won't break conversation flow)
        try {
          await textToSpeechService.speakSafely(response.response, emotion);
          console.log(' AI speech completed successfully');
        } catch (speechError) {
          // This should never happen with speakSafely, but just in case
          console.warn('Safe speech still failed:', speechError);
        } finally {
          // Mark message as no longer speaking
          setChatMessages(prev => 
            prev.map(msg => 
              msg.id === aiMessage.id 
                ? { ...msg, isSpeaking: false }
                : msg
            )
          );
        }
      } else {
        console.warn('TTS not supported in this browser');
      }
    } catch (error) {
      console.error('AI response generation failed:', error);
      
      // Add fallback response so conversation doesn't stop
      const fallbackMessage: ChatMessage = {
        id: `ai_fallback_${Date.now()}`,
        userId: 'ai-assistant',
        userName: 'AI Assistant',
        content: "I'm having trouble processing your request right now, but I'm still listening. Please continue the conversation.",
        type: 'ai',
        timestamp: new Date(),
        confidence: 0.5,
        emotion: 'calm',
        isSpeaking: false
      };
      
      setChatMessages(prev => [...prev, fallbackMessage]);
      
      // Try to speak the fallback message safely
      try {
        if (textToSpeechService.isBrowserSupported()) {
          await textToSpeechService.speakSafely(fallbackMessage.content, 'calm');
        }
      } catch (fallbackSpeechError) {
        // Should never happen with speakSafely, but log just in case
        console.warn('Fallback safe speech failed:', fallbackSpeechError);
      }
    } finally {
      setIsAIProcessing(false);
    }
  }, [isAIProcessing, currentUserId]);

  // Handle adding new chat messages with conversation logging and async processing
  const handleNewChatMessage = useCallback((message: ChatMessage) => {
    // Async logging to prevent blocking UI
    Promise.resolve().then(() => {
      conversationLogger.logEntry(
        message.userId,
        message.userName,
        message.content,
        message.type,
        message.confidence,
        message.emotion
      );
    }).catch(error => {
      console.warn('Conversation logging failed:', error);
    });
    
    setChatMessages(prev => {
      const newMessages = [...prev, message];
      
      // Parallel AI response generation - don't block message display
      if (isAIAssistanceEnabled && message.type !== 'ai' && message.type !== 'system') {
        // Use setTimeout for non-blocking AI response generation
        setTimeout(() => {
          // Use requestIdleCallback if available for better performance
          if ('requestIdleCallback' in window) {
            requestIdleCallback(() => generateAIResponse(newMessages));
          } else {
            generateAIResponse(newMessages);
          }
        }, 100); // Small delay to ensure UI updates first
      }
      
      return newMessages;
    });
  }, [generateAIResponse, isAIAssistanceEnabled]);

  // Handle speech state changes for users
  const handleSpeechStateChange = useCallback((userId: string, state: Partial<UserSpeechState>) => {
    setUserSpeechStates(prev => {
      const newStates = new Map(prev);
      const currentState = newStates.get(userId) || {
        userId,
        userName: userId === currentUserId ? currentUserName : `User ${userId}`,
        isCurrentlySpeaking: false,
        hasPermission: false,
        isTranscribing: false,
        currentTranscript: '',
        speechRecognitionActive: false
      };
      
      newStates.set(userId, { ...currentState, ...state });
      return newStates;
    });
  }, [currentUserId, currentUserName]);

  // Handle language changes
  const handleLanguageChange = useCallback((languageCode: string) => {
    console.log(`🌐 Changing speech recognition language to: ${languageCode}`);
    setSelectedLanguage(languageCode);
    speechRecognitionService.setLanguage(languageCode);
    
    // Save language preference
    localStorage.setItem('speechRecognitionLanguage', languageCode);
  }, []);

  // Handle auto-detect language toggle
  const handleAutoDetectToggle = useCallback((enabled: boolean) => {
    console.log(`🌐 Auto language detection: ${enabled ? 'enabled' : 'disabled'}`);
    setAutoDetectLanguage(enabled);
    speechRecognitionService.setAutoDetectLanguage(enabled);
    
    if (enabled) {
      setDetectedLanguage(null);
      setLanguageConfidence(0);
    }
    
    // Save auto-detect preference
    localStorage.setItem('speechRecognitionAutoDetect', enabled.toString());
  }, []);

  // Load saved language preferences
  React.useEffect(() => {
    const savedLanguage = localStorage.getItem('speechRecognitionLanguage');
    const savedAutoDetect = localStorage.getItem('speechRecognitionAutoDetect');
    
    if (savedLanguage) {
      setSelectedLanguage(savedLanguage);
      speechRecognitionService.setLanguage(savedLanguage);
    }
    
    if (savedAutoDetect) {
      const autoDetectEnabled = savedAutoDetect === 'true';
      setAutoDetectLanguage(autoDetectEnabled);
      speechRecognitionService.setAutoDetectLanguage(autoDetectEnabled);
    }
  }, []);

  // Handle speech detection from user cards
  const handleSpeechDetected = useCallback((text: string, userId: string, userName: string) => {
    const message: ChatMessage = {
      id: `speech_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      userName,
      content: text.trim(),
      type: 'speech',
      timestamp: new Date(),
      confidence: 0.8 // Default confidence for speech messages
    };
    
    handleNewChatMessage(message);
  }, [handleNewChatMessage]);

  // Handle mobile responsiveness
  React.useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      
      // Don't auto-close function window on mobile anymore
      // Let user control it via mobile drawer
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleFeatureClick = useCallback((feature: FeatureType) => {
    // Handle camera and mic toggles
    if (feature === 'camera') {
      const newVideoState = !isVideoEnabled;
      console.log('Camera toggle:', isVideoEnabled, '->', newVideoState);
      setIsVideoEnabled(newVideoState);
      return;
    }
    
    if (feature === 'mic') {
      const newMicState = !isMicEnabled;
      console.log('Mic toggle:', isMicEnabled, '->', newMicState);
      setIsMicEnabled(newMicState);
      return;
    }
    
    if (feature === activeFeature && isFunctionWindowOpen) {
      // Close if same feature is clicked
      setIsFunctionWindowOpen(false);
      setActiveFeature(null);
    } else {
      // Open with new feature
      setActiveFeature(feature);
      setIsFunctionWindowOpen(true);
    }
    
    // On mobile, close drawer when feature is selected (but keep function window open)
    if (isMobile) {
      setIsMobileDrawerOpen(false);
    }
  }, [activeFeature, isFunctionWindowOpen, isMobile, isVideoEnabled, isMicEnabled]);

  const handleCloseFunctionWindow = useCallback(() => {
    setIsFunctionWindowOpen(false);
    setActiveFeature(null);
  }, []);

  const handleMobileMenuClick = useCallback(() => {
    setIsMobileDrawerOpen(true);
  }, []);

  const handleMobileDrawerClose = useCallback(() => {
    setIsMobileDrawerOpen(false);
  }, []);

  const handleAudioSettingsUpdate = useCallback((settings: AudioSettings) => {
    console.log('🔊 ConnectAI: Received audio settings update:', settings);
    console.log('🔊 Selected voice:', settings.selectedVoice?.name || 'None');
    console.log('🔊 Voice URI:', settings.selectedVoice?.voiceURI || 'None');
    
    setAudioSettings(settings);
    textToSpeechService.setAudioSettings(settings);
    
    // Force TTS service to refresh configuration
    textToSpeechService.clearCachedSettings();
    
    // Save audio settings to localStorage for persistence across refreshes
    try {
      const settingsToSave = {
        ...settings,
        // Save voiceURI instead of full voice object for persistence
        voiceURI: settings.selectedVoice?.voiceURI || null,
        selectedVoice: undefined // Remove the voice object since it can't be serialized
      };
      localStorage.setItem('audioSettings', JSON.stringify(settingsToSave));
      console.log(' Audio settings saved to localStorage:', settingsToSave);
      
      // Test voice immediately to confirm settings are applied
      if (settings.enabled && settings.selectedVoice) {
        console.log('🔊 Testing new voice settings...');
        textToSpeechService.testVoice('Voice settings updated successfully').catch(error => {
          console.warn('Voice test failed:', error);
        });
      }
    } catch (error) {
      console.error(' Failed to save audio settings:', error);
    }
  }, []);

  // Handle system voice capture change with persistence
  const handleCaptureSystemVoicesChange = useCallback((enabled: boolean) => {
    setCaptureSystemVoices(enabled);
    localStorage.setItem('captureSystemVoices', JSON.stringify(enabled));
    console.log(`💾 System voice capture ${enabled ? 'enabled' : 'disabled'} and saved to localStorage`);
    
    // Update speech recognition service with the new setting
    speechRecognitionService.setCaptureSystemVoices(enabled);
    
    // Immediate effect: If disabling system capture and AI is speaking, stop recognition
    if (!enabled && isAISpeaking && isGlobalSpeechActive) {
      console.log('🔇 Immediately stopping speech recognition (system capture disabled while AI speaking)');
      speechRecognitionService.stopRecognition();
    }
    // If enabling system capture and AI is not speaking, resume recognition
    else if (enabled && !isAISpeaking && !isGlobalSpeechActive && speechHasAutoStarted) {
      console.log('🎤 Immediately resuming speech recognition (system capture enabled)');
      speechRecognitionService.startRecognition(currentUserId).catch(console.error);
    }
  }, [isAISpeaking, isGlobalSpeechActive, speechHasAutoStarted, currentUserId]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!isFunctionWindowOpen) return;
    setIsResizing(true);
    e.preventDefault();
    e.stopPropagation();
  }, [isFunctionWindowOpen]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isResizing || !containerRef.current) return;

    // Cancel previous animation frame
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    // Use requestAnimationFrame for smooth 60fps updates
    animationFrameRef.current = requestAnimationFrame(() => {
      if (!containerRef.current) return;
      
      const container = containerRef.current;
      const containerRect = container.getBoundingClientRect();
      const newWidthPercentage = ((e.clientX - containerRect.left) / containerRect.width) * 100;

      // Constrain between 25% and 85% for better usability
      const constrainedWidth = Math.max(25, Math.min(85, newWidthPercentage));
      setMainWindowWidth(constrainedWidth);
    });
  }, [isResizing]);

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isResizing, handleMouseMove, handleMouseUp]);

  return (
    <div className="connect-ai-container" ref={containerRef}>
      {/* Top Bar */}
      <div className="connect-ai-topbar">
        <TopBar 
          onFeatureClick={handleFeatureClick}
          activeFeature={activeFeature}
          onMobileMenuClick={handleMobileMenuClick}
          isVideoEnabled={isVideoEnabled}
          isMicEnabled={isMicEnabled}
          isGlobalSpeechActive={isGlobalSpeechActive}
          currentTranscript={currentTranscript}
        />
      </div>

      {/* Main Content Area */}
      <div className={`connect-ai-content ${isMobile ? 'mobile-layout' : ''}`}>
        {/* Main Window */}
        <div 
          className="connect-ai-main-window"
          style={{ 
            width: isFunctionWindowOpen && !isMobile ? `${mainWindowWidth}%` : '100%',
            willChange: isResizing ? 'width' : 'auto'
          }}
        >
          <MainWindow 
            currentUserId={currentUserId}
            currentUserName={currentUserName}
            currentUserVideoEnabled={isVideoEnabled}
            currentUserMicEnabled={isMicEnabled}
            userSpeechStates={userSpeechStates}
            onSpeechStateChange={handleSpeechStateChange}
            onSpeechDetected={handleSpeechDetected}
          />
        </div>

        {/* Resizer Handle - Only show when function window is open and not mobile */}
        {isFunctionWindowOpen && !isMobile && (
          <div 
            className={`connect-ai-resizer ${isResizing ? 'resizing' : ''}`}
            onMouseDown={handleMouseDown}
          >
            <div className="resizer-line"></div>
            <div className="resizer-handle">
              <div className="handle-dot"></div>
              <div className="handle-dot"></div>
              <div className="handle-dot"></div>
            </div>
          </div>
        )}

        {/* Function Window - Desktop layout or mobile overlay */}
        {isFunctionWindowOpen && (
          <div 
            className={`connect-ai-function-window ${isMobile ? 'mobile-overlay' : ''}`}
            style={{ 
              width: isMobile ? '100%' : `${100 - mainWindowWidth}%`,
              willChange: isResizing ? 'width' : 'auto'
            }}
            data-mobile={isMobile}
            data-open={isFunctionWindowOpen}
          >
            <FunctionWindow 
              activeFeature={activeFeature}
              onClose={handleCloseFunctionWindow}
              chatMessages={chatMessages}
              onSendMessage={handleNewChatMessage}
              currentUserId={currentUserId}
              currentUserName={currentUserName}
              userSpeechStates={userSpeechStates}
              onSpeechStateChange={handleSpeechStateChange}
              onAudioSettingsUpdate={handleAudioSettingsUpdate}
              sessionMode={mode}
              isAIAssistanceEnabled={isAIAssistanceEnabled}
              globalSpeechActive={isGlobalSpeechActive}
              currentTranscript={currentTranscript}
              captureSystemVoices={captureSystemVoices}
              onCaptureSystemVoicesChange={handleCaptureSystemVoicesChange}
              // Removed selectedLanguage, autoDetectLanguage, detectedLanguage, languageConfidence, onLanguageChange, onAutoDetectChange (not in FunctionWindowProps)
              isMicEnabled={isMicEnabled}
            />
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={handleMobileDrawerClose}
        onFeatureClick={handleFeatureClick}
        activeFeature={activeFeature}
      />
    </div>
  );
};

export default ConnectAI;