/**
 * ConnectAI Services Index
 * 
 * Centralized exports for all ConnectAI services
 * This provides clean imports for speech, AI, and other ConnectAI services
 */

// Speech Services
export { 
  SpeechRecognitionService, 
  speechRecognitionService 
} from './speech/speechRecognitionService';

export { 
  TextToSpeechService, 
  textToSpeechService 
} from './speech/textToSpeechService';

// AI Services
export { 
  LLMService, 
  llmService,
  type LLMResponse 
} from './ai/llmService';

// Re-export commonly used types
export type { SpeechToTextResult, SpeechRecognitionConfig, TextToSpeechConfig } from '../types/chatTypes';
export type { AudioSettings } from '../types/audioSettingsTypes';