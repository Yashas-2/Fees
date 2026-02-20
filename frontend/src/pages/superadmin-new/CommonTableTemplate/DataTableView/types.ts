import { ReactNode } from 'react';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  searchable?: boolean;
  filterable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: any, index: number) => ReactNode;
  headerRender?: (column: TableColumn) => ReactNode;

  // Enhanced features
  editable?: boolean;
  editType?: 'text' | 'number' | 'textarea' | 'select';
  editOptions?: { label: string; value: any }[];
  resizable?: boolean;
  tooltip?: string | ((value: any, row: any) => string);
  filterOptions?: { label: string; value: any }[];
  // Link and navigation features
  type?: 'text' | 'link' | 'button' | 'badge' | 'avatar' | 'date' | 'currency' | 'select';
  linkUrl?: string | ((row: any) => string);
  linkTarget?: '_blank' | '_self' | '_parent' | '_top';
  navigateTo?: string | ((row: any) => string);

  // Button features
  buttonVariant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  buttonSize?: 'default' | 'sm' | 'lg' | 'icon';
  buttonIcon?: ReactNode;
  onButtonClick?: (row: any, index: number) => void;

  // Badge features
  badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline';
  badgeColorMap?: Record<string, string>;
}

export interface TableAction {
  label: string;
  description?: string; // Optional description shown in enhanced dropdown
  icon?: ReactNode;
  onClick: (row: any, index: number) => void;
  variant?: 'default' | 'destructive' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  condition?: (row: any, index: number) => boolean;
  disabled?: (row: any, index: number) => boolean;
}

export interface BulkOperation {
  id: string;
  label: string;
  icon?: ReactNode;
  action: (selectedRows: any[]) => Promise<void> | void;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary';
  confirmMessage?: string;
  confirmTitle?: string;
  condition?: (selectedRows: any[]) => boolean;
}

export interface BulkUpdateOperation {
  columnKey: string;
  label: string;
  options: { label: string; value: any; icon?: ReactNode; variant?: string }[];
  onUpdate: (selectedRows: any[], newValue: any) => Promise<void> | void;
}

export interface TableFilter {
  key: string;
  label: string;
  type: 'select' | 'multiselect' | 'date' | 'daterange' | 'number';
  options?: Array<{ label: string; value: any }>;
  placeholder?: string;
}

export interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

export interface PaginationConfig {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  showSizeSelector?: boolean;
  pageSizeOptions?: number[];
}

// API Configuration
export interface ApiConfig {
  baseUrl?: string;
  endpoints?: {
    fetch?: string;
    create?: string;
    update?: string;
    delete?: string;
    bulkUpdate?: string;
    bulkDelete?: string;
    export?: string;
    import?: string;
  };
  headers?: Record<string, string>;
  transformRequest?: (data: any) => any;
  transformResponse?: (data: any) => any;
}

export interface DataTableProps {
  data?: any[]; // Optional if using API
  columns?: TableColumn[];
  actions?: TableAction[];
  title?: string;
  subtitle?: string;
  isStudent?:boolean;
  setViewMode?: (mode: 'table' | 'card') => void;
  innerTable?:string;
  conditionalActionTrigger?: any;
  condtionalActionField ?: any;

  // Search configuration
  searchable?: boolean;
  searchPlaceholder?: string;
  searchColumns?: string[];

  // Filter configuration
  filterable?: boolean;
  filters?: TableFilter[];

  // Pagination configuration
  pagination?: boolean;
  itemsPerPage?: number;
  pageSizeOptions?: number[];

  // Sorting configuration
  sortable?: boolean;
  defaultSort?: SortConfig;

  // Selection configuration
  selectable?: boolean;
  onSelectionChange?: (selectedRows: any[]) => void;

  // Styling
  className?: string;
  striped?: boolean;
  bordered?: boolean;
  hover?: boolean;

  // States
  loading?: boolean;
  error?: string;
  emptyMessage?: string;

  // Callbacks
  onRowClick?: (row: any, index: number) => void;
  onSort?: (sortConfig: SortConfig) => void;
  onFilter?: (filters: Record<string, any>) => void;
  onPageChange?: (page: number, pageSize: number) => void;
  onRefresh?: () => void;

  // Advanced features
  exportable?: boolean;
  exportFormats?: ('csv' | 'xlsx' | 'pdf')[];
  bulkActions?: TableAction[];
  bulkOperations?: BulkOperation[];
  bulkUpdates?: BulkUpdateOperation[];
  expandable?: boolean;
  expandComponent?: (row: any) => ReactNode;

  // Enhanced features
  inlineEditing?: boolean;
  resizableColumns?: boolean;
  compactView?: boolean;
  showTooltips?: boolean;
  importable?: boolean;
  defaultVisibleColumns?: string[];
  onImport?: (data: any) => void;
  onCellEdit?: (rowId: any, columnKey: string, newValue: any) => Promise<void>;
  onColumnResize?: (columnKey: string, width: number) => void;

  // Performance features
  virtualizationThreshold?: number; // Default: 1000 rows
  enablePerformanceMonitoring?: boolean;
  searchDebounceMs?: number; // Default: 300ms

  // API Configuration
  apiConfig?: ApiConfig;
  autoFetch?: boolean; // Auto-fetch data on mount

  // Navigation
  navigate?: (path: string) => void; // Navigation function (React Router)

  importApi?:string;
  downloadTemplate?: (format: 'csv' | 'xlsx') => void;
  handleImport? : any;

  handleExport ?: any;
  


  handleaddData ?: () => void;
  handleAddButtonText ?: string;
  userData?: any;

  AccessData?: any;
}

export interface UseTableDataProps {
  data: any[];
  columns: TableColumn[];
  searchTerm: string;
  sortConfig: SortConfig | null;
  filters: Record<string, any>;
  currentPage: number;
  itemsPerPage: number;
}

export interface UseTableDataReturn {
  processedData: any[];
  totalItems: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
}
