import React, { useState } from 'react';
import VoiceSettings from './VoiceSettings/VoiceSettings';
import { type AudioSettings as AudioSettingsType } from '../../../../types/audioSettingsTypes';
import styles from './Settings.module.css';

interface SettingsProps {
  onClose?: () => void;
  onSettingsUpdate?: (settings: AudioSettingsType) => void;
}

const Settings: React.FC<SettingsProps> = ({ onClose, onSettingsUpdate }) => {
  // State for tracking which settings sections are available
  const [availableSections] = useState([
    {
      id: 'voice',
      title: 'Voice & Audio',
      icon: '🎤',
      component: VoiceSettings,
      description: 'Configure voice synthesis and audio settings'
    }

  ]);

  const handleSettingsUpdate = (settings: AudioSettingsType) => {
    if (onSettingsUpdate) {
      onSettingsUpdate(settings);
    }
  };

  return (
    <div className={styles.settingsContainer}>

      <div className={styles.settingsContent}>
        {availableSections.map((section) => {
          const SectionComponent = section.component;
          
          return (
            <div key={section.id} className={styles.settingsSectionWrapper}>
              {/* Section can have its own internal structure */}
              <SectionComponent
                onSettingsUpdate={handleSettingsUpdate}
              />
            </div>
          );
        })}

        {/* Future sections will automatically appear here when added */}
        {/* This creates a modular, scalable architecture */}
      </div>



    </div>
  );
};

export default Settings;