import React from 'react';
import { Lightbulb, AlertCircle, CheckCircle, XCircle, Info } from 'lucide-react';
import './common.css';

// ==============================================
// COMMON UI COMPONENTS FOR QUESTIONS
// ==============================================

// Question Wrapper Component
export const QuestionWrapper = ({
  children,
  darkMode = false,
  className = ''
}) => {
  return (
    <div className={`qk-question-wrapper ${darkMode ? 'dark' : ''} ${className}`}>
      {children}
    </div>
  );
};

// Question Text Component
export const QuestionText = ({
  children,
  subtitle,
  darkMode = false
}) => {
  return (
    <div>
      <div className={`qk-question-text ${darkMode ? 'dark' : ''}`}>
        {children}
      </div>
      {subtitle && (
        <div className={`qk-question-subtitle ${darkMode ? 'dark' : ''}`}>
          {subtitle}
        </div>
      )}
    </div>
  );
};

// Media Component
export const MediaComponent = ({
  media,
  darkMode = false
}) => {
  return (
    <div className="qk-media-container">
      {media.type === 'image' && (
        <img
          src={media.url}
          alt={media.alt || 'Question media'}
          className={`qk-media-image ${darkMode ? 'dark' : ''}`}
        />
      )}
      {media.type === 'video' && (
        <video
          src={media.url}
          controls
          className={`qk-media-video ${darkMode ? 'dark' : ''}`}
        />
      )}
      {media.type === 'audio' && (
        <audio
          src={media.url}
          controls
          className="w-full"
        />
      )}
      {media.caption && (
        <p className={`text-sm mt-2 text-center ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          {media.caption}
        </p>
      )}
    </div>
  );
};

// Feedback Panel Component
export const FeedbackPanel = ({
  type,
  children,
  darkMode = false,
  showIcon = true
}) => {
  const getIcon = () => {
    switch (type) {
      case 'success': return <CheckCircle className="w-5 h-5" />;
      case 'error': return <XCircle className="w-5 h-5" />;
      case 'warning': return <AlertCircle className="w-5 h-5" />;
      case 'info': return <Info className="w-5 h-5" />;
      default: return null;
    }
  };

  return (
    <div className={`qk-feedback-panel ${type} ${darkMode ? 'dark' : ''}`}>
      {showIcon && getIcon()}
      <div>{children}</div>
    </div>
  );
};

// Hint Component
export const Hint = ({
  hint,
  darkMode = false,
  isVisible = true,
  onToggle
}) => {
  if (!isVisible) {
    return (
      <button
        onClick={onToggle}
        className={`qk-btn-secondary ${darkMode ? 'dark' : ''} qk-gap-sm`}
      >
        <Lightbulb className="w-4 h-4" />
        Show Hint
      </button>
    );
  }

  return (
    <div className={`qk-hint ${darkMode ? 'dark' : ''}`}>
      <Lightbulb className="qk-hint-icon" />
      <span>{hint}</span>
    </div>
  );
};

// Draggable Item Component
export const DraggableItem = ({
  id,
  content,
  isDragging = false,
  darkMode = false,
  onDragStart,
  onDragEnd,
  className = '',
  disabled = false
}) => {
  const handleDragStart = (e) => {
    if (disabled) return;
    e.dataTransfer.setData('text/plain', id);
    if (onDragStart) onDragStart(id);
  };

  return (
    <div
      draggable={!disabled}
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      className={`qk-draggable-item ${darkMode ? 'dark' : ''} ${
        isDragging ? 'dragging' : ''
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {content}
    </div>
  );
};

// Drop Zone Component
export const DropZone = ({
  id,
  label,
  isDragOver = false,
  isFilled = false,
  darkMode = false,
  onDrop,
  onDragOver,
  onDragLeave,
  children,
  className = ''
}) => {
  const handleDragOver = (e) => {
    e.preventDefault();
    if (onDragOver) onDragOver(id);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData('text/plain');
    if (onDrop) onDrop(itemId, id);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={onDragLeave}
      onDrop={handleDrop}
      className={`qk-drop-zone ${darkMode ? 'dark' : ''} ${
        isDragOver ? 'drag-over' : ''
      } ${isFilled ? 'filled' : ''} ${className}`}
    >
      {children || (
        <span className="qk-text-muted">
          {isFilled ? 'Drop zone filled' : label}
        </span>
      )}
    </div>
  );
};

// Interactive Button Component
export const InteractiveButton = ({
  variant,
  children,
  onClick,
  disabled = false,
  darkMode = false,
  className = '',
  icon,
  loading = false
}) => {
  const getButtonClass = () => {
    switch (variant) {
      case 'primary': return 'qk-btn-primary';
      case 'secondary': return 'qk-btn-secondary';
      case 'success': return 'qk-btn-success';
      default: return 'qk-btn-primary';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${getButtonClass()} ${darkMode ? 'dark' : ''} ${className}`}
    >
      {loading ? (
        <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
      ) : (
        icon
      )}
      <span>{children}</span>
    </button>
  );
};

// Instructor Panel Component
export const InstructorPanel = ({
  title,
  children,
  darkMode = false,
  className = ''
}) => {
  return (
    <div className={`qk-instructor-panel ${darkMode ? 'dark' : ''} ${className}`}>
      <div className={`qk-instructor-panel-title ${darkMode ? 'dark' : ''}`}>
        {title}
      </div>
      {children}
    </div>
  );
};

// Progress Indicator Component
export const ProgressIndicator = ({
  current,
  total,
  darkMode = false,
  showNumbers = true
}) => {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full">
      {showNumbers && (
        <div className={`qk-flex qk-flex-between qk-text-muted text-sm mb-2 ${
          darkMode ? 'dark' : ''
        }`}>
          <span>Progress</span>
          <span>{current}/{total}</span>
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full h-2 ${
        darkMode ? 'bg-gray-700' : ''
      }`}>
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

// Loading Spinner Component
export const LoadingSpinner = ({
  size = 'md',
  darkMode = false
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  return (
    <div className="qk-flex qk-flex-center">
      <div className={`animate-spin rounded-full border-2 ${
        darkMode ? 'border-gray-600 border-t-white' : 'border-gray-300 border-t-blue-600'
      } ${sizeClasses[size]}`} />
    </div>
  );
};

// Timer Component
export const Timer = ({
  timeLeft,
  totalTime,
  darkMode = false,
  onTimeUp
}) => {
  const percentage = (timeLeft / totalTime) * 100;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  React.useEffect(() => {
    if (timeLeft === 0) {
      if (onTimeUp) onTimeUp();
    }
  }, [timeLeft, onTimeUp]);

  const getColor = () => {
    if (percentage > 50) return 'text-green-600';
    if (percentage > 20) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className={`qk-flex qk-flex-center qk-gap-md ${getColor()}`}>
      <div className="text-sm font-medium">
        {minutes}:{seconds.toString().padStart(2, '0')}
      </div>
      <div className={`w-20 bg-gray-200 rounded-full h-2 ${
        darkMode ? 'bg-gray-700' : ''
      }`}>
        <div
          className={`h-2 rounded-full transition-all duration-1000 ${
            percentage > 20 ? 'bg-current' : 'bg-red-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
