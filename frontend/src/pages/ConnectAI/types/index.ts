/**
 * ConnectAI Types Index
 * 
 * Centralized exports for all ConnectAI types
 * This provides clean imports for chat, audio, and other ConnectAI types
 */

// Chat Types
export type { 
  MessageType,
  ChatMessage,
  UserSpeechState,
  AIParticipant,
  SpeechRecognitionConfig,
  ConversationContext,
  SpeechToTextResult,
  TextToSpeechConfig,
  ChatEvent,
  MessageFormat,
  VoiceActivityDetection
} from './chatTypes';

// Audio Settings Types
export type {
  VoiceOption,
  AudioSettings,
  AudioSettingsProps,
  VoiceTestOptions
} from './audioSettingsTypes';

// Audio Settings Constants
export {
  DEFAULT_AUDIO_SETTINGS,
  VOICE_TEST_PHRASES,
  LANGUAGE_MAPPINGS
} from './audioSettingsTypes';