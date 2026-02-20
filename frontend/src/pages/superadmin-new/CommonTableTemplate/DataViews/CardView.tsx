// CardView.tsx
import React, { useState, useMemo, useCallback } from "react";
import { Button } from "../../../../pages/ui/button";
import { Badge } from "../../../../pages/ui/badge";
import { Input } from "../../../../pages/ui/input";
import { Checkbox } from "../../../../pages/ui/checkbox";
import {
  Search,
  Grid3X3,
  MoreHorizontal,
  Filter,
  Download,
  RefreshCw,
  X,
  List,
  Plus,
  Upload,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../../pages/ui/dropdown-menu";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "../../../../pages/ui/separator";
import { useDebouncedSearch } from "../DataTableView/hooks/useDebounce";
import BulkOperations from "../DataTableView/components/BulkOperations";
import { TableImport } from "../DataTableView";
import { Combobox } from "@/components/ui/combobox"; // adjust path if needed
import { Tooltip } from "@mui/material";

// reuse TableFilter type shape
export interface TableFilter {
  key: string;
  label: string;
  type: "select" | "multiselect" | "date" | "daterange" | "number";
  options?: Array<{ label: string; value: any }>;
  placeholder?: string;
}

export interface CardViewProps {
  // existing props...
  handleExport?: any;
  data: any[];
  loading?: boolean;
  error?: string;
  title?: string;
  subtitle?: string;
  cardRenderer: (item: any, index: number) => React.ReactNode;
  keyField?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchFields?: string[];
  selectable?: boolean;
  selectedItems?: any[];
  onSelectionChange?: (selectedItems: any[]) => void;
  setViewMode?: (mode: "table" | "card") => void;
  isStudent?: boolean;
  itemActions?: Array<any>;
  bulkActions?: Array<any>;
  exportable?: boolean;
  onExport?: (data: any[], selectedOnly: boolean) => void;
  // NEW: Filters & Import/Export support
  filters?: TableFilter[];
  activeFilters?: Record<string, any>;
  onFilterChange?: (filters: Record<string, any>) => void;
  importable?: boolean;
  onImport?: (data: any) => void;
  downloadTemplate?: (format: "csv" | "xlsx") => void;
  importApi?: string;
  exportFormats?: ("csv" | "xlsx" | "pdf")[];
  // layout / pagination etc...
  columns?: { sm?: number; md?: number; lg?: number; xl?: number };
  gap?: number;
  className?: string;
  pagination?: boolean;
  itemsPerPage?: number;
  pageSizeOptions?: number[];
  onRefresh?: () => void | Promise<void>;
  onItemClick?: (item: any, index: number) => void;
  emptyMessage?: string;
  emptyComponent?: React.ReactNode;
  handleAddButtonText?: string;
  handleaddData?: () => void;
  // flags used internally
  testrender?: boolean;
  testAction?: boolean;
  exportColumns?: any[];
  innerTable?: string;
 
}

const CardView: React.FC<CardViewProps> = ({
  data = [],
  loading = false,
  error,
  cardRenderer,
  keyField = "id",
  searchable = true,
  searchPlaceholder = "Search...",
  searchFields = [],
  selectable = false,
  selectedItems = [],
  onSelectionChange,
  itemActions = [],
  bulkActions = [],
  exportable = false,
  onExport,
  filters = [],

  onFilterChange,
  importable = false,
  onImport,
  downloadTemplate,
  importApi,
  exportFormats = ["csv", "xlsx"],
  columns = { sm: 1, md: 2, lg: 3, xl: 4 },
  gap = 4,
  className = "",
  pagination = true,
  itemsPerPage = 12,
  onRefresh,
  onItemClick,
  emptyMessage = "No items found",
  emptyComponent,
  handleAddButtonText,
  handleaddData,
  setViewMode,
  isStudent = false,
  testrender = true,
  testAction = true,
  exportColumns = [],
  title,
  innerTable,
  handleExport
}) => {
  // Search state
  const { debouncedSearchTerm, handleSearchChange, isSearching } =
    useDebouncedSearch("", 300);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(itemsPerPage);
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});

  // Selection state
  const [internalSelectedItems, setInternalSelectedItems] = useState<any[]>([]);
  const activeSelectedItems = Array.isArray(selectedItems)
    ? selectedItems
    : Array.isArray(internalSelectedItems)
      ? internalSelectedItems
      : [];

  // Filter popover open state
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Get item key
  const getItemKey = useCallback(
    (item: any, index: number) => {
      return item[keyField] || item.id || item.key || `item-${index}`;
    },
    [keyField]
  );

  // Generate dynamic filters (like TableToolbar) based on provided `filters` + data
  const dynamicFilters = useMemo(() => {
    const generated: TableFilter[] = [...(filters || [])];

    // If filters is empty, try to auto-generate from data for simple select filters
    if ((filters || []).length === 0) {
      const sampleCols = Object.keys(data[0] || {});
      sampleCols.forEach((col) => {
        const uniqueValues = Array.from(
          new Set(data.map((row) => row[col]).filter((v) => v != null))
        );
        if (uniqueValues.length > 1 && uniqueValues.length <= 20) {
          generated.push({
            key: col,
            label: col.replace(/_/g, " "),
            type: "select",
            options: uniqueValues
              .map((v) => ({ label: String(v), value: v }))
              .sort((a, b) => a.label.localeCompare(b.label)),
          });
        }
      });
    }

    return generated;
  }, [data, filters]);

  // Filtered data based on activeFilters + search
  const filteredByActiveFilters = useMemo(() => {
    if (!activeFilters || Object.keys(activeFilters).length === 0) return data;

    return data.filter((item) => {
      return Object.entries(activeFilters).every(([key, val]) => {
        if (val === null || val === undefined || val === "") return true;
        const itemVal = item[key];

        if (typeof val === "object" && (val.from || val.to)) {
          const itemDate = itemVal ? new Date(itemVal) : null;
          if (!itemDate) return false;
          if (val.from && itemDate < new Date(val.from)) return false;
          if (val.to && itemDate > new Date(val.to)) return false;
          return true;
        }

        if (String(itemVal).toLowerCase().includes?.(String(val).toLowerCase()))
          return true;
        return String(itemVal) === String(val);
      });
    });
  }, [data, activeFilters]);

  // Filter data based on search term
  const filteredData = useMemo(() => {
    const base = filteredByActiveFilters;
    if (!debouncedSearchTerm.trim()) return base;

    const searchTerm = debouncedSearchTerm.toLowerCase();
    const fieldsToSearch =
      searchFields.length > 0 ? searchFields : Object.keys(base[0] || {});

    return base.filter((item) =>
      fieldsToSearch.some((field) => {
        const value = item[field];
        if (value === null || value === undefined) return false;
        return String(value).toLowerCase().includes(searchTerm);
      })
    );
  }, [filteredByActiveFilters, debouncedSearchTerm, searchFields]);

  
  // Paginated data
  const paginatedData = useMemo(() => {
    if (!pagination) return filteredData;
    const startIndex = (currentPage - 1) * pageSize;
    return filteredData.slice(startIndex, startIndex + pageSize);
  }, [filteredData, currentPage, pageSize, pagination]);

  const totalPages = Math.ceil(filteredData.length / pageSize);

  // Selection handlers
  const handleItemSelection = useCallback(
    (item: any, selected: boolean) => {
      const itemKey = getItemKey(item, 0);
      let newSelection: any[];

      if (selected) {
        const isAlreadySelected = activeSelectedItems.some(
          (s) => getItemKey(s, 0) === itemKey
        );
        newSelection = isAlreadySelected
          ? activeSelectedItems
          : [...activeSelectedItems, item];
      } else {
        newSelection = activeSelectedItems.filter(
          (s) => getItemKey(s, 0) !== itemKey
        );
      }

      if (onSelectionChange) onSelectionChange(newSelection);
      else setInternalSelectedItems(newSelection);
    },
    [activeSelectedItems, getItemKey, onSelectionChange]
  );

  const handleSelectAll = useCallback(
    (selected: boolean) => {
      const newSelection = selected ? [...filteredData] : [];
      if (onSelectionChange) onSelectionChange(newSelection);
      else setInternalSelectedItems(newSelection);
    },
    [filteredData, onSelectionChange]
  );

  const isItemSelected = useCallback(
    (item: any) => {
      const itemKey = getItemKey(item, 0);
      return Array.isArray(activeSelectedItems)
        ? activeSelectedItems.some((s) => getItemKey(s, 0) === itemKey)
        : false;
    },
    [activeSelectedItems, getItemKey]
  );

  // Refresh
  const handleRefresh = useCallback(async () => {
    if (onRefresh) await onRefresh();
  }, [onRefresh]);

  // Filters handlers (delegates to parent if provided)
  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...(activeFilters || {}) };

    if (
      value === null ||
      value === undefined ||
      value === "" ||
      value === "__all__"
    ) {
      delete newFilters[key];
    } else {
      newFilters[key] = value;
    }

    // Update internal filter state (if managed here)
    setActiveFilters(newFilters);

    // Notify parent if needed
    if (onFilterChange) onFilterChange(newFilters);

    // Reset to first page whenever filters change
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setActiveFilters({});
  };

  // Grid classes helper
  const getGridClasses = () => {
    const { sm = 1, md = 2, lg = 3, xl = 4 } = columns;
    return `grid grid-cols-${sm} md:grid-cols-${md} lg:grid-cols-${lg} xl:grid-cols-${xl} gap-${gap} `;
  };

  const AccessData = JSON.parse(localStorage.getItem("AccessData") || "{}");
  const permissionActions = AccessData?.data?.permission_actions || [];
  const userType = AccessData?.UserType;
  const activeTab = innerTable || localStorage.getItem("superadmin_active_component") || "";

  // console.log("Permission Actions:", activeTab);

  const getActionsForTab = (tab: string): string[] => {
    // if (userType === "Super Admin") return ["view", "add", "edit", "delete", "import", "export", "manage-access", "clone"];

    let actions: string[] = [];

    const extract = (data: any) => {
      if (Array.isArray(data)) {
        data.forEach((item) => extract(item));
      } else if (typeof data === "object" && data !== null) {
        Object.entries(data).forEach(([key, val]) => {
          if (key === tab && Array.isArray(val)) {
            actions = val; // Found the right submenu actions
          } else {
            extract(val);
          }
        });
      }
    };

    extract(permissionActions);
    return actions;
  };

  const bypassTabs = new Set([
    "learning-management-test",
    "learning-management-sessions",
    "learning-management-testseries",
    "learning-management-courses",
    "learning-management-batches",
  ]);

  const canDo = (action: string) => {
    // ⭐ Super Admin: allow EVERYTHING
    if (userType === "Super Admin") return true;

    const actions = getActionsForTab(activeTab);
    return actions.includes(action);
  };

  const normalize = (str: string) => {
    return str
      .toLowerCase()
      .replace(/\s+/g, "-") // spaces → hyphen
      .replace(/[\/]+/g, "/") // keep slash
      .replace(/^-+|-+$/g, ""); // trim hyphens
  };

  const filteredActions = itemActions.filter((action) => {
    // Super Admin always see everything
    if (userType === "Super Admin") return true;

    if (bypassTabs.has(activeTab)) return true;
    const actionsForTab = getActionsForTab(activeTab);
    const normalizedPermission = actionsForTab.map(normalize);

    const actionKey = normalize(action.label);

    return normalizedPermission.includes(actionKey);
  });

  const hasDelete = filteredActions.some((a) =>
    a.label?.toLowerCase().includes("delete")
  );

  console.log("Filtered Actions:", filteredActions);

  // Loading / Error UI
  if (loading) {
    return (
      <div className={`card-view h-full border border-gray-200  ${className}`}>
        <div className="p-6">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-2" />
              <p className="text-gray-500">Loading...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className={`card-view h-full ${className}`}>
        <div className="p-6">
          <div className="text-center text-red-600">
            <p className="text-lg font-medium">Error loading data</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={` bg-white dark:bg-black rounded-lg h-full border border-gray-10  ${className}`}
    >
      {/* Toolbar */}
      <div className="p-4 border-b gray-10">
        {selectedItems?.length > 0 && hasDelete && (
          <BulkOperations
            selectedRows={selectedItems}
            totalCount={data?.length}
            onClearSelection={() => onSelectionChange([])}
            columns={filteredData}
            bulkOperations={bulkActions}
            // bulkUpdates={bulkUpdates}
            // className="mx-4 mt-4"
            importApi={importApi}
            onRefresh={onRefresh}
          />
        )}
        <div className="flex justify-between gap-4 flex-wrap">
          {/* Left - Search */}
          <div className="flex-1 max-w-[400px]">
            {searchable && (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search..."
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10"
                />
              </div>
            )}
          </div>

          {/* Right - Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Refresh */}
            {onRefresh && (
              <Tooltip title="Refresh" arrow>
                <Button variant="outline" size="sm" onClick={handleRefresh}>
                  <RefreshCw className="h-4 w-4 lg:mr-2" />
                  <span className="hidden lg:inline">Refresh</span>
                </Button>
              </Tooltip>
            )}
            {/* Filters Popover */}
            <Popover open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 lg:mr-2" />
                  <span className=" lg:inline">Filters</span>
                  {Object.keys(activeFilters || {}).length > 0 && (
                    <Badge
                      variant="destructive"
                      className="text-xs rounded-full ml-2"
                    >
                      {Object.keys(activeFilters || {}).length}
                    </Badge>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                align="end"
                className="min-w-[280px] max-h-[calc(100vh-250px)]  p-4 
                           rounded-lg border  shadow-lg  overflow-x-auto 
                           "
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between ">
                    <h4 className="font-medium">Filters</h4>
                    {Object.keys(activeFilters || {}).length > 0 && (
                      <Button
                        variant="error"
                        size="sm"
                        onClick={clearAllFilters}
                        className="h-8 px-2 text-xs "
                      >
                        Clear All
                      </Button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {dynamicFilters.map((filter) => (
                      <div key={filter.key} className="space-y-2">
                        <label className="text-sm font-medium">
                          {filter.label}
                        </label>

                        {filter.type === "select" && (
                          <Combobox
                            options={[...(filter.options || [])]}
                            value={activeFilters?.[filter.key] || ""}
                            onValueChange={(value) =>
                              handleFilterChange(filter.key, value || null)
                            }
                            placeholder={`Select ${filter.label}`}
                          />
                        )}

                        {filter.type === "daterange" && (
                          <div className="flex gap-2">
                            <Input
                              type="date"
                              placeholder="From"
                              value={activeFilters?.[filter.key]?.from || ""}
                              onChange={(e) =>
                                handleFilterChange(filter.key, {
                                  ...activeFilters?.[filter.key],
                                  from: e.target.value,
                                })
                              }
                              className="text-sm"
                            />
                            <Input
                              type="date"
                              placeholder="To"
                              value={activeFilters?.[filter.key]?.to || ""}
                              onChange={(e) =>
                                handleFilterChange(filter.key, {
                                  ...activeFilters?.[filter.key],
                                  to: e.target.value,
                                })
                              }
                              className="text-sm"
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* Import */}
            {importable && canDo("import") && (
              <TableImport
                columns={[]} // if you want columns selection, pass appropriate columns
                onImport={onImport || (() => {})}
                importApi={importApi}
                downloadTemplate={downloadTemplate}
              />
            )}

            {/* Export */}
            {/* Export */}
            {exportable && handleExport && canDo("export") && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 lg:mr-2" />
                    <span className="lg:inline">Export</span>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  <div className="p-2">
                    <h4 className="font-medium mb-2">Export Options</h4>
                    {(exportFormats || ["csv", "xlsx"]).map((format) => (
                      <React.Fragment key={format}>
                        {/* Export all rows */}
                        <DropdownMenuItem
                          onClick={() => handleExport(format, false)}
                        >
                          Export All as {format.toUpperCase()}
                        </DropdownMenuItem>

                        {/* Export selected rows */}
                        {activeSelectedItems.length > 0 && (
                          <DropdownMenuItem
                            onClick={() => handleExport(format, true)}
                          >
                            Export Selected as {format.toUpperCase()}
                          </DropdownMenuItem>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Selection Info */}
            {selectable && activeSelectedItems?.length > 0 && (
              <Badge variant="secondary" className="px-3 py-1">
                {activeSelectedItems?.length} of {filteredData.length} selected
              </Badge>
            )}

            {/* Bulk Actions */}
            {/* {selectable &&
              activeSelectedItems?.length > 0 &&
              bulkActions.length > 0 &&  hasDelete &&(
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      <MoreHorizontal className="h-4 w-4 lg:mr-2" />
                      <span className="hidden lg:inline">Bulk Actions</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {bulkActions.map((action: any, index: number) => {
                      const shouldShow = action.condition
                        ? action.condition(activeSelectedItems)
                        : true;
                      if (!shouldShow) return null;
                      return (
                        <DropdownMenuItem
                          key={index}
                          onClick={() => action.onClick(activeSelectedItems)}
                          className={
                            action.variant === "destructive"
                              ? "text-red-600 focus:text-red-600"
                              : ""
                          }
                        >
                          {action.icon && (
                            <span className="mr-2">{action.icon}</span>
                          )}
                          {action.label}
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              )} */}

            {/* View Toggle + Add */}
            <div className="flex items-center gap-2">
              <div className="flex border rounded-lg">
                <Tooltip title="Table View" arrow>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setViewMode?.("table")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </Tooltip>
                <Tooltip title="Card View" arrow>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => setViewMode?.("card")}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                </Tooltip>
              </div>
              {!isStudent && handleAddButtonText && canDo("add") &&(
                <Button onClick={handleaddData}>
                  <Plus className="h-4 w-4" />
                  {handleAddButtonText || "Add"}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Select All */}
        <div className="flex justify-between items-center mt-1 flex-wrap">
          {selectable && testrender && filteredData?.length > 0 && (
            <div className="flex items-center gap-2 mt-2">
              <Checkbox
                checked={
                  activeSelectedItems?.length === filteredData?.length &&
                  filteredData?.length > 0
                }
                onCheckedChange={handleSelectAll}
              />
              <span className="text-sm">
                Select all {filteredData?.length} items
              </span>
              {/* {activeSelectedItems?.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSelectAll(false)}
                className="h-6 px-2 text-xs"
              >
                <X className="h-3 w-3 mr-1" />
                Clear selection
              </Button>
            )} */}
            </div>
          )}
          {Object.keys(activeFilters || {}).length > 0 && (
            <div className="px-4 mt-2">
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-sm text-gray-600">Active filters:</span>
                {Object.entries(activeFilters || {}).map(([key, value]) => {
                  const filter = dynamicFilters.find((f) => f.key === key);
                  const label = filter?.label || key;
                  const valueLabel =
                    filter?.options?.find((opt) => opt.value === value)
                      ?.label || String(value);
                  return (
                    <Badge
                      key={key}
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
                      {label}: {valueLabel}
                      <X
                        className="h-3 w-3 cursor-pointer hover:text-red-500"
                        onClick={() => handleFilterChange(key, null)}
                      />
                    </Badge>
                  );
                })}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllFilters}
                  className="h-6 px-2 text-xs"
                >
                  Clear all
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Active Filters display */}
      </div>

      {/* Content */}
      {/* <div className="flex-1 overflow-auto p-6 bg-gray-200 min-h-[calc(100vh-200px)]"> */}
      <div className="flex-1 overflow-x-auto p-6 ">
        {isSearching ? (
          <div className="flex items-center justify-center h-32">
            <p className="text-gray-500">Searching...</p>
          </div>
        ) : paginatedData.length === 0 ? (
          <div className="flex items-center justify-center h-32">
            {emptyComponent || (
              <div className="flex flex-col items-center justify-center py-1">
                <Grid3X3 className="data-table__empty-icon" />
                <p className="text-lg font-medium text-gray-500 mt-2">
                  No Data Available
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className={getGridClasses()}>
            {paginatedData.map((item, index) => (
              <div key={getItemKey(item, index)} className="relative">
                {/* Selection Checkbox */}
                {selectable && testrender && (
                  <div className="absolute top-2 left-2 z-10">
                    <Checkbox
                      checked={isItemSelected(item)}
                      onCheckedChange={(checked: boolean | "indeterminate") =>
                        handleItemSelection(item, checked === true)
                      }
                      className="bg-white shadow-sm"
                    />
                  </div>
                )}

                {/* Item Actions */}
                {filteredActions.length > 0 && testAction && (
                  <div className="absolute top-2 right-2 z-10">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          // className="h-8 w-8 p-0 bg-white shadow-sm"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        className=" max-h-[200px]  max-w-[200px]
                           rounded-lg border  shadow-lg  overflow-y-auto 
                           "
                        align="end"
                      >
                        {filteredActions.map((action, actionIndex) => {
                          const shouldShow = action.condition
                            ? action.condition(item, index)
                            : true;
                          if (!shouldShow) return null;
                          return (
                            <DropdownMenuItem
                              key={actionIndex}
                              onClick={() => action.onClick(item, index)}
                              className={
                                action.variant === "destructive"
                                  ? "text-red-600 focus:text-red-600"
                                  : ""
                              }
                            >
                              {action.icon && (
                                <span className="mr-2">{action.icon}</span>
                              )}
                              {action.label}
                            </DropdownMenuItem>
                          );
                        })}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                )}

                {/* Card content */}
                <div
                  onClick={() => onItemClick?.(item, index)}
                  className={`${onItemClick ? "cursor-pointer " : ""}`}
                >
                  {cardRenderer(item, index)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination && totalPages > 0 && (
        <div className="border-t p-4">
          <div className="flex items-center justify-center gap-4 lg:justify-between">
            <div className="text-sm hide-below-520">
              Showing {(currentPage - 1) * pageSize + 1} to{" "}
              {Math.min(currentPage * pageSize, filteredData.length)} of{" "}
              {filteredData.length} items
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const page = i + 1;
                  return (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-8 h-8 p-0"
                    >
                      {page}
                    </Button>
                  );
                })}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(CardView, (prevProps, nextProps) => {
  return (
    prevProps.data === nextProps.data &&
    prevProps.loading === nextProps.loading &&
    prevProps.error === nextProps.error &&
    prevProps.selectedItems === nextProps.selectedItems
  );
});
