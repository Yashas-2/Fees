import React from 'react';
import './LoadingSpinner.module.css';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="loading-container">
      <div className="loading-content">
        <div className="spinner-container">
          <div className="spinner"></div>
          <div className="spinner-glow"></div>
        </div>
        <h3 className="loading-title">Loading Exams...</h3>
        <p className="loading-subtitle">Finding the best opportunities for you</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;