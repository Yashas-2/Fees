import React, { useState, useEffect } from 'react';
import { FeatureType } from '../../ConnectAI';
import { useTheme } from '../../../../contexts/ThemeContext';
import { 
  MessageCircle, 
  Users, 
  Hand, 
  Smile, 
  MoreHorizontal,
  Video,
  VideoOff,
  Mic,
  MicOff,
  Monitor,
  PhoneOff,
  Sun,
  Moon,
  Menu,
  User,
  Bot,
  Calendar,
  FileText,
  Settings,
  BarChart3
} from 'lucide-react';
import './TopBar.css';

interface TopBarProps {
  onFeatureClick: (feature: FeatureType) => void;
  activeFeature: FeatureType;
  onMobileMenuClick: () => void;
  isVideoEnabled?: boolean;
  isMicEnabled?: boolean;
  isGlobalSpeechActive?: boolean;
  currentTranscript?: string;
}

const TopBar: React.FC<TopBarProps> = ({ 
  onFeatureClick, 
  activeFeature, 
  onMobileMenuClick,
  isVideoEnabled = true,
  isMicEnabled = true,
  isGlobalSpeechActive = false,
  currentTranscript = ''
}) => {
  const { settings, updateTheme } = useTheme();
  
  // Timer state
  const [meetingDuration, setMeetingDuration] = useState(0);

  // Start timer when component mounts
  useEffect(() => {
    const timer = setInterval(() => {
      setMeetingDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format time as MM:SS or HH:MM:SS
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVideoToggle = () => {
    onFeatureClick('camera');
  };

  const handleMicToggle = () => {
    onFeatureClick('mic');
  };

  // Essential features for mobile (only conversation visible on mobile topbar)
  const essentialFeatures = [
    { key: 'chat' as FeatureType, label: 'Conversation', icon: MessageCircle },
  ];

  // All features for desktop (show everything on desktop)
  const allFeatures = [
    { key: 'chat' as FeatureType, label: 'Conversation', icon: MessageCircle },
    { key: 'people' as FeatureType, label: 'People', icon: Users },
    { key: 'raise' as FeatureType, label: 'Raise Hand', icon: Hand },
    { key: 'react' as FeatureType, label: 'Reactions', icon: Smile },
    { key: 'agenda' as FeatureType, label: 'Agenda', icon: Calendar },
    { key: 'mom' as FeatureType, label: 'MOM', icon: FileText },
    { key: 'analyser' as FeatureType, label: 'Analyser', icon: BarChart3 },
    { key: 'settings' as FeatureType, label: 'Settings', icon: Settings },
    { key: 'more' as FeatureType, label: 'More', icon: MoreHorizontal },
  ];

  // Features for mobile drawer (everything except conversation)
  const mobileDrawerFeatures = [
    { key: 'people' as FeatureType, label: 'People', icon: Users },
    { key: 'raise' as FeatureType, label: 'Raise Hand', icon: Hand },
    { key: 'react' as FeatureType, label: 'Reactions', icon: Smile },
    { key: 'agenda' as FeatureType, label: 'Agenda', icon: Calendar },
    { key: 'mom' as FeatureType, label: 'MOM', icon: FileText },
    { key: 'analyser' as FeatureType, label: 'Analyser', icon: BarChart3 },
    { key: 'settings' as FeatureType, label: 'Settings', icon: Settings },
    { key: 'more' as FeatureType, label: 'More', icon: MoreHorizontal },
  ];

  const controlFeatures = [
    { 
      key: 'camera' as FeatureType, 
      icon: isVideoEnabled ? Video : VideoOff, 
      active: isVideoEnabled,
      onClick: handleVideoToggle,
      label: isVideoEnabled ? 'Turn off camera' : 'Turn on camera'
    },
    { 
      key: 'mic' as FeatureType, 
      icon: isMicEnabled ? Mic : MicOff, 
      active: isMicEnabled,
      onClick: handleMicToggle,
      label: isMicEnabled ? 'Mute microphone' : 'Unmute microphone'
    },
    { 
      key: 'share' as FeatureType, 
      icon: Monitor, 
      active: false,
      onClick: () => onFeatureClick('share'),
      label: 'Share screen'
    },
    { 
      key: 'leave' as FeatureType, 
      icon: PhoneOff, 
      active: false, 
      danger: true,
      onClick: () => onFeatureClick('leave'),
      label: 'Leave meeting'
    },
  ];

  const toggleTheme = () => {
    const newTheme = settings.theme === 'dark' ? 'light' : 'dark';
    updateTheme('theme', newTheme);
  };

  return (
    <div className="topbar-container">
      <div className="topbar-left">
        <div className="topbar-logo">
          <div className="logo-icon">
            <Bot size={24} />
          </div>
          <span className="logo-text">ConnectAI</span>
          <span className="meeting-timer">{formatTime(meetingDuration)}</span>
        </div>
        <div className="topbar-nav">
          {/* Desktop: Show all features */}
          <div className="desktop-nav">
            {allFeatures.map((feature) => {
              const IconComponent = feature.icon;
              return (
                <button
                  key={feature.key}
                  className={`nav-button ${activeFeature === feature.key ? 'active' : ''}`}
                  onClick={() => onFeatureClick(feature.key)}
                  title={feature.label}
                >
                  <span className="nav-icon">
                    <IconComponent size={20} />
                  </span>
                  <span className="nav-label">{feature.label}</span>
                </button>
              );
            })}
          </div>
          
          {/* Mobile: Show only essential features (conversation) */}
          <div className="mobile-nav">
            {essentialFeatures.map((feature) => {
              const IconComponent = feature.icon;
              return (
                <button
                  key={feature.key}
                  className={`nav-button ${activeFeature === feature.key ? 'active' : ''}`}
                  onClick={() => onFeatureClick(feature.key)}
                  title={feature.label}
                >
                  <span className="nav-icon">
                    <IconComponent size={20} />
                  </span>
                  <span className="nav-label">{feature.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="topbar-center">
        {/* Global Speech Recognition Status */}
        {isGlobalSpeechActive && (
          <div className="speech-status-indicator">
            <span className="speech-icon">🎤</span>
            <span className="speech-status">
              {currentTranscript ? 'Listening...' : 'Ready to capture'}
            </span>
            {currentTranscript && (
              <span className="live-transcript">"{currentTranscript}"</span>
            )}
          </div>
        )}
      </div>

      <div className="topbar-right">
        {/* Theme Toggle - Desktop */}
        <button 
          className="theme-toggle-desktop"
          onClick={toggleTheme}
          title={`Switch to ${settings.theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          <span className="theme-icon">
            {settings.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </span>
        </button>

        <div className="control-features">
          {controlFeatures.map((control) => {
            const IconComponent = control.icon;
            return (
              <button
                key={control.key}
                className={`control-feature-btn ${control.active ? 'active' : 'inactive'} ${control.danger ? 'danger' : ''}`}
                onClick={control.onClick}
                title={control.label}
              >
                <span className="control-icon">
                  <IconComponent size={18} />
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={onMobileMenuClick}
          title="Open Menu"
        >
          <span className="hamburger-icon">
            <Menu size={20} />
          </span>
        </button>
      </div>
    </div>
  );
};

export default TopBar;