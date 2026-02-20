/**
 * DataViews - Separate Table and Card View Components
 *
 * This module provides standalone view components that can be used
 * independently based on user selection or application needs.
 */

export { default as TableView } from './TableView';
export { default as CardView } from './CardView';

export type { TableViewProps } from './TableView';
export type { CardViewProps } from './CardView';

// Re-export DataTable types for convenience
export type {
  TableColumn,
  TableAction,
  TableFilter,
  BulkOperation,
  BulkUpdateOperation,
  SortConfig,
} from '../DataTableView/types';
