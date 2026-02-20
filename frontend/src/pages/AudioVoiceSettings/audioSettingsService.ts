// Audio Settings Service
// Created: 2025-12-07
// Purpose: Manage audio/voice settings in localStorage

export interface AudioSettings {
  voiceURI: string;
  pitch: number;
  rate: number;
  volume: number;
}

const STORAGE_KEY = 'audioSettings';

// Default Indian English voice settings
const DEFAULT_SETTINGS: AudioSettings = {
  voiceURI: 'Microsoft Heera - English (India)',
  pitch: 1.0,
  rate: 1.0,
  volume: 0.8
};

/**
 * Get audio settings from localStorage or return defaults
 */
export const getAudioSettings = (): AudioSettings => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading audio settings:', error);
  }

  // Try to find Indian voice if default not available
  const voices = window.speechSynthesis.getVoices();
  const indianVoice = voices.find(v => 
    v.lang.includes('en-IN') || 
    v.name.includes('India') ||
    v.name.includes('Heera') ||
    v.name.includes('Ravi')
  );

  if (indianVoice) {
    return {
      ...DEFAULT_SETTINGS,
      voiceURI: indianVoice.voiceURI
    };
  }

  // Fallback to first English voice
  const englishVoice = voices.find(v => v.lang.startsWith('en'));
  if (englishVoice) {
    return {
      ...DEFAULT_SETTINGS,
      voiceURI: englishVoice.voiceURI
    };
  }

  return DEFAULT_SETTINGS;
};

/**
 * Save audio settings to localStorage
 */
export const saveAudioSettings = (settings: AudioSettings): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    console.log('Audio settings saved:', settings);
  } catch (error) {
    console.error('Error saving audio settings:', error);
  }
};

/**
 * Get the actual SpeechSynthesisVoice object from settings
 */
export const getVoiceFromSettings = (settings: AudioSettings): SpeechSynthesisVoice | null => {
  const voices = window.speechSynthesis.getVoices();
  return voices.find(v => v.voiceURI === settings.voiceURI) || voices[0] || null;
};

/**
 * Test voice with sample text
 */
export const testVoice = (settings: AudioSettings, customText?: string): Promise<void> => {
  return new Promise((resolve) => {
    const defaultText = 'Hello! This is a test of the selected voice. Current affairs will be read using these settings.';
    const utterance = new SpeechSynthesisUtterance(customText || defaultText);

    const voice = getVoiceFromSettings(settings);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.pitch = settings.pitch;
    utterance.rate = settings.rate;
    utterance.volume = settings.volume;

    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  });
};

/**
 * Apply settings to a SpeechSynthesisUtterance
 */
export const applySettingsToUtterance = (
  utterance: SpeechSynthesisUtterance,
  settings?: AudioSettings
): void => {
  const currentSettings = settings || getAudioSettings();
  const voice = getVoiceFromSettings(currentSettings);
  
  if (voice) {
    utterance.voice = voice;
  }
  
  utterance.pitch = currentSettings.pitch;
  utterance.rate = currentSettings.rate;
  utterance.volume = currentSettings.volume;
};
