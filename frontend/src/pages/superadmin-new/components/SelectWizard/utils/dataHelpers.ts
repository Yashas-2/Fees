/**
 * Data Helper Utilities
 * Purpose: Helper functions for data manipulation and validation
 */

import { DisplayField, SelectionTemplate } from '../types';

// =================== DATA TRANSFORMATION ===================

/**
 * Extract display value from an item based on field configuration
 */
export const getDisplayValue = <T>(item: T, field: DisplayField): any => {
  if (!item || !field.key) return '';
  
  const value = item[field.key as keyof T];
  
  if (field.render && typeof field.render === 'function') {
    return field.render(value, item);
  }
  
  return value;
};

/**
 * Generate search string for an item based on searchable fields
 */
export const generateSearchString = <T>(item: T, searchFields: string[]): string => {
  return searchFields
    .map(field => {
      const value = item[field as keyof T];
      if (value === null || value === undefined) return '';
      
      if (typeof value === 'string') return value;
      if (typeof value === 'number') return value.toString();
      if (typeof value === 'boolean') return value.toString();
      if (Array.isArray(value)) return value.join(' ');
      if (typeof value === 'object') return JSON.stringify(value);
      
      return String(value);
    })
    .join(' ')
    .toLowerCase();
};

/**
 * Extract unique values from a field across all items
 */
export const getUniqueValues = <T>(data: T[], field: string): any[] => {
  const values = data.map(item => item[field as keyof T]);
  return Array.from(new Set(values)).filter(value => value !== null && value !== undefined);
};

/**
 * Group items by a specific field
 */
export const groupBy = <T>(data: T[], field: string): Record<string, T[]> => {
  return data.reduce((groups, item) => {
    const key = String(item[field as keyof T] || 'undefined');
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(item);
    return groups;
  }, {} as Record<string, T[]>);
};

// =================== VALIDATION HELPERS ===================

/**
 * Validate that an item has all required fields
 */
export const validateRequiredFields = <T>(item: T, requiredFields: string[]): boolean => {
  return requiredFields.every(field => {
    const value = item[field as keyof T];
    return value !== null && value !== undefined && value !== '';
  });
};

/**
 * Validate selection limits
 */
export const validateSelectionLimits = <T>(
  selectedItems: T[],
  options: {
    minItems?: number;
    maxItems?: number;
    totalMarksLimit?: number;
    marksField?: string;
  }
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (options.minItems !== undefined && selectedItems.length < options.minItems) {
    errors.push(`Minimum ${options.minItems} items required`);
  }
  
  if (options.maxItems !== undefined && selectedItems.length > options.maxItems) {
    errors.push(`Maximum ${options.maxItems} items allowed`);
  }
  
  if (options.totalMarksLimit !== undefined && options.marksField) {
    const totalMarks = selectedItems.reduce((sum, item) => {
      return sum + (item[options.marksField as keyof T] as number || 0);
    }, 0);
    
    if (totalMarks > options.totalMarksLimit) {
      errors.push(`Total marks (${totalMarks}) exceeds limit (${options.totalMarksLimit})`);
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// =================== SORTING HELPERS ===================

/**
 * Sort items by field with direction
 */
export const sortItems = <T>(
  items: T[],
  field: string,
  direction: 'asc' | 'desc' = 'asc'
): T[] => {
  return [...items].sort((a, b) => {
    const aValue = a[field as keyof T];
    const bValue = b[field as keyof T];
    
    // Handle null/undefined values
    if (aValue === null || aValue === undefined) return 1;
    if (bValue === null || bValue === undefined) return -1;
    
    // String comparison
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      const comparison = aValue.localeCompare(bValue);
      return direction === 'asc' ? comparison : -comparison;
    }
    
    // Number comparison
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      const comparison = aValue - bValue;
      return direction === 'asc' ? comparison : -comparison;
    }
    
    // Date comparison
    if (aValue instanceof Date && bValue instanceof Date) {
      const comparison = aValue.getTime() - bValue.getTime();
      return direction === 'asc' ? comparison : -comparison;
    }
    
    // Boolean comparison
    if (typeof aValue === 'boolean' && typeof bValue === 'boolean') {
      const comparison = aValue === bValue ? 0 : aValue ? 1 : -1;
      return direction === 'asc' ? comparison : -comparison;
    }
    
    // Fallback to string comparison
    const comparison = String(aValue).localeCompare(String(bValue));
    return direction === 'asc' ? comparison : -comparison;
  });
};

// =================== FILTERING HELPERS ===================

/**
 * Filter items based on multiple criteria
 */
export const filterItems = <T>(
  items: T[],
  filters: Record<string, any>
): T[] => {
  return items.filter(item => {
    return Object.entries(filters).every(([field, filterValue]) => {
      if (filterValue === undefined || filterValue === null || filterValue === '') {
        return true; // Skip empty filters
      }
      
      const itemValue = item[field as keyof T];
      
      // Array filter (for multi-select)
      if (Array.isArray(filterValue)) {
        return filterValue.includes(itemValue);
      }
      
      // Range filter (for numbers/dates)
      if (typeof filterValue === 'object' && 'min' in filterValue && 'max' in filterValue) {
        const numValue = Number(itemValue);
        return numValue >= filterValue.min && numValue <= filterValue.max;
      }
      
      // String contains filter
      if (typeof filterValue === 'string') {
        return String(itemValue || '').toLowerCase().includes(filterValue.toLowerCase());
      }
      
      // Exact match filter
      return itemValue === filterValue;
    });
  });
};

// =================== EXPORT HELPERS ===================

/**
 * Convert items to CSV format
 */
export const exportToCSV = <T>(
  items: T[],
  fields: DisplayField[],
  filename: string = 'export.csv'
): void => {
  if (items.length === 0) return;
  
  // Create CSV header
  const headers = fields.map(field => field.label);
  
  // Create CSV rows
  const rows = items.map(item => 
    fields.map(field => {
      const value = getDisplayValue(item, field);
      // Escape CSV values
      const stringValue = String(value || '');
      return stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')
        ? `"${stringValue.replace(/"/g, '""')}"` 
        : stringValue;
    })
  );
  
  // Combine headers and rows
  const csvContent = [headers, ...rows]
    .map(row => row.join(','))
    .join('\n');
  
  // Download CSV
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};

/**
 * Convert items to JSON format
 */
export const exportToJSON = <T>(
  items: T[],
  filename: string = 'export.json'
): void => {
  const jsonContent = JSON.stringify(items, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
};

// =================== TEMPLATE HELPERS ===================

/**
 * Save selection as template
 */
export const saveSelectionTemplate = <T>(
  selectedItems: T[],
  generalInfo: Record<string, any>,
  templateInfo: { name: string; description?: string },
  keyField: string
): SelectionTemplate => {
  return {
    id: `template-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name: templateInfo.name,
    description: templateInfo.description,
    generalInfo,
    selectedItemIds: selectedItems.map(item => item[keyField as keyof T]) as (string | number)[],
    createdAt: new Date(),
    createdBy: 'current-user' // This should come from auth context
  };
};

/**
 * Load selection from template
 */
export const loadSelectionTemplate = <T>(
  template: SelectionTemplate,
  availableItems: T[],
  keyField: string
): { selectedItems: T[]; generalInfo: Record<string, any> } => {
  const selectedItems = availableItems.filter(item => 
    template.selectedItemIds.includes(item[keyField as keyof T] as string | number)
  );
  
  return {
    selectedItems,
    generalInfo: template.generalInfo
  };
};

// =================== UTILITY FUNCTIONS ===================

/**
 * Debounce function for search/filter operations
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): T => {
  let timeoutId: NodeJS.Timeout;
  
  return ((...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  }) as T;
};

/**
 * Deep clone an object
 */
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Check if two objects are equal (shallow comparison)
 */
export const shallowEqual = (obj1: any, obj2: any): boolean => {
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);
  
  if (keys1.length !== keys2.length) {
    return false;
  }
  
  for (const key of keys1) {
    if (obj1[key] !== obj2[key]) {
      return false;
    }
  }
  
  return true;
};

/**
 * Generate unique ID
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export default {
  getDisplayValue,
  generateSearchString,
  getUniqueValues,
  groupBy,
  validateRequiredFields,
  validateSelectionLimits,
  sortItems,
  filterItems,
  exportToCSV,
  exportToJSON,
  saveSelectionTemplate,
  loadSelectionTemplate,
  debounce,
  deepClone,
  shallowEqual,
  generateId
};
