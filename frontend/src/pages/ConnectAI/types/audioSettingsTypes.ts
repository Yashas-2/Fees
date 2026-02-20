/**
 * TypeScript interfaces for Audio Settings
 * 
 * MOVED TO CONNECTAI: This file is now part of ConnectAI module structure
 * Location: client/pages/ConnectAI/types/audioSettingsTypes.ts
 */

export interface VoiceOption {
  voice: SpeechSynthesisVoice;
  name: string;
  lang: string;
  gender?: 'male' | 'female' | 'unknown';
  isDefault?: boolean;
  isLocal?: boolean;
}

export interface AudioSettings {
  // Voice Configuration
  selectedVoice?: SpeechSynthesisVoice;
  voiceURI?: string;
  voiceName?: string;
  
  // Speech Parameters
  pitch: number;        // 0.1 to 2.0 (default: 1.0)
  rate: number;         // 0.1 to 10.0 (default: 1.0) 
  volume: number;       // 0.0 to 1.0 (default: 1.0)
  
  // Language Settings
  language: string;     // Language code (e.g., 'en-US')
  autoDetectLanguage: boolean;
  
  // Quality Settings
  quality: 'low' | 'normal' | 'high';
  
  // Additional Options
  pauseBetweenSentences: number; // milliseconds
  enabled: boolean;
  
  // Voice Expression Options
  useExpressions: boolean; // Enable voice expressions and emotions
  emotionIntensity: number; // 0.1 to 2.0 (how strong emotions are applied)
}

export interface AudioSettingsProps {
  settings: AudioSettings;
  onSettingsChange: (settings: Partial<AudioSettings>) => void;
  onTestVoice?: (text?: string) => void;
  onReset?: () => void;
}

export interface VoiceTestOptions {
  text: string;
  voice?: SpeechSynthesisVoice;
  pitch?: number;
  rate?: number;
  volume?: number;
}

// Default audio settings
export const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
  pitch: 1.0,
  rate: 1.0,
  volume: 0.8,
  language: 'en-US',
  autoDetectLanguage: true,
  quality: 'normal',
  pauseBetweenSentences: 300,
  enabled: true,
  useExpressions: true,
  emotionIntensity: 1.2
};

// Common voice test phrases
export const VOICE_TEST_PHRASES = [
  "Hello! Great to meet you. What would you like to discuss?",
  "This is a test of the text-to-speech voice settings.",
  "How does this voice sound to you?",
  "The quick brown fox jumps over the lazy dog.",
  "Welcome to the AI interaction platform."
];

// Language detection mappings
export const LANGUAGE_MAPPINGS: Record<string, string> = {
  'en': 'en-US',
  'en-US': 'English (United States)',
  'en-GB': 'English (United Kingdom)', 
  'en-AU': 'English (Australia)',
  'en-CA': 'English (Canada)',
  'es': 'es-ES',
  'es-ES': 'Spanish (Spain)',
  'es-MX': 'Spanish (Mexico)',
  'fr': 'fr-FR', 
  'fr-FR': 'French (France)',
  'fr-CA': 'French (Canada)',
  'de': 'de-DE',
  'de-DE': 'German (Germany)',
  'it': 'it-IT',
  'it-IT': 'Italian (Italy)',
  'pt': 'pt-BR',
  'pt-BR': 'Portuguese (Brazil)',
  'pt-PT': 'Portuguese (Portugal)',
  'ja': 'ja-JP',
  'ja-JP': 'Japanese (Japan)',
  'ko': 'ko-KR',
  'ko-KR': 'Korean (South Korea)',
  'zh': 'zh-CN',
  'zh-CN': 'Chinese (Simplified)',
  'zh-TW': 'Chinese (Traditional)',
  'hi': 'hi-IN',
  'hi-IN': 'Hindi (India)',
  'ar': 'ar-SA',
  'ar-SA': 'Arabic (Saudi Arabia)',
  'ru': 'ru-RU',
  'ru-RU': 'Russian (Russia)'
};