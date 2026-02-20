/**
 * SelectWizard Module Exports
 * Purpose: Central export point for the SelectWizard component and utilities
 */

// Main component
export { default as SelectWizard } from './SelectWizard';

// Sub-components
export { default as TopSection } from './components/TopSection';
export { default as LeftPanel } from './components/LeftPanel';
export { default as RightPanel } from './components/RightPanel';

// Hooks
export { useSelectionLogic } from './hooks/useSelectionLogic';
export { useSearch } from './hooks/useSearch';
export { useFullscreen } from './hooks/useFullscreen';
export { useUndoRedo } from './hooks/useUndoRedo';

// Utilities
export { default as dataHelpers } from './utils/dataHelpers';

// Types
export type {
  SelectWizardProps,
  SelectWizardResult,
  SelectWizardState,
  DisplayConfiguration,
  GeneralInfoConfiguration,
  FeatureConfiguration,
  DisplayField,
  GeneralInfoField,
  TableColumn,
  BadgeConfiguration,
  SelectOption,
  FieldValidation,
  ValidationRules,
  SelectionMetadata,
  HistoryState,
  SelectWizardAction,
  BulkOperation,
  FilterConfiguration,
  ActiveFilter,
  SelectionTemplate,
  SortConfiguration,
  ViewMode,
  SelectionMode,
  SelectWizardEventHandlers,
  RenderProps
} from './types';

// CSS
import './SelectWizard.css';
