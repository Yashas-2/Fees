import React, { useState, useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { type AudioSettings as AudioSettingsType, DEFAULT_AUDIO_SETTINGS } from '../../../../../types/audioSettingsTypes';
import { textToSpeechService } from '../../../../../services/speech/textToSpeechService';
import styles from './VoiceSettings.module.css';

interface VoiceSettingsProps {
  onSettingsUpdate?: (settings: AudioSettingsType) => void;
}

interface VoiceOption {
  voice: SpeechSynthesisVoice;
  name: string;
  lang: string;
  isDefault: boolean;
  isLocal: boolean;
}

const VoiceSettings: React.FC<VoiceSettingsProps> = ({ onSettingsUpdate }) => {
  const [audioSettings, setAudioSettings] = useState<AudioSettingsType>(DEFAULT_AUDIO_SETTINGS);
  const [tempSettings, setTempSettings] = useState<AudioSettingsType>(DEFAULT_AUDIO_SETTINGS);
  const [availableVoices, setAvailableVoices] = useState<VoiceOption[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [voiceSearch, setVoiceSearch] = useState('');
  const [showVoiceDropdown, setShowVoiceDropdown] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Load settings and voices on mount
  useEffect(() => {
    loadSavedSettings();
    loadAvailableVoices();
    
    const handleVoicesChanged = () => loadAvailableVoices();
    speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
    
    return () => {
      speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
    };
  }, []);

  // Update voice search field when tempSettings.selectedVoice changes
  useEffect(() => {
    if (tempSettings.selectedVoice && tempSettings.selectedVoice.name !== voiceSearch) {
      setVoiceSearch(tempSettings.selectedVoice.name);
      console.log('🔊 Updated voice search field to:', tempSettings.selectedVoice.name);
    }
  }, [tempSettings.selectedVoice]);

  const loadSavedSettings = () => {
    const savedSettings = localStorage.getItem('audioSettings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        
        // Restore voice object from voiceURI
        if (parsed.voiceURI && !parsed.selectedVoice) {
          const voices = speechSynthesis.getVoices();
          const voice = voices.find(v => v.voiceURI === parsed.voiceURI);
          if (voice) {
            parsed.selectedVoice = voice;
          }
        }
        
        // Ensure good defaults for pitch and speed
        const settingsWithDefaults: AudioSettingsType = {
          ...DEFAULT_AUDIO_SETTINGS,
          ...parsed,
          pitch: parsed.pitch || 1.0, // Always default to 1.0 if not set
          rate: parsed.rate || 1.0,   // Always default to 1.0 if not set
          volume: parsed.volume || 0.8 // Good default volume
        };
        
        setAudioSettings(settingsWithDefaults);
        setTempSettings(settingsWithDefaults);
        textToSpeechService.setAudioSettings(settingsWithDefaults);
        
        // Set voice search to current voice name if available
        if (settingsWithDefaults.selectedVoice) {
          setVoiceSearch(settingsWithDefaults.selectedVoice.name);
          console.log('🔊 Loaded saved voice:', settingsWithDefaults.selectedVoice.name);
        } else if (settingsWithDefaults.voiceName) {
          setVoiceSearch(settingsWithDefaults.voiceName);
          console.log('🔊 Loaded saved voice name:', settingsWithDefaults.voiceName);
        }
      } catch (error) {
        console.error('Failed to load audio settings:', error);
        // Use system defaults on error
        const defaultSettings: AudioSettingsType = {
          ...DEFAULT_AUDIO_SETTINGS,
          pitch: 1.0,
          rate: 1.0,
          volume: 0.8
        };
        setAudioSettings(defaultSettings);
        setTempSettings(defaultSettings);
      }
    }
  };

  const loadAvailableVoices = () => {
    const voices = speechSynthesis.getVoices();
    console.log('🔊 Loading available voices. Found:', voices.length);
    
    if (voices.length > 0) {
      const voiceOptions: VoiceOption[] = voices.map(voice => ({
        voice,
        name: voice.name,
        lang: voice.lang,
        isDefault: voice.default,
        isLocal: voice.localService
      }));

      // Sort: Local voices first, then by language, then by name
      voiceOptions.sort((a, b) => {
        if (a.isLocal !== b.isLocal) return a.isLocal ? -1 : 1;
        if (a.lang !== b.lang) return a.lang.localeCompare(b.lang);
        return a.name.localeCompare(b.name);
      });

      setAvailableVoices(voiceOptions);
      console.log('🔊 Available voices set. Total count:', voiceOptions.length);
      
      // Only auto-select if we don't have any saved voice selection
      const hasExistingVoice = tempSettings.selectedVoice || audioSettings.selectedVoice;
      console.log('🔊 Has existing voice selection:', hasExistingVoice ? 'YES' : 'NO');
      // Only auto-select on initial mount, not after test or re-render
      if (!hasExistingVoice && voiceOptions.length > 0) {
        // Only set if not already set
        setTempSettings((prev) => {
          if (prev.selectedVoice) return prev;
          const defaultVoice = voiceOptions.find(v => v.isDefault) || voiceOptions[0];
          setVoiceSearch(defaultVoice.name);
          setAudioSettings({
            ...DEFAULT_AUDIO_SETTINGS,
            selectedVoice: defaultVoice.voice,
            voiceURI: defaultVoice.voice.voiceURI,
            voiceName: defaultVoice.voice.name,
            language: defaultVoice.voice.lang,
            pitch: 1.0,
            rate: 1.0,
            volume: 0.8
          });
          return {
            ...DEFAULT_AUDIO_SETTINGS,
            selectedVoice: defaultVoice.voice,
            voiceURI: defaultVoice.voice.voiceURI,
            voiceName: defaultVoice.voice.name,
            language: defaultVoice.voice.lang,
            pitch: 1.0,
            rate: 1.0,
            volume: 0.8
          };
        });
        console.log('🔊 Auto-selected voice:', (voiceOptions.find(v => v.isDefault) || voiceOptions[0]).name);
      } else if (hasExistingVoice) {
        // Do not reset selection, just update search field if needed
        const currentVoiceName = tempSettings.selectedVoice?.name || audioSettings.selectedVoice?.name;
        if (currentVoiceName) {
          setVoiceSearch(currentVoiceName);
        }
      }
    }
  };

  // Update temp settings (not saved until Apply)
  const updateTempSettings = (newSettings: Partial<AudioSettingsType>) => {
    console.log('🔊 Updating temp settings with:', newSettings);
    console.log('🔊 Current temp settings before update:', tempSettings);
    
    const updated = { ...tempSettings, ...newSettings };
    console.log('🔊 New temp settings after merge:', updated);
    
    setTempSettings(updated);
    setHasChanges(true);
    
    console.log('🔊 Temp settings updated successfully');
  };

  // Voice selection
  const handleVoiceSelect = (voiceURI: string) => {
    console.log('🔊 Voice selection triggered with URI:', voiceURI);
    const selectedVoiceOption = availableVoices.find(v => v.voice.voiceURI === voiceURI);
    
    if (selectedVoiceOption) {
      console.log('🔊 Voice selected:', {
        name: selectedVoiceOption.voice.name,
        uri: selectedVoiceOption.voice.voiceURI,
        lang: selectedVoiceOption.voice.lang,
        default: selectedVoiceOption.voice.default,
        localService: selectedVoiceOption.voice.localService
      });
      
      const newSettings = {
        selectedVoice: selectedVoiceOption.voice,
        voiceURI: selectedVoiceOption.voice.voiceURI,
        voiceName: selectedVoiceOption.voice.name,
        language: selectedVoiceOption.voice.lang
      };
      
      console.log('🔊 Updating temp settings with:', newSettings);
      updateTempSettings(newSettings);
      
      setVoiceSearch(selectedVoiceOption.name); // Update search field with selected voice name
      setShowVoiceDropdown(false); // Close dropdown after selection
      
      console.log('🔊 Voice selection completed. UI updated.');
    } else {
      console.error('🔊 Voice not found in available voices:', voiceURI);
      console.log('🔊 Available voice URIs:', availableVoices.map(v => v.voice.voiceURI));
    }
  };

  // Handle voice search input
  const handleVoiceSearchChange = (value: string) => {
    setVoiceSearch(value);
    setShowVoiceDropdown(true); // Show dropdown when typing
  };

  // Handle voice search input focus
  const handleVoiceSearchFocus = () => {
    setShowVoiceDropdown(true); // Show all voices when focused
  };

  // Handle voice search input blur (with delay to allow selection)
  const handleVoiceSearchBlur = () => {
    setTimeout(() => setShowVoiceDropdown(false), 200);
  };

  // Manual voice reload for troubleshooting
  const handleReloadVoices = () => {
    console.log('🔊 Manually reloading voices...');
    setAvailableVoices([]);
    
    // Force reload voices
    setTimeout(() => {
      loadAvailableVoices();
      console.log('🔊 Voices reloaded:', speechSynthesis.getVoices().length);
    }, 100);
  };

  // Test voice with current temp settings
  const handleTestVoice = async () => {
    if (isTesting) return;
    
    console.log('🔊 TEST VOICE - Starting voice test');
    console.log('🔊 TEST VOICE - Current tempSettings:', tempSettings);
    console.log('🔊 TEST VOICE - Selected voice:', tempSettings.selectedVoice);
    
    // Check if we have a selected voice
    if (!tempSettings.selectedVoice) {
      console.error('🔊 TEST VOICE - No voice selected in tempSettings');
      alert('Please select a voice first before testing.');
      return;
    }
    
    setIsTesting(true);
    try {
      // Test sentences to check pitch, speed, and voice quality
      const testSentences = [
        'Hello! This is a test of your voice settings. How does this sound?',
        'The quick brown fox jumps over the lazy dog. Testing clarity and pronunciation.',
        'Welcome to the voice configuration system. Please listen carefully to the audio quality.',
        'Testing different pitch and speed settings. Is this voice clear and comfortable to listen to?',
        'This voice test will help you choose the perfect settings for your conversation experience.'
      ];
      
      const randomSentence = testSentences[Math.floor(Math.random() * testSentences.length)];
      
      console.log('🔊 Testing voice with settings:', {
        voiceName: tempSettings.selectedVoice.name,
        voiceURI: tempSettings.selectedVoice.voiceURI,
        rate: tempSettings.rate,
        pitch: tempSettings.pitch,
        volume: tempSettings.volume,
        language: tempSettings.language
      });
      console.log('🔊 Test sentence:', randomSentence);
      
      // Stop any current speech first
      speechSynthesis.cancel();
      
      // Wait a bit for cancellation to complete
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Get fresh voice reference to avoid stale voice objects
      const voices = speechSynthesis.getVoices();
      const selectedVoice = voices.find(v => v.voiceURI === tempSettings.selectedVoice?.voiceURI);
      
      if (!selectedVoice) {
        throw new Error(`Voice not found: ${tempSettings.selectedVoice.name}`);
      }
      
      console.log('🔊 Using voice:', selectedVoice.name, 'URI:', selectedVoice.voiceURI);
      
      // Create utterance directly for testing (more reliable)
      const utterance = new SpeechSynthesisUtterance(randomSentence);
      
      // Apply temp settings directly to utterance with fresh voice reference
      utterance.voice = selectedVoice;
      utterance.rate = tempSettings.rate;
      utterance.pitch = tempSettings.pitch;
      utterance.volume = tempSettings.volume;
      
      if (tempSettings.language) {
        utterance.lang = tempSettings.language;
      }
      
      console.log('🔊 Final utterance configuration:', {
        voice: utterance.voice?.name,
        voiceURI: utterance.voice?.voiceURI,
        rate: utterance.rate,
        pitch: utterance.pitch,
        volume: utterance.volume,
        lang: utterance.lang
      });
      
      // Set up promise to handle test completion
      const testPromise = new Promise<void>((resolve, reject) => {
        const timeout = setTimeout(() => {
          reject(new Error('Voice test timeout'));
        }, 10000); // 10 second timeout
        
        utterance.onstart = () => {
          console.log('🔊 Voice test started with voice:', utterance.voice?.name);
        };
        
        utterance.onend = () => {
          console.log('🔊 Voice test completed');
          clearTimeout(timeout);
          resolve();
        };
        
        utterance.onerror = (event) => {
          console.error('🔊 Voice test error:', event.error);
          clearTimeout(timeout);
          reject(new Error(`Voice test failed: ${event.error}`));
        };
      });
      
      // Start speaking
      speechSynthesis.speak(utterance);
      
      // Wait for completion
      await testPromise;
      
    } catch (error) {
      console.error('Voice test failed:', error);
      // Show user-friendly error with current voice info
      alert(`Voice test failed with ${tempSettings.selectedVoice?.name || 'unknown voice'}. Error: ${error.message}`);
    } finally {
      setIsTesting(false);
      // DON'T restore settings - keep current temp settings intact
      console.log('🔊 Voice test completed, keeping current settings');
    }
  };

  // Apply settings - save locally and connect to conversation TTS
  const handleApply = () => {
    setAudioSettings(tempSettings);
    
    // Save to localStorage
    const serializableSettings = { ...tempSettings };
    delete serializableSettings.selectedVoice;
    localStorage.setItem('audioSettings', JSON.stringify(serializableSettings));
    
    // Apply to TTS service - connect to conversation window
    textToSpeechService.setAudioSettings(tempSettings);
    
    // Notify parent component (ConnectAI conversation window)
    if (onSettingsUpdate) {
      onSettingsUpdate(tempSettings);
    }

    setHasChanges(false);
    setIsExpanded(false); // Close after applying
    
    // Show success message with voice info
    const voiceName = tempSettings.selectedVoice?.name || 'Unknown';
    const isDefault = tempSettings.selectedVoice?.default ? ' (System Default)' : '';
    
    console.log(' Voice settings applied and connected to conversation TTS:', tempSettings);
    
    // Show user confirmation
    const successMessage = ` Voice settings updated successfully!\n\nVoice: ${voiceName}${isDefault}\nPitch: ${tempSettings.pitch.toFixed(1)}\nSpeed: ${tempSettings.rate.toFixed(1)}x\nVolume: ${Math.round(tempSettings.volume * 100)}%`;
    
    // Use a non-blocking notification instead of alert
    showNotification(successMessage);
  };

  // Show notification function
  const showNotification = (message: string) => {
    // Create a temporary notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #28a745;
      color: white;
      padding: 16px 20px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      z-index: 10000;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      max-width: 350px;
      white-space: pre-line;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 4 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 4000);
  };

  // Cancel changes
  const handleCancel = () => {
    setTempSettings(audioSettings);
    setHasChanges(false);
  };

  // Filter voices based on search (show all if empty search)
  const filteredVoices = voiceSearch.trim() === '' 
    ? availableVoices 
    : availableVoices.filter(voice =>
        voice.name.toLowerCase().includes(voiceSearch.toLowerCase()) ||
        voice.lang.toLowerCase().includes(voiceSearch.toLowerCase())
      );

  return (
    <div className={styles.voiceSettingsSection}>
      {/* Voice & Audio Configuration Header */}
      <div 
        className={styles.sectionHeader}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className={styles.sectionInfo}>
          <div className={styles.sectionIcon}>🎤</div>
          <h3 className={styles.sectionTitle}>Voice & Audio Configuration</h3>
        </div>
        <div className={styles.expandArrow}>
          <span className={`${styles.arrow} ${isExpanded ? styles.expanded : ''}`}>
            ▼
          </span>
        </div>
      </div>

      {/* Expandable Content */}
      {isExpanded && (
        <div className={styles.expandedContent}>
          {/* Voice Selection Dropdown */}
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>Voice Selection</label>
            <SearchableSelect
              label="Voice"
              value={tempSettings.voiceURI || ''}
              onChange={handleVoiceSelect}
              options={availableVoices}
              placeholder="Search or select a voice..."
              getLabel={(opt) => `${opt.isLocal ? '💻 ' : ''}${opt.name}${opt.isDefault ? ' (System Default)' : ''} (${opt.lang})`}
              getValue={(opt) => opt.voice.voiceURI}
              disabled={availableVoices.length === 0}
            />
            {tempSettings.selectedVoice && (
              <div className={styles.selectedVoiceInfo}>
                 Selected: {tempSettings.selectedVoice.name} ({tempSettings.selectedVoice.lang})
                {tempSettings.selectedVoice.default && ' - System Default'}
                {tempSettings.selectedVoice.localService && ' - Local Voice'}
              </div>
            )}
          </div>

          {/* Pitch Swiper */}
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>
              Pitch: {tempSettings.pitch.toFixed(1)} {tempSettings.pitch === 1.0 ? '(Default)' : ''}
            </label>
            <div className={styles.swiperContainer}>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={tempSettings.pitch}
                onChange={(e) => updateTempSettings({ pitch: parseFloat(e.target.value) })}
                className={styles.swiper}
              />
              <div className={styles.swiperLabels}>
                <span>Low (0.5)</span>
                <span>Default (1.0)</span>
                <span>High (2.0)</span>
              </div>
            </div>
          </div>

          {/* Speed Swiper */}
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>
              Speed: {tempSettings.rate.toFixed(1)}x {tempSettings.rate === 1.0 ? '(Default)' : ''}
            </label>
            <div className={styles.swiperContainer}>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={tempSettings.rate}
                onChange={(e) => updateTempSettings({ rate: parseFloat(e.target.value) })}
                className={styles.swiper}
              />
              <div className={styles.swiperLabels}>
                <span>Slow (0.5x)</span>
                <span>Default (1.0x)</span>
                <span>Fast (2.0x)</span>
              </div>
            </div>
          </div>

          {/* Volume Swiper */}
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>
              Volume: {Math.round(tempSettings.volume * 100)}%
            </label>
            <div className={styles.swiperContainer}>
              <input
                type="range"
                min="0.3"
                max="1.0"
                step="0.05"
                value={tempSettings.volume}
                onChange={(e) => updateTempSettings({ volume: parseFloat(e.target.value) })}
                className={styles.swiper}
              />
              <div className={styles.swiperLabels}>
                <span>30%</span>
                <span>65%</span>
                <span>100%</span>
              </div>
            </div>
          </div>

          {/* Test Voice Button */}
          <div className={styles.settingGroup}>
            <button
              onClick={handleTestVoice}
              disabled={isTesting || !tempSettings.selectedVoice}
              className={styles.testButton}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            >
              <Volume2 className="icon" style={{ margin: 0 }} />
              <span>{isTesting ? 'Testing...' : 'Test Voice'}</span>
            </button>
            
            
            
            {/* Debug info for troubleshooting */}
            <div style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
              {!tempSettings.selectedVoice && '⚠️ No voice selected'}
              {tempSettings.selectedVoice && (
                <>
                  ✓ Voice: {tempSettings.selectedVoice.name}
                  <br />
                  URI: {tempSettings.selectedVoice.voiceURI}
                </>
              )}
              {hasChanges && ' 🔄 (Changes pending - click Apply)'}
              <br />
              Available voices: {availableVoices.length}
              <br />
              Voice search field: "{voiceSearch}"
              {availableVoices.length === 0 && (
                <>
                  {' (voices not loaded yet) '}
                  <button 
                    onClick={handleReloadVoices}
                    style={{ 
                      fontSize: '11px', 
                      padding: '2px 6px', 
                      background: '#0969da', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '3px',
                      cursor: 'pointer'
                    }}
                  >
                    Reload Voices
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className={styles.actionButtons}>
            <button
              onClick={handleCancel}
              className={styles.cancelButton}
              disabled={!hasChanges}
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              className={`${styles.applyButton} ${hasChanges ? styles.hasChanges : ''}`}
              disabled={!hasChanges}
            >
              Apply and Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceSettings;