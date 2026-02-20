import React from 'react';
import './PeopleFeature.css';

const PeopleFeature: React.FC = () => {
  const participants = [
    { id: 1, name: 'You', status: 'host', avatar: 'U', mic: true, camera: true },
    { id: 2, name: 'Rakshith', status: 'participant', avatar: 'R', mic: true, camera: false },
    { id: 3, name: 'John Doe', status: 'participant', avatar: 'J', mic: false, camera: true },
    { id: 4, name: 'Jane Smith', status: 'participant', avatar: 'JS', mic: true, camera: true },
  ];

  return (
    <div className="people-feature-container">
      <div className="people-header">
        <div className="participants-count">
          <span>{participants.length} Participants</span>
        </div>
        <div className="people-actions">
          <button className="people-action-btn" title="Invite">
            <span>👥➕</span>
          </button>
          <button className="people-action-btn" title="Settings">
            <span>⚙️</span>
          </button>
        </div>
      </div>

      <div className="participants-list">
        {participants.map((participant) => (
          <div key={participant.id} className="participant-item">
            <div className="participant-avatar">
              <span>{participant.avatar}</span>
            </div>
            <div className="participant-info">
              <div className="participant-name">
                {participant.name}
                {participant.status === 'host' && (
                  <span className="host-badge">Host</span>
                )}
              </div>
              <div className="participant-status">
                <span className={`status-indicator ${participant.mic ? 'active' : 'inactive'}`}>
                  🎤
                </span>
                <span className={`status-indicator ${participant.camera ? 'active' : 'inactive'}`}>
                  📹
                </span>
              </div>
            </div>
            <div className="participant-actions">
              <button className="participant-action-btn" title="More">
                <span>⋯</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="people-footer">
        <button className="invite-btn">
          <span>➕</span>
          Invite People
        </button>
      </div>
    </div>
  );
};

export default PeopleFeature;