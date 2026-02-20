import React, { useState } from 'react';
import './ReactionsFeature.css';

const ReactionsFeature: React.FC = () => {
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null);

  const reactions = [
    { emoji: '👍', name: 'Thumbs Up', key: 'thumbsup' },
    { emoji: '👎', name: 'Thumbs Down', key: 'thumbsdown' },
    { emoji: '👏', name: 'Clap', key: 'clap' },
    { emoji: '😂', name: 'Laugh', key: 'laugh' },
    { emoji: '❤️', name: 'Heart', key: 'heart' },
    { emoji: '😮', name: 'Surprised', key: 'surprised' },
    { emoji: '😢', name: 'Sad', key: 'sad' },
    { emoji: '🔥', name: 'Fire', key: 'fire' },
    { emoji: '🎉', name: 'Party', key: 'party' },
    { emoji: '💯', name: 'Perfect', key: 'perfect' },
    { emoji: '🤔', name: 'Thinking', key: 'thinking' },
    { emoji: '😍', name: 'Love Eyes', key: 'loveeyes' },
  ];

  const handleReactionClick = (reactionKey: string) => {
    setSelectedReaction(reactionKey);
    // Here you would typically send the reaction to other participants
    console.log('Reaction sent:', reactionKey);
    
    // Auto-clear selection after a brief moment
    setTimeout(() => {
      setSelectedReaction(null);
    }, 1000);
  };

  return (
    <div className="reactions-feature-container">
      <div className="reactions-header">
        <h4>Express Yourself</h4>
        <p>Send quick reactions to the meeting</p>
      </div>

      <div className="reactions-grid">
        {reactions.map((reaction) => (
          <button
            key={reaction.key}
            className={`reaction-btn ${selectedReaction === reaction.key ? 'selected' : ''}`}
            onClick={() => handleReactionClick(reaction.key)}
            title={reaction.name}
          >
            <span className="reaction-emoji">{reaction.emoji}</span>
            <span className="reaction-name">{reaction.name}</span>
          </button>
        ))}
      </div>

      <div className="reactions-footer">
        <div className="reactions-info">
          <span className="info-icon">💡</span>
          <span className="info-text">
            Reactions appear briefly to all participants
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReactionsFeature;