import React, { useState, useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';
import './AutoSaveIndicator.css';

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

interface AutoSaveIndicatorProps {
  status: SaveStatus;
  lastSaved?: Date;
  error?: string;
  className?: string;
  showLastSaved?: boolean;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'inline';
}

const AutoSaveIndicator: React.FC<AutoSaveIndicatorProps> = ({
  status,
  lastSaved,
  error,
  className = '',
  showLastSaved = true,
  position = 'top-right',
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (status === 'saving' || status === 'error') {
      setIsVisible(true);
    } else if (status === 'saved') {
      setIsVisible(true);
      const timer = setTimeout(() => setIsVisible(false), 3000);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [status]);

  const getStatusIcon = () => {
    switch (status) {
      case 'saving':
        return <LoadingSpinner size="sm" color="primary" />;
      case 'saved':
        return <span className="status-icon saved">✓</span>;
      case 'error':
        return <span className="status-icon error">⚠</span>;
      default:
        return null;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'saving':
        return 'Saving...';
      case 'saved':
        return 'Saved';
      case 'error':
        return error || 'Save failed';
      default:
        return '';
    }
  };

  const formatLastSaved = (date: Date) => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) {
      return 'Just now';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} min ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  if (!isVisible && status === 'idle') return null;

  return (
    <div
      className={`auto-save-indicator ${position} ${status} ${className} ${isVisible ? 'visible' : ''}`}
    >
      <div className="indicator-content">
        {getStatusIcon()}
        <span className="status-text">{getStatusText()}</span>
      </div>

      {showLastSaved && lastSaved && status === 'saved' && (
        <div className="last-saved">
          <span className="last-saved-text">Last saved: {formatLastSaved(lastSaved)}</span>
        </div>
      )}

      {status === 'error' && error && (
        <div className="error-details">
          <span className="error-text">{error}</span>
        </div>
      )}
    </div>
  );
};

// Hook for managing auto-save functionality
export const useAutoSave = (
  data: any,
  saveFunction: (data: any) => Promise<void>,
  delay: number = 2000,
) => {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [lastSaved, setLastSaved] = useState<Date | undefined>();
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!data) return;

    setSaveStatus('saving');
    const timeoutId = setTimeout(async () => {
      try {
        await saveFunction(data);
        setSaveStatus('saved');
        setLastSaved(new Date());
        setError('');
      } catch (err) {
        setSaveStatus('error');
        setError(err instanceof Error ? err.message : 'Save failed');
      }
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [data, saveFunction, delay]);

  const manualSave = async () => {
    setSaveStatus('saving');
    try {
      await saveFunction(data);
      setSaveStatus('saved');
      setLastSaved(new Date());
      setError('');
    } catch (err) {
      setSaveStatus('error');
      setError(err instanceof Error ? err.message : 'Save failed');
    }
  };

  return {
    saveStatus,
    lastSaved,
    error,
    manualSave,
  };
};

export default AutoSaveIndicator;
