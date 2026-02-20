// Audio Settings Dialog Component
// Created: 2025-12-07
// Purpose: Global audio/voice configuration for TTS throughout the application

import React, { useState, useEffect } from 'react';
import { X, Volume2, Search, Check } from 'lucide-react';
import { getAudioSettings, saveAudioSettings, testVoice, AudioSettings } from './audioSettingsService';
import './AudioSettingsDialog.css';

interface AudioSettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  testText?: string;
}

interface VoiceOption {
  name: string;
  lang: string;
  uri: string;
}

const AudioSettingsDialog: React.FC<AudioSettingsDialogProps> = ({ isOpen, onClose, testText }) => {
  const [settings, setSettings] = useState<AudioSettings>(getAudioSettings());
  const [availableVoices, setAvailableVoices] = useState<VoiceOption[]>([]);
  const [filteredVoices, setFilteredVoices] = useState<VoiceOption[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);

  // Load available voices
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      const voiceOptions: VoiceOption[] = voices.map(voice => ({
        name: voice.name,
        lang: voice.lang,
        uri: voice.voiceURI
      }));
      setAvailableVoices(voiceOptions);
      setFilteredVoices(voiceOptions);
    };

    loadVoices();
    
    // Chrome loads voices asynchronously
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  // Filter voices based on search
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredVoices(availableVoices);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = availableVoices.filter(voice => 
        voice.name.toLowerCase().includes(query) ||
        voice.lang.toLowerCase().includes(query)
      );
      setFilteredVoices(filtered);
    }
  }, [searchQuery, availableVoices]);

  const handleVoiceChange = (voiceUri: string) => {
    setSettings(prev => ({
      ...prev,
      voiceURI: voiceUri
    }));
  };

  const handlePitchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSettings(prev => ({
      ...prev,
      pitch: parseFloat(e.target.value)
    }));
  };

  const handleSpeedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSettings(prev => ({
      ...prev,
      rate: parseFloat(e.target.value)
    }));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSettings(prev => ({
      ...prev,
      volume: parseFloat(e.target.value)
    }));
  };

  const handleTestVoice = async () => {
    setIsPlaying(true);
    await testVoice(settings, testText);
    setIsPlaying(false);
  };

  const handleApply = () => {
    saveAudioSettings(settings);
    onClose();
  };

  const handleCancel = () => {
    // Reset to saved settings
    setSettings(getAudioSettings());
    onClose();
  };

  if (!isOpen) return null;

  const selectedVoice = availableVoices.find(v => v.uri === settings.voiceURI);

  return (
    <div className="audio-settings-overlay" onClick={handleCancel}>
      <div className="audio-settings-dialog" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="audio-settings-header">
          <h2>Voice & Audio Configuration</h2>
          <button 
            className="audio-settings-close" 
            onClick={handleCancel}
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="audio-settings-content">
          {/* Voice Selection */}
          <div className="audio-settings-section">
            <h3 className="audio-settings-label">Voice Selection</h3>
            
            {/* Search Box */}
            <div className="audio-voice-search">
              <Search className="audio-search-icon" />
              <input
                type="text"
                placeholder="Search voices by name or language..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="audio-search-input"
              />
            </div>

            {/* Selected Voice Display */}
            {selectedVoice && (
              <div className="audio-selected-voice">
                <Check className="h-4 w-4" />
                <span>Selected: {selectedVoice.name} ({selectedVoice.lang})</span>
              </div>
            )}

            {/* Voice List */}
            <div className="audio-voice-list">
              {filteredVoices.length > 0 ? (
                filteredVoices.map((voice) => (
                  <button
                    key={voice.uri}
                    className={`audio-voice-item ${settings.voiceURI === voice.uri ? 'active' : ''}`}
                    onClick={() => handleVoiceChange(voice.uri)}
                  >
                    <div className="audio-voice-info">
                      <span className="audio-voice-name">{voice.name}</span>
                      <span className="audio-voice-lang">{voice.lang}</span>
                    </div>
                    {settings.voiceURI === voice.uri && (
                      <Check className="audio-voice-check" />
                    )}
                  </button>
                ))
              ) : (
                <div className="audio-no-voices">
                  No voices found matching "{searchQuery}"
                </div>
              )}
            </div>

            <div className="audio-voice-info-text">
              Available voices: {availableVoices.length}
            </div>
          </div>

          {/* Pitch Control */}
          <div className="audio-settings-section">
            <h3 className="audio-settings-label">
              Pitch: {settings.pitch.toFixed(1)} {settings.pitch === 1.0 ? '(Default)' : ''}
            </h3>
            <div className="audio-slider-wrapper">
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={settings.pitch}
                onChange={handlePitchChange}
                className="audio-slider"
                style={{ '--value-percent': `${((settings.pitch - 0.5) / 1.5) * 100}%` } as React.CSSProperties}
              />
              <div className="audio-slider-labels">
                <span>Low (0.5)</span>
                <span>Default (1.0)</span>
                <span>High (2.0)</span>
              </div>
            </div>
          </div>

          {/* Speed Control */}
          <div className="audio-settings-section">
            <h3 className="audio-settings-label">
              Speed: {settings.rate.toFixed(1)}x {settings.rate === 1.0 ? '(Default)' : ''}
            </h3>
            <div className="audio-slider-wrapper">
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={settings.rate}
                onChange={handleSpeedChange}
                className="audio-slider"
                style={{ '--value-percent': `${((settings.rate - 0.5) / 1.5) * 100}%` } as React.CSSProperties}
              />
              <div className="audio-slider-labels">
                <span>Slow (0.5x)</span>
                <span>Default (1.0x)</span>
                <span>Fast (2.0x)</span>
              </div>
            </div>
          </div>

          {/* Volume Control */}
          <div className="audio-settings-section">
            <h3 className="audio-settings-label">
              Volume: {Math.round(settings.volume * 100)}%
            </h3>
            <div className="audio-slider-wrapper">
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={settings.volume}
                onChange={handleVolumeChange}
                className="audio-slider"
                style={{ '--value-percent': `${settings.volume * 100}%` } as React.CSSProperties}
              />
              <div className="audio-slider-labels">
                <span>30%</span>
                <span>65%</span>
                <span>100%</span>
              </div>
            </div>
          </div>

          {/* Test Voice Button */}
          <button 
            className="audio-test-btn"
            onClick={handleTestVoice}
            disabled={isPlaying}
          >
            <Volume2 className="h-5 w-5" />
            {isPlaying ? 'Playing...' : 'Test Voice'}
          </button>
        </div>

        {/* Footer */}
        <div className="audio-settings-footer">
          <button 
            className="audio-btn-cancel"
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button 
            className="audio-btn-apply"
            onClick={handleApply}
          >
            Apply and Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AudioSettingsDialog;
