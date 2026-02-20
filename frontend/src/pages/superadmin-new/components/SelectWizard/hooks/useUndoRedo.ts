/**
 * useUndoRedo Hook
 * Purpose: Manage undo/redo functionality for selection operations
 * Features: History tracking, undo/redo operations, state restoration
 */

import { useState, useCallback, useMemo } from 'react';
import { HistoryState } from '../types';

interface UseUndoRedoProps<T> {
  enabled?: boolean;
  maxHistorySize?: number;
  onUndo?: (state: HistoryState<T>) => void;
  onRedo?: (state: HistoryState<T>) => void;
}

interface UseUndoRedoReturn<T> {
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;
  addToHistory: (state: HistoryState<T>) => void;
  clearHistory: () => void;
  getHistorySize: () => number;
  getCurrentHistoryIndex: () => number;
  getHistory: () => HistoryState<T>[];
}

export const useUndoRedo = <T extends Record<string, any>>({
  enabled = true,
  maxHistorySize = 50,
  onUndo,
  onRedo
}: UseUndoRedoProps<T> = {}): UseUndoRedoReturn<T> => {

  // =================== STATE ===================
  const [history, setHistory] = useState<HistoryState<T>[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);

  // =================== COMPUTED VALUES ===================
  const canUndo = useMemo(() => {
    return enabled && currentIndex > 0;
  }, [enabled, currentIndex]);

  const canRedo = useMemo(() => {
    return enabled && currentIndex < history.length - 1;
  }, [enabled, currentIndex, history.length]);

  // =================== HISTORY MANAGEMENT ===================
  const addToHistory = useCallback((state: HistoryState<T>) => {
    if (!enabled) return;

    setHistory(prevHistory => {
      // Remove any future history if we're not at the end
      const newHistory = prevHistory.slice(0, currentIndex + 1);
      
      // Add new state
      newHistory.push({
        ...state,
        timestamp: new Date()
      });

      // Limit history size
      if (newHistory.length > maxHistorySize) {
        newHistory.shift(); // Remove oldest entry
        setCurrentIndex(prev => Math.max(0, prev)); // Adjust index
      } else {
        setCurrentIndex(newHistory.length - 1);
      }

      return newHistory;
    });
  }, [enabled, currentIndex, maxHistorySize]);

  const clearHistory = useCallback(() => {
    setHistory([]);
    setCurrentIndex(-1);
  }, []);

  // =================== UNDO/REDO OPERATIONS ===================
  const undo = useCallback(() => {
    if (!canUndo) return;

    const targetIndex = currentIndex - 1;
    const targetState = history[targetIndex];
    
    if (targetState) {
      setCurrentIndex(targetIndex);
      onUndo?.(targetState);
    }
  }, [canUndo, currentIndex, history, onUndo]);

  const redo = useCallback(() => {
    if (!canRedo) return;

    const targetIndex = currentIndex + 1;
    const targetState = history[targetIndex];
    
    if (targetState) {
      setCurrentIndex(targetIndex);
      onRedo?.(targetState);
    }
  }, [canRedo, currentIndex, history, onRedo]);

  // =================== UTILITY FUNCTIONS ===================
  const getHistorySize = useCallback(() => {
    return history.length;
  }, [history.length]);

  const getCurrentHistoryIndex = useCallback(() => {
    return currentIndex;
  }, [currentIndex]);

  const getHistory = useCallback(() => {
    return [...history]; // Return a copy to prevent external mutations
  }, [history]);

  // =================== KEYBOARD SHORTCUTS ===================
  // This could be moved to a separate hook if needed
  // useEffect(() => {
  //   const handleKeyDown = (event: KeyboardEvent) => {
  //     if (enabled && (event.ctrlKey || event.metaKey)) {
  //       if (event.key === 'z' && !event.shiftKey) {
  //         event.preventDefault();
  //         undo();
  //       } else if ((event.key === 'y') || (event.key === 'z' && event.shiftKey)) {
  //         event.preventDefault();
  //         redo();
  //       }
  //     }
  //   };

  //   document.addEventListener('keydown', handleKeyDown);
  //   return () => document.removeEventListener('keydown', handleKeyDown);
  // }, [enabled, undo, redo]);

  // =================== RETURN ===================
  return {
    canUndo,
    canRedo,
    undo,
    redo,
    addToHistory,
    clearHistory,
    getHistorySize,
    getCurrentHistoryIndex,
    getHistory
  };
};

export default useUndoRedo;
