import React, { useEffect, useRef, useState } from 'react';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  MoreVertical,
  Crown,
  Monitor,
  Wifi,
  WifiOff,
  Volume2,
  VolumeX,
  UserX,
  Pin,
  MessageCircle,
  Maximize2,
  Minimize2,
  Fullscreen,
  Users,
  Camera,
  Settings,
  Laptop, 
  Smartphone,
  Check
} from 'lucide-react';
import { User } from '../UserProfiles';
import './UserCard.css';

// Simple Camera Test Component
const SimpleCameraTest: React.FC<{ userId: string }> = ({ userId }) => {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isActive, setIsActive] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.muted = true;
          await videoRef.current.play();
          setIsActive(true);
        }
      } catch (err) {
        const errorMsg = `Camera error: ${err instanceof Error ? err.message : 'Unknown error'}`;
        setError(errorMsg);
      }
    };

    startCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [userId]);

  if (error) {
    return (
      <div style={{ 
        width: '100%', 
        height: '100%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        flexDirection: 'column',
        color: 'white',
        background: 'rgba(255,0,0,0.7)',
        padding: '10px',
        textAlign: 'center'
      }}>
        <div> Camera Error</div>
        <small>{error}</small>
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: '12px',
        zIndex: 10
      }}
      muted
      playsInline
    />
  );
};

interface UserCardProps {
  user: User;
  isCurrentUser: boolean;
  isSpotlight?: boolean;
  onAction?: (userId: string, action: string) => void;
  onSpotlightClick?: () => void;
}

const UserCard: React.FC<UserCardProps> = ({
  user,
  isCurrentUser,
  isSpotlight = false,
  onAction,
  onSpotlightClick,
}) => {
  const [showActions, setShowActions] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const actionsRef = useRef<HTMLDivElement | null>(null);

  // Initialize speech recognition for this user (only if current user)
  useEffect(() => {
    // Speech recognition is now handled in ChatFeature component only
    // This prevents duplicate speech handlers and transcript overlays
  }, [isCurrentUser]);

  const handleSpeakingStatusChange = (speaking: boolean) => {
    setIsSpeaking(speaking);
    // Could also trigger onAction to update parent state
    if (onAction) {
      onAction(user.id, speaking ? 'start-speaking' : 'stop-speaking');
    }
  };

  const getNetworkIcon = () => {
    switch (user.networkStatus) {
      case 'excellent':
        return <Wifi className="network-excellent" size={14} />;
      case 'good':
        return <Wifi className="network-good" size={14} />;
      case 'poor':
        return <Wifi className="network-poor" size={14} />;
      case 'offline':
        return <WifiOff className="network-offline" size={14} />;
      default:
        return <Wifi size={14} />;
    }
  };

  const getDeviceIcon = () => {
    // Support optional device property: 'mobile' | 'laptop' | 'tablet'
    // Default to monitor or laptop
    const device = (user as any).device as string | undefined;
    if (device === 'mobile') return <Smartphone size={14} />;
    if (user.isPresenting) return <Monitor size={14} />;
    return <Laptop size={14} />;
  };

  const handleAction = (action: string) => {
    if (onAction) {
      onAction(user.id, action);
    }
    setShowActions(false);
  };

  const togglePin = () => {
    setIsPinned(!isPinned);
    handleAction(isPinned ? 'unpin' : 'pin');
  };

  // Close actions menu when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!actionsRef.current) return;
      const target = e.target as Node;
      if (actionsRef.current && !actionsRef.current.contains(target)) {
        setShowActions(false);
      }
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowActions(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleCardClick = () => {
    // Only allow spotlight click for participants in horizontal strip
    if (!isSpotlight && onSpotlightClick && isSpotlight === false) {
      // Don't auto-trigger spotlight from action clicks
      return;
    }
  };

  return (
    <div 
      className={`user-card ${isCurrentUser ? 'current-user' : ''} ${isPinned ? 'pinned' : ''} ${isSpotlight ? 'spotlight' : ''} ${isSpeaking ? 'speaking' : ''}`}
    >
      {/* Action Menu */}
      <div className="card-actions">
        {user.isHost && (
          <div className="host-badge" title="Host">
            <Crown size={12} />
          </div>
        )}
        
        {user.isPresenting && (
          <div className="presenting-badge" title="Presenting">
            <Monitor size={12} />
          </div>
        )}

        <div className="actions-dropdown" ref={actionsRef}>
          <button
            className="actions-btn"
            onClick={(e) => {
              e.stopPropagation();
              setShowActions(!showActions);
            }}
            title="More actions"
            aria-label="More participant actions"
            aria-expanded={showActions}
            aria-controls={`actions-menu-${user.id}`}
          >
            <MoreVertical size={12} />
          </button>

          {showActions && (
            <div className="actions-menu" id={`actions-menu-${user.id}`}>
              <button onClick={(e) => {
                e.stopPropagation();
                handleAction('message');
              }}>
                <MessageCircle size={14} />
                Message
              </button>
              
              {/* Spotlight actions - available for all users including current user */}
              {isSpotlight ? (
                <>
                  <button onClick={(e) => {
                    e.stopPropagation();
                    handleAction('fullscreen');
                  }}>
                    <Fullscreen size={14} />
                    Full Screen
                  </button>
                  <button onClick={(e) => {
                    e.stopPropagation();
                    handleAction('unspotlight');
                  }}>
                    <Minimize2 size={14} />
                    Exit Spotlight
                  </button>
                  <button onClick={(e) => {
                    e.stopPropagation();
                    handleAction('show-all');
                  }}>
                    <Users size={14} />
                    Show All
                  </button>
                </>
              ) : (
                <button onClick={(e) => {
                  e.stopPropagation();
                  if (onSpotlightClick) onSpotlightClick();
                }}>
                  <Maximize2 size={14} />
                  {isCurrentUser ? 'Spotlight Me' : 'Spotlight'}
                </button>
              )}

              {/* Control actions - only for other users */}
              {!isCurrentUser && (
                <>
                  <button onClick={(e) => {
                    e.stopPropagation();
                    handleAction('mute');
                  }}>
                    <VolumeX size={14} />
                    Mute for me
                  </button>
                  
                  <button onClick={(e) => {
                    e.stopPropagation();
                    handleAction('video-control');
                  }}>
                    <Camera size={14} />
                    Ask to turn {user.isCameraOn ? 'off' : 'on'} video
                  </button>

                  {/* Pin/Unpin */}
                  <button onClick={(e) => {
                    e.stopPropagation();
                    togglePin();
                  }}>
                    <Pin size={14} />
                    {isPinned ? 'Unpin' : 'Pin'}
                  </button>

                  {/* Host-only actions */}
                  <button onClick={(e) => {
                    e.stopPropagation();
                    handleAction('remove');
                  }}>
                    <UserX size={14} />
                    Remove
                  </button>
                </>
              )}

              {/* Self-control actions - only for current user */}
              {isCurrentUser && (
                <>
                  <button onClick={(e) => {
                    e.stopPropagation();
                    handleAction('toggle-camera');
                  }}>
                    {user.isCameraOn ? <VideoOff size={14} /> : <Video size={14} />}
                    {user.isCameraOn ? 'Turn off camera' : 'Turn on camera'}
                  </button>
                  
                  <button onClick={(e) => {
                    e.stopPropagation();
                    handleAction('toggle-mic');
                  }}>
                    {user.isMicOn ? <MicOff size={14} /> : <Mic size={14} />}
                    {user.isMicOn ? 'Mute' : 'Unmute'}
                  </button>
                  
                  <button onClick={(e) => {
                    e.stopPropagation();
                    handleAction('settings');
                  }}>
                    <Settings size={14} />
                    Settings
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Video Area */}
      <div className={`video-area ${user.isCameraOn && isCurrentUser ? 'camera-active' : ''}`}>
        {/* Debug elements removed */}
        
        {user.isCameraOn ? (
          <>
            {isCurrentUser ? (
              <SimpleCameraTest userId={user.id} />
            ) : (
              <div style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '14px'
              }}>
                📹 Remote User Video<br/>
                <small>({user.name})</small>
              </div>
            )}
          </>
        ) : (
          <div className="avatar-area">
            <div className="user-avatar">
              <span className="user-initial">{user.name.charAt(0).toUpperCase()}</span>
              {user.isVerified && (
                <div className="verified-badge" title="Verified">
                  <Check size={12} />
                </div>
              )}
            </div>
            <div className="camera-off-indicator">
              <VideoOff size={20} />
            </div>
          </div>
        )}
        
        {/* Audio Manager temporarily removed for camera debugging */}
        {/* TODO: Re-add AudioManager after camera is working */}
      </div>

      {/* User Info Bar */}
      <div className="user-info-bar">
        <div className="user-details">
          <span className="user-name" title={user.name}>
            {user.name} {isCurrentUser && '(You)'}
          </span>
          <div className="status-indicators">
            {/* Mic Status */}
            <div className={`mic-status ${user.isMicOn ? 'on' : 'off'}`}>
              {user.isMicOn ? <Mic size={12} /> : <MicOff size={12} />}
            </div>

            {/* Network Status */}
            <div className="device-status" title={user.isPresenting ? 'Presenting from device' : 'Device'}>
              {getDeviceIcon()}
            </div>

            <div className="network-status" title={`Network: ${user.networkStatus}`}>
              {getNetworkIcon()}
            </div>
          </div>
        </div>
      </div>

      {/* Audio Visualization (when speaking) */}
      {isSpeaking && (
        <div className="speaking-indicator" aria-hidden>
          <div className="speaking-wave"></div>
        </div>
      )}
    </div>
  );
};

export default UserCard;