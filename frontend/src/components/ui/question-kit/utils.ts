// ==============================================
// INTERACTIVE QUESTION KIT - UTILITY FUNCTIONS
// Helper functions for question components
// ==============================================

import { ValidationRule, ValidationResult } from './types';

// ===================
// VALIDATION UTILITIES
// ===================

export const validateAnswer = (value: any, rules: ValidationRule[]): ValidationResult => {
  const errors: string[] = [];
  
  for (const rule of rules) {
    switch (rule.type) {
      case 'required':
        if (!value || (typeof value === 'string' && value.trim() === '')) {
          errors.push(rule.message);
        }
        break;
        
      case 'minLength':
        if (typeof value === 'string' && value.length < rule.value) {
          errors.push(rule.message);
        }
        break;
        
      case 'maxLength':
        if (typeof value === 'string' && value.length > rule.value) {
          errors.push(rule.message);
        }
        break;
        
      case 'pattern':
        if (typeof value === 'string' && !new RegExp(rule.value).test(value)) {
          errors.push(rule.message);
        }
        break;
        
      case 'custom':
        if (rule.validator && !rule.validator(value)) {
          errors.push(rule.message);
        }
        break;
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// ===================
// ANIMATION UTILITIES
// ===================

export const addAnimationClass = (
  element: HTMLElement | null, 
  className: string, 
  duration: number = 1000
): void => {
  if (!element) return;
  
  element.classList.add(className);
  setTimeout(() => {
    element.classList.remove(className);
  }, duration);
};

export const triggerCelebration = (element: HTMLElement | null): void => {
  addAnimationClass(element, 'animate-celebration', 1000);
};

export const triggerCorrectFeedback = (element: HTMLElement | null): void => {
  addAnimationClass(element, 'animate-correct', 600);
};

export const triggerIncorrectFeedback = (element: HTMLElement | null): void => {
  addAnimationClass(element, 'animate-incorrect', 500);
};

// ===================
// DRAG & DROP UTILITIES
// ===================

export const createDragImage = (text: string, darkMode: boolean = false): HTMLElement => {
  const dragImage = document.createElement('div');
  dragImage.textContent = text;
  dragImage.style.cssText = `
    position: absolute;
    top: -1000px;
    left: -1000px;
    background: ${darkMode ? '#1f2937' : '#ffffff'};
    border: 2px solid ${darkMode ? '#374151' : '#e5e7eb'};
    border-radius: 0.375rem;
    padding: 0.5rem 1rem;
    font-weight: 500;
    color: ${darkMode ? '#f9fafb' : '#111827'};
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    pointer-events: none;
    z-index: 1000;
  `;
  document.body.appendChild(dragImage);
  return dragImage;
};

export const cleanupDragImage = (dragImage: HTMLElement): void => {
  if (dragImage && dragImage.parentNode) {
    dragImage.parentNode.removeChild(dragImage);
  }
};

// ===================
// TIMING UTILITIES
// ===================

export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const formatDuration = (seconds: number): string => {
  if (seconds < 60) {
    return `${seconds}s`;
  } else if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${minutes}m ${secs}s` : `${minutes}m`;
  } else {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }
};

// ===================
// SCORING UTILITIES
// ===================

export const calculatePercentage = (correct: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
};

export const getGradeLetter = (percentage: number): string => {
  if (percentage >= 90) return 'A';
  if (percentage >= 80) return 'B';
  if (percentage >= 70) return 'C';
  if (percentage >= 60) return 'D';
  return 'F';
};

export const getScoreColor = (percentage: number, darkMode: boolean = false): string => {
  if (percentage >= 80) {
    return darkMode ? '#34d399' : '#10b981'; // Green
  } else if (percentage >= 60) {
    return darkMode ? '#fbbf24' : '#f59e0b'; // Yellow
  } else {
    return darkMode ? '#f87171' : '#ef4444'; // Red
  }
};

// ===================
// ARRAY UTILITIES
// ===================

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const isArrayEqual = <T>(arr1: T[], arr2: T[]): boolean => {
  if (arr1.length !== arr2.length) return false;
  return arr1.every((value, index) => value === arr2[index]);
};

export const findDuplicates = <T>(array: T[]): T[] => {
  const seen = new Set<T>();
  const duplicates = new Set<T>();
  
  for (const item of array) {
    if (seen.has(item)) {
      duplicates.add(item);
    } else {
      seen.add(item);
    }
  }
  
  return Array.from(duplicates);
};

// ===================
// STRING UTILITIES
// ===================

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
};

export const stripHtml = (html: string): string => {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || div.innerText || '';
};

export const highlightText = (text: string, searchTerm: string): string => {
  if (!searchTerm) return text;
  const regex = new RegExp(`(${searchTerm})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
};

// ===================
// ACCESSIBILITY UTILITIES
// ===================

export const announceToScreenReader = (message: string): void => {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', 'polite');
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  
  document.body.appendChild(announcement);
  
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
};

export const focusElement = (element: HTMLElement | null, options?: FocusOptions): void => {
  if (element) {
    element.focus(options);
  }
};

export const getAriaLabel = (action: string, item: string): string => {
  return `${action} ${item}`;
};

// ===================
// LOCAL STORAGE UTILITIES
// ===================

export const saveToLocalStorage = (key: string, data: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to save to localStorage:', error);
  }
};

export const loadFromLocalStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.warn('Failed to load from localStorage:', error);
    return defaultValue;
  }
};

export const removeFromLocalStorage = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.warn('Failed to remove from localStorage:', error);
  }
};

// ===================
// DEBOUNCE/THROTTLE UTILITIES
// ===================

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// ===================
// MEDIA UTILITIES
// ===================

export const isValidImageUrl = (url: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
};

export const getFileExtension = (filename: string): string => {
  return filename.slice(((filename.lastIndexOf('.') - 1) >>> 0) + 2);
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// ===================
// RANDOM UTILITIES
// ===================

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const getRandomColor = (): string => {
  const colors = [
    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', 
    '#8b5cf6', '#06b6d4', '#84cc16', '#f97316'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

export const getRandomElement = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};