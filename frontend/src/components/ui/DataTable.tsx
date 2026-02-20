/**
 * Reusable DataTable Component
 * Purpose: Common table functionality for all dashboard tables
 * Features: List/Card views, Export/Import, Filtering, Search, Column settings
 */

import React, { useState, useMemo ,useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './card';
import { Button } from './button';
import { Input } from "../../pages/ui/input";
import { Label } from './label';
import { Badge } from './badge';
import Tooltip from './tooltip';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu';
import {
  Plus,
  Search,
  Filter,
  Settings,
  Grid3X3,
  List,
  FileDown,
  FileUp,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  X,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Edit,
  Trash2,
  Ban,
  Check,
  ChevronDown,
  ChevronUp,
  Save,
  Bookmark,
  Star,
  Eye,
  EyeOff,
  GripVertical,
} from 'lucide-react';

export interface ColumnConfig {
  key: string;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  render?: (value: any, item: any) => React.ReactNode;
  visible?: boolean;
  tooltip?: string;
  editable?: boolean;
  editType?: 'text' | 'select' | 'number' | 'date' | 'textarea';
  editOptions?: { value: string; label: string }[];
  width?: string;
  minWidth?: string;
  resizable?: boolean;
  hideOnMobile?: boolean;
  // Database-driven cell types
  cellType?:
    | 'text'
    | 'badge'
    | 'chip'
    | 'button'
    | 'dropdown'
    | 'toggle'
    | 'link'
    | 'image'
    | 'icon'
    | 'progress'
    | 'rating'
    | 'currency'
    | 'date'
    | 'boolean'
    | 'json'
    | 'custom';
  cellConfig?: CellConfig;
}

export interface FilterConfig {
  key: string;
  label: string;
  type: 'select' | 'input' | 'date' | 'dateRange' | 'number' | 'numberRange' | 'multiSelect';
  options?: { value: string; label: string }[];
  placeholder?: string;
  min?: number;
  max?: number;
  validation?: RegExp;
}

export interface ActionConfig {
  id: string;
  label: string | ((item: any) => string);
  icon?: React.ReactNode | ((item: any) => React.ReactNode);
  onClick: (item: any, index: number) => void;
  variant?: 'default' | 'destructive' | 'secondary' | 'outline' | 'ghost';
  separator?: boolean;
  tooltip?: string | ((item: any) => string);
  // Advanced configurability
  visible?: boolean | ((item: any, index: number) => boolean);
  disabled?: boolean | ((item: any, index: number) => boolean);
  href?: string | ((item: any) => string);
  target?: '_blank' | '_self' | '_parent' | '_top';
  permission?: string | string[];
  confirmAction?: {
    title: string;
    description: string;
    confirmText?: string;
    cancelText?: string;
  };
  className?: string | ((item: any) => string);
  showInMobile?: boolean;
  actionType?: 'button' | 'link' | 'dropdown';
  badge?: {
    text: string | ((item: any) => string);
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
    condition?: (item: any) => boolean;
  };
}

export interface BulkActionConfig {
  label: string;
  icon?: React.ReactNode;
  onClick: (selectedItems: any[]) => void;
  variant?: 'default' | 'destructive';
  requiresSelection?: boolean;
  tooltip?: string;
}

export interface ActionGroup {
  id: string;
  label: string;
  actions: ActionConfig[];
  icon?: React.ReactNode;
  condition?: (item: any) => boolean;
}

export interface SavedView {
  id: string;
  name: string;
  filters: Record<string, any>;
  columns: Record<string, boolean>;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  isDefault?: boolean;
}

export interface ExpandedRowData {
  [key: string]: any;
}

export interface CellConfig {
  // Badge/Chip configuration
  badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline';
  badgeColorMap?: { [value: string]: string };

  // Button configuration
  buttonVariant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  buttonSize?: 'default' | 'sm' | 'lg' | 'icon';
  buttonIcon?: React.ReactNode | ((value: any) => React.ReactNode);
  onButtonClick?: (value: any, item: any, index: number) => void;

  // Dropdown configuration
  dropdownOptions?: { value: string; label: string; icon?: React.ReactNode }[];
  onDropdownChange?: (value: string, item: any, index: number) => void;

  // Toggle configuration
  onToggleChange?: (checked: boolean, item: any, index: number) => void;
  toggleLabel?: string | ((value: boolean) => string);

  // Link configuration
  linkHref?: string | ((value: any, item: any) => string);
  linkTarget?: '_blank' | '_self' | '_parent' | '_top';

  // Image configuration
  imageWidth?: string;
  imageHeight?: string;
  imageAlt?: string | ((value: any) => string);
  imageFallback?: React.ReactNode;

  // Icon configuration
  iconMap?: { [value: string]: React.ReactNode };
  iconSize?: number;
  iconColor?: string | ((value: any) => string);

  // Progress configuration
  progressMax?: number;
  progressColor?: string;
  progressShowValue?: boolean;

  // Rating configuration
  ratingMax?: number;
  ratingIcon?: React.ReactNode;
  ratingReadonly?: boolean;
  onRatingChange?: (rating: number, item: any, index: number) => void;

  // Currency configuration
  currencyCode?: string;
  currencyLocale?: string;

  // Date configuration
  dateFormat?: string;
  dateLocale?: string;

  // JSON configuration
  jsonExpandable?: boolean;
  jsonMaxDepth?: number;

  // General formatting
  prefix?: string;
  suffix?: string;
  formatter?: (value: any) => string;
  className?: string | ((value: any) => string);
  style?: React.CSSProperties | ((value: any) => React.CSSProperties);
}

export interface DatabaseColumn {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'json' | 'enum';
  nullable?: boolean;
  primaryKey?: boolean;
  foreignKey?: {
    table: string;
    column: string;
    displayColumn?: string;
  };
  enumValues?: string[];
  constraints?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
}

export interface DatabaseSchema {
  tableName: string;
  columns: DatabaseColumn[];
}

export interface DataTableProps<T = any> {
  title: string;
  description?: string;
  data: T[];
  columns: ColumnConfig[];
  filters?: FilterConfig[];
  actions?: ActionConfig[];
  actionGroups?: ActionGroup[];
  bulkActions?: BulkActionConfig[];
  // Action configuration
  maxVisibleActions?: number;
  actionMenuLabel?: string;
  userPermissions?: string[];
  confirmHandler?: (action: ActionConfig, item: any) => Promise<boolean>;
  onCreateNew?: () => void;
  createButtonLabel?: string;
  enableExport?: boolean;
  enableImport?: boolean;
  onImport?: (data: T[]) => void;
  exportFilename?: string;
  defaultViewMode?: 'table' | 'card';
  renderCard?: (item: T) => React.ReactNode;
  searchPlaceholder?: string;
  emptyMessage?: string;
  enableBulkActions?: boolean;
  enablePagination?: boolean;
  itemsPerPageOptions?: number[];
  defaultItemsPerPage?: number;
  // Advanced features
  enableInlineEdit?: boolean;
  onCellEdit?: (rowIndex: number, column: string, value: any) => void;
  enableSavedViews?: boolean;
  savedViews?: SavedView[];
  onSaveView?: (view: Omit<SavedView, 'id'>) => void;
  onDeleteView?: (viewId: string) => void;
  enableRowExpansion?: boolean;
  renderExpandedRow?: (item: T, index: number) => React.ReactNode;
  enableColumnResize?: boolean;
  stickyHeader?: boolean;
  mobileBreakpoint?: number;
  // Database-driven configuration
  databaseSchema?: DatabaseSchema;
  autoGenerateColumns?: boolean;
  columnTypeMapping?: { [dbType: string]: ColumnConfig };
  rawDatabaseData?: boolean;
}

/**
 * Generic DataTable Component
 */
const DataTable = <T extends Record<string, any>>({
  title,
  description,
  data,
  columns,
  filters = [],
  actions = [],
  actionGroups = [],
  bulkActions = [],
  // Action configuration
  maxVisibleActions = 3,
  actionMenuLabel = 'More actions',
  userPermissions = [],
  confirmHandler,
  onCreateNew,
  createButtonLabel = 'Create New',
  enableExport = true,
  enableImport = true,
  onImport,
  exportFilename = 'data-export',
  defaultViewMode = 'table',
  renderCard,
  searchPlaceholder = 'Search...',
  emptyMessage = 'No data found',
  enableBulkActions = false,
  enablePagination = true,
  itemsPerPageOptions = [10, 25, 50, 100],
  defaultItemsPerPage = 10,
  // Advanced features
  enableInlineEdit = false,
  onCellEdit,
  enableSavedViews = false,
  savedViews = [],
  onSaveView,
  onDeleteView,
  enableRowExpansion = false,
  renderExpandedRow,
  enableColumnResize = false,
  stickyHeader = true,
  mobileBreakpoint = 768,
  // Database-driven configuration
  databaseSchema,
  autoGenerateColumns = false,
  columnTypeMapping = {},
  rawDatabaseData = false,
}: DataTableProps<T>) => {
  // View and UI state
  const [viewMode, setViewMode] = useState<'table' | 'card'>(defaultViewMode);
  const [searchTerm, setSearchTerm] = useState('');
  const [showColumnSettings, setShowColumnSettings] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sorting state
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});
  const [sortBy, setSortBy] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Column visibility state - initialize with finalColumns when available
  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>({});

  // Update visibility when columns change
  useEffect(() => {
    const columnsToUse = finalColumns.length > 0 ? finalColumns : columns;
    setVisibleColumns(
      columnsToUse.reduce(
        (acc, col) => ({
          ...acc,
          [col.key]: col.visible !== false,
        }),
        {},
      ),
    );
  }, [finalColumns, columns]);

  // Bulk selection state
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [selectAll, setSelectAll] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(defaultItemsPerPage);

  // Advanced feature states
  const [editingCell, setEditingCell] = useState<{
    row: number;
    column: string;
  } | null>(null);
  const [editValue, setEditValue] = useState<any>('');
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
  const [currentSavedView, setCurrentSavedView] = useState<string>('');
  const [showSaveViewModal, setShowSaveViewModal] = useState(false);
  const [newViewName, setNewViewName] = useState('');
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});
  const [isMobile, setIsMobile] = useState(false);

  // Action confirmation state
  const [confirmationDialog, setConfirmationDialog] = useState<{
    isOpen: boolean;
    action?: ActionConfig;
    item?: any;
    index?: number;
  }>({ isOpen: false });

  /**
   * Text highlighting utility functions
   */
  const escapeRegExp = (string: string): string => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  };

  const highlightText = (text: string, searchTerm: string): React.ReactNode => {
    if (!searchTerm || !text) return text;

    const searchTerms = searchTerm.split(' ').filter((term) => term.length > 0);
    if (searchTerms.length === 0) return text;

    let highlightedText = text;
    const segments: Array<{ text: string; isHighlight: boolean }> = [];

    // Create a combined regex for all search terms
    const escapedTerms = searchTerms.map((term) => escapeRegExp(term.trim()));
    const regex = new RegExp(`(${escapedTerms.join('|')})`, 'gi');

    const parts = highlightedText.split(regex);

    return (
      <span>
        {parts.map((part, index) => {
          const isMatch = escapedTerms.some((term) => new RegExp(`^${term}$`, 'i').test(part));

          return isMatch ? (
            <mark
              key={index}
              className="bg-yellow-200 text-yellow-900 px-1 rounded-sm font-medium shadow-sm border border-yellow-300"
              style={{
                backgroundColor: '#fef3c7',
                color: '#92400e',
                textShadow: 'none',
              }}
            >
              {part}
            </mark>
          ) : (
            <span key={index}>{part}</span>
          );
        })}
      </span>
    );
  };

  const getHighlightedValue = (value: any, searchTerm: string): React.ReactNode => {
    if (typeof value === 'string') {
      return highlightText(value, searchTerm);
    } else if (typeof value === 'number') {
      return highlightText(value.toString(), searchTerm);
    }
    return value;
  };

  /**
   * HighlightedCell component for rendering cell content with search highlighting
   */
  const HighlightedCell: React.FC<{
    column: ColumnConfig;
    item: any;
    searchTerm: string;
  }> = ({ column, item, searchTerm }) => {
    const value = item[column.key];

    if (column.render) {
      const renderedContent = column.render(value, item);

      // If it's a React element, try to highlight text within
      if (React.isValidElement(renderedContent)) {
        // Handle Badge components specifically
        if (
          renderedContent.type === Badge ||
          (typeof renderedContent.type === 'function' && renderedContent.type.name === 'Badge')
        ) {
          const badgeProps = renderedContent.props;
          const badgeChildren = badgeProps.children;

          if (typeof badgeChildren === 'string') {
            return React.cloneElement(renderedContent, {
              ...badgeProps,
              children: getHighlightedValue(badgeChildren, searchTerm),
            });
          }
        }

        // Handle div containers with text content
        if (renderedContent.type === 'div') {
          const processChildren = (children: React.ReactNode): React.ReactNode => {
            return React.Children.map(children, (child) => {
              if (typeof child === 'string') {
                return getHighlightedValue(child, searchTerm);
              }
              if (React.isValidElement(child)) {
                return React.cloneElement(child, {
                  ...child.props,
                  children: processChildren(child.props.children),
                });
              }
              return child;
            });
          };

          return React.cloneElement(renderedContent, {
            ...renderedContent.props,
            children: processChildren(renderedContent.props.children),
          });
        }

        // For other React elements, try to process text content
        if (renderedContent.props && renderedContent.props.children) {
          const processTextContent = (content: any): any => {
            if (typeof content === 'string') {
              return getHighlightedValue(content, searchTerm);
            }
            if (Array.isArray(content)) {
              return content.map(processTextContent);
            }
            if (React.isValidElement(content)) {
              return React.cloneElement(content, {
                ...content.props,
                children: processTextContent(content.props.children),
              });
            }
            return content;
          };

          return React.cloneElement(renderedContent, {
            ...renderedContent.props,
            children: processTextContent(renderedContent.props.children),
          });
        }

        return renderedContent;
      }

      return renderedContent;
    }

    // For simple values, apply highlighting
    return getHighlightedValue(value, searchTerm);
  };

  /**
   * Enhanced search function that highlights text in nested content
   */
  const shouldHighlightInContent = (content: any, searchTerm: string): boolean => {
    if (!searchTerm) return false;

    const searchLower = searchTerm.toLowerCase();

    if (typeof content === 'string') {
      return content.toLowerCase().includes(searchLower);
    }

    if (typeof content === 'number') {
      return content.toString().toLowerCase().includes(searchLower);
    }

    return false;
  };

  /**
   * Configurable Cell Renderer based on cell type
   */
  const ConfigurableCell: React.FC<{
    column: ColumnConfig;
    value: any;
    item: any;
    index: number;
    searchTerm: string;
  }> = ({ column, value, item, index, searchTerm }) => {
    const config = column.cellConfig || {};

    // Apply formatter if provided
    const formattedValue = config.formatter ? config.formatter(value) : value;

    // Get dynamic styles and classes
    const dynamicClassName =
      typeof config.className === 'function' ? config.className(value) : config.className || '';

    const dynamicStyle =
      typeof config.style === 'function' ? config.style(value) : config.style || {};

    const renderCellContent = () => {
      switch (column.cellType) {
        case 'badge':
        case 'chip':
          const badgeColor = config.badgeColorMap?.[value] || '';
          return (
            <Badge
              variant={config.badgeVariant || 'default'}
              className={`${badgeColor} ${dynamicClassName}`}
              style={dynamicStyle}
            >
              {config.prefix}
              {getHighlightedValue(formattedValue, searchTerm)}
              {config.suffix}
            </Badge>
          );

        case 'button':
          const buttonIcon =
            typeof config.buttonIcon === 'function' ? config.buttonIcon(value) : config.buttonIcon;

          return (
            <Button
              variant={config.buttonVariant || 'outline'}
              size={config.buttonSize || 'sm'}
              onClick={() => config.onButtonClick?.(value, item, index)}
              className={dynamicClassName}
              style={dynamicStyle}
            >
              {buttonIcon && <span className="mr-2">{buttonIcon}</span>}
              {getHighlightedValue(formattedValue, searchTerm)}
            </Button>
          );

        case 'dropdown':
          return (
            <Select
              value={value?.toString() || ''}
              onValueChange={(newValue) => config.onDropdownChange?.(newValue, item, index)}
            >
              <SelectTrigger className={`w-full ${dynamicClassName}`} style={dynamicStyle}>
                <SelectValue placeholder="Select..." />
              </SelectTrigger>
              <SelectContent>
                {config.dropdownOptions?.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      {option.icon && <span>{option.icon}</span>}
                      {option.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          );

        case 'toggle':
          const toggleLabel =
            typeof config.toggleLabel === 'function'
              ? config.toggleLabel(value)
              : config.toggleLabel || '';

          return (
            <div className={`flex items-center gap-2 ${dynamicClassName}`} style={dynamicStyle}>
              <Input
                type="checkbox"
                checked={Boolean(value)}
                onChange={(e) => config.onToggleChange?.(e.target.checked, item, index)}
                className="rounded"
              />
              {toggleLabel && <span className="text-sm">{toggleLabel}</span>}
            </div>
          );

        case 'link':
          const href =
            typeof config.linkHref === 'function'
              ? config.linkHref(value, item)
              : config.linkHref || '#';

          return (
            <a
              href={href}
              target={config.linkTarget || '_self'}
              className={`text-blue-600 hover:text-blue-800 underline ${dynamicClassName}`}
              style={dynamicStyle}
            >
              {getHighlightedValue(formattedValue, searchTerm)}
            </a>
          );

        case 'image':
          const altText =
            typeof config.imageAlt === 'function'
              ? config.imageAlt(value)
              : config.imageAlt || 'Image';

          return (
            <div className={`flex items-center ${dynamicClassName}`} style={dynamicStyle}>
              <img
                src={value}
                alt={altText}
                width={config.imageWidth || '40'}
                height={config.imageHeight || '40'}
                className="rounded object-cover"
                onError={(e) => {
                  if (config.imageFallback) {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }
                }}
              />
              {config.imageFallback && (
                <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                  {config.imageFallback}
                </div>
              )}
            </div>
          );

        case 'icon':
          const iconColor =
            typeof config.iconColor === 'function'
              ? config.iconColor(value)
              : config.iconColor || 'currentColor';

          const icon = config.iconMap?.[value];

          return (
            <div
              className={`flex items-center gap-2 ${dynamicClassName}`}
              style={{ ...dynamicStyle, color: iconColor }}
            >
              {icon && <span style={{ fontSize: config.iconSize || 16 }}>{icon}</span>}
              {getHighlightedValue(formattedValue, searchTerm)}
            </div>
          );

        case 'progress':
          const percentage = ((value || 0) / (config.progressMax || 100)) * 100;

          return (
            <div className={`w-full ${dynamicClassName}`} style={dynamicStyle}>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(percentage, 100)}%`,
                      backgroundColor: config.progressColor || '#3b82f6',
                    }}
                  />
                </div>
                {config.progressShowValue && (
                  <span className="text-sm text-gray-600">{Math.round(percentage)}%</span>
                )}
              </div>
            </div>
          );

        case 'currency':
          const currencyValue = new Intl.NumberFormat(config.currencyLocale || 'en-US', {
            style: 'currency',
            currency: config.currencyCode || 'USD',
          }).format(value || 0);

          return (
            <span className={`font-medium ${dynamicClassName}`} style={dynamicStyle}>
              {getHighlightedValue(currencyValue, searchTerm)}
            </span>
          );

        case 'date':
          if (!value) return <span className="text-gray-400">-</span>;

          const dateValue = new Date(value);
          const formattedDate = config.dateFormat
            ? dateValue.toLocaleDateString(config.dateLocale, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })
            : dateValue.toLocaleDateString();

          return (
            <span className={dynamicClassName} style={dynamicStyle}>
              {getHighlightedValue(formattedDate, searchTerm)}
            </span>
          );

        case 'boolean':
          return (
            <Badge
              variant={value ? 'default' : 'secondary'}
              className={`${value ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'} ${dynamicClassName}`}
              style={dynamicStyle}
            >
              {value ? 'Yes' : 'No'}
            </Badge>
          );

        case 'json':
          const jsonString =
            typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value);

          return (
            <div className={`max-w-xs ${dynamicClassName}`} style={dynamicStyle}>
              {config.jsonExpandable ? (
                <details className="cursor-pointer">
                  <summary className="text-blue-600 hover:text-blue-800">View JSON</summary>
                  <pre className="text-xs bg-gray-100 p-2 rounded mt-1 overflow-auto max-h-32">
                    {getHighlightedValue(jsonString, searchTerm)}
                  </pre>
                </details>
              ) : (
                <code className="text-xs bg-gray-100 p-1 rounded">
                  {getHighlightedValue(jsonString.substring(0, 50), searchTerm)}
                  {jsonString.length > 50 && '...'}
                </code>
              )}
            </div>
          );

        case 'text':
        default:
          return (
            <span className={dynamicClassName} style={dynamicStyle}>
              {config.prefix}
              {getHighlightedValue(formattedValue, searchTerm)}
              {config.suffix}
            </span>
          );
      }
    };

    return <div className="w-full">{renderCellContent()}</div>;
  };

  /**
   * Filter and sort data
   */
  const filteredData = useMemo(() => {
    let filtered = data.filter((item) => {
      // Search filter
      const matchesSearch =
        searchTerm === '' ||
        finalColumns.some((col) => {
          const value = item[col.key];
          return value && value.toString().toLowerCase().includes(searchTerm.toLowerCase());
        });

      // Custom filters
      const matchesFilters = Object.entries(activeFilters).every(([key, value]) => {
        if (!value || value === 'all') return true;
        const itemValue = item[key];

        if (typeof value === 'string' && value.includes('-')) {
          // Date range handling
          const [start, end] = value.split('-');
          const itemDate = new Date(itemValue);
          return itemDate >= new Date(start) && itemDate <= new Date(end);
        }

        return (
          itemValue === value || itemValue?.toString().toLowerCase().includes(value.toLowerCase())
        );
      });

      return matchesSearch && matchesFilters;
    });

    // Sort data
    if (sortBy) {
      filtered.sort((a, b) => {
        const aValue = a[sortBy];
        const bValue = b[sortBy];

        if (sortOrder === 'asc') {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });
    }

    return filtered;
  }, [data, searchTerm, activeFilters, sortBy, sortOrder, columns]);

  /**
   * Paginated data
   */
  const paginatedData = useMemo(() => {
    if (!enablePagination) return filteredData;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage, itemsPerPage, enablePagination]);

  /**
   * Pagination info
   */
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, filteredData.length);

  /**
   * Mobile detection
   */
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < mobileBreakpoint);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [mobileBreakpoint]);

  /**
   * Auto-generate columns from database schema
   */
  const generateColumnsFromSchema = (schema: DatabaseSchema): ColumnConfig[] => {
    return schema.columns.map((dbColumn) => {
      const baseConfig: ColumnConfig = {
        key: dbColumn.name,
        label: dbColumn.name.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
        sortable: !dbColumn.type.includes('json'),
        visible: true,
        tooltip: `${dbColumn.type}${dbColumn.nullable ? ' (nullable)' : ''}${dbColumn.primaryKey ? ' (primary key)' : ''}`,
      };

      // Apply custom column type mapping if provided
      if (columnTypeMapping[dbColumn.type]) {
        return { ...baseConfig, ...columnTypeMapping[dbColumn.type] };
      }

      // Default cell type mapping based on database type
      switch (dbColumn.type) {
        case 'boolean':
          return {
            ...baseConfig,
            cellType: 'toggle',
            cellConfig: {
              toggleLabel: (value: boolean) => (value ? 'Yes' : 'No'),
            },
          };

        case 'date':
          return {
            ...baseConfig,
            cellType: 'date',
            cellConfig: {
              dateFormat: 'MMM dd, yyyy',
            },
          };

        case 'number':
          return {
            ...baseConfig,
            cellType: 'text',
            editType: 'number',
          };

        case 'enum':
          return {
            ...baseConfig,
            cellType: 'badge',
            cellConfig: {
              badgeVariant: 'outline',
            },
            editType: 'select',
            editOptions: dbColumn.enumValues?.map((val) => ({
              value: val,
              label: val,
            })),
          };

        case 'json':
          return {
            ...baseConfig,
            cellType: 'json',
            cellConfig: {
              jsonExpandable: true,
              jsonMaxDepth: 2,
            },
            sortable: false,
          };

        default:
          return {
            ...baseConfig,
            cellType: 'text',
          };
      }
    });
  };

  // Use auto-generated columns if enabled
  const finalColumns = useMemo(() => {
    if (autoGenerateColumns && databaseSchema) {
      const generatedColumns = generateColumnsFromSchema(databaseSchema);
      // Merge with provided columns, giving priority to provided columns
      const mergedColumns = generatedColumns.map((genCol) => {
        const providedCol = columns.find((col) => col.key === genCol.key);
        return providedCol ? { ...genCol, ...providedCol } : genCol;
      });
      // Add any additional provided columns not in schema
      const additionalColumns = columns.filter(
        (col) => !generatedColumns.some((genCol) => genCol.key === col.key),
      );
      return [...mergedColumns, ...additionalColumns];
    }
    return columns;
  }, [columns, autoGenerateColumns, databaseSchema, columnTypeMapping]);

  /**
   * Action utility functions
   */
  const hasPermission = (permission?: string | string[]): boolean => {
    if (!permission) return true;
    if (typeof permission === 'string') {
      return userPermissions.includes(permission);
    }
    return permission.some((p) => userPermissions.includes(p));
  };

  const isActionVisible = (action: ActionConfig, item: any, index: number): boolean => {
    if (!hasPermission(action.permission)) return false;
    if (typeof action.visible === 'function') {
      return action.visible(item, index);
    }
    return action.visible !== false;
  };

  const isActionDisabled = (action: ActionConfig, item: any, index: number): boolean => {
    if (typeof action.disabled === 'function') {
      return action.disabled(item, index);
    }
    return action.disabled === true;
  };

  const getActionLabel = (action: ActionConfig, item: any): string => {
    if (typeof action.label === 'function') {
      return action.label(item);
    }
    return action.label;
  };

  const getActionIcon = (action: ActionConfig, item: any): React.ReactNode => {
    if (typeof action.icon === 'function') {
      return action.icon(item);
    }
    return action.icon;
  };

  const getActionTooltip = (action: ActionConfig, item: any): string => {
    if (typeof action.tooltip === 'function') {
      return action.tooltip(item);
    }
    return action.tooltip || getActionLabel(action, item);
  };

  const getActionClassName = (action: ActionConfig, item: any): string => {
    if (typeof action.className === 'function') {
      return action.className(item);
    }
    return action.className || '';
  };

  const handleActionClick = async (action: ActionConfig, item: any, index: number) => {
    // Check if confirmation is needed
    if (action.confirmAction) {
      setConfirmationDialog({
        isOpen: true,
        action,
        item,
        index,
      });
      return;
    }

    // Check if custom confirm handler exists
    if (confirmHandler) {
      const confirmed = await confirmHandler(action, item);
      if (!confirmed) return;
    }

    // Handle link actions
    if (action.href) {
      const href = typeof action.href === 'function' ? action.href(item) : action.href;
      if (action.target) {
        window.open(href, action.target);
      } else {
        window.location.href = href;
      }
      return;
    }

    // Execute action
    action.onClick(item, index);
  };

  const executeConfirmedAction = () => {
    const { action, item, index } = confirmationDialog;
    if (action && item !== undefined && index !== undefined) {
      action.onClick(item, index);
    }
    setConfirmationDialog({ isOpen: false });
  };

  const getVisibleActions = (item: any, index: number): ActionConfig[] => {
    const allActions = [...actions];

    // Add actions from action groups
    actionGroups.forEach((group) => {
      if (!group.condition || group.condition(item)) {
        allActions.push(...group.actions);
      }
    });

    return allActions.filter((action) => isActionVisible(action, item, index));
  };

  const getActionBadge = (action: ActionConfig, item: any) => {
    if (!action.badge || (action.badge.condition && !action.badge.condition(item))) {
      return null;
    }

    const badgeText =
      typeof action.badge.text === 'function' ? action.badge.text(item) : action.badge.text;

    return (
      <Badge variant={action.badge.variant || 'default'} className="ml-1 text-xs">
        {badgeText}
      </Badge>
    );
  };

  /**
   * Inline editing functions
   */
  const startEditing = (rowIndex: number, column: string, currentValue: any) => {
    if (!enableInlineEdit) return;
    setEditingCell({ row: rowIndex, column });
    setEditValue(currentValue);
  };

  const saveEdit = () => {
    if (!editingCell || !onCellEdit) return;
    onCellEdit(editingCell.row, editingCell.column, editValue);
    setEditingCell(null);
    setEditValue('');
  };

  const cancelEdit = () => {
    setEditingCell(null);
    setEditValue('');
  };

  /**
   * Row expansion functions
   */
  const toggleRowExpansion = (rowIndex: number) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(rowIndex)) {
      newExpanded.delete(rowIndex);
    } else {
      newExpanded.add(rowIndex);
    }
    setExpandedRows(newExpanded);
  };

  /**
   * Saved views functions
   */
  const applySavedView = (view: SavedView) => {
    setActiveFilters(view.filters);
    setVisibleColumns(view.columns);
    if (view.sortBy) setSortBy(view.sortBy);
    if (view.sortOrder) setSortOrder(view.sortOrder);
    setCurrentSavedView(view.id);
    setCurrentPage(1);
    clearSelection();
  };

  const saveCurrentView = () => {
    if (!onSaveView || !newViewName.trim()) return;

    const newView: Omit<SavedView, 'id'> = {
      name: newViewName,
      filters: activeFilters,
      columns: visibleColumns,
      sortBy,
      sortOrder,
    };

    onSaveView(newView);
    setShowSaveViewModal(false);
    setNewViewName('');
  };

  /**
   * Handle bulk selection
   */
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedItems(new Set());
      setSelectAll(false);
    } else {
      const allIndices = new Set(paginatedData.map((_, index) => index));
      setSelectedItems(allIndices);
      setSelectAll(true);
    }
  };

  const handleSelectItem = (index: number) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedItems(newSelected);
    setSelectAll(newSelected.size === paginatedData.length);
  };

  const getSelectedData = () => {
    return Array.from(selectedItems).map((index) => paginatedData[index]);
  };

  const clearSelection = () => {
    setSelectedItems(new Set());
    setSelectAll(false);
  };

  /**
   * Pagination functions
   */
  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
    clearSelection();
  };

  const changeItemsPerPage = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
    clearSelection();
  };

  /**
   * Export data to CSV
   */
  const exportToCSV = () => {
    const visibleCols = columns.filter((col) => visibleColumns[col.key]);
    const headers = visibleCols.map((col) => col.label);

    const csvData = filteredData.map((item) =>
      visibleCols.map((col) => {
        const value = item[col.key];
        return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
      }),
    );

    const csvContent = [headers, ...csvData].map((row) => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `${exportFilename}-${new Date().toISOString().split('T')[0]}.csv`,
    );
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /**
   * Import data from CSV
   */
  const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !onImport) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const csv = e.target?.result as string;
        const lines = csv.split('\n');
        const headers = lines[0].split(',').map((h) => h.trim().replace(/"/g, ''));

        const importedData: T[] = [];

        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;

          const values = line.split(',').map((v) => v.trim().replace(/"/g, ''));
          const item = {} as T;

          headers.forEach((header, index) => {
            const column = columns.find((col) => col.label === header);
            if (column && values[index] !== undefined) {
              item[column.key] = values[index];
            }
          });

          importedData.push(item);
        }

        onImport(importedData);
        alert(`Successfully imported ${importedData.length} records`);
      } catch (error) {
        console.error('Import error:', error);
        alert('Error importing CSV file. Please check the file format.');
      }
    };
    reader.readAsText(file);

    // Reset the input
    event.target.value = '';
  };

  /**
   * Trigger file input for import
   */
  const triggerFileImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';
    input.onchange = handleFileImport;
    input.click();
  };

  /**
   * Update filter
   */
  const updateFilter = (key: string, value: any) => {
    setActiveFilters((prev) => ({
      ...prev,
      [key]: value === 'all' ? undefined : value,
    }));
  };

  /**
   * Clear all filters
   */
  const clearFilters = () => {
    setActiveFilters({});
    setSearchTerm('');
    setCurrentPage(1);
    clearSelection();
  };

  /**
   * Update sorting
   */
  const updateSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  /**
   * Toggle column visibility
   */
  const toggleColumn = (column: string) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [column]: !prev[column],
    }));
  };

  /**
   * Get active filter count
   */
  const getActiveFilterCount = () => {
    return Object.values(activeFilters).filter((value) => value !== undefined).length;
  };

  /**
   * Render enhanced table view with advanced features
   */
  const renderTableView = () => (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className={`overflow-x-auto ${stickyHeader ? 'max-h-[calc(100vh-300px)]' : ''}`}>
          <table className="w-full">
            <thead className={`bg-gray-50 border-b ${stickyHeader ? 'sticky top-0 z-10' : ''}`}>
              <tr>
                {/* Expansion column */}
                {enableRowExpansion && (
                  <th className="w-12 p-4">
                    <span className="sr-only">Expand</span>
                  </th>
                )}

                {/* Bulk selection */}
                {enableBulkActions && (
                  <th className="w-12 p-4">
                    <Tooltip content="Select all items on this page">
                      <Input
                        type="checkbox"
                        checked={selectAll}
                        onChange={handleSelectAll}
                        className="rounded"
                      />
                    </Tooltip>
                  </th>
                )}

                {/* Data columns */}
                {finalColumns.map((column) => {
                  if (!visibleColumns[column.key]) return null;
                  if (isMobile && column.hideOnMobile) return null;

                  return (
                    <th
                      key={column.key}
                      className={`text-left p-4 font-medium text-gray-600 ${
                        column.width ? '' : 'min-w-[120px]'
                      }`}
                      style={{
                        width: column.width,
                        minWidth: column.minWidth || '120px',
                      }}
                    >
                      <div className="flex items-center gap-2">
                        {column.sortable ? (
                          <Tooltip content={column.tooltip || `Sort by ${column.label}`}>
                            <button
                              className="flex items-center gap-1 hover:text-gray-900 truncate"
                              onClick={() => updateSort(column.key)}
                            >
                              <span className="truncate">{column.label}</span>
                              {sortBy === column.key ? (
                                sortOrder === 'asc' ? (
                                  <ArrowUp className="h-4 w-4 flex-shrink-0" />
                                ) : (
                                  <ArrowDown className="h-4 w-4 flex-shrink-0" />
                                )
                              ) : (
                                <ArrowUpDown className="h-4 w-4 flex-shrink-0 opacity-40" />
                              )}
                            </button>
                          </Tooltip>
                        ) : (
                          <Tooltip content={column.tooltip || column.label}>
                            <span className="truncate">{column.label}</span>
                          </Tooltip>
                        )}

                        {/* Column resize handle */}
                        {enableColumnResize && !isMobile && (
                          <div className="cursor-col-resize hover:bg-gray-300 w-1 h-4 opacity-0 hover:opacity-100 transition-opacity">
                            <GripVertical className="h-4 w-4 text-gray-400" />
                          </div>
                        )}
                      </div>
                    </th>
                  );
                })}

                {/* Actions column */}
                {actions.length > 0 && !isMobile && (
                  <th className="text-center p-4 font-medium text-gray-600 w-16">Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((item, index) => (
                <React.Fragment key={index}>
                  <tr
                    className={`border-b hover:bg-gray-50 ${expandedRows.has(index) ? 'bg-blue-50' : ''}`}
                  >
                    {/* Expansion toggle */}
                    {enableRowExpansion && (
                      <td className="w-12 p-4">
                        <Tooltip content={expandedRows.has(index) ? 'Collapse row' : 'Expand row'}>
                          <button
                            onClick={() => toggleRowExpansion(index)}
                            className="hover:bg-gray-200 rounded p-1"
                          >
                            {expandedRows.has(index) ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </button>
                        </Tooltip>
                      </td>
                    )}

                    {/* Bulk selection */}
                    {enableBulkActions && (
                      <td className="w-12 p-4">
                        <Input
                          type="checkbox"
                          checked={selectedItems.has(index)}
                          onChange={() => handleSelectItem(index)}
                          className="rounded"
                        />
                      </td>
                    )}

                    {/* Data cells */}
                    {finalColumns.map((column) => {
                      if (!visibleColumns[column.key]) return null;
                      if (isMobile && column.hideOnMobile) return null;

                      const isEditing =
                        editingCell?.row === index && editingCell?.column === column.key;

                      return (
                        <td
                          key={column.key}
                          className="p-2 md:p-4"
                          style={{
                            width: column.width,
                            minWidth: column.minWidth || '120px',
                          }}
                        >
                          {isEditing ? (
                            <div className="flex items-center gap-2">
                              {column.editType === 'select' && column.editOptions ? (
                                <Select value={editValue} onValueChange={setEditValue}>
                                  <SelectTrigger className="h-8">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {column.editOptions.map((option) => (
                                      <SelectItem key={option.value} value={option.value}>
                                        {option.label}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              ) : column.editType === 'textarea' ? (
                                <textarea
                                  value={editValue}
                                  onChange={(e) => setEditValue(e.target.value)}
                                  className="w-full h-8 text-sm border rounded px-2 py-1 resize-none"
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                      e.preventDefault();
                                      saveEdit();
                                    } else if (e.key === 'Escape') {
                                      cancelEdit();
                                    }
                                  }}
                                  autoFocus
                                />
                              ) : (
                                <Input
                                  type={column.editType || 'text'}
                                  value={editValue}
                                  onChange={(e) => setEditValue(e.target.value)}
                                  className="h-8 text-sm"
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      saveEdit();
                                    } else if (e.key === 'Escape') {
                                      cancelEdit();
                                    }
                                  }}
                                  onBlur={saveEdit}
                                  autoFocus
                                />
                              )}
                              <div className="flex gap-1">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={saveEdit}
                                  className="h-6 w-6 p-0"
                                >
                                  <Check className="h-3 w-3 text-green-600" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={cancelEdit}
                                  className="h-6 w-6 p-0"
                                >
                                  <X className="h-3 w-3 text-red-600" />
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div
                              className={`${column.editable && enableInlineEdit ? 'cursor-pointer hover:bg-gray-100 rounded px-2 py-1' : ''} ${column.cellType === 'json' || column.cellType === 'dropdown' ? '' : 'truncate'}`}
                              onClick={() =>
                                column.editable &&
                                enableInlineEdit &&
                                startEditing(index, column.key, item[column.key])
                              }
                            >
                              {column.cellType && column.cellType !== 'custom' ? (
                                <ConfigurableCell
                                  column={column}
                                  value={item[column.key]}
                                  item={item}
                                  index={index}
                                  searchTerm={searchTerm}
                                />
                              ) : (
                                <HighlightedCell
                                  column={column}
                                  item={item}
                                  searchTerm={searchTerm}
                                />
                              )}
                            </div>
                          )}
                        </td>
                      );
                    })}

                    {/* Actions */}
                    {(actions.length > 0 || actionGroups.length > 0) && !isMobile && (
                      <td className="p-4">
                        {(() => {
                          const visibleActions = getVisibleActions(item, index);
                          const primaryActions = visibleActions.slice(0, maxVisibleActions);
                          const moreActions = visibleActions.slice(maxVisibleActions);

                          return (
                            <div className="flex items-center gap-1">
                              {/* Primary actions as buttons */}
                              {primaryActions.map((action, actionIndex) => {
                                if (action.actionType === 'dropdown') return null;

                                const isDisabled = isActionDisabled(action, item, index);
                                const label = getActionLabel(action, item);
                                const icon = getActionIcon(action, item);
                                const tooltip = getActionTooltip(action, item);
                                const className = getActionClassName(action, item);
                                const badge = getActionBadge(action, item);

                                return (
                                  <Tooltip
                                    key={action.id || actionIndex}
                                    content={tooltip}
                                    position="top"
                                  >
                                    <Button
                                      variant={action.variant || 'ghost'}
                                      size="sm"
                                      disabled={isDisabled}
                                      onClick={() => handleActionClick(action, item, index)}
                                      className={`h-8 ${className} ${
                                        action.variant === 'destructive'
                                          ? 'text-red-600 hover:text-red-700'
                                          : ''
                                      }`}
                                    >
                                      {icon && <span className="mr-1">{icon}</span>}
                                      <span className="hidden lg:inline">{label}</span>
                                      <span className="lg:hidden">{icon}</span>
                                      {badge}
                                    </Button>
                                  </Tooltip>
                                );
                              })}

                              {/* More actions dropdown */}
                              {moreActions.length > 0 && (
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Tooltip content={actionMenuLabel}>
                                      <Button variant="ghost" size="sm" className="h-8">
                                        <MoreHorizontal className="h-4 w-4" />
                                      </Button>
                                    </Tooltip>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end" className="min-w-40">
                                    {moreActions.map((action, actionIndex) => {
                                      const isDisabled = isActionDisabled(action, item, index);
                                      const label = getActionLabel(action, item);
                                      const icon = getActionIcon(action, item);
                                      const tooltip = getActionTooltip(action, item);
                                      const badge = getActionBadge(action, item);

                                      return (
                                        <React.Fragment key={action.id || actionIndex}>
                                          {action.separator && <DropdownMenuSeparator />}
                                          <Tooltip content={tooltip} position="left">
                                            <DropdownMenuItem
                                              disabled={isDisabled}
                                              onClick={() => handleActionClick(action, item, index)}
                                              className={`${
                                                action.variant === 'destructive'
                                                  ? 'text-red-600 focus:text-red-700'
                                                  : ''
                                              } cursor-pointer`}
                                            >
                                              <div className="flex items-center justify-between w-full">
                                                <div className="flex items-center">
                                                  {icon && <span className="mr-2">{icon}</span>}
                                                  {label}
                                                </div>
                                                {badge}
                                              </div>
                                            </DropdownMenuItem>
                                          </Tooltip>
                                        </React.Fragment>
                                      );
                                    })}
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              )}
                            </div>
                          );
                        })()}
                      </td>
                    )}
                  </tr>

                  {/* Expanded row content */}
                  {enableRowExpansion && expandedRows.has(index) && renderExpandedRow && (
                    <tr>
                      <td
                        colSpan={
                          finalColumns.filter(
                            (col) => visibleColumns[col.key] && (!isMobile || !col.hideOnMobile),
                          ).length +
                          (enableBulkActions ? 1 : 0) +
                          (enableRowExpansion ? 1 : 0) +
                          (actions.length > 0 && !isMobile ? 1 : 0)
                        }
                        className="p-4 bg-gray-50 border-b"
                      >
                        {renderExpandedRow(item, index)}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );

  /**
   * HighlightWrapper component for highlighting text in any JSX content
   */
  const HighlightWrapper: React.FC<{
    children: React.ReactNode;
    searchTerm: string;
    item: any;
  }> = ({ children, searchTerm, item }) => {
    if (!searchTerm || !children) return <>{children}</>;

    // For simple text content, apply highlighting
    if (typeof children === 'string') {
      return <>{getHighlightedValue(children, searchTerm)}</>;
    }

    // For React elements, recursively process children
    if (React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<any>, {
        children: React.Children.map(children.props.children, (child: React.ReactNode) => {
          if (typeof child === 'string') {
            return getHighlightedValue(child, searchTerm);
          }
          return child;
        }),
      });
    }

    return <>{children}</>;
  };

  /**
   * Render enhanced card view with mobile support and search highlighting
   */
  const renderCardView = () => {
    if (!renderCard) {
      return (
        <div className="text-center py-8 text-gray-500">
          Card view not implemented for this table
        </div>
      );
    }

    return (
      <div className="p-4">
        <div
          className={`grid gap-4 ${
            isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          }`}
        >
          {paginatedData.map((item, index) => (
            <div key={index} className="relative">
              {/* Expansion button for mobile */}
              {enableRowExpansion && isMobile && (
                <div className="absolute top-2 right-2 z-10">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toggleRowExpansion(index)}
                    className="h-8 w-8 p-0"
                  >
                    {expandedRows.has(index) ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              )}

              {/* Bulk selection for mobile */}
              {enableBulkActions && isMobile && (
                <div className="absolute top-2 left-2 z-10">
                  <Input
                    type="checkbox"
                    checked={selectedItems.has(index)}
                    onChange={() => handleSelectItem(index)}
                    className="rounded"
                  />
                </div>
              )}

              <HighlightWrapper searchTerm={searchTerm} item={item}>
                {renderCard(item)}
              </HighlightWrapper>

              {/* Expanded content for mobile */}
              {enableRowExpansion && expandedRows.has(index) && renderExpandedRow && isMobile && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                  {renderExpandedRow(item, index)}
                </div>
              )}

              {/* Mobile actions */}
              {(actions.length > 0 || actionGroups.length > 0) && isMobile && (
                <div className="mt-2">
                  {(() => {
                    const visibleActions = getVisibleActions(item, index).filter(
                      (action) => action.showInMobile !== false,
                    );
                    const primaryActions = visibleActions.slice(0, 3);
                    const moreActions = visibleActions.slice(3);

                    return (
                      <>
                        <div className="flex flex-wrap gap-2">
                          {primaryActions.map((action, actionIndex) => {
                            const isDisabled = isActionDisabled(action, item, index);
                            const label = getActionLabel(action, item);
                            const icon = getActionIcon(action, item);
                            const badge = getActionBadge(action, item);

                            return (
                              <Button
                                key={action.id || actionIndex}
                                size="sm"
                                variant={action.variant || 'outline'}
                                disabled={isDisabled}
                                onClick={() => handleActionClick(action, item, index)}
                                className="flex-1 min-w-0"
                              >
                                {icon && <span className="mr-1 flex-shrink-0">{icon}</span>}
                                <span className="truncate">{label}</span>
                                {badge}
                              </Button>
                            );
                          })}

                          {moreActions.length > 0 && (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button size="sm" variant="outline" className="px-3">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                {moreActions.map((action, actionIndex) => {
                                  const isDisabled = isActionDisabled(action, item, index);
                                  const label = getActionLabel(action, item);
                                  const icon = getActionIcon(action, item);
                                  const badge = getActionBadge(action, item);

                                  return (
                                    <DropdownMenuItem
                                      key={action.id || actionIndex}
                                      disabled={isDisabled}
                                      onClick={() => handleActionClick(action, item, index)}
                                      className={
                                        action.variant === 'destructive' ? 'text-red-600' : ''
                                      }
                                    >
                                      <div className="flex items-center justify-between w-full">
                                        <div className="flex items-center">
                                          {icon && <span className="mr-2">{icon}</span>}
                                          {label}
                                        </div>
                                        {badge}
                                      </div>
                                    </DropdownMenuItem>
                                  );
                                })}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          )}
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header with actions */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {description && <p className="text-gray-600 mt-1">{description}</p>}
        </div>
        {onCreateNew && (
          <Button onClick={onCreateNew} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            {createButtonLabel}
          </Button>
        )}
      </div>

      {/* Search and View Toggle */}
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Search */}
          <div className=" w-full sm:w-80">
            <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              // className={`pl-10 w-full ${searchTerm ? 'ring-2 ring-yellow-200 border-yellow-300' : ''}`}
            />
            {searchTerm && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <Tooltip content="Clear search">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 hover:bg-gray-200"
                    onClick={() => setSearchTerm('')}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Tooltip>
              </div>
            )}
            {searchTerm && (
              <div className="absolute -bottom-6 left-0 text-xs text-gray-500 flex items-center gap-2">
                <Badge variant="secondary" className="text-xs px-2 py-0">
                  {filteredData.length} result
                  {filteredData.length === 1 ? '' : 's'}
                </Badge>
                {filteredData.length > 0 && (
                  <span className="text-yellow-700">✨ Highlighted matches</span>
                )}
              </div>
            )}
          </div>

          {/* Saved Views */}
          {enableSavedViews && savedViews.length > 0 && (
            <div className="flex items-center gap-2">
              <Select
                value={currentSavedView}
                onValueChange={(viewId) => {
                  const view = savedViews.find((v) => v.id === viewId);
                  if (view) applySavedView(view);
                }}
              >
                <SelectTrigger className="w-40">
                  <Bookmark className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Saved Views" />
                </SelectTrigger>
                <SelectContent>
                  {savedViews.map((view) => (
                    <SelectItem key={view.id} value={view.id}>
                      <div className="flex items-center gap-2">
                        {view.isDefault && <Star className="h-3 w-3 text-yellow-500" />}
                        {view.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {enableSavedViews && onSaveView && (
                <Tooltip content="Save current view">
                  <Button variant="outline" size="sm" onClick={() => setShowSaveViewModal(true)}>
                    <Save className="h-4 w-4" />
                  </Button>
                </Tooltip>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Controls will go here */}

          {filters.length > 0 && (
            <DropdownMenu open={showFilters} onOpenChange={setShowFilters}>
              <DropdownMenuTrigger asChild>
                <Tooltip content="Filter data by multiple criteria">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                    {getActiveFilterCount() > 0 && (
                      <Badge variant="secondary" className="ml-2 px-1 py-0 text-xs">
                        {getActiveFilterCount()}
                      </Badge>
                    )}
                  </Button>
                </Tooltip>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-80 p-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Filters</h4>
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                      <X className="h-4 w-4 mr-1" />
                      Clear All
                    </Button>
                  </div>

                  {filters.map((filter) => (
                    <div key={filter.key}>
                      <Label className="text-sm font-medium mb-2 block">{filter.label}</Label>

                      {filter.type === 'select' && (
                        <Select
                          value={activeFilters[filter.key] || 'all'}
                          onValueChange={(value) => updateFilter(filter.key, value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={filter.placeholder} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            {filter.options?.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}

                      {filter.type === 'multiSelect' && (
                        <div className="space-y-2">
                          <Select
                            value=""
                            onValueChange={(value) => {
                              const current = activeFilters[filter.key] || [];
                              if (!current.includes(value)) {
                                updateFilter(filter.key, [...current, value]);
                              }
                            }}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder={filter.placeholder || 'Select options'} />
                            </SelectTrigger>
                            <SelectContent>
                              {filter.options?.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {activeFilters[filter.key] && activeFilters[filter.key].length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {activeFilters[filter.key].map((value: string, index: number) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {filter.options?.find((opt) => opt.value === value)?.label ||
                                    value}
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-auto p-0 ml-1"
                                    onClick={() => {
                                      const current = activeFilters[filter.key] || [];
                                      updateFilter(
                                        filter.key,
                                        current.filter((v: string) => v !== value),
                                      );
                                    }}
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {filter.type === 'dateRange' && (
                        <div className="grid grid-cols-2 gap-2">
                          <Input
                            type="date"
                            placeholder="From"
                            value={activeFilters[`${filter.key}_from`] || ''}
                            onChange={(e) => updateFilter(`${filter.key}_from`, e.target.value)}
                          />
                          <Input
                            type="date"
                            placeholder="To"
                            value={activeFilters[`${filter.key}_to`] || ''}
                            onChange={(e) => updateFilter(`${filter.key}_to`, e.target.value)}
                          />
                        </div>
                      )}

                      {filter.type === 'numberRange' && (
                        <div className="grid grid-cols-2 gap-2">
                          <Input
                            type="number"
                            placeholder={`Min ${filter.min ? `(${filter.min})` : ''}`}
                            min={filter.min}
                            max={filter.max}
                            value={activeFilters[`${filter.key}_min`] || ''}
                            onChange={(e) => updateFilter(`${filter.key}_min`, e.target.value)}
                          />
                          <Input
                            type="number"
                            placeholder={`Max ${filter.max ? `(${filter.max})` : ''}`}
                            min={filter.min}
                            max={filter.max}
                            value={activeFilters[`${filter.key}_max`] || ''}
                            onChange={(e) => updateFilter(`${filter.key}_max`, e.target.value)}
                          />
                        </div>
                      )}

                      {['input', 'date', 'number'].includes(filter.type) && (
                        <Input
                          type={filter.type}
                          placeholder={filter.placeholder}
                          min={filter.type === 'number' ? filter.min : undefined}
                          max={filter.type === 'number' ? filter.max : undefined}
                          value={activeFilters[filter.key] || ''}
                          onChange={(e) => updateFilter(filter.key, e.target.value)}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {enableExport && (
            <Tooltip content="Export filtered data to CSV file">
              <Button
                onClick={exportToCSV}
                variant="outline"
                size="sm"
                disabled={filteredData.length === 0}
              >
                <FileDown className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </Tooltip>
          )}

          {enableImport && onImport && (
            <Tooltip content="Import data from CSV file">
              <Button onClick={triggerFileImport} variant="outline" size="sm">
                <FileUp className="h-4 w-4 mr-2" />
                Import CSV
              </Button>
            </Tooltip>
          )}

          {viewMode === 'table' && (
            <DropdownMenu open={showColumnSettings} onOpenChange={setShowColumnSettings}>
              <DropdownMenuTrigger asChild>
                <Tooltip content="Show or hide table columns">
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Columns
                  </Button>
                </Tooltip>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <div className="p-2">
                  <p className="font-medium text-sm mb-2">Show/Hide Columns</p>
                  {finalColumns.map((column) => (
                    <div key={column.key} className="flex items-center gap-2 py-1">
                      <Input
                        type="checkbox"
                        checked={visibleColumns[column.key]}
                        onChange={() => toggleColumn(column.key)}
                        className="rounded"
                      />
                      <span className="text-sm">{column.label}</span>
                      {column.cellType && (
                        <Badge variant="outline" className="text-xs ml-auto">
                          {column.cellType}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>


      </div>

      {/* Bulk Actions Bar */}
      {enableBulkActions && selectedItems.size > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-blue-700">
                  {selectedItems.size} item{selectedItems.size === 1 ? '' : 's'} selected
                </span>
                <div className="flex items-center gap-2">
                  {bulkActions.map((action, index) => (
                    <Tooltip
                      key={index}
                      content={action.tooltip || `${action.label} selected items`}
                    >
                      <Button
                        variant={action.variant === 'destructive' ? 'destructive' : 'default'}
                        size="sm"
                        onClick={() => {
                          action.onClick(getSelectedData());
                          clearSelection();
                        }}
                        disabled={action.requiresSelection && selectedItems.size === 0}
                      >
                        {action.icon && <span className="mr-2">{action.icon}</span>}
                        {action.label}
                      </Button>
                    </Tooltip>
                  ))}
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={clearSelection}>
                <X className="h-4 w-4 mr-1" />
                Clear Selection
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Data Display */}
      {filteredData.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-gray-500">{emptyMessage}</p>
          </CardContent>
        </Card>
      ) : (
        <>
          {viewMode === 'table' ? renderTableView() : renderCardView()}

          {/* Pagination */}
          {enablePagination && totalPages > 1 && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Label className="text-sm">Items per page:</Label>
                      <Select
                        value={itemsPerPage.toString()}
                        onValueChange={(value) => changeItemsPerPage(parseInt(value))}
                      >
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {itemsPerPageOptions.map((option) => (
                            <SelectItem key={option} value={option.toString()}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <span className="text-sm text-gray-600">
                      Showing {startItem} to {endItem} of {filteredData.length} entries
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Tooltip content="Go to first page">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => goToPage(1)}
                        disabled={currentPage === 1}
                      >
                        <ChevronsLeft className="h-4 w-4" />
                      </Button>
                    </Tooltip>
                    <Tooltip content="Go to previous page">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                    </Tooltip>

                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const page = currentPage <= 3 ? i + 1 : currentPage - 2 + i;
                        if (page > totalPages) return null;

                        return (
                          <Button
                            key={page}
                            variant={page === currentPage ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => goToPage(page)}
                            className="w-10"
                          >
                            {page}
                          </Button>
                        );
                      })}
                    </div>

                    <Tooltip content="Go to next page">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Tooltip>
                    <Tooltip content="Go to last page">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => goToPage(totalPages)}
                        disabled={currentPage === totalPages}
                      >
                        <ChevronsRight className="h-4 w-4" />
                      </Button>
                    </Tooltip>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {/* Action Confirmation Dialog */}
      {confirmationDialog.isOpen && confirmationDialog.action?.confirmAction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>{confirmationDialog.action.confirmAction.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">{confirmationDialog.action.confirmAction.description}</p>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setConfirmationDialog({ isOpen: false })}>
                  {confirmationDialog.action.confirmAction.cancelText || 'Cancel'}
                </Button>
                <Button
                  variant={
                    confirmationDialog.action.variant === 'destructive' ? 'destructive' : 'default'
                  }
                  onClick={executeConfirmedAction}
                >
                  {confirmationDialog.action.confirmAction.confirmText || 'Confirm'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Save View Modal */}
      {showSaveViewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Save Current View</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="viewName">View Name</Label>
                <Input
                  id="viewName"
                  value={newViewName}
                  onChange={(e) => setNewViewName(e.target.value)}
                  placeholder="Enter view name"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      saveCurrentView();
                    } else if (e.key === 'Escape') {
                      setShowSaveViewModal(false);
                    }
                  }}
                />
              </div>
              <div className="text-sm text-gray-500">
                This will save your current filters, column visibility, and sorting preferences.
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowSaveViewModal(false)}>
                  Cancel
                </Button>
                <Button onClick={saveCurrentView} disabled={!newViewName.trim()}>
                  Save View
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DataTable;
