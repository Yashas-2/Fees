import React, { useRef, useEffect, useState } from 'react';
import VoiceRecorder from './Voice/VoiceRecorder';
import VoicePlayer from './Voice/VoicePlayer';
import { Play } from 'lucide-react';

// PlayAllButton: Uses lucide-react Play icon
const PlayAllButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button
    style={{ marginLeft: 8, background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex', alignItems: 'center' }}
    title="Play all conversation audio"
    onClick={onClick}
  >
    <Play size={20} strokeWidth={2.2} style={{ verticalAlign: 'middle' }} />
  </button>
);

// ChatMessagePlayButton: Play icon for each chat message, styled for top-right corner in AI messages
const ChatMessagePlayButton: React.FC<{ onClick: () => void; className?: string }> = ({ onClick, className }) => (
  <button
    className={className}
    style={{
      background: 'linear-gradient(135deg, #6c63ff 60%, #48c6ef 100%)',
      border: 'none',
      borderRadius: '50%',
      cursor: 'pointer',
      padding: 4,
      boxShadow: '0 2px 8px rgba(76, 110, 245, 0.10)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'box-shadow 0.2s',
      color: '#fff',
    }}
    title="Play this message"
    onClick={onClick}
  >
    <Play size={18} strokeWidth={2.2} />
  </button>
);
import { ChatMessage, UserSpeechState } from '../../../../types/chatTypes';
import styles from './ChatFeature.module.css';

interface ChatFeatureProps {
  messages?: ChatMessage[];
  onSendMessage?: (message: ChatMessage) => void;
  currentUserId?: string;
  currentUserName?: string;
  userSpeechStates?: Map<string, UserSpeechState>;
  onSpeechStateChange?: (userId: string, state: Partial<UserSpeechState>) => void;
  isAIAssistanceEnabled?: boolean;
  sessionMode?: 'meeting' | 'connectAI';
  globalSpeechActive?: boolean; // Indicates global speech is running
  currentTranscript?: string; // Current live transcript from global speech
  captureSystemVoices?: boolean; // Whether to capture system/AI voices
  onCaptureSystemVoicesChange?: (enabled: boolean) => void; // Callback for checkbox change
  micMuted?: boolean; // Controls voice recording based on mic mute state
}

const ChatFeature: React.FC<ChatFeatureProps> = ({
  messages = [],
  onSendMessage,
  currentUserId = 'user-1',
  currentUserName = 'You',
  userSpeechStates = new Map(),
  onSpeechStateChange,
  isAIAssistanceEnabled = true,
  sessionMode = 'connectAI',
  globalSpeechActive = false,
  currentTranscript: globalTranscript = '',
  captureSystemVoices = false,
  onCaptureSystemVoicesChange
}) => {
  // Map message id to audio blob
  const [audioBlobs, setAudioBlobs] = useState<{ [id: string]: Blob }>({});
  const [pendingMessage, setPendingMessage] = useState<string>('');
  const [showRecorder, setShowRecorder] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [playAllQueue, setPlayAllQueue] = useState<string[] | null>(null);
  const [micMuted, setMicMuted] = useState(false); // Track mic mute state
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messages to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      const timeout = setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'end',
          inline: 'nearest'
        });
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [messages, globalTranscript]);

  const formatTime = (timestamp: Date): string => {
    const year = timestamp.getFullYear();
    const month = String(timestamp.getMonth() + 1).padStart(2, '0');
    const day = String(timestamp.getDate()).padStart(2, '0');
    
    // Convert to 12-hour format with AM/PM
    let hours = timestamp.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12
    const hours12 = String(hours).padStart(2, '0');
    
    const minutes = String(timestamp.getMinutes()).padStart(2, '0');
    const seconds = String(timestamp.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours12}:${minutes}:${seconds} ${ampm}`;
  };

  const getEmotionIcon = (emotion?: string): string => {
    switch (emotion) {
      case 'happy': return '😊';
      case 'excited': return '🤩';
      case 'calm': return '😌';
      case 'professional': return '💼';
      case 'friendly': return '😄';
      default: return '';
    }
  };

  const getEmotionLabel = (emotion?: string): string => {
    switch (emotion) {
      case 'happy': return 'Happy';
      case 'excited': return 'Excited';
      case 'calm': return 'Calm';
      case 'professional': return 'Professional';
      case 'friendly': return 'Friendly';
      default: return '';
    }
  };

  // Force re-render when transcript is cleared to immediately update UI
  useEffect(() => {
    if (!globalTranscript && userSpeechStates.get(currentUserId)?.currentTranscript) {
      // If the global transcript is cleared but the user speech state still has text, clear it
      onSpeechStateChange?.(currentUserId, { currentTranscript: '' });
    }
  }, [globalTranscript, userSpeechStates, currentUserId, onSpeechStateChange]);

  return (
    <div className={styles.chatFeatureContainer}>
      {/* Session Mode Indicator */}
      <div className={`${styles.modeIndicator} ${styles[sessionMode]}`}> 
        <span className={styles.modeIcon}> 
          {sessionMode === 'meeting' ? '📅' : '🤖'} 
        </span> 
        <span className={styles.modeLabel}> 
          {sessionMode === 'meeting' ? 'Meeting Mode' : 'ConnectAI Mode'} 
        </span> 
        {sessionMode === 'connectAI' && (
          <>
            <span className={`${styles.aiStatus} ${isAIAssistanceEnabled ? styles.active : styles.inactive}`}> 
              {isAIAssistanceEnabled ? 'AI Active' : 'AI Disabled'} 
            </span>
            {/* Play All Button next to AI Active */}
            <PlayAllButton onClick={() => {
              // Get all message ids with audio blobs, in order
              const ids = messages.filter(m => audioBlobs[m.id]).map(m => m.id);
              if (ids.length > 0) {
                setPlayAllQueue(ids);
                setPlayingId(ids[0]);
              }
            }} />
          </>
        )}
        
        {/* System Voice Capture Control */}
        <div className={styles.captureControl}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={captureSystemVoices}
              onChange={(e) => onCaptureSystemVoicesChange?.(e.target.checked)}
              className={styles.checkbox}
            />
            <span className={styles.checkboxText}>Capture System Voices</span>
          </label>
        </div>

        {/* Language Detection Indicator */}
        {/* <div className={styles.languageIndicator}>
          <span className={styles.languageIcon}>🌍</span>
          <span className={styles.languageText}>Auto-detecting all languages</span>
        </div> */}
      </div>

      {/* ...existing code... (no manual input/record UI) */}
      {/* Voice recording integration with live speech capture
          - When a new user message is appended (STT), record and store the audio blob
          - This requires VoiceRecorder to be started/stopped in sync with STT events
          - Start VoiceRecorder when live speech capture begins (if !micMuted)
          - Stop VoiceRecorder and save blob when STT message is finalized and appended
          - Store blob in audioBlobs using message id
          - Prevent VoiceRecorder from recording if micMuted is true
          - Wire up setMicMuted to your mic mute UI or system event (e.g., mute button in TopBar)
      */}
      {/* Example usage of VoiceRecorder with micMuted prop: */}
      {/*
        <VoiceRecorder
          micMuted={micMuted}
          onAudioRecorded={(blob) => {
            // Store blob in audioBlobs with message id
          }}
        />
      */}
  <div className={styles.chatMessages}>
        {/* Chat messages - Teams-like flow: older messages at top, newer at bottom */}
  {messages.map((msg) => {
          // Determine message alignment: self messages on right, others on left
          const isSelfMessage = msg.userId === currentUserId;
          const messageClass = isSelfMessage ? styles.selfMessage : styles.otherMessage;
          
          return (
            <div key={msg.id} className={`${styles.messageBubbleContainer} ${messageClass}`}>
              <div className={`${styles.messageBubble} ${styles[msg.type]} ${msg.isSpeaking ? styles.speaking : ''}`}>
                {/* AI messages show avatar and confidence */}
                {msg.type === 'ai' && (
                  <div className={styles.aiInfo} style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <span className={styles.aiAvatar}>🤖</span>
                    <span className={styles.aiName}>AI Assistant</span>
                    {msg.emotion && (
                      <span className={styles.emotionBadge} title={getEmotionLabel(msg.emotion)}>
                        {getEmotionIcon(msg.emotion)}
                      </span>
                    )}
                    {msg.confidence && (
                      <span className={styles.confidenceBadge}>
                        {Math.round(msg.confidence * 100)}%
                      </span>
                    )}
                    {msg.isSpeaking && (
                      <span className={styles.speakingBadge} title="AI is speaking">
                        🔊
                      </span>
                    )}
                    {/* Play button in top-right corner for AI message */}
                    <div style={{ position: 'absolute', top: 0, right: 0, zIndex: 2 }}>
                      <ChatMessagePlayButton onClick={() => setPlayingId(msg.id)} />
                    </div>
                  </div>
                )}
                {/* Message content */}
                <div className={styles.messageContent}>
                  {msg.content}
                    {/* Play icon and VoicePlayer only for current user's messages */}
                    {msg.userId === currentUserId && (
                      <>
                        <ChatMessagePlayButton onClick={() => {
                          if (playingId === msg.id) {
                            setPlayingId(null);
                          } else {
                            setPlayingId(msg.id);
                          }
                        }} />
                        {audioBlobs[msg.id] && (
                          <VoicePlayer
                            audioBlob={audioBlobs[msg.id]}
                            autoPlay={playingId === msg.id}
                            paused={playingId !== msg.id}
                            onEnded={() => {
                              // If playAllQueue is active, play next
                              if (playAllQueue && playAllQueue.length > 0) {
                                const idx = playAllQueue.indexOf(msg.id);
                                if (idx !== -1 && idx < playAllQueue.length - 1) {
                                  setPlayingId(playAllQueue[idx + 1]);
                                } else {
                                  setPlayAllQueue(null);
                                  setPlayingId(null);
                                }
                              } else {
                                setPlayingId(null);
                              }
                            }}
                          />
                        )}
                      </>
                    )}
                </div>
                {/* Message time with language detection */}
                <div className={styles.messageTime}>
                  {formatTime(msg.timestamp)}
                  {msg.type === 'speech' && <span className={styles.speechIndicator}>🎤</span>}
                  {msg.type === 'speech' && msg.language && (
                    <span className={styles.languageBadge} title={`Detected language: ${msg.language}`}>
                      {msg.language}
                    </span>
                  )}
                  {msg.isSpeaking && <span className={styles.speakingIndicator}>🔊 Speaking...</span>}
                </div>
              </div>
            </div>
          );
        })}

        {/* Auto-scroll anchor - Always at bottom for Teams-like behavior */}
        <div ref={messagesEndRef} />
      </div>

      {/* Status indicators moved to bottom area - shows global speech status */}
      {/* Example: Add a mic mute toggle for demo/testing (replace with your actual UI logic) */}
      {/*
        <button onClick={() => setMicMuted(m => !m)}>
          {micMuted ? 'Unmute Mic' : 'Mute Mic'}
        </button>
      */}
      <div className={styles.conversationStatusArea}>
        {/* Enhanced live transcription overlay showing global speech */}
        {!micMuted && (globalTranscript || userSpeechStates.get(currentUserId)?.currentTranscript) && (
          <div className={styles.liveTranscription}>
            <div className={styles.transcriptionHeader}>
              <span className={styles.transcriptionUser}>🎤 {currentUserName} is speaking:</span>
              <span className={styles.transcriptionStatus}>
                🔴 Live capture...
              </span>
            </div>
            <div className={styles.transcriptionContent}>
              "{globalTranscript || userSpeechStates.get(currentUserId)?.currentTranscript || ''}"
            </div>
          </div>
        )}
        {micMuted && (
          <div className={styles.statusIndicator}>
            <div className={styles.inactiveState}>
              <span className={styles.statusIcon}>⏸️</span>
              <span className={styles.statusText}>Speech capture paused</span>
            </div>
          </div>
        )}

        {/* Global speech status indicator */}
        {!globalTranscript && !userSpeechStates.get(currentUserId)?.currentTranscript && (
          <div className={styles.statusIndicator}>
            {globalSpeechActive ? (
              <div className={styles.activeState}>
                <span className={styles.statusIcon}>🎤</span>
                <span className={styles.statusText}>Global speech capture ready</span>
                <span className={styles.statusDetail}>Continuous voice recording active</span>
              </div>
            ) : (
              <div className={styles.inactiveState}>
                <span className={styles.statusIcon}>⏸️</span>
                <span className={styles.statusText}>Speech capture paused</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatFeature;