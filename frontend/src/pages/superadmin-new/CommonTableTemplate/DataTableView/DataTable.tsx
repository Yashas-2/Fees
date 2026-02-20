import React, { useState, useCallback, useMemo, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../pages/ui/card";
import { Button } from "../../../../pages/ui/button";
import { Settings2, Maximize2, Minimize2 } from "lucide-react";
import { DataTableProps, SortConfig } from "./types";
import { useTableData } from "./hooks/useTableData";
import { useDebouncedSearch } from "./hooks/useDebounce";
import TableHeader from "./components/TableHeader";
import TableRow from "./components/TableRow";
import TablePagination from "./components/TablePagination";
import TableSearch from "./components/TableSearch";
import TableFilters from "./components/TableFilters";
import TableEmpty from "./components/TableEmpty";
import TableLoading from "./components/TableLoading";
import TableActions from "./components/TableActions";
import TableImport from "./components/TableImport";
import TableToolbar from "./components/TableToolbar";
import VirtualizedTable from "./components/VirtualizedTable";
import BulkOperations from "./components/BulkOperations";
import InlineEdit from "./components/InlineEdit";
import TableTooltip from "./components/TableTooltip";
import "./DataTable.css";
import { Toast } from "@/components/ui/toast";
import SnackbarAlert from "@/components/ui/SnackbarAlert";
import { RefreshCw } from "lucide-react";

const DataTable: React.FC<DataTableProps> = ({
  data,
  columns,
  actions = [],
  title,
  subtitle,
  searchable = true,
  searchPlaceholder = "Search...",
  searchColumns,
  filterable = false,
  filters = [],
  pagination = true,
  itemsPerPage = 10,
  pageSizeOptions = [5, 10, 25, 50],
  sortable = true,
  defaultSort,
  selectable = false,
  onSelectionChange,
  className = "",
  striped = true,
  bordered = false,
  hover = true,
  loading = false,
  error,
  emptyMessage = "No data available",
  onRowClick,
  onSort,
  onFilter,
  onPageChange,
  exportable = false,
  exportFormats = ["csv", "xlsx"],
  bulkActions = [],
  bulkOperations = [],
  bulkUpdates = [],
  expandable = false,
  expandComponent,
  defaultVisibleColumns,
  onRefresh,
  navigate,
  importApi,
  isStudent = false,
  setViewMode,
  handleaddData,
  handleAddButtonText,
  userData,
  importable,
  downloadTemplate,
  handleImport,
  innerTable,
  conditionalActionTrigger,
  condtionalActionField,
  handleExport
}) => {
  // Use debounced search for better performance
  const AccessData = JSON.parse(localStorage.getItem("AccessData") || "{}");
  const permissionActions = AccessData?.data?.permission_actions || [];
  const userType = AccessData?.UserType;
  const activeTab = innerTable || localStorage.getItem("superadmin_active_component") || "";
  const userLoginMail = localStorage.getItem("userEmail") || "";

  // console.log("Permission Actions:", columns);
  // console.log("DataTable Rendered with data length:", innerTable);

  // console.log("DataTable Rendered with data length:", actions);
  const { debouncedSearchTerm, handleSearchChange, isSearching } =
    useDebouncedSearch("", 300);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(
    defaultSort || null
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(itemsPerPage);
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});
  const [selectedRows, setSelectedRows] = useState<any[]>([]);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [isCompact, setIsCompact] = useState(false);
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});
  const [showImport, setShowImport] = useState(false);
  // Column visibility localStorage functions (moved before state to avoid initialization error)
  const loadColumnVisibilityFromStorage = useCallback((tab: string, defaultColumns: string[]): string[] => {
    try {
      if (!tab) return defaultColumns;
      const storageKey = `datatable_column_visibility_${tab}`;
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          console.log(`📂 Loaded column visibility for tab "${tab}":`, parsed);
          return parsed;
        }
      }
    } catch (error) {
      console.warn('Failed to load column visibility from localStorage:', error);
    }
    return defaultColumns;
  }, []);

  const [visibleColumns, setVisibleColumns] = useState<string[]>(() => {
    const defaultCols = defaultVisibleColumns || columns.map((col) => col.key);
    if (activeTab) {
      return loadColumnVisibilityFromStorage(activeTab, defaultCols);
    }
    return defaultCols;
  });

  const saveColumnVisibilityToStorage = useCallback((tab: string, columnVisibility: string[]) => {
    try {
      if (!tab) return;
      const storageKey = `datatable_column_visibility_${tab}`;
      localStorage.setItem(storageKey, JSON.stringify(columnVisibility));
      console.log(`💾 Saved column visibility for tab "${tab}":`, columnVisibility);
    } catch (error) {
      console.warn('Failed to save column visibility to localStorage:', error);
    }
  }, []);



  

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
  // "learning-management-test",
  // "learning-management-sessions",
  // "learning-management-testseries",
  // "learning-management-courses",
  // "learning-management-batches"
]);

const canDo = (action: string) => {
  // ⭐ Super Admin: allow EVERYTHING
  if (userType === "Super Admin") return true;

  // ⭐ These tabs → always allow
  if (bypassTabs.has(activeTab)) return true;

  // Normal permission check
  const actions = getActionsForTab(activeTab);
  return actions.includes(action);
};


  const normalize = (str: string) => {
  return str
    .toLowerCase()
    .replace(/\s+/g, "-")      // spaces → hyphen
    .replace(/[\/]+/g, "/")    // keep slash
    .replace(/^-+|-+$/g, "");  // trim hyphens
};


  const filteredActions = actions.filter(action => {
    // Super Admin always see everything
    if (userType === "Super Admin") return true;

     if (bypassTabs.has(activeTab)) return true;

    const actionsForTab = getActionsForTab(activeTab);
    const normalizedPermission = actionsForTab.map(normalize);

    const actionKey = normalize(action.label);

    return normalizedPermission.includes(actionKey);
  });



  const processedActions = filteredActions.map(action => {    
    const actionLabel = action.label?.toLowerCase();
    
    // 🔒 Special handling for "Manage Access" and "Delete" actions
    // Only the creator (created_by) can access these actions for their rows
    // ⭐ Super Admin: bypass all restrictions
    if (userType === "Super Admin") return action;
    
    if (actionLabel === 'manage access') {
      return {
        ...action,
        disabled: (row: any, index: number) => {
          // Check multiple possible field names for creator email
          const creatorEmail = row.created_by || row.Created_By || row.createdBy || row.email;
          
          if (creatorEmail) {
            const isCreator = creatorEmail.toLowerCase().trim() === userLoginMail.toLowerCase().trim();
            
            if (!isCreator) {
              console.log(`🔒 ${action.label} disabled: User "${userLoginMail}" is not the creator (created_by: "${creatorEmail}")`);
              return true; // Disable action for non-creators
            }
            
            console.log(`✅ ${action.label} enabled: User is the creator`);
          } else {
            // If no creator field found, disable action for safety
            console.log(`⚠️ ${action.label} disabled: No creator field found in row`);
            return true;
          }
          
          // If action had existing disabled logic, check that too
          if (typeof action.disabled === 'function') {
            return action.disabled(row, index);
          }
          
          return false; // Enable action for creators
        }
      };
    }
        // If no conditional triggers are defined, return action as is
    if (!conditionalActionTrigger || !condtionalActionField) {
      return action;
    }

    // Check if this action should be conditionally disabled
    const shouldApplyCondition = Array.isArray(conditionalActionTrigger) && 
                                conditionalActionTrigger.includes(action.label);
    
    if (!shouldApplyCondition) {
      return action; // No condition needed for this action
    }

    // Apply conditional logic: disable action if row matches the restricted condition
    return {
      ...action,
      disabled: (row: any, index: number) => {
        // Safety check: ensure condtionalActionField is an object
        if (!condtionalActionField || typeof condtionalActionField !== 'object') {
          return false;
        }

        // Check all conditional field requirements - disable if ANY match
        for (const [fieldName, restrictedValue] of Object.entries(condtionalActionField)) {
          const rowValue = row[fieldName];
          
          // If the row has the restricted value, disable the action
          if (rowValue === restrictedValue) {
            console.log(`🔒 Action "${action.label}" disabled for row: ${fieldName}="${rowValue}" (restricted level)`);
            return true; // Disable action for L1 level
          }
        }
        
        // If no restricted conditions match, check if action had existing disabled logic
        if (typeof action.disabled === 'function') {
          return action.disabled(row, index);
        }
        
        return false; // Enable action - not restricted level
      }
    };
  });

// console.log("Processed Actions with Conditions:", processedActions);
  // Sync visibleColumns when defaultVisibleColumns or columns change
  useEffect(() => {
    const defaultCols = defaultVisibleColumns || columns.map((col) => col.key);
    
    if (activeTab) {
      // Load from localStorage for this activeTab
      const storedVisibility = loadColumnVisibilityFromStorage(activeTab, defaultCols);
      setVisibleColumns(storedVisibility);
    } else {
      setVisibleColumns(defaultCols);
    }
  }, [defaultVisibleColumns, columns, activeTab, loadColumnVisibilityFromStorage]);

  // Cache invalidation effect - clear cache when columns structure changes
  useEffect(() => {
    if (activeTab && columns.length > 0) {
      const currentColumnKeys = columns.map(col => col.key);
      
      // Check if cached column visibility is outdated
      try {
        const storageKey = `datatable_column_visibility_${activeTab}`;
        const stored = localStorage.getItem(storageKey);
        if (stored) {
          const cachedKeys = JSON.parse(stored);
          if (Array.isArray(cachedKeys)) {
            const isOutdated = !cachedKeys.every(key => currentColumnKeys.includes(key));
            
            if (isOutdated) {
              console.log(`🔄 Column structure changed for tab "${activeTab}", clearing cache`);
              localStorage.removeItem(storageKey);
              const defaultCols = defaultVisibleColumns || columns.map((col) => col.key);
              setVisibleColumns(defaultCols);
            }
          }
        }
      } catch (error) {
        console.warn('Failed to validate column cache:', error);
      }
    }
  }, [columns, activeTab, defaultVisibleColumns]);

  // Performance: Determine if we should use virtualization
  const shouldUseVirtualization = useMemo(() => {
    return data.length > 1000000000; // Use virtualization for datasets > 1000 rows
  }, [data.length]);

  // Performance: Reset to first page when search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, activeFilters]);

  // Performance: Memoize filtered columns
  const filteredColumns = useMemo(() => {
    const filtered = columns.filter((col) => visibleColumns.includes(col.key));
    // console.log('Filtering columns:', {
    //   totalColumns: columns.length,
    //   visibleColumnKeys: visibleColumns,
    //   filteredCount: filtered.length,
    //   filteredKeys: filtered.map((c) => c.key),
    // });
    return filtered;
  }, [columns, visibleColumns]);

  // console.log('columns',filteredColumns)

  const { processedData, totalItems, totalPages, startIndex, endIndex } =
    useTableData({
      data,
      columns: filteredColumns,
      searchTerm: debouncedSearchTerm,
      sortConfig,
      filters: activeFilters,
      currentPage: shouldUseVirtualization ? 1 : currentPage, // Always show page 1 for virtualized
      itemsPerPage: shouldUseVirtualization ? data.length : pageSize, // Show all for virtualized
    });

  const handleSort = useCallback(
    (key: string) => {
      const newSortConfig: SortConfig = {
        key,
        direction:
          sortConfig?.key === key && sortConfig.direction === "asc"
            ? "desc"
            : "asc",
      };
      setSortConfig(newSortConfig);
      onSort?.(newSortConfig);
    },
    [sortConfig, onSort]
  );

  const handleSearch = useCallback(
    (term: string) => {
      handleSearchChange(term);
    },
    [handleSearchChange]
  );

  const handleFilter = useCallback(
    (newFilters: Record<string, any>) => {
      setActiveFilters(newFilters);
      setCurrentPage(1);
      onFilter?.(newFilters);
    },
    [onFilter]
  );

  const handlePageChange = useCallback(
    (page: number, size: number) => {
      setCurrentPage(page);
      setPageSize(size);
      onPageChange?.(page, size);
    },
    [onPageChange]
  );

  const getRowId = useCallback((row: any, index?: number) => {
    return row.id || row.key || `row-${index}`;
  }, []);

  const handleRowSelection = useCallback(
    (row: any, selected: boolean) => {
      const rowId = getRowId(row);

      // 🧩 Case-insensitive email comparison to skip logged-in user's row
      if (
        userData &&
        row?.email &&
        row.email.toLowerCase() === userData.toLowerCase()
      ) {
        setSnackbarOpen(true);
        return; // 🚫 do not allow selection
      }

      // 🔒 Check for L1 level restriction
      if (condtionalActionField && typeof condtionalActionField === 'object') {
        for (const [fieldName, restrictedValue] of Object.entries(condtionalActionField)) {
          if (row[fieldName] === restrictedValue) {
            console.log(`🔒 Row selection blocked for ${fieldName}="${restrictedValue}" (restricted level)`);
            setSnackbarOpen(true);
            return; // 🚫 do not allow selection of L1 level rows
          }
        }
      }

      setSelectedRows((prev) => {
        let newSelection;
        if (selected) {
          // Add row if not already selected
          const isAlreadySelected = prev.some((r) => getRowId(r) === rowId);
          newSelection = isAlreadySelected ? prev : [...prev, row];
        } else {
          // Remove row from selection
          newSelection = prev.filter((r) => getRowId(r) !== rowId);
        }

        // Trigger callback with updated selection
        onSelectionChange?.(newSelection);
        return newSelection;
      });
    },
    [getRowId, onSelectionChange, userData, condtionalActionField]
  );

  const handleSelectAll = useCallback(
    (selected: boolean) => {
      if (selected) {
        // Selecting all: filter out restricted rows (user's own row + L1 level rows)
        const newSelection = processedData.filter((row) => {
          // Skip user's own row
          const isUserOwnRow = userData &&
            row?.email &&
            row.email.toLowerCase() === userData.toLowerCase();
          
          // Skip L1 level rows if conditional restrictions are defined
          let isRestrictedLevel = false;
          if (condtionalActionField && typeof condtionalActionField === 'object') {
            for (const [fieldName, restrictedValue] of Object.entries(condtionalActionField)) {
              if (row[fieldName] === restrictedValue) {
                isRestrictedLevel = true;
                break;
              }
            }
          }
          
          return !isUserOwnRow && !isRestrictedLevel;
        });

        // Show snackbar if some rows were skipped
        if (newSelection.length < processedData.length) {
          setSnackbarOpen(true);
        }

        setSelectedRows(newSelection);
        onSelectionChange?.(newSelection);
      } else {
        // Deselect all unconditionally
        setSelectedRows([]);
        onSelectionChange?.([]);
      }
    },
    [processedData, userData, onSelectionChange, condtionalActionField]
  );

  const toggleRowExpansion = useCallback(
    (rowId: string) => {
      const newExpanded = new Set(expandedRows);
      if (newExpanded.has(rowId)) {
        newExpanded.delete(rowId);
      } else {
        newExpanded.add(rowId);
      }
      setExpandedRows(newExpanded);
    },
    [expandedRows]
  );

  const handleColumnResize = useCallback((columnKey: string, width: number) => {
    setColumnWidths((prev) => ({
      ...prev,
      [columnKey]: width,
    }));
  }, []);

  // Clean up column widths for hidden columns
  const visibleColumnWidths = useMemo(() => {
    const filtered: Record<string, number> = {};
    Object.entries(columnWidths).forEach(([key, width]) => {
      if (visibleColumns.includes(key)) {
        filtered[key] = width;
      }
    });
    return filtered;
  }, [columnWidths, visibleColumns]);

 

  const handleColumnVisibilityChange = useCallback(
    (newVisibleColumns: string[]) => {
      setVisibleColumns(newVisibleColumns);
      
      // Save to localStorage if activeTab is available
      if (activeTab) {
        saveColumnVisibilityToStorage(activeTab, newVisibleColumns);
      }
    },
    [activeTab, saveColumnVisibilityToStorage]
  );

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
      <Card className={className}>
        <CardContent className="py-8">
          <div className="text-center text-red-600">
            <p className="text-lg font-medium">Error loading data</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const hasDelete = processedActions.some(
  (a) => a.label?.toLowerCase().includes("delete")
);

  return (
    <Card>
      <CardContent className="p-0">
        {selectedRows.length > 0 && hasDelete && (
          <BulkOperations
            selectedRows={selectedRows}
            totalCount={totalItems}
            onClearSelection={() => setSelectedRows([])}
            columns={filteredColumns}
            bulkOperations={bulkOperations}
            bulkUpdates={bulkUpdates}
            className="mx-4 mt-4"
            importApi={importApi}
            onRefresh={onRefresh}
          />
        )}

        <TableToolbar
          //New Props
          handleAddButtonText={handleAddButtonText}
          handleaddData={handleaddData}
          setViewMode={setViewMode}
          searchable={searchable}
          searchPlaceholder={searchPlaceholder}
          onSearch={handleSearch}
          data={data}
          columns={columns}
          filters={filters}
          activeFilters={activeFilters}
          onFilterChange={handleFilter}
          visibleColumns={visibleColumns}
          onColumnVisibilityChange={handleColumnVisibilityChange}
          exportable={exportable}
          exportFormats={exportFormats}
          onExport={handleExport}
          importable={importable}
          onImport={handleImport}
          selectedCount={selectedRows.length}
          totalCount={processedData.length}
          onRefresh={onRefresh}
          loading={loading}
          importApi={importApi}
          isStudent={isStudent}
          downloadTemplate={downloadTemplate}
          
          
          canDo={canDo}
        />

        {shouldUseVirtualization ? (
          <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border-b border-blue-200">
            <span className="data-table__performance-indicator">
              Large Dataset Mode
            </span>
            <span className="text-sm text-blue-700">
              {isSearching
                ? "Searching..."
                : `${totalItems.toLocaleString()} rows - Optimized for performance`}
            </span>
          </div>
        ) : null}

        {shouldUseVirtualization ? (
          <VirtualizedTable
            key={`virtualized-${visibleColumns.join("-")}`}
            data={processedData}
            columns={filteredColumns}
            actions={processedActions}
            selectable={selectable}
            expandable={expandable}
            selectedRows={selectedRows}
            expandedRows={expandedRows}
            onSort={handleSort}
            onSelectAll={handleSelectAll}
            onRowSelection={handleRowSelection}
            onRowExpansion={toggleRowExpansion}
            onRowClick={onRowClick}
            onEdit={async (rowId, columnKey, newValue) => {
              //console('Editing:', rowId, columnKey, newValue);
            }}
            sortConfig={sortConfig}
            sortable={sortable}
            columnWidths={visibleColumnWidths}
            onColumnResize={handleColumnResize}
            striped={striped}
            bordered={bordered}
            hover={hover}
            expandComponent={expandComponent}
            rowHeight={65}
            containerHeight={600}
            navigate={navigate}
          />
        ) : (
          <div
            className={`data-table__container dark:bg-gray-800 dark:border-b dark:border-gray-700 ${isCompact ? "data-table__compact" : ""}`}
          >
            <table
              key={`table-${visibleColumns.join("-")}`}
              className={`
              data-table__table
              ${striped ? "data-table__table--striped" : ""}
              ${bordered ? "data-table__table--bordered" : ""}
              ${hover ? "data-table__table--hover" : ""}
              ${isCompact ? "data-table__compact" : ""}
            `}
            >
              <TableHeader
                columns={filteredColumns}
                actions={processedActions}
                sortConfig={sortConfig}
                sortable={sortable}
                selectable={selectable}
                expandable={expandable}
                selectedRows={selectedRows}
                totalRows={processedData.length}
                onSort={handleSort}
                onSelectAll={handleSelectAll}
                resizableColumns={true}
                onColumnResize={handleColumnResize}
                columnWidths={visibleColumnWidths}
              />

              <tbody className="bg-white dark:bg-gray-950">
                {processedData.length === 0 ? (
                  <TableEmpty
                    colSpan={
                      filteredColumns.length +
                      (processedActions.length > 0 ? 1 : 0) +
                      (selectable ? 1 : 0) +
                      (expandable ? 1 : 0)
                    }
                    message={isSearching ? "Searching..." : emptyMessage}
                  />
                ) : (
                  processedData.map((row, index) => (
                    <React.Fragment key={row.id || index}>
                      <TableRow
                        userData={userData}
                        row={row}
                        index={startIndex + index}
                        columns={filteredColumns}
                        actions={processedActions}
                        selectable={selectable}
                        expandable={expandable}
                        expanded={expandedRows.has(row.id || index.toString())}
                        selected={selectedRows.some(
                          (r) =>
                            getRowId(r) === getRowId(row, startIndex + index)
                        )}
                        onClick={onRowClick}
                        onSelect={handleRowSelection}
                        onExpand={() =>
                          toggleRowExpansion(row.id || index.toString())
                        }
                        onEdit={async (rowId, columnKey, newValue) => {
                          //console('Editing:', rowId, columnKey, newValue);
                        }}
                        columnWidths={visibleColumnWidths}
                        navigate={navigate}
                      />
                      {expandable &&
                        expandComponent &&
                        expandedRows.has(row.id || index.toString()) && (
                          <tr className="data-table__expanded-row">
                            <td
                              colSpan={
                                filteredColumns.length +
                                (processedActions.length > 0 ? 1 : 0) +
                                (selectable ? 1 : 0) +
                                1
                              }
                            >
                              <div className="data-table__expanded-content">
                                {expandComponent(row)}
                              </div>
                            </td>
                          </tr>
                        )}
                    </React.Fragment>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {pagination && !shouldUseVirtualization && totalPages > 0 && (
          <TablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={totalItems}
            startIndex={startIndex}
            endIndex={endIndex}
            pageSizeOptions={pageSizeOptions}
            onPageChange={handlePageChange}
          />
        )}

        <SnackbarAlert
          message="Cannot select restricted rows (your own row or L1 level rows)"
          open={snackbarOpen}
          type="warning"
          duration={5} // Show for 5 seconds
          onClose={() => setSnackbarOpen(false)}
        />

        {shouldUseVirtualization && (
          <div className="px-4 py-3 bg-gray-50 border-t text-sm text-gray-600 text-center">
            Showing all {totalItems.toLocaleString()} filtered results with
            virtual scrolling for optimal performance
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Safe comparison function for objects that might contain circular references
const safeCompare = (obj1: any, obj2: any): boolean => {
  if (obj1 === obj2) return true;
  if (!obj1 || !obj2) return obj1 === obj2;
  if (Array.isArray(obj1) !== Array.isArray(obj2)) return false;

  if (Array.isArray(obj1)) {
    if (obj1.length !== obj2.length) return false;
    return obj1.every((item, index) => {
      // For arrays, compare primitive properties only
      if (typeof item === "object" && item !== null) {
        const keys1 = Object.keys(item).filter(
          (k) => typeof item[k] !== "function" && typeof item[k] !== "object"
        );
        const keys2 = Object.keys(obj2[index] || {}).filter(
          (k) =>
            typeof (obj2[index] || {})[k] !== "function" &&
            typeof (obj2[index] || {})[k] !== "object"
        );
        return (
          keys1.length === keys2.length &&
          keys1.every((k) => item[k] === obj2[index]?.[k])
        );
      }
      return item === obj2[index];
    });
  }

  // For objects, compare primitive properties only
  const keys1 = Object.keys(obj1).filter(
    (k) => typeof obj1[k] !== "function" && typeof obj1[k] !== "object"
  );
  const keys2 = Object.keys(obj2).filter(
    (k) => typeof obj2[k] !== "function" && typeof obj2[k] !== "object"
  );
  return (
    keys1.length === keys2.length && keys1.every((k) => obj1[k] === obj2[k])
  );
};

// Export memoized component for better performance
export default React.memo(DataTable, (prevProps, nextProps) => {
  // Custom comparison for better performance
  return (
    prevProps.data === nextProps.data &&
    prevProps.loading === nextProps.loading &&
    prevProps.error === nextProps.error &&
    safeCompare(prevProps.columns, nextProps.columns) &&
    safeCompare(prevProps.filters, nextProps.filters)
  );
});
