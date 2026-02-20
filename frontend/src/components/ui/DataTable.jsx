/**
 * Reusable DataTable Component
 * Purpose: Common table functionality for all dashboard tables
 * Features: List/Card views, Export/Import, Filtering, Search, Column settings
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardContent } from './card';
import { Button } from './button';
import { Input } from "./input";
import { Badge } from './badge';
import { Checkbox } from './checkbox';
import Tooltip from './tooltip';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu';
import {
  Plus,
  Search,
  Filter,
  Settings2,
  Grid3X3,
  List,
  RefreshCw,
  Download,
  Upload,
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
  Check,
  ChevronDown,
  ChevronUp,
  Database,
  GripVertical,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Generic DataTable Component
 */
const DataTable = ({
  data,
  columns,
  filters = [],
  actions = [],
  actionGroups = [],
  bulkActions = [],
  // Action configuration
  maxVisibleActions = 3,
  actionsPosition = 'end', // 'start' or 'end'
  userPermissions = [],
  confirmHandler,
  onAdd,
  addButtonLabel = 'Add Item',
  enableExport = true,
  enableImport = true,
  onImport,
  onRefresh,
  exportFilename = 'data-export',
  defaultViewMode = 'table',
  renderCard,
  searchPlaceholder = 'Search...',
  emptyMessage = 'No data available',
  emptySubMessage = 'Try adjusting your search or filter criteria',
  enableBulkActions = false,
  enablePagination = true,
  itemsPerPageOptions = [10, 25, 50, 100],
  defaultItemsPerPage = 10,
  // Advanced features
  enableInlineEdit = false,
  onCellEdit,
  enableRowExpansion = false,
  renderExpandedRow,
  enableColumnResize = false,
  enableRowSelection = false,
  onRowSelectionChange,
  selectedIds = [], // External control for selection (array of IDs)
  showSelectedCount = true, // Whether to show the selected count in pagination bar
  stickyHeader = true,
  mobileBreakpoint = 768,
  // Database-driven configuration
  databaseSchema,
  autoGenerateColumns = false,
  columnTypeMapping = {},
}) => {
  // View and UI state
  const [viewMode, setViewMode] = useState(defaultViewMode);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sorting state
  const [activeFilters, setActiveFilters] = useState({});
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');

  // Column visibility state
  const [visibleColumns, setVisibleColumns] = useState({});

  // Bulk selection state
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(defaultItemsPerPage);

  // Advanced feature states
  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [expandedRows, setExpandedRows] = useState(new Set());
  const [isMobile, setIsMobile] = useState(false);

  // Action confirmation state
  const [confirmationDialog, setConfirmationDialog] = useState({ isOpen: false });

  // Sync external selection (selectedIds) to internal state (selectedItems)
  useEffect(() => {
    if (selectedIds && selectedIds.length > 0 && data.length > 0) {
      const newSelected = new Set();
      data.forEach((item, index) => {
        if (selectedIds.includes(item.id)) {
          newSelected.add(index);
        }
      });
      setSelectedItems(newSelected);
    } else if (selectedIds && selectedIds.length === 0) {
      setSelectedItems(new Set());
    }
  }, [selectedIds, data]);

  /**
   * Auto-generate columns from database schema
   */
  const generateColumnsFromSchema = (schema) => {
    return schema.columns.map((dbColumn) => {
      const baseConfig = {
        key: dbColumn.name,
        label: dbColumn.name.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
        sortable: !dbColumn.type.includes('json'),
        visible: true,
        tooltip: `${dbColumn.type}${dbColumn.nullable ? ' (nullable)' : ''}${dbColumn.primaryKey ? ' (primary key)' : ''}`,
      };

      if (columnTypeMapping[dbColumn.type]) {
        return { ...baseConfig, ...columnTypeMapping[dbColumn.type] };
      }

      switch (dbColumn.type) {
        case 'boolean':
          return {
            ...baseConfig,
            cellType: 'toggle',
            cellConfig: { toggleLabel: (value) => (value ? 'Yes' : 'No') },
          };
        case 'date':
          return {
            ...baseConfig,
            cellType: 'date',
            cellConfig: { dateFormat: 'MMM dd, yyyy' },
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
            cellConfig: { badgeVariant: 'outline' },
            editType: 'select',
            editOptions: dbColumn.enumValues?.map((val) => ({ value: val, label: val })),
          };
        case 'json':
          return {
            ...baseConfig,
            cellType: 'json',
            cellConfig: { jsonExpandable: true, jsonMaxDepth: 2 },
            sortable: false,
          };
        default:
          return { ...baseConfig, cellType: 'text' };
      }
    });
  };

  // Column resize state
  const [columnWidths, setColumnWidths] = useState({});
  const resizingRef = React.useRef(null);

  // Normalize columns
  const finalColumns = useMemo(() => {
    let processedColumns = columns;

    if (autoGenerateColumns && databaseSchema) {
      const generatedColumns = generateColumnsFromSchema(databaseSchema);
      const mergedColumns = generatedColumns.map((genCol) => {
        const providedCol = columns.find((col) => (col.key || col.accessorKey) === genCol.key);
        return providedCol ? { ...genCol, ...providedCol } : genCol;
      });
      const additionalColumns = columns.filter(
        (col) => !generatedColumns.some((genCol) => genCol.key === (col.key || col.accessorKey)),
      );
      processedColumns = [...mergedColumns, ...additionalColumns];
    }

    const cols = processedColumns.map((col) => {
      const key = col.key || col.accessorKey;
      let render = col.render;
      if (!render && col.cell && typeof col.cell === 'function') {
        render = (value, item) => {
          return col.cell({
            getValue: () => value,
            row: { original: item },
            value,
            column: col,
            table: { props: { data, columns } }
          });
        };
      }
      return { ...col, key, render };
    });

    if (enableRowSelection) {
      cols.unshift({
        key: 'selection',
        label: '',
        width: 40,
        minWidth: 40,
        sortable: false,
        render: (_, item) => (
          <Checkbox
            checked={selectedItems.has(data.indexOf(item))}
            onCheckedChange={() => handleSelectItem(data.indexOf(item))}
          />
        ),
        headerRender: () => (
          <Checkbox
            checked={selectAll}
            onCheckedChange={handleSelectAll}
          />
        )
      });
    }

    return cols;
  }, [columns, autoGenerateColumns, databaseSchema, columnTypeMapping, data, enableRowSelection, selectedItems, selectAll]);

  // Column resize handlers
  const startResize = (e, columnKey, initialWidth) => {
    e.preventDefault();
    e.stopPropagation();
    
    const startX = e.pageX;
    const startWidth = initialWidth || 150;

    const handleMouseMove = (moveEvent) => {
      const diff = moveEvent.pageX - startX;
      const newWidth = Math.max(50, startWidth + diff);
      setColumnWidths(prev => ({
        ...prev,
        [columnKey]: newWidth
      }));
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'default';
      document.body.style.userSelect = 'auto';
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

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

  /**
   * Text highlighting utility functions
   */
  const escapeRegExp = (string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  };

  const highlightText = (text, searchTerm) => {
    if (!searchTerm || !text) return text;
    const searchTerms = searchTerm.split(' ').filter((term) => term.length > 0);
    if (searchTerms.length === 0) return text;

    const escapedTerms = searchTerms.map((term) => escapeRegExp(term.trim()));
    const regex = new RegExp(`(${escapedTerms.join('|')})`, 'gi');
    const parts = text.toString().split(regex);

    return (
      <span>
        {parts.map((part, index) => {
          const isMatch = escapedTerms.some((term) => new RegExp(`^${term}$`, 'i').test(part));
          return isMatch ? (
            <mark
              key={index}
              className="bg-yellow-200 text-yellow-900 px-1 rounded-sm font-medium shadow-sm border border-yellow-300"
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

  const getHighlightedValue = (value, searchTerm) => {
    if (typeof value === 'string' || typeof value === 'number') {
      return highlightText(value.toString(), searchTerm);
    }
    return value;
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
          const [start, end] = value.split('-');
          const itemDate = new Date(itemValue);
          return itemDate >= new Date(start) && itemDate <= new Date(end);
        }
        return itemValue === value || itemValue?.toString().toLowerCase().includes(value.toLowerCase());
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
   * Action utility functions
   */
  const hasPermission = (permission) => {
    if (!permission) return true;
    if (typeof permission === 'string') return userPermissions.includes(permission);
    return permission.some((p) => userPermissions.includes(p));
  };

  const isActionVisible = (action, item, index) => {
    if (!hasPermission(action.permission)) return false;
    if (typeof action.visible === 'function') return action.visible(item, index);
    return action.visible !== false;
  };

  const isActionDisabled = (action, item, index) => {
    if (typeof action.disabled === 'function') return action.disabled(item, index);
    return action.disabled === true;
  };

  const handleActionClick = async (action, item, index) => {
    if (action.confirmAction) {
      setConfirmationDialog({ isOpen: true, action, item, index });
      return;
    }
    if (confirmHandler) {
      const confirmed = await confirmHandler(action, item);
      if (!confirmed) return;
    }
    if (action.href) {
      const href = typeof action.href === 'function' ? action.href(item) : action.href;
      if (action.target) window.open(href, action.target);
      else window.location.href = href;
      return;
    }
    action.onClick(item, index);
  };

  const getVisibleActions = (item, index) => {
    const allActions = [...actions];
    actionGroups.forEach((group) => {
      if (!group.condition || group.condition(item)) {
        allActions.push(...group.actions);
      }
    });
    return allActions.filter((action) => isActionVisible(action, item, index));
  };

  /**
   * Inline editing & Row expansion functions
   */
  const startEditing = (rowIndex, column, currentValue) => {
    if (!enableInlineEdit) return;
    setEditingCell({ row: rowIndex, column });
    setEditValue(currentValue);
  };

  const toggleRowExpansion = (rowIndex) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(rowIndex)) newExpanded.delete(rowIndex);
    else newExpanded.add(rowIndex);
    setExpandedRows(newExpanded);
  };

  /**
   * Handle bulk selection
   */
  // Selection state synchronization
  useEffect(() => {
    if (enableRowSelection && paginatedData.length > 0) {
      const allPageSelected = paginatedData.every(item => selectedItems.has(data.indexOf(item)));
      setSelectAll(allPageSelected);
    } else {
      setSelectAll(false);
    }
  }, [selectedItems, paginatedData, data, enableRowSelection]);

  const handleSelectAll = () => {
    const pageIndices = paginatedData.map(item => data.indexOf(item));
    const newSelected = new Set(selectedItems);
    
    if (selectAll) {
      // Deselect all on this page
      pageIndices.forEach(idx => newSelected.delete(idx));
    } else {
      // Select all on this page
      pageIndices.forEach(idx => newSelected.add(idx));
    }
    
    setSelectedItems(newSelected);
    const selectedData = data.filter((_, i) => newSelected.has(i));
    onRowSelectionChange?.(selectedData);
  };

  const handleSelectItem = (index) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(index)) newSelected.delete(index);
    else newSelected.add(index);
    setSelectedItems(newSelected);
    
    const selectedData = data.filter((_, i) => newSelected.has(i));
    onRowSelectionChange?.(selectedData);
  };

  /**
   * Export/Import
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
    link.setAttribute('download', `${exportFilename}-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileImport = (event) => {
    const file = event.target.files?.[0];
    if (!file || !onImport) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const csv = e.target?.result;
        const lines = csv.split('\n');
        const headers = lines[0].split(',').map((h) => h.trim().replace(/"/g, ''));
        const importedData = [];
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;
          const values = line.split(',').map((v) => v.trim().replace(/"/g, ''));
          const item = {};
          headers.forEach((header, index) => {
            const column = columns.find((col) => col.label === header);
            if (column && values[index] !== undefined) {
              item[column.key] = values[index];
            }
          });
          importedData.push(item);
        }
        onImport(importedData);
      } catch (error) {
        console.error('Import error:', error);
        alert('Error importing CSV file.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const triggerFileImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';
    input.onchange = handleFileImport;
    input.click();
  };

  const updateSort = (field) => {
    if (sortBy === field) setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const toggleColumn = (column) => {
    setVisibleColumns((prev) => ({ ...prev, [column]: !prev[column] }));
  };

  // --- RENDER HELPERS ---

  const renderToolbar = () => (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 rounded-tl-[7px] rounded-tr-[7px]">
      {/* Search Input */}
      <div className="relative flex-1 min-w-[200px] max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 h-10 rounded-md border-gray-200 dark:border-gray-700 focus:ring-primary bg-background"
        />
      </div>

      {/* Toolbar Actions */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
        {/* Refresh */}
        {onRefresh && (
          <Button
            variant="outline"
            onClick={onRefresh}
            className="h-9 rounded-md border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <RefreshCw className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Refresh</span>
          </Button>
        )}

        {/* Filters */}
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "h-9 rounded-md border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800",
            showFilters && "bg-gray-100 dark:bg-gray-800"
          )}
        >
          <Filter className="h-4 w-4 sm:mr-2" />
          <span className="hidden sm:inline">Filters</span>
        </Button>

        {/* Columns */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="h-9 rounded-md border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Settings2 className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Columns</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[200px]">
            <DropdownMenuLabel>Toggle Columns</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {finalColumns.map((column) => (
              <DropdownMenuCheckboxItem
                key={column.key}
                checked={visibleColumns[column.key]}
                onCheckedChange={() => toggleColumn(column.key)}
              >
                {column.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Import */}
        {enableImport && (
          <Button
            variant="outline"
            onClick={triggerFileImport}
            className="h-9 rounded-md border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <Download className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Import</span>
          </Button>
        )}

        {/* Export */}
        {enableExport && (
          <Button
            variant="outline"
            onClick={exportToCSV}
            className="h-9 rounded-md border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <Upload className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Export</span>
          </Button>
        )}
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* View Toggle */}
        <div className="hidden sm:flex items-center p-1 bg-gray-100 dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setViewMode('table')}
            className={cn(
              "p-1.5 rounded-sm transition-all",
              viewMode === 'table' ? "bg-white dark:bg-black shadow-sm text-primary" : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            )}
          >
            <List className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('card')}
            className={cn(
              "p-1.5 rounded-sm transition-all",
              viewMode === 'card' ? "bg-white dark:bg-black shadow-sm text-primary" : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            )}
          >
            <Grid3X3 className="h-4 w-4" />
          </button>
        </div>

        {/* Primary Action Button */}
        {onAdd && (
          <Button
            onClick={onAdd}
            className="h-10 bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-4 rounded-md shadow-sm flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">{addButtonLabel}</span>
          </Button>
        )}
      </div>
    </div>
  );

  const renderEmptyState = () => (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-full mb-4">
        <Database className="h-10 w-10 text-gray-400 dark:text-gray-500" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1">{emptyMessage}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
        {emptySubMessage}
      </p>
    </div>
  );

  const renderTable = () => (
    <div className="relative w-full overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className={cn(
          "bg-gradient-to-r from-slate-50 to-slate-100 dark:from-gray-900 dark:to-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm",
          stickyHeader && "sticky top-0 z-20"
        )}>
          <tr>
            {/* Expansion */}
            {enableRowExpansion && (
              <th className="w-10 px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider border-r border-gray-200 dark:border-gray-700 bg-transparent">
                <span className="sr-only">Expand</span>
              </th>
            )}
            {/* Bulk Selection */}
            {enableBulkActions && (
              <th className="w-10 px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider border-r border-gray-200 dark:border-gray-700 bg-transparent">
                 <Input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 dark:border-gray-600 h-4 w-4"
                  />
              </th>
            )}
            {/* Columns */}
            {finalColumns.map((column) => {
               if (!visibleColumns[column.key]) return null;
               if (isMobile && column.hideOnMobile) return null;
               return (
                 <th
                        key={column.key}
                        className="px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-200 uppercase tracking-wider border-r border-gray-200 dark:border-gray-700 last:border-r-0 bg-transparent group relative select-none"
                        style={{ width: columnWidths[column.key] || column.width, minWidth: column.minWidth || '120px' }}
                      >
                        <div className="flex items-center gap-2 h-full">
                          {column.key === 'selection' && column.headerRender ? (
                            column.headerRender()
                          ) : column.sortable ? (
                            <button
                              onClick={() => updateSort(column.key)}
                              className="flex items-center gap-1 hover:text-primary transition-colors focus:outline-none w-full text-left"
                            >
                              <span>{column.label}</span>
                              {sortBy === column.key ? (
                                sortOrder === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />
                              ) : (
                                <ArrowUpDown className="h-3 w-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                              )}
                            </button>
                          ) : (
                            <span>{column.label}</span>
                          )}
                          
                          {enableColumnResize && !isMobile && column.key !== 'selection' && column.key !== 'actions' && (
                             <div 
                               className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                               onMouseDown={(e) => startResize(e, column.key, columnWidths[column.key] || column.width || 150)}
                             >
                               <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2">
                                 <GripVertical className="h-3 w-3 text-gray-400" />
                               </div>
                             </div>
                          )}
                        </div>
                      </th>
               );
            })}
            {/* Actions */}
            {actionsPosition === 'end' && (actions.length > 0 || actionGroups.length > 0) && !isMobile && (
              <th className="px-4 py-3 text-xs font-semibold text-gray-700 dark:text-gray-200 uppercase tracking-wider bg-transparent text-center w-[80px]">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
          {paginatedData.length > 0 ? (
            paginatedData.map((item, index) => (
              <React.Fragment key={index}>
                <tr className={cn(
                  "group transition-colors",
                  "odd:bg-white even:bg-slate-50 dark:odd:bg-gray-950 dark:even:bg-gray-900",
                  "hover:bg-blue-50/50 dark:hover:bg-blue-900/10",
                  expandedRows.has(index) && "bg-blue-50/50 dark:bg-blue-900/10"
                )}>
                  {enableRowExpansion && (
                    <td className="px-4 py-3 whitespace-nowrap">
                       <button onClick={() => toggleRowExpansion(index)} className="text-gray-400 hover:text-primary">
                         {expandedRows.has(index) ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                       </button>
                    </td>
                  )}
                  {enableBulkActions && (
                    <td className="px-4 py-3 whitespace-nowrap">
                      <Input
                        type="checkbox"
                        checked={selectedItems.has(index)}
                        onChange={() => handleSelectItem(index)}
                        className="rounded border-gray-300 dark:border-gray-600 h-4 w-4"
                      />
                    </td>
                  )}
                  {finalColumns.map((column) => {
                    if (!visibleColumns[column.key]) return null;
                    if (isMobile && column.hideOnMobile) return null;
                    const value = item[column.key];
                    return (
                      <td key={column.key} className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                        {editingCell?.row === index && editingCell?.column === column.key ? (
                          <div className="flex items-center gap-2">
                             <Input
                               value={editValue}
                               onChange={(e) => setEditValue(e.target.value)}
                               className="h-8"
                               autoFocus
                             />
                             <Button size="icon" variant="ghost" className="h-6 w-6 text-green-600" onClick={saveEdit}><Check className="h-4 w-4" /></Button>
                             <Button size="icon" variant="ghost" className="h-6 w-6 text-red-600" onClick={cancelEdit}><X className="h-4 w-4" /></Button>
                          </div>
                        ) : (
                          <div
                            className={cn(column.editable && enableInlineEdit && "cursor-pointer hover:text-primary")}
                            onClick={() => column.editable && enableInlineEdit && startEditing(index, column.key, value)}
                          >
                            {column.render ? column.render(value, item) : getHighlightedValue(value, searchTerm)}
                          </div>
                        )}
                      </td>
                    );
                  })}
                  {actionsPosition === 'end' && (actions.length > 0 || actionGroups.length > 0) && !isMobile && (
                    <td className="px-4 py-3 whitespace-nowrap text-center">
                       <DropdownMenu>
                         <DropdownMenuTrigger asChild>
                           <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-primary">
                             <MoreHorizontal className="h-4 w-4" />
                           </Button>
                         </DropdownMenuTrigger>
                         <DropdownMenuContent align="end">
                           <DropdownMenuLabel>Actions</DropdownMenuLabel>
                           <DropdownMenuSeparator />
                           {getVisibleActions(item, index).map((action, i) => (
                             <DropdownMenuItem key={i} onClick={() => handleActionClick(action, item, index)} className={action.variant === 'destructive' ? 'text-red-600' : ''}>
                               {action.icon && <span className="mr-2 h-4 w-4">{React.createElement(action.icon, { size: 16 })}</span>}
                               {action.label}
                             </DropdownMenuItem>
                           ))}
                         </DropdownMenuContent>
                       </DropdownMenu>
                    </td>
                  )}
                </tr>
                {enableRowExpansion && expandedRows.has(index) && (
                  <tr className="bg-gray-50 dark:bg-gray-900/50">
                    <td colSpan={100} className="px-4 py-4 border-t border-gray-100 dark:border-gray-800 shadow-inner">
                      {renderExpandedRow ? renderExpandedRow(item, index) : <div className="text-sm text-gray-500">No details available</div>}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))
          ) : (
            <tr>
              <td colSpan={100}>
                {renderEmptyState()}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="w-full flex flex-col bg-white dark:bg-black rounded-tl-[7px] rounded-tr-[7px] border border-gray-200 dark:border-gray-800 shadow-sm">
      {renderToolbar()}
      {viewMode === 'table' ? renderTable() : (
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
           {paginatedData.map((item, index) => {
             const realIndex = data.indexOf(item);
             return renderCard ? renderCard(item, index, {
               isSelected: selectedItems.has(realIndex),
               toggleSelection: () => handleSelectItem(realIndex)
             }) : (
             <Card key={index} className="p-4">
                <pre className="text-xs">{JSON.stringify(item, null, 2)}</pre>
             </Card>
           )})}
           {paginatedData.length === 0 && renderEmptyState()}
        </div>
      )}
      
      {/* Pagination */}
      {enablePagination && paginatedData.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 rounded-b-lg gap-4">
          <div className="flex items-center gap-4 text-sm text-gray-500 w-full sm:w-auto justify-between sm:justify-start">
            {enableRowSelection && showSelectedCount && selectedItems.size > 0 && (
              <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded border border-blue-100 dark:border-blue-900/50 text-blue-600 dark:text-blue-400">
                <span className="font-medium">{selectedItems.size} selected</span>
              </div>
            )}
            
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline">Rows per page:</span>
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(val) => changeItemsPerPage(Number(val))}
              >
                <SelectTrigger className="h-8 w-[70px] bg-white dark:bg-gray-950">
                  <SelectValue placeholder={itemsPerPage} />
                </SelectTrigger>
                <SelectContent side="top">
                  {itemsPerPageOptions.map((opt) => (
                    <SelectItem key={opt} value={opt.toString()}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <span className="hidden sm:inline text-muted-foreground">
               {startItem}-{endItem} of {filteredData.length}
            </span>
          </div>

          <div className="flex items-center gap-1">
             <span className="sm:hidden text-xs text-muted-foreground mr-2">
               {startItem}-{endItem} / {filteredData.length}
             </span>
             <Button
               variant="outline"
               size="sm"
               onClick={() => goToPage(1)}
               disabled={currentPage === 1}
               className="h-8 w-8 p-0 bg-white dark:bg-gray-950"
             >
               <ChevronsLeft className="h-4 w-4" />
             </Button>
             <Button
               variant="outline"
               size="sm"
               onClick={() => goToPage(currentPage - 1)}
               disabled={currentPage === 1}
               className="h-8 w-8 p-0 bg-white dark:bg-gray-950"
             >
               <ChevronLeft className="h-4 w-4" />
             </Button>
             <div className="flex items-center gap-1 mx-2 min-w-[3rem] justify-center">
                <span className="text-sm font-medium">Page {currentPage}</span>
             </div>
             <Button
               variant="outline"
               size="sm"
               onClick={() => goToPage(currentPage + 1)}
               disabled={currentPage === totalPages}
               className="h-8 w-8 p-0 bg-white dark:bg-gray-950"
             >
               <ChevronRight className="h-4 w-4" />
             </Button>
             <Button
               variant="outline"
               size="sm"
               onClick={() => goToPage(totalPages)}
               disabled={currentPage === totalPages}
               className="h-8 w-8 p-0 bg-white dark:bg-gray-950"
             >
               <ChevronsRight className="h-4 w-4" />
             </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
