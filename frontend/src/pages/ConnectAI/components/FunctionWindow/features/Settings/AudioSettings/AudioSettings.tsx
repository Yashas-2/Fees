import React, { useState, useEffect, useCallback } from 'react';
import { 
  type AudioSettings as AudioSettingsType, 
  VoiceOption, 
  AudioSettingsProps, 
  DEFAULT_AUDIO_SETTINGS, 
  VOICE_TEST_PHRASES, 
  LANGUAGE_MAPPINGS 
} from '../../../../../types/audioSettingsTypes';
import { textToSpeechService } from '../../../../../services/speech/textToSpeechService';
import styles from './AudioSettings.module.css';

const AudioSettings: React.FC<AudioSettingsProps> = ({
  settings,
  onSettingsChange,
  onTestVoice,
  onReset
}) => {
  const [availableVoices, setAvailableVoices] = useState<VoiceOption[]>([]);
  const [isLoadingVoices, setIsLoadingVoices] = useState(true);
  const [isTesting, setIsTesting] = useState(false);
  const [detectedLanguage, setDetectedLanguage] = useState<string>('English');

  // Load available voices on component mount
  useEffect(() => {
    const loadVoices = () => {
      const voices = speechSynthesis.getVoices();
      if (voices.length > 0) {
        const voiceOptions: VoiceOption[] = voices.map(voice => ({
          voice,
          name: voice.name,
          lang: voice.lang,
          gender: detectGender(voice.name),
          isDefault: voice.default,
          isLocal: voice.localService
        }));

        // Sort voices: local first, then by language, then by name
        voiceOptions.sort((a, b) => {
          if (a.isLocal !== b.isLocal) return a.isLocal ? -1 : 1;
          if (a.lang !== b.lang) return a.lang.localeCompare(b.lang);
          return a.name.localeCompare(b.name);
        });

        setAvailableVoices(voiceOptions);
        setIsLoadingVoices(false);

        // Auto-select default voice if none selected
        if (!settings.selectedVoice && voiceOptions.length > 0) {
          const defaultVoice = voiceOptions.find(v => v.isDefault) || voiceOptions[0];
          onSettingsChange({ 
            selectedVoice: defaultVoice.voice,
            voiceURI: defaultVoice.voice.voiceURI,
            voiceName: defaultVoice.voice.name,
            language: defaultVoice.voice.lang
          });
        }
      }
    };

    // Load voices immediately if available
    loadVoices();

    // Also listen for voiceschanged event (some browsers load voices asynchronously)
    const handleVoicesChanged = () => loadVoices();
    speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);

    return () => {
      speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
    };
  }, [settings.selectedVoice, onSettingsChange]);

  // Detect language from settings
  useEffect(() => {
    if (settings.language) {
      const languageName = LANGUAGE_MAPPINGS[settings.language] || settings.language;
      setDetectedLanguage(languageName);
    }
  }, [settings.language]);

  // Helper function to detect gender from voice name (heuristic)
  const detectGender = (voiceName: string): 'male' | 'female' | 'unknown' => {
    const name = voiceName.toLowerCase();
    if (name.includes('female') || name.includes('woman') || name.includes('girl')) return 'female';
    if (name.includes('male') || name.includes('man') || name.includes('boy')) return 'male';
    
    // Common female voice names
    const femaleNames = ['samantha', 'susan', 'victoria', 'karen', 'anna', 'maria', 'julie', 'claire'];
    const maleNames = ['alex', 'tom', 'daniel', 'david', 'mark', 'paul', 'fred', 'richard'];
    
    if (femaleNames.some(n => name.includes(n))) return 'female';
    if (maleNames.some(n => name.includes(n))) return 'male';
    
    return 'unknown';
  };

  // Voice selection handler
  const handleVoiceChange = (voiceURI: string) => {
    const selectedVoiceOption = availableVoices.find(v => v.voice.voiceURI === voiceURI);
    if (selectedVoiceOption) {
      console.log('AudioSettings: Selecting voice:', selectedVoiceOption.voice.name);
      const newSettings = {
        selectedVoice: selectedVoiceOption.voice,
        voiceURI: selectedVoiceOption.voice.voiceURI,
        voiceName: selectedVoiceOption.voice.name,
        language: selectedVoiceOption.voice.lang
      };
      console.log('AudioSettings: New settings:', newSettings);
      onSettingsChange(newSettings);
    }
  };

  // Pitch change handler
  const handlePitchChange = (pitch: number) => {
    onSettingsChange({ pitch });
  };

  // Rate/Speed change handler  
  const handleRateChange = (rate: number) => {
    onSettingsChange({ rate });
  };

  // Volume change handler
  const handleVolumeChange = (volume: number) => {
    onSettingsChange({ volume });
  };

  // Test voice functionality
  const handleTestVoice = async () => {
    if (isTesting || !settings.selectedVoice) return;

    setIsTesting(true);
    try {
      const testText = VOICE_TEST_PHRASES[0]; // Use first test phrase
      
      // Cancel any ongoing speech
      speechSynthesis.cancel();
      
      // Create utterance with current settings
      const utterance = new SpeechSynthesisUtterance(testText);
      utterance.voice = settings.selectedVoice;
      utterance.pitch = settings.pitch;
      utterance.rate = settings.rate;
      utterance.volume = settings.volume;
      
      // Handle utterance events
      utterance.onend = () => {
        setIsTesting(false);
      };
      
      utterance.onerror = () => {
        setIsTesting(false);
      };
      
      // Speak the test phrase
      speechSynthesis.speak(utterance);
      
      // Call external test handler if provided
      if (onTestVoice) {
        onTestVoice(testText);
      }
    } catch (error) {
      console.error('Voice test failed:', error);
      setIsTesting(false);
    }
  };

  // Reset to defaults
  const handleReset = () => {
    onSettingsChange(DEFAULT_AUDIO_SETTINGS);
    if (onReset) {
      onReset();
    }
  };

  // Format voice name for display
  const formatVoiceName = (voice: VoiceOption): string => {
    const genderIcon = voice.gender === 'female' ? '♀' : voice.gender === 'male' ? '♂' : '';
    const localIcon = voice.isLocal ? '💻' : '☁️';
    return `${genderIcon} ${voice.name} (${voice.lang}) ${localIcon}`;
  };

  // Get available voice count
  const voiceCount = availableVoices.length;

  return (
    <div className={styles.audioSettings}>
      <div className={styles.header}>
        <h3 className={styles.title}>Audio Voice Settings</h3>
        <div className={styles.voiceCount}>
          {voiceCount} voices available
        </div>
      </div>

      {/* Auto-detect Language */}
      <div className={styles.settingGroup}>
        <div className={styles.settingRow}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={settings.autoDetectLanguage}
              onChange={(e) => onSettingsChange({ autoDetectLanguage: e.target.checked })}
              className={styles.checkbox}
            />
            <span className={styles.checkmark}>✓</span>
            Auto-detect Language
          </label>
        </div>
        {settings.autoDetectLanguage && (
          <div className={styles.detectedLanguage}>
            Detected: <strong>{detectedLanguage}</strong>
          </div>
        )}
      </div>

      {/* Voice Selection */}
      <div className={styles.settingGroup}>
        <label className={styles.label}>Voice</label>
        {isLoadingVoices ? (
          <div className={styles.loading}>Loading voices...</div>
        ) : (
          <select
            value={settings.voiceURI || ''}
            onChange={(e) => handleVoiceChange(e.target.value)}
            className={styles.voiceSelect}
          >
            <option value="">Select a voice...</option>
            {availableVoices.map((voiceOption) => (
              <option 
                key={voiceOption.voice.voiceURI} 
                value={voiceOption.voice.voiceURI}
              >
                {formatVoiceName(voiceOption)}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Pitch Control */}
      <div className={styles.settingGroup}>
        <label className={styles.label}>
          Pitch: {settings.pitch.toFixed(1)}
        </label>
        <div className={styles.sliderContainer}>
          <input
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={settings.pitch}
            onChange={(e) => handlePitchChange(parseFloat(e.target.value))}
            className={styles.slider}
          />
          <div className={styles.sliderLabels}>
            <span>0.5</span>
            <span>1.0</span>
            <span>2.0</span>
          </div>
        </div>
      </div>

      {/* Speed Control */}
      <div className={styles.settingGroup}>
        <label className={styles.label}>
          Speed: {settings.rate.toFixed(1)}x
        </label>
        <div className={styles.sliderContainer}>
          <input
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={settings.rate}
            onChange={(e) => handleRateChange(parseFloat(e.target.value))}
            className={styles.slider}
          />
          <div className={styles.sliderLabels}>
            <span>0.5x</span>
            <span>1.0x</span>
            <span>2.0x</span>
          </div>
        </div>
      </div>

      {/* Volume Control */}
      <div className={styles.settingGroup}>
        <label className={styles.label}>
          Volume: {Math.round(settings.volume * 100)}%
        </label>
        <div className={styles.sliderContainer}>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={settings.volume}
            onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
            className={styles.slider}
          />
          <div className={styles.sliderLabels}>
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* Voice Expressions */}
      <div className={styles.settingGroup}>
        <div className={styles.settingRow}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={settings.useExpressions}
              onChange={(e) => onSettingsChange({ useExpressions: e.target.checked })}
              className={styles.checkbox}
            />
            <span className={styles.checkmark}>✓</span>
            Enable Voice Expressions & Emotions
          </label>
        </div>
        {settings.useExpressions && (
          <div className={styles.expressionSettings}>
            <label className={styles.label}>
              Expression Intensity: {settings.emotionIntensity.toFixed(1)}x
            </label>
            <div className={styles.sliderContainer}>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={settings.emotionIntensity}
                onChange={(e) => onSettingsChange({ emotionIntensity: parseFloat(e.target.value) })}
                className={styles.slider}
              />
              <div className={styles.sliderLabels}>
                <span>Subtle</span>
                <span>Normal</span>
                <span>Strong</span>
              </div>
            </div>
            <div className={styles.emotionPreview}>
              <span className={styles.emotionLabel}>🎭 Emotions: </span>
              <span className={styles.emotionExample}>😊 Happy</span>
              <span className={styles.emotionExample}>🎉 Excited</span>
              <span className={styles.emotionExample}>😌 Calm</span>
              <span className={styles.emotionExample}>💼 Professional</span>
              <span className={styles.emotionExample}>😄 Friendly</span>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className={styles.actionButtons}>
        <button
          onClick={handleTestVoice}
          disabled={isTesting || !settings.selectedVoice || isLoadingVoices}
          className={`${styles.actionBtn} ${styles.testBtn}`}
        >
          {isTesting ? 'Testing...' : 'Test Voice'}
        </button>
        
        <button
          onClick={() => {
            console.log('Clearing TTS cache and testing voice');
            textToSpeechService.clearCachedSettings();
            textToSpeechService.setAudioSettings(settings);
            textToSpeechService.testVoice('Testing voice after cache clear');
          }}
          disabled={isTesting || !settings.selectedVoice || isLoadingVoices}
          className={`${styles.actionBtn} ${styles.testBtn}`}
          title="Clear cache and test voice"
        >
          🔄 Test Fresh
        </button>
        
        <button
          onClick={handleReset}
          className={`${styles.actionBtn} ${styles.resetBtn}`}
        >
          Reset
        </button>
        
        <button
          className={`${styles.actionBtn} ${styles.doneBtn}`}
        >
          Done
        </button>
      </div>

      {/* Voice Quality Info */}
      {settings.selectedVoice && (
        <div className={styles.voiceInfo}>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Selected:</span>
            <span className={styles.infoValue}>{settings.selectedVoice.name}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Language:</span>
            <span className={styles.infoValue}>{settings.selectedVoice.lang}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Quality:</span>
            <span className={styles.infoValue}>
              {settings.selectedVoice.localService ? 'High (Local)' : 'Normal (Online)'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AudioSettings;