import React, { useState } from 'react';
import { FeatureType } from '../../ConnectAI';
import { useTheme } from '../../../../contexts/ThemeContext';
import { 
  MessageCircle, 
  Users, 
  Hand, 
  Smile, 
  MoreHorizontal,
  Sun,
  Moon,
  X,
  Zap,
  User,
  Calendar,
  FileText,
  Settings
} from 'lucide-react';
import './MobileDrawer.css';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onFeatureClick: (feature: FeatureType) => void;
  activeFeature: FeatureType;
}

const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  onFeatureClick,
  activeFeature,
}) => {
  const { settings, updateTheme } = useTheme();
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isMicEnabled, setIsMicEnabled] = useState(true);

  // Features moved from topbar to mobile drawer
  const features = [
    { key: 'people' as FeatureType, label: 'People', icon: Users },
    { key: 'raise' as FeatureType, label: 'Raise Hand', icon: Hand },
    { key: 'react' as FeatureType, label: 'Reactions', icon: Smile },
    { key: 'agenda' as FeatureType, label: 'Agenda', icon: Calendar },
    { key: 'mom' as FeatureType, label: 'MOM', icon: FileText },
    { key: 'settings' as FeatureType, label: 'Settings', icon: Settings },
    { key: 'more' as FeatureType, label: 'More', icon: MoreHorizontal },
  ];

  const handleFeatureClick = (feature: FeatureType) => {
    onFeatureClick(feature);
    onClose();
  };

  const toggleTheme = () => {
    const newTheme = settings.theme === 'dark' ? 'light' : 'dark';
    updateTheme('theme', newTheme);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`mobile-drawer-overlay ${isOpen ? 'open' : ''}`}
        onClick={handleOverlayClick}
      />
      
      {/* Drawer */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="mobile-drawer-header">
          <div className="drawer-title">
            <span className="drawer-icon">
              <Zap size={20} />
            </span>
            <span>ConnectAI</span>
          </div>
          <button className="drawer-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Content - Simple list like desktop */}
        <div className="mobile-drawer-content">
          <div className="feature-list">
            {/* User Profile - moved from topbar */}
            <button className="feature-item">
              <span className="feature-icon">
                <User size={16} />
              </span>
              <span className="feature-label">Profile</span>
            </button>
            
            {features.map((feature) => {
              const IconComponent = feature.icon;
              return (
                <button
                  key={feature.key}
                  className={`feature-item ${activeFeature === feature.key ? 'active' : ''}`}
                  onClick={() => handleFeatureClick(feature.key)}
                >
                  <span className="feature-icon">
                    <IconComponent size={16} />
                  </span>
                  <span className="feature-label">{feature.label}</span>
                </button>
              );
            })}
            
            {/* Theme toggle as a simple item */}
            <button className="feature-item" onClick={toggleTheme}>
              <span className="feature-icon">
                {settings.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </span>
              <span className="feature-label">
                {settings.theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileDrawer;