/**
 * useFullscreen Hook
 * Purpose: Handle fullscreen mode functionality
 * Features: Enter/exit fullscreen, keyboard shortcuts, state management
 */

import { useState, useEffect, useCallback } from 'react';

interface UseFullscreenProps {
  element?: HTMLElement | null;
  onToggle?: (isFullscreen: boolean) => void;
  onError?: (error: Error) => void;
}

interface UseFullscreenReturn {
  isFullscreen: boolean;
  toggle: () => void;
  enter: () => void;
  exit: () => void;
  isSupported: boolean;
}

export const useFullscreen = ({
  element,
  onToggle,
  onError
}: UseFullscreenProps = {}): UseFullscreenReturn => {

  // =================== STATE ===================
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // =================== FULLSCREEN API DETECTION ===================
  const isSupported = (() => {
    try {
      return !!(
        document.fullscreenEnabled ||
        (document as any).webkitFullscreenEnabled ||
        (document as any).mozFullScreenEnabled ||
        (document as any).msFullscreenEnabled
      );
    } catch (error) {
      console.warn('Fullscreen API detection failed:', error);
      return false;
    }
  })();

  // =================== FULLSCREEN METHODS ===================
  const getFullscreenElement = (): Element | null => {
    return (
      document.fullscreenElement ||
      (document as any).webkitFullscreenElement ||
      (document as any).mozFullScreenElement ||
      (document as any).msFullscreenElement ||
      null
    );
  };

  const requestFullscreen = async (elem: HTMLElement): Promise<void> => {
    try {
      if (elem.requestFullscreen) {
        await elem.requestFullscreen();
      } else if ((elem as any).webkitRequestFullscreen) {
        await (elem as any).webkitRequestFullscreen();
      } else if ((elem as any).mozRequestFullScreen) {
        await (elem as any).mozRequestFullScreen();
      } else if ((elem as any).msRequestFullscreen) {
        await (elem as any).msRequestFullscreen();
      } else {
        console.warn('No fullscreen API method available');
        return;
      }
    } catch (error) {
      console.warn('Fullscreen request failed:', error);
      return;
    }
  };

  const exitFullscreen = async (): Promise<void> => {
    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        await (document as any).webkitExitFullscreen();
      } else if ((document as any).mozCancelFullScreen) {
        await (document as any).mozCancelFullScreen();
      } else if ((document as any).msExitFullscreen) {
        await (document as any).msExitFullscreen();
      } else {
        console.warn('No exit fullscreen API method available');
        return;
      }
    } catch (error) {
      console.warn('Exit fullscreen failed:', error);
      return;
    }
  };

  // =================== HANDLERS ===================
  const enter = useCallback(async () => {
    if (!isSupported) {
      console.warn('Fullscreen is not supported in this environment');
      onError?.(new Error('Fullscreen is not supported'));
      return;
    }

    try {
      const targetElement = element || document.documentElement;
      await requestFullscreen(targetElement);
    } catch (error) {
      console.warn('Failed to enter fullscreen:', error);
      onError?.(error as Error);
    }
  }, [element, isSupported, onError]);

  const exit = useCallback(async () => {
    if (!isSupported) {
      console.warn('Fullscreen is not supported in this environment');
      onError?.(new Error('Fullscreen is not supported'));
      return;
    }

    try {
      await exitFullscreen();
    } catch (error) {
      console.warn('Failed to exit fullscreen:', error);
      onError?.(error as Error);
    }
  }, [isSupported, onError]);

  const toggle = useCallback(async () => {
    if (isFullscreen) {
      await exit();
    } else {
      await enter();
    }
  }, [isFullscreen, enter, exit]);

  // =================== FULLSCREEN CHANGE LISTENER ===================
  useEffect(() => {
    const handleFullscreenChange = () => {
      const fullscreenElement = getFullscreenElement();
      const newIsFullscreen = !!fullscreenElement;
      
      setIsFullscreen(newIsFullscreen);
      onToggle?.(newIsFullscreen);
    };

    // Add event listeners for different browsers
    const events = [
      'fullscreenchange',
      'webkitfullscreenchange',
      'mozfullscreenchange',
      'msfullscreenchange'
    ];

    events.forEach(event => {
      document.addEventListener(event, handleFullscreenChange);
    });

    // Cleanup
    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleFullscreenChange);
      });
    };
  }, [onToggle]);

  // =================== KEYBOARD SHORTCUTS ===================
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // F11 key or Escape key
      if (event.key === 'F11') {
        event.preventDefault();
        toggle();
      } else if (event.key === 'Escape' && isFullscreen) {
        exit();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen, toggle, exit]);

  // =================== RETURN ===================
  return {
    isFullscreen,
    toggle,
    enter,
    exit,
    isSupported
  };
};

export default useFullscreen;
