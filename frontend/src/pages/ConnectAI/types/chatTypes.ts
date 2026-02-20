/**
 * Core types for multi-user chat system with speech integration
 * Supports text, speech-to-text, AI responses, and system messages
 * 
 * MOVED TO CONNECTAI: This file is now part of ConnectAI module structure
 * Location: client/pages/ConnectAI/types/chatTypes.ts
 */

export type MessageType = 'text' | 'speech' | 'ai' | 'system';

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  content: string;
  type: MessageType;
  timestamp: Date;
  isTranscribing?: boolean; // For live speech transcription
  confidence?: number; // Speech recognition confidence (0-1)
  language?: string; // Detected/selected language
  emotion?: 'happy' | 'excited' | 'calm' | 'professional' | 'friendly'; // AI emotion
  isSpeaking?: boolean; // Whether AI is currently speaking this message
}

export interface UserSpeechState {
  userId: string;
  userName: string;
  isCurrentlySpeaking: boolean;
  hasPermission: boolean;
  isTranscribing: boolean;
  currentTranscript: string;
  speechRecognitionActive: boolean;
  lastSpeechTime?: Date;
}

export interface AIParticipant {
  id: string;
  name: string;
  avatar?: string;
  isSpeaking: boolean;
  isProcessing: boolean;
  voice?: SpeechSynthesisVoice;
  status: 'active' | 'processing' | 'idle' | 'error';
}

export interface SpeechRecognitionConfig {
  continuous: boolean;
  interimResults: boolean;
  language: string;
  maxAlternatives: number;
}

export interface ConversationContext {
  messages: ChatMessage[];
  activeParticipants: string[];
  aiEnabled: boolean;
  lastAIResponse?: Date;
  conversationMode: 'meeting' | 'interview' | 'casual';
}

export interface SpeechToTextResult {
  transcript: string;
  isFinal: boolean;
  confidence: number;
  userId: string;
  timestamp: Date;
  detectedLanguage?: string; // Auto-detected language code
}

export interface TextToSpeechConfig {
  voice?: SpeechSynthesisVoice;
  rate: number;
  pitch: number;
  volume: number;
}

// Event types for real-time communication
export interface ChatEvent {
  type: 'message' | 'speech_start' | 'speech_end' | 'user_typing' | 'ai_processing';
  userId: string;
  data: any;
  timestamp: Date;
}

// Message formatting utilities
export interface MessageFormat {
  showAvatar: boolean;
  showTimestamp: boolean;
  showSpeechIndicator: boolean;
  showConfidence: boolean;
}

export interface VoiceActivityDetection {
  isActive: boolean;
  volume: number;
  threshold: number;
  lastActivityTime?: Date;
}