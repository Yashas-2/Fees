import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Mic } from 'lucide-react';
import './ChatWindow.css';

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  message: string;
  timestamp: Date;
  type: 'speech' | 'text';
}

interface ChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ChatMessage[];
  onSendMessage?: (message: string) => void;
  currentUserId: string;
  className?: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  currentUserId,
  className = '',
}) => {
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (inputMessage.trim() && onSendMessage) {
      onSendMessage(inputMessage.trim());
      setInputMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getMessageClassName = (message: ChatMessage) => {
    const baseClass = 'chat-message';
    const typeClass = message.type === 'speech' ? 'speech-message' : 'text-message';
    const ownerClass = message.userId === currentUserId ? 'own-message' : 'other-message';
    return `${baseClass} ${typeClass} ${ownerClass}`;
  };

  if (!isOpen) return null;

  return (
    <div className={`chat-window ${className}`}>
      {/* Header */}
      <div className="chat-header">
        <div className="chat-title">
          <MessageCircle size={18} />
          <span>Meeting Chat</span>
          <div className="message-count">
            {messages.length} {messages.length === 1 ? 'message' : 'messages'}
          </div>
        </div>
        <button 
          className="close-chat-btn"
          onClick={onClose}
          title="Close chat"
          aria-label="Close chat window"
        >
          <X size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="chat-messages" ref={messagesContainerRef}>
        {messages.length === 0 ? (
          <div className="empty-chat">
            <MessageCircle size={32} className="empty-icon" />
            <p>No messages yet</p>
            <p className="empty-subtitle">Speech will appear here automatically when participants speak</p>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={getMessageClassName(message)}>
              <div className="message-header">
                <span className="message-author">{message.userName}</span>
                <span className="message-time">{formatTime(message.timestamp)}</span>
                {message.type === 'speech' && (
                  <Mic size={12} className="speech-indicator" title="Speech-to-text" />
                )}
              </div>
              <div className="message-content">
                {message.message}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      {onSendMessage && (
        <div className="chat-input-area">
          <div className="chat-input-container">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="chat-input"
              rows={1}
              maxLength={500}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="send-btn"
              title="Send message"
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </div>
          <div className="input-info">
            <span className="char-count">{inputMessage.length}/500</span>
            <span className="input-hint">Press Enter to send</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWindow;