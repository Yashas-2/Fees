import React from 'react';
import { FeatureType } from '../../ConnectAI';
import { ChatMessage, UserSpeechState } from '../../types/chatTypes';
import ChatFeature from './features/Chat/ChatFeature';
import PeopleFeature from './features/People/PeopleFeature';
import ReactionsFeature from './features/Reactions/ReactionsFeature';
import Settings from './features/Settings/Settings';
import Analyser from './features/Analyser/Analyser';
import './FunctionWindow.css';

interface FunctionWindowProps {
  activeFeature: FeatureType;
  onClose: () => void;
  chatMessages?: ChatMessage[];
  onSendMessage?: (message: ChatMessage) => void;
  currentUserId?: string;
  currentUserName?: string;
  userSpeechStates?: Map<string, UserSpeechState>;
  onSpeechStateChange?: (userId: string, state: Partial<UserSpeechState>) => void;
  onAudioSettingsUpdate?: (settings: any) => void;
  sessionMode?: 'meeting' | 'connectAI';
  isAIAssistanceEnabled?: boolean;
  globalSpeechActive?: boolean;
  currentTranscript?: string;
  captureSystemVoices?: boolean;
  onCaptureSystemVoicesChange?: (enabled: boolean) => void;
  isMicEnabled?: boolean;
}

const FunctionWindow: React.FC<FunctionWindowProps> = ({ 
  activeFeature, 
  onClose,
  chatMessages,
  onSendMessage,
  currentUserId,
  currentUserName,
  userSpeechStates,
  onSpeechStateChange,
  onAudioSettingsUpdate,
  sessionMode,
  isAIAssistanceEnabled,
  globalSpeechActive,
  currentTranscript,
  captureSystemVoices,
  onCaptureSystemVoicesChange,
  isMicEnabled
}) => {
  const getTitle = () => {
    switch (activeFeature) {
      case 'chat': return 'Conversation Window';
      case 'people': return 'People';
      case 'raise': return 'Raise Hand';
      case 'react': return 'Reactions';
      case 'analyser': return 'AI Analyser';
      case 'settings': return 'Settings';
      case 'more': return 'More Options';
      case 'camera': return 'Camera';
      case 'mic': return 'Microphone';
      case 'share': return 'Share Screen';
      case 'leave': return 'Leave Meeting';
      default: return 'Function Window';
    }
  };

  const renderFeatureContent = () => {
    switch (activeFeature) {
      case 'chat':
        return (
          <ChatFeature 
            messages={chatMessages}
            onSendMessage={onSendMessage}
            currentUserId={currentUserId}
            currentUserName={currentUserName}
            userSpeechStates={userSpeechStates}
            onSpeechStateChange={onSpeechStateChange}
            sessionMode={sessionMode}
            isAIAssistanceEnabled={isAIAssistanceEnabled}
            globalSpeechActive={globalSpeechActive}
            currentTranscript={currentTranscript}
            captureSystemVoices={captureSystemVoices}
            onCaptureSystemVoicesChange={onCaptureSystemVoicesChange}
            micMuted={isMicEnabled === false}
          />
        );
      case 'people':
        return <PeopleFeature />;
      case 'react':
        return <ReactionsFeature />;
      case 'analyser':
        return <Analyser />;
      case 'settings':
        return (
          <Settings 
            onClose={onClose}
            onSettingsUpdate={onAudioSettingsUpdate}
          />
        );
      case 'raise':
        return (
          <div className="feature-placeholder">
            <div className="placeholder-icon">✋</div>
            <h3>Raise Hand</h3>
            <p>Raise your hand to get attention from the host.</p>
            <button className="action-btn">Raise Hand</button>
          </div>
        );
      case 'more':
        return (
          <div className="feature-placeholder">
            <div className="placeholder-icon">⋯</div>
            <h3>More Options</h3>
            <p>Additional meeting controls and settings.</p>
          </div>
        );
      case 'camera':
        return (
          <div className="feature-placeholder">
            <div className="placeholder-icon">📹</div>
            <h3>Camera Settings</h3>
            <p>Manage your camera settings and preferences.</p>
          </div>
        );
      case 'mic':
        return (
          <div className="feature-placeholder">
            <div className="placeholder-icon">🎤</div>
            <h3>Microphone Settings</h3>
            <p>Adjust microphone settings and audio preferences.</p>
          </div>
        );
      case 'share':
        return (
          <div className="feature-placeholder">
            <div className="placeholder-icon">📺</div>
            <h3>Screen Share</h3>
            <p>Share your screen or application with participants.</p>
            <button className="action-btn">Start Sharing</button>
          </div>
        );
      case 'leave':
        return (
          <div className="feature-placeholder">
            <div className="placeholder-icon">🚪</div>
            <h3>Leave Meeting</h3>
            <p>End your participation in this meeting.</p>
            <button className="action-btn danger">Leave Meeting</button>
          </div>
        );
      default:
        return (
          <div className="feature-placeholder">
            <div className="placeholder-icon">🔧</div>
            <h3>Feature Coming Soon</h3>
            <p>This feature is under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="function-window-container">
      <div className="function-window-header">
        <h3 className="function-window-title">{getTitle()}</h3>
        <button className="close-button" onClick={onClose} title="Close">
          <span>×</span>
        </button>
      </div>

      <div className="function-window-content">
        {renderFeatureContent()}
      </div>
    </div>
  );
};

export default FunctionWindow;