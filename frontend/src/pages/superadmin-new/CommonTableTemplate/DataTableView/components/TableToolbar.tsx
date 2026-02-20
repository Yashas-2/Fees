import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Settings2,
  Download,
  Upload,
  SlidersHorizontal,
  X,
  ChevronDown,
  Eye,
  EyeOff,
  RefreshCw,
  List,
  Grid3X3,
  Plus,
} from "lucide-react";
import { Button } from "../../../../ui/button";
import { Input } from "../../../../ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from "../../../../ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../../../ui/popover";
import { Badge } from "../../../../ui/badge";
import { Separator } from "../../../../ui/separator";
import { TableColumn, TableFilter } from "../types";
import TableSearch from "./TableSearch";
import TableImport from "./TableImport";
import { Combobox } from "@/components/ui/combobox";
import { Tooltip } from "@mui/material";

interface TableToolbarProps {
  // Search
  searchable?: boolean;
  searchPlaceholder?: string;
  onSearch?: (term: string) => void;

  // Filters
  data: any[];
  columns: TableColumn[];
  filters?: TableFilter[];
  activeFilters: Record<string, any>;
  onFilterChange: (filters: Record<string, any>) => void;

  // Column visibility
  visibleColumns: string[];
  onColumnVisibilityChange: (columns: string[]) => void;

  // Actions
  exportable?: boolean;
  exportFormats?: ("csv" | "xlsx" | "pdf")[];
  onExport?: (format: string, selectedOnly: boolean) => void;

  // Import
  importable?: boolean;
  onImport: (data: any) => void;
  downloadTemplate?: (format: 'csv' | 'xlsx') => void;

  // Selection
  selectedCount: number;
  totalCount: number;

  // Refresh
  onRefresh?: () => void | Promise<void>;
  loading?: boolean;
  importApi?: string;
  isStudent?: boolean;
  setViewMode?: (mode: "table" | "card") => void;

  handleaddData?: () => void;
  handleAddButtonText?: string;

canDo ? : any;
}

const TableToolbar: React.FC<TableToolbarProps> = ({
  searchable = true,
  searchPlaceholder = "Search...",
  onSearch,
  data,
  columns,
  filters = [],
  activeFilters,
  onFilterChange,
  visibleColumns,
  onColumnVisibilityChange,
  exportable = false,
  exportFormats = ["csv", "xlsx"],
  onExport,
  importable,
  onImport,
  selectedCount,
  totalCount,
  onRefresh,
  loading = false,
  importApi,
  isStudent = false,
  setViewMode,
  handleaddData,
  handleAddButtonText,
  downloadTemplate,
  canDo

}) => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  //console('filters',activeFilters)

  // Generate dynamic filters based on actual data
  const dynamicFilters = useMemo(() => {
    const generatedFilters: TableFilter[] = [];

    columns.forEach((column) => {
      if (column.filterable) {
        const uniqueValues = Array.from(
          new Set(
            data.map((row) => row[column.key]).filter((val) => val != null)
          )
        );

        if (uniqueValues.length > 1 && uniqueValues.length <= 20) {
          generatedFilters.push({
            key: column.key,
            label: column.label,
            type: "select",
            options: uniqueValues
              .map((value) => ({
                label: String(value),
                value: value,
              }))
              .sort((a, b) => a.label.localeCompare(b.label)),
          });
        }
      }
    });

    return [...filters, ...generatedFilters];
  }, [data, columns, filters]);

  const activeFilterCount = Object.keys(activeFilters).length;

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...activeFilters };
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
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    onFilterChange({});
  };

  const handleColumnToggle = (columnKey: string, visible: boolean) => {
    const newVisibleColumns = visible
      ? [...visibleColumns, columnKey]
      : visibleColumns.filter((key) => key !== columnKey);
    onColumnVisibilityChange(newVisibleColumns);
  };

  const handleRefresh = async () => {
    if (onRefresh && !isRefreshing) {
      setIsRefreshing(true);
      try {
        await onRefresh();
      } catch (error) {
        console.error("Refresh failed:", error);
      } finally {
        setIsRefreshing(false);
      }
    }
  };

  return (
    <div className="border-b border-gray-200 bg-white dark:bg-black rounded-tl-[7px] rounded-tr-[7px]">

      {/* Main Toolbar */}
      <div className="flex flex-wrap items-center  p-4 gap-2">
        {/* Left Section - Search */}
        <div className="flex-1 width-full min-w-[200px] ">
          {searchable && (
            <TableSearch
              placeholder={searchPlaceholder}
              onSearch={onSearch || (() => {})}
            />
          )}
        </div>

        {/* Right Section - Controls */}

       
          {/* Refresh Button */}
          {onRefresh && (
            <Tooltip  title="Refresh Data" arrow>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing || loading}
              className="whitespace-nowrap"
            >
              <RefreshCw
                className={`h-4 w-4 lg:mr-2 ${isRefreshing ? "animate-spin" : ""}`}
              />
              <span className="hidden lg:inline">
                {isRefreshing ? "Refreshing..." : "Refresh"}
              </span>
            </Button>
            </Tooltip>
          )}
          {/* Selection Info */}
          {selectedCount > 0 && (
            <Badge variant="secondary" className="px-3 py-1">
              {selectedCount} of {totalCount} selected
            </Badge>
          )}

          {/* Filters */}
          <Popover open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="relative whitespace-nowrap sticky top-0 z-10"
              >
                <Filter className="h-4 w-4 lg:mr-2" />
                <span className=" lg:inline">Filters</span>
                {activeFilterCount > 0 && (
                  <Badge
                    variant="destructive"
                    className=" text-xs rounded-full"
                  >
                    {activeFilterCount}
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
                  {activeFilterCount > 0 && (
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
      <label className="text-sm font-medium">{filter.label}</label>

      {/* ✅ Use your existing Combobox for select-type filters */}
      {filter.type === "select" && (
        <Combobox
          options={[
            
            ...(filter.options || []),
          ]}
          value={activeFilters[filter.key] || ""}
          onValueChange={(value) => handleFilterChange(filter.key, value || null)}
          placeholder={`Select ${filter.label}`}
        />
      )}

      {/* ✅ Date Range Filters stay as-is */}
      {filter.type === "daterange" && (
        <div className="flex gap-2">
          <Input
            type="date"
            placeholder="From"
            value={activeFilters[filter.key]?.from || ""}
            onChange={(e) =>
              handleFilterChange(filter.key, {
                ...activeFilters[filter.key],
                from: e.target.value,
              })
            }
            className="text-sm"
          />
          <Input
            type="date"
            placeholder="To"
            value={activeFilters[filter.key]?.to || ""}
            onChange={(e) =>
              handleFilterChange(filter.key, {
                ...activeFilters[filter.key],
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

          {/* Column Settings */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Tooltip title="Column Settings" arrow>
              <Button variant="outline" size="sm" className="whitespace-nowrap">
                <Settings2 className="h-4 w-4 lg:mr-2" />
                <span className="hidden lg:inline">Columns</span>
              </Button>
              </Tooltip>
            </DropdownMenuTrigger>
<DropdownMenuContent
  className="w-56 max-h-[calc(100vh-210px)] overflow-y-auto"
  align="end"
>
              <div className="p-2">
                <h4 className="font-medium mb-2">Toggle Columns</h4>
                {columns.map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.key}
                    checked={visibleColumns.includes(column.key)}
                    onCheckedChange={(checked) =>
                      handleColumnToggle(column.key, checked)
                    }
                    className="capitalize"
                  >
                    <div className="flex items-center gap-2">
                      {visibleColumns.includes(column.key) ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeOff className="h-4 w-4" />
                      )}
                      {column.label}
                    </div>
                  </DropdownMenuCheckboxItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>



        
          {/* Import/Export */}
          <div className="flex items-center gap-2">
            {importable && canDo('import') &&  (
              <TableImport
                columns={columns.filter((col) =>
                  visibleColumns.includes(col.key)
                )}
                onImport={onImport}
                importApi={importApi}
                downloadTemplate={downloadTemplate}
              />
            )}

            {(exportable && onExport && canDo('export') )&&(
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="whitespace-nowrap"
                  >
                    <Upload className="h-4 w-4 lg:mr-2" />
                    <span className=" lg:inline">Export</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <div className="p-2">
                    <h4 className="font-medium mb-2">Export Options</h4>
                    {exportFormats.map((format, formatIndex) => (
                      <React.Fragment
                        key={`export-format-${format}-${formatIndex}`}
                      >
                        <DropdownMenuItem
                          onClick={() => onExport(format, false)}
                        >
                          Export All as {format.toUpperCase()}
                        </DropdownMenuItem>
                        {selectedCount > 0 && (
                          <DropdownMenuItem
                            onClick={() => onExport(format, true)}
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
          </div>
    
                  <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex border rounded-lg">
              <Tooltip title="Table View" arrow>
              <Button
                variant="default"
                size="sm"
                onClick={() => setViewMode("table")}
              >
                <List className="h-4 w-4" />
              </Button>
              </Tooltip>
              <Tooltip title="Card View" arrow>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setViewMode("card")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              </Tooltip>
            </div>
            {(!isStudent && handleAddButtonText && canDo("add")) && (
              <Button onClick={handleaddData}>
                <Plus className="h-4 w-4" />
                {handleAddButtonText || "Add"}
              </Button>
            )}
          </div>
              </div>


      {/* Active Filters Display */}
      {activeFilterCount > 0 && (
        <div className="px-4 pb-3">
          <div className="flex items-center gap-1 flex-wrap">
            <span className="text-sm text-gray-600">Active filters:</span>
            {Object.entries(activeFilters).map(([key, value]) => {
              const filter = dynamicFilters.find((f) => f.key === key);
              const label = filter?.label || key;
              const valueLabel =
                filter?.options?.find((opt) => opt.value === value)?.label ||
                String(value);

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
  );
};

export default React.memo(TableToolbar, (prevProps, nextProps) => {
  return (
    prevProps.data === nextProps.data &&
    prevProps.selectedCount === nextProps.selectedCount &&
    prevProps.totalCount === nextProps.totalCount &&
    JSON.stringify(prevProps.activeFilters) ===
      JSON.stringify(nextProps.activeFilters) &&
    JSON.stringify(prevProps.visibleColumns) ===
      JSON.stringify(nextProps.visibleColumns)
  );
});
