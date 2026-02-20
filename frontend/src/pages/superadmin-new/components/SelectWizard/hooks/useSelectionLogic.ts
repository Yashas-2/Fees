/**
 * useSelectionLogic Hook
 * Purpose: Manage item selection/deselection logic
 * Features: Add/remove items, prevent duplicates, track selections
 */

import { useState, useCallback, useMemo } from 'react';

interface UseSelectionLogicProps<T> {
  availableItems: T[];
  selectedItems: T[];
  keyField: string;
  onChange?: (selectedItems: T[]) => void;
}

interface UseSelectionLogicReturn<T> {
  selectedItems: T[];
  isSelected: (item: T) => boolean;
  selectItem: (item: T) => void;
  deselectItem: (item: T) => void;
  selectMultiple: (items: T[]) => void;
  deselectMultiple: (items: T[]) => void;
  clearSelection: () => void;
  moveItem: (fromIndex: number, toIndex: number) => void;
  getSelectedCount: () => number;
  getTotalMarks: () => number;
}

export const useSelectionLogic = <T extends Record<string, any>>({
  availableItems,
  selectedItems,
  keyField,
  onChange
}: UseSelectionLogicProps<T>): UseSelectionLogicReturn<T> => {

  // =================== SELECTION STATE ===================
  const [internalSelectedItems, setInternalSelectedItems] = useState<T[]>(selectedItems);

  // Use controlled or uncontrolled mode
  const currentSelectedItems = selectedItems.length >= 0 ? selectedItems : internalSelectedItems;

  // =================== HELPER FUNCTIONS ===================
  const updateSelection = useCallback((newItems: T[]) => {
    if (selectedItems.length >= 0) {
      // Controlled mode - call onChange
      onChange?.(newItems);
    } else {
      // Uncontrolled mode - update internal state
      setInternalSelectedItems(newItems);
      onChange?.(newItems);
    }
  }, [selectedItems.length, onChange]);

  const isSelected = useCallback((item: T): boolean => {
    return currentSelectedItems.some(selected => 
      selected[keyField] === item[keyField]
    );
  }, [currentSelectedItems, keyField]);

  // =================== SELECTION OPERATIONS ===================
  const selectItem = useCallback((item: T) => {
    if (!isSelected(item)) {
      const newItems = [...currentSelectedItems, item];
      updateSelection(newItems);
    }
  }, [currentSelectedItems, isSelected, updateSelection]);

  const deselectItem = useCallback((item: T) => {
    if (isSelected(item)) {
      const newItems = currentSelectedItems.filter(selected => 
        selected[keyField] !== item[keyField]
      );
      updateSelection(newItems);
    }
  }, [currentSelectedItems, isSelected, keyField, updateSelection]);

  const selectMultiple = useCallback((items: T[]) => {
    const uniqueNewItems = items.filter(item => !isSelected(item));
    if (uniqueNewItems.length > 0) {
      const newItems = [...currentSelectedItems, ...uniqueNewItems];
      updateSelection(newItems);
    }
  }, [currentSelectedItems, isSelected, updateSelection]);

  const deselectMultiple = useCallback((items: T[]) => {
    const itemsToRemove = new Set(items.map(item => item[keyField]));
    const newItems = currentSelectedItems.filter(selected => 
      !itemsToRemove.has(selected[keyField])
    );
    if (newItems.length !== currentSelectedItems.length) {
      updateSelection(newItems);
    }
  }, [currentSelectedItems, keyField, updateSelection]);

  const clearSelection = useCallback(() => {
    if (currentSelectedItems.length > 0) {
      updateSelection([]);
    }
  }, [currentSelectedItems.length, updateSelection]);

  const moveItem = useCallback((fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || 
        fromIndex >= currentSelectedItems.length || toIndex >= currentSelectedItems.length) {
      return;
    }

    const newItems = [...currentSelectedItems];
    const [movedItem] = newItems.splice(fromIndex, 1);
    newItems.splice(toIndex, 0, movedItem);
    updateSelection(newItems);
  }, [currentSelectedItems, updateSelection]);

  // =================== COMPUTED VALUES ===================
  const getSelectedCount = useCallback((): number => {
    return currentSelectedItems.length;
  }, [currentSelectedItems.length]);

  const getTotalMarks = useCallback((): number => {
    return currentSelectedItems.reduce((sum, item) => {
      return sum + (item.Marks || item.Points || item.marks || item.points || 0);
    }, 0);
  }, [currentSelectedItems]);

  // =================== MEMOIZED RETURN ===================
  return useMemo(() => ({
    selectedItems: currentSelectedItems,
    isSelected,
    selectItem,
    deselectItem,
    selectMultiple,
    deselectMultiple,
    clearSelection,
    moveItem,
    getSelectedCount,
    getTotalMarks
  }), [
    currentSelectedItems,
    isSelected,
    selectItem,
    deselectItem,
    selectMultiple,
    deselectMultiple,
    clearSelection,
    moveItem,
    getSelectedCount,
    getTotalMarks
  ]);
};

export default useSelectionLogic;
