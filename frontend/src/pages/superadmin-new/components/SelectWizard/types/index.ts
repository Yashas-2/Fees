/**
 * SelectWizard TypeScript Interfaces
 * Purpose: Type definitions for the reusable SelectWizard component
 */

import { ReactNode } from 'react';

// =================== CORE INTERFACES ===================

export interface SelectWizardProps<T = any> {
  // 📊 Data Configuration
  availableData: T[];                    // Left panel data
  selectedData?: T[];                    // Pre-selected items (for edit mode)
  loading?: boolean;                     // Loading state for data
  
  // 🎨 Display Configuration
  displayConfig: DisplayConfiguration<T>;
  
  // 📝 General Info Configuration
  generalInfoConfig: GeneralInfoConfiguration;
  
  // 🔧 Functionality Configuration
  features?: FeatureConfiguration;
  
  // 📞 Callbacks
  onSave: (data: SelectWizardResult<T>) => void;
  onCancel?: () => void;
  onChange?: (selectedItems: T[]) => void;
  onValidation?: (isValid: boolean) => void;
}


//  Define the type for your card header
interface CardHeader {
  field: string;
  label: string;
}

//  Define the type for your footer info
interface FooterInfo {
  icon?: any; // Using any for Lucide icons
  label?: string;
  field?: string;
  fieldType ?:string;
}
export interface DisplayConfiguration<T = any> {
  itemKeyField: string;                  // Unique identifier field (e.g., 'id')
  displayFields: DisplayField[];         // How to show items
  searchFields: string[];               // Fields to search in
  tableColumns?: TableColumn[];         // Table view columns
  cardRenderer?: (item: T, isSelected?: boolean) => ReactNode; // Custom card renderer
  badges?: BadgeConfiguration[];        // Badge configurations
  chipFields?: string[];                    // Fields to show as chips
  footerInfo?: FooterInfo[];           // Footer info with icons
  chipFields2?: string[];                   // Additional chip fields
}

export interface GeneralInfoConfiguration {
  title: string;                        // Wizard title
  subtitle?: string;                    // Wizard description
  fields: GeneralInfoField[];           // Dynamic form fields
  validation?: ValidationRules;         // Form validation
  showCounter?: boolean;                // Show selected items counter
}

export interface FeatureConfiguration {
  search?: boolean;                     // Enable search (default: true)
  filter?: boolean;                     // Enable filtering (default: true)
  dragDrop?: boolean;                   // Enable drag & drop (default: true)
  bulkOperations?: boolean;             // Enable bulk select (default: true)
  viewToggle?: boolean;                 // Table/Card view toggle (default: true)
  fullscreen?: boolean;                 // Fullscreen mode (default: true)
  undo?: boolean;                       // Undo/Redo functionality (default: true)
  templates?: boolean;                  // Save/load templates (default: false)
  export?: boolean;                     // Export functionality (default: false)
  modalMode?: boolean;                  // Render as modal (default: true), false for full page
  skipGeneralInfo?: boolean;            // Skip general info form (default: false)
}

// =================== DISPLAY INTERFACES ===================

export interface DisplayField {
  key: string;                          // Field key in data object
  label: string;                        // Display label
  type?: 'text' | 'badge' | 'date' | 'number' | 'custom';
  render?: (value: any, item: any) => ReactNode; // Custom renderer
  searchable?: boolean;                 // Include in search
  sortable?: boolean;                   // Enable sorting
}

export interface TableColumn {
  key: string;
  label: string;
  width?: string;
  sortable?: boolean;
  filterable?: boolean;
  render?: (value: any, row: any) => ReactNode;
}

export interface BadgeConfiguration {
  field: string;                        // Field to use for badge
  colorMap?: Record<string, string>;    // Value to color mapping
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
}

// =================== FORM INTERFACES ===================

export interface GeneralInfoField {
  name: string;                         // Field name
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'date' | 'number';
  label: string;                        // Field label
  placeholder?: string;                 // Placeholder text
  required?: boolean;                   // Required field
  options?: SelectOption[];             // For select fields
  validation?: FieldValidation;         // Field-specific validation
  defaultValue?: any;                   // Default value
  disabled?: boolean;                   // Disabled state
  description?: string;                 // Help text
}

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface FieldValidation {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: RegExp;
  custom?: (value: any) => string | null; // Return error message or null
}

export interface ValidationRules {
  [fieldName: string]: FieldValidation;
}

// =================== RESULT INTERFACES ===================

export interface SelectWizardResult<T = any> {
  generalInfo: Record<string, any>;     // Form data from top section
  selectedItems: T[];                   // Selected items with preserved order
  metadata: SelectionMetadata;
}

export interface SelectionMetadata {
  totalSelected: number;                // Number of selected items
  lastModified: Date;                   // Last modification timestamp
  orderChanged: boolean;                // Whether order was modified
  bulkOperationsUsed: boolean;          // Whether bulk operations were used
  searchTermsUsed: string[];            // Search terms that were used
}

// =================== COMPONENT STATE INTERFACES ===================

export interface SelectWizardState<T = any> {
  // General Info
  generalInfo: Record<string, any>;
  isGeneralInfoValid: boolean;
  showGeneralInfo: boolean;
  
  // Selection State
  selectedItems: T[];
  availableItems: T[];
  
  // UI State
  viewMode: 'table' | 'card';
  isFullscreen: boolean;
  draggedIndex: number | null;
  
  // Search & Filter
  searchTerm: string;
  activeFilters: Record<string, any>;
  
  // Bulk Operations
  bulkSelectedAvailable: T[];
  bulkSelectedSelected: T[];
  
  // Undo/Redo
  history: HistoryState<T>[];
  historyIndex: number;
  
  // Loading & Error
  loading: boolean;
  error: string | null;
}

export interface HistoryState<T = any> {
  selectedItems: T[];
  generalInfo: Record<string, any>;
  action: string;                       // Description of the action
  timestamp: Date;
}

// =================== ACTION INTERFACES ===================

export interface SelectWizardAction<T = any> {
  label: string;
  icon?: ReactNode;
  onClick: (item: T, index?: number) => void;
  variant?: 'default' | 'destructive' | 'outline' | 'ghost';
  condition?: (item: T) => boolean;     // Show action only if condition is true
}

export interface BulkOperation<T = any> {
  label: string;
  icon?: ReactNode;
  onClick: (items: T[]) => void;
  variant?: 'default' | 'destructive' | 'outline';
  condition?: (items: T[]) => boolean;
}

// =================== FILTER INTERFACES ===================

export interface FilterConfiguration {
  field: string;
  label: string;
  type: 'select' | 'multiselect' | 'range' | 'date' | 'boolean';
  options?: SelectOption[];
  defaultValue?: any;
}

export interface ActiveFilter {
  field: string;
  value: any;
  operator?: 'eq' | 'neq' | 'gt' | 'lt' | 'contains' | 'in';
}

// =================== TEMPLATE INTERFACES ===================

export interface SelectionTemplate {
  id: string;
  name: string;
  description?: string;
  generalInfo: Record<string, any>;
  selectedItemIds: (string | number)[];
  createdAt: Date;
  createdBy?: string;
}

// =================== UTILITY TYPES ===================

export type SortDirection = 'asc' | 'desc';

export interface SortConfiguration {
  field: string;
  direction: SortDirection;
}

export type ViewMode = 'table' | 'card';

export type SelectionMode = 'single' | 'multiple';

// =================== EVENT HANDLERS ===================

export interface SelectWizardEventHandlers<T = any> {
  onItemSelect: (item: T) => void;
  onItemDeselect: (item: T) => void;
  onItemMove: (fromIndex: number, toIndex: number) => void;
  onBulkSelect: (items: T[]) => void;
  onBulkDeselect: (items: T[]) => void;
  onSearch: (term: string) => void;
  onFilter: (filters: ActiveFilter[]) => void;
  onSort: (config: SortConfiguration) => void;
  onViewModeChange: (mode: ViewMode) => void;
  onFullscreenToggle: (isFullscreen: boolean) => void;
  onUndo: () => void;
  onRedo: () => void;
  onTemplateLoad: (template: SelectionTemplate) => void;
  onTemplateSave: (template: Omit<SelectionTemplate, 'id' | 'createdAt'>) => void;
}

// =================== RENDER PROPS ===================

export interface RenderProps<T = any> {
  availableItems: T[];
  selectedItems: T[];
  isLoading: boolean;
  searchTerm: string;
  viewMode: ViewMode;
  isFullscreen: boolean;
  handlers: SelectWizardEventHandlers<T>;
}

export default SelectWizardProps;
