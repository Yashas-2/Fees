import React, { useState } from 'react';
import UserCard from './UserCard';
import ChatWindow from '../ChatWindow/ChatWindow';
import { ChevronLeft, ChevronRight, Maximize2, Grid3x3, X } from 'lucide-react';
import { UserSpeechState } from '../../types/chatTypes';
import './UserProfiles.css';

export interface User {
  id: string;
  name: string;
  isMicOn: boolean;
  isCameraOn: boolean;
  networkStatus: 'excellent' | 'good' | 'poor' | 'offline';
  videoStream?: string; // Video stream URL if camera is on
  isHost?: boolean;
  isPresenting?: boolean;
  avatar?: string; // Avatar image URL
  device?: 'mobile' | 'laptop' | 'tablet';
  isSpeaking?: boolean;
  isVerified?: boolean;
}

// Legacy ChatMessage interface - to be replaced gradually
export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  message: string;
  timestamp: Date;
  type: 'speech' | 'text';
}

interface UserProfilesProps {
  users: User[];
  currentUser: string;
  currentUserName?: string;
  onUserAction?: (userId: string, action: string) => void;
  userSpeechStates?: Map<string, UserSpeechState>;
  onSpeechStateChange?: (userId: string, state: Partial<UserSpeechState>) => void;
  onSpeechDetected?: (text: string, userId: string, userName: string) => void;
  showChat?: boolean;
  onChatToggle?: () => void;
}

const UserProfiles: React.FC<UserProfilesProps> = ({
  users,
  currentUser,
  currentUserName = 'You',
  onUserAction,
  showChat = false,
  onChatToggle,
  userSpeechStates,
  onSpeechStateChange,
  onSpeechDetected,
}) => {
  const [isSpotlightMode, setIsSpotlightMode] = useState(false);
  const [spotlightUserId, setSpotlightUserId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  // Generate unique message ID
  const generateMessageId = () => {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  // Handle speech-to-text from audio manager
  const handleSpeechDetected = (text: string, userId: string, userName: string) => {
    // Forward to parent handler if available, otherwise handle locally
    if (onSpeechDetected) {
      onSpeechDetected(text, userId, userName);
    } else {
      // Fallback to local chat messages
      const newMessage: ChatMessage = {
        id: generateMessageId(),
        userId,
        userName,
        message: text,
        timestamp: new Date(),
        type: 'speech',
      };
      setChatMessages(prev => [...prev, newMessage]);
    }
  };

  // Handle speech toggle with proper state management
  const handleSpeechToggle = (userId: string, active: boolean) => {
    if (onSpeechStateChange) {
      onSpeechStateChange(userId, { speechRecognitionActive: active });
    }
  };

  // Handle manual text messages
  const handleSendMessage = (text: string) => {
    const currentUserData = users.find(u => u.id === currentUser);
    if (currentUserData) {
      const newMessage: ChatMessage = {
        id: generateMessageId(),
        userId: currentUser,
        userName: currentUserData.name,
        message: text,
        timestamp: new Date(),
        type: 'text',
      };
      setChatMessages(prev => [...prev, newMessage]);
    }
  };

  // Determine grid layout based on user count
  const getGridClass = (userCount: number) => {
    if (userCount === 1) return 'grid-single';
    if (userCount === 2) return 'grid-dual';
    if (userCount <= 4) return 'grid-quad';
    if (userCount <= 6) return 'grid-six';
    return 'grid-nine';
  };

  // Pagination for grid view
  const usersPerPage = 9;
  const totalPages = Math.ceil(users.length / usersPerPage);
  const startIndex = currentPage * usersPerPage;
  const currentUsers = users.slice(startIndex, startIndex + usersPerPage);
  const gridClass = getGridClass(currentUsers.length);

  // Get spotlight user and other users for spotlight mode
  const spotlightUser = spotlightUserId ? users.find(u => u.id === spotlightUserId) : null;
  const otherUsers = spotlightUserId ? users.filter(u => u.id !== spotlightUserId) : [];

  const handleUserAction = (userId: string, action: string) => {
    if (action === 'spotlight') {
      setSpotlightUserId(userId);
      setIsSpotlightMode(true);
    }
    if (action === 'unspotlight' || action === 'show-all') {
      setIsSpotlightMode(false);
      setSpotlightUserId(null);
    }
    if (action === 'fullscreen') {
      // Handle fullscreen for the spotlight user
      // This would typically trigger browser fullscreen API
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      }
    }
    if (onUserAction) {
      onUserAction(userId, action);
    }
  };

  const handleSpotlightChange = (userId: string) => {
    setSpotlightUserId(userId);
  };

  const exitSpotlightMode = () => {
    setIsSpotlightMode(false);
    setSpotlightUserId(null);
  };

  const nextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  const prevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="user-profiles-container">

      
      <div className={`profiles-layout ${showChat ? 'with-chat' : ''}`}>
        <div className="profiles-main">
          {isSpotlightMode && spotlightUser ? (
            // Spotlight Mode - Featured User + Horizontal Strip
            <>
              {/* Spotlight Controls */}
              <div className="spotlight-controls">
                <button 
                  className="exit-spotlight-btn"
                  onClick={exitSpotlightMode}
                  title="Exit Spotlight Mode"
                >
                  <Grid3x3 size={16} />
                  <span>Show All</span>
                </button>
              </div>

              {/* Spotlight User - Main View */}
              <div className="spotlight-section">
                <UserCard
                  user={spotlightUser}
                  isCurrentUser={spotlightUser.id === currentUser}
                  isSpotlight={true}
                  onAction={handleUserAction}
                  onSpeechDetected={onSpeechDetected}
                  isSpeechActive={userSpeechStates?.get(spotlightUser.id)?.speechRecognitionActive || false}
                  onSpeechToggle={handleSpeechToggle}
                />
              </div>

              {/* Other Users - Horizontal Strip - Always show if there are other users */}
              <div className="participants-strip">
                <div className="participants-header">
                  <span className="participants-count">
                    Other Participants ({otherUsers.length}/{users.length - 1})
                  </span>
                </div>
                
                <div className="participants-scroll">
                  <div className="participants-list">
                    {otherUsers.length > 0 ? (
                      otherUsers.map((user, index) => (
                        <div 
                          key={user.id} 
                          className="participant-wrapper"
                          onClick={() => handleSpotlightChange(user.id)}
                          title={`Click to spotlight ${user.name}`}
                          data-debug={`${index + 1}/${otherUsers.length}: ${user.name}`}
                        >
                          <UserCard
                            user={user}
                            isCurrentUser={user.id === currentUser}
                            isSpotlight={false}
                            onAction={handleUserAction}
                            onSpotlightClick={() => handleSpotlightChange(user.id)}
                            onSpeechDetected={handleSpeechDetected}
                          />
                        </div>
                      ))
                    ) : (
                      <div className="no-other-participants">
                        <span>Only you and {spotlightUser?.name} in the call</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            // Normal Grid Mode - All Users in Grid Layout
            <>
              {/* Users Grid */}
              <div className={`users-grid ${gridClass}`}>
                {currentUsers.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    isCurrentUser={user.id === currentUser}
                    isSpotlight={false}
                    onAction={handleUserAction}
                    onSpotlightClick={() => {
                      setSpotlightUserId(user.id);
                      setIsSpotlightMode(true);
                    }}
                    onSpeechDetected={handleSpeechDetected}
                  />
                ))}
              </div>

              {/* Pagination Controls - Only show if more than one page */}
              {totalPages > 1 && (
                <div className="pagination-controls">
                  <button
                    className="page-btn"
                    onClick={prevPage}
                    disabled={currentPage === 0}
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <div className="page-info">
                    <span className="page-indicator">
                      {currentPage + 1} of {totalPages}
                    </span>
                    <span className="user-count">
                      {users.length} participant{users.length !== 1 ? 's' : ''}
                    </span>
                  </div>

                  <button
                    className="page-btn"
                    onClick={nextPage}
                    disabled={currentPage === totalPages - 1}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}

              {/* Single Page User Count */}
              {/* {totalPages === 1 && (
                <div className="user-info">
                  <span className="user-count-single">
                    {users.length} participant{users.length !== 1 ? 's' : ''}
                  </span>
                </div>
              )} */}
            </>
          )}
        </div>

        {/* Chat Window */}
        {showChat && (
          <div className="chat-section">
            <ChatWindow
              isOpen={showChat}
              onClose={onChatToggle || (() => {})}
              messages={chatMessages}
              onSendMessage={handleSendMessage}
              currentUserId={currentUser}
              className="meeting-chat"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfiles;