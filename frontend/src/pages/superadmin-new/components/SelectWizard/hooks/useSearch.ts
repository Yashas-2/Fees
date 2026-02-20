/**
 * useSearch Hook
 * Purpose: Handle search and filtering functionality
 * Features: Real-time search, debounced input, multiple field search
 */

import { useState, useEffect, useCallback, useMemo } from 'react';

interface UseSearchProps<T> {
  data: T[];
  searchFields: string[];
  initialSearchTerm?: string;
  debounceMs?: number;
  onResults?: (filteredData: T[]) => void;
}

interface UseSearchReturn<T> {
  searchTerm: string;
  filteredData: T[];
  isSearching: boolean;
  search: (term: string) => void;
  clearSearch: () => void;
  setSearchTerm: (term: string) => void;
}

export const useSearch = <T extends Record<string, any>>({
  data,
  searchFields,
  initialSearchTerm = '',
  debounceMs = 300,
  onResults
}: UseSearchProps<T>): UseSearchReturn<T> => {

  // =================== STATE ===================
  const [searchTerm, setSearchTerm] = useState<string>(initialSearchTerm);
  const [debouncedTerm, setDebouncedTerm] = useState<string>(initialSearchTerm);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  // =================== DEBOUNCED SEARCH TERM ===================
  useEffect(() => {
    setIsSearching(true);
    const handler = setTimeout(() => {
      setDebouncedTerm(searchTerm);
      setIsSearching(false);
    }, debounceMs);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm, debounceMs]);

  // =================== SEARCH LOGIC ===================
  const filteredData = useMemo(() => {
    if (!debouncedTerm.trim()) {
      return data;
    }

    const searchLower = debouncedTerm.toLowerCase().trim();
    
    return data.filter(item => {
      return searchFields.some(field => {
        const fieldValue = item[field];
        
        if (fieldValue === null || fieldValue === undefined) {
          return false;
        }

        // Handle different data types
        let searchableValue: string;
        
        if (typeof fieldValue === 'string') {
          searchableValue = fieldValue;
        } else if (typeof fieldValue === 'number') {
          searchableValue = fieldValue.toString();
        } else if (typeof fieldValue === 'boolean') {
          searchableValue = fieldValue.toString();
        } else if (Array.isArray(fieldValue)) {
          searchableValue = fieldValue.join(' ');
        } else if (typeof fieldValue === 'object') {
          searchableValue = JSON.stringify(fieldValue);
        } else {
          searchableValue = String(fieldValue);
        }

        return searchableValue.toLowerCase().includes(searchLower);
      });
    });
  }, [data, debouncedTerm, searchFields]);

  // =================== EFFECTS ===================
  useEffect(() => {
    onResults?.(filteredData);
  }, [filteredData, onResults]);

  // =================== HANDLERS ===================
  const search = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchTerm('');
  }, []);

  const handleSetSearchTerm = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  // =================== RETURN ===================
  return {
    searchTerm,
    filteredData,
    isSearching,
    search,
    clearSearch,
    setSearchTerm: handleSetSearchTerm
  };
};

export default useSearch;
