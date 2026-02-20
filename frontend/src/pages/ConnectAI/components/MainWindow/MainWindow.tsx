import React from 'react';
import UserProfiles, { User } from '../UserProfiles/UserProfiles';
import { UserSpeechState } from '../../types/chatTypes';
import './MainWindow.css';

interface MainWindowProps {
  activeView?: 'profiles' | 'presentation' | 'whiteboard' | 'documents';
  currentUserId?: string;
  currentUserName?: string;
  currentUserVideoEnabled?: boolean;
  currentUserMicEnabled?: boolean;
  userSpeechStates?: Map<string, UserSpeechState>;
  onSpeechStateChange?: (userId: string, state: Partial<UserSpeechState>) => void;
  onSpeechDetected?: (text: string, userId: string, userName: string) => void;
}

const MainWindow: React.FC<MainWindowProps> = ({ 
  activeView = 'profiles',
  currentUserId = 'user1',
  currentUserName = 'You',
  currentUserVideoEnabled = true,
  currentUserMicEnabled = true,
  userSpeechStates,
  onSpeechStateChange,
  onSpeechDetected
}) => {
  // Debug logging
  console.log('MainWindow render:', {
    currentUserId,
    currentUserVideoEnabled,
    currentUserMicEnabled
  });
  
  // Use useMemo to prevent recreating users array on every render (prevents flickering)
  const mockUsers: User[] = React.useMemo(() => [
    {
      id: currentUserId,
      name: currentUserName,
      isMicOn: currentUserMicEnabled, // Use actual camera/mic state
      isCameraOn: currentUserVideoEnabled, // Use actual camera/mic state
      networkStatus: 'excellent',
      videoStream: 'stream1',
      isHost: true,
    },
    {
      id: 'ai-assistant',
      name: 'AI Assistant',
      isMicOn: true, // AI can always "speak" via TTS
      isCameraOn: false, // AI doesn't have a camera
      networkStatus: 'excellent',
      isHost: false,
      avatar: '🤖', // AI emoji avatar
      device: 'laptop', // AI runs on server
    },
    {
      id: 'user2', 
      name: 'Sarah Johnson',
      isMicOn: false,
      isCameraOn: true,
      networkStatus: 'good',
      videoStream: 'stream2',
    },
    {
      id: 'user3',
      name: 'Michael Chen',
      isMicOn: true,
      isCameraOn: false,
      networkStatus: 'poor',
    },
    {
      id: 'user4',
      name: 'Emily Davis',
      isMicOn: true,
      isCameraOn: true,
      networkStatus: 'excellent',
      videoStream: 'stream4',
      isPresenting: true,
    },
    {
      id: 'user5',
      name: 'John Smith',
      isMicOn: false,
      isCameraOn: false,
      networkStatus: 'good',
    },
    {
      id: 'user6',
      name: 'Lisa Wang',
      isMicOn: true,
      isCameraOn: true,
      networkStatus: 'excellent',
      videoStream: 'stream6',
    },
  ], [currentUserVideoEnabled, currentUserMicEnabled]); // Dependencies for useMemo

  // currentUserId is now passed as prop

  const handleUserAction = (userId: string, action: string) => {
    console.log(`Action: ${action} for user: ${userId}`);
    
    if (action === 'direct-camera-test' && userId === currentUserId) {
      console.log('Direct camera test - current camera state:', currentUserVideoEnabled);
      // This should trigger a re-render with new camera state
      alert(`Camera is currently: ${currentUserVideoEnabled ? 'ON' : 'OFF'}\nState should be coming from parent ConnectAI component.`);
    }
    
    // Handle user actions like mute, remove, message, etc.
  };

  const renderContent = () => {
    switch (activeView) {
      case 'profiles':
        return (
          <UserProfiles
            users={mockUsers}
            currentUser={currentUserId}
            onUserAction={handleUserAction}
          />
        );
      case 'presentation':
        return (
          <div className="presentation-view">
            <div className="presentation-placeholder">
              <h3>Presentation View</h3>
              <p>Presentation content will be displayed here</p>
            </div>
          </div>
        );
      case 'whiteboard':
        return (
          <div className="whiteboard-view">
            <div className="whiteboard-placeholder">
              <h3>Interactive Whiteboard</h3>
              <p>Whiteboard tools and canvas will be here</p>
            </div>
          </div>
        );
      case 'documents':
        return (
          <div className="documents-view">
            <div className="documents-placeholder">
              <h3>Document Viewer</h3>
              <p>Documents and files will be displayed here</p>
            </div>
          </div>
        );
      default:
        return (
          <UserProfiles
            users={mockUsers}
            currentUser={currentUserId}
            currentUserName={currentUserName}
            onUserAction={handleUserAction}
            userSpeechStates={userSpeechStates}
            onSpeechStateChange={onSpeechStateChange}
            onSpeechDetected={onSpeechDetected}
          />
        );
    }
  };

  return (
    <div className="main-window-container">
      <div className="main-window-content">
        {renderContent()}
      </div>
    </div>
  );
};

export default MainWindow;