import React, { useState } from 'react';
import {
  Search,
  Filter,
  Settings2,
  RefreshCw,
  List,
  Grid3X3,
  Plus,
  ChevronDown,
  X,
} from 'lucide-react';
import { Button } from '../button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from '../dropdown-menu';
import { Badge } from '../badge';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../popover';
import { Label } from '../label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../select';
import { Separator } from '../separator';
import TableSearch from './TableSearch';

const TableToolbar = ({
  searchable = true,
  searchPlaceholder = 'Search...',
  onSearch,
  columns,
  filters = [],
  activeFilters,
  onFilterChange,
  visibleColumns,
  onColumnVisibilityChange,
  onRefresh,
  viewMode = 'table',
  setViewMode,
  handleaddData,
  handleAddButtonText,
  loading = false,
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    if (onRefresh && !isRefreshing) {
      setIsRefreshing(true);
      try {
        await onRefresh();
      } catch (error) {
        console.error('Refresh failed:', error);
      } finally {
        setIsRefreshing(false);
      }
    }
  };

  const handleColumnToggle = (columnKey, visible) => {
    const newVisibleColumns = visible
      ? [...visibleColumns, columnKey]
      : visibleColumns.filter((key) => key !== columnKey);
    onColumnVisibilityChange(newVisibleColumns);
  };

  const activeFilterCount = filters.filter(f => f.value).length;

  const clearAllFilters = () => {
    filters.forEach(filter => {
      if (filter.value) filter.onChange('');
    });
  };

  return (
    <div className="w-full">
      <div className="border-b border-gray-200 bg-white dark:bg-black rounded-tl-[7px] rounded-tr-[7px]">
        <div className="flex flex-wrap items-center p-4 gap-2">
          {/* Search Section */}
          <div className="w-[300px]">
            <div className="data-table__search">
              {searchable && (
                <TableSearch
                  placeholder={searchPlaceholder}
                  onSearch={onSearch}
                />
              )}
            </div>
          </div>
          <div className="flex-1"></div>

          {/* Refresh Button */}
          {onRefresh && (
            <button
              onClick={handleRefresh}
              className="inline-flex items-center justify-center gap-2 text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-primary hover:text-primary-foreground h-9 w-9 rounded-md p-0 whitespace-nowrap"
              aria-label="Refresh Data"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>
          )}

          {/* Add Data Button */}
          {handleaddData && (
            <Button
              size="sm"
              className="h-9 gap-2"
              onClick={handleaddData}
            >
              <Plus className="h-4 w-4" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                {handleAddButtonText || 'Add Data'}
              </span>
            </Button>
          )}

          {/* Filter Button (Groups all filters) */}
          {filters && filters.length > 0 && (
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className={`h-9 gap-2 border-solid hover:bg-blue-600 hover:text-white ${activeFilterCount > 0 ? 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800' : ''}`}
                >
                  <Filter className="h-4 w-4" />
                  Filter
                  {activeFilterCount > 0 && (
                    <Badge variant="secondary" className="rounded-sm px-1 font-normal h-5 ml-1 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                      {activeFilterCount}
                    </Badge>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[280px] p-4" align="end">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium leading-none">Filters</h4>
                    {activeFilterCount > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearAllFilters}
                        className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
                      >
                        Clear all
                      </Button>
                    )}
                  </div>
                  <Separator />
                  <div className="grid gap-4">
                    {filters.map((filter) => (
                      <div key={filter.key} className="space-y-2">
                        <Label className="text-xs font-medium text-muted-foreground">{filter.label}</Label>
                        <Select
                          value={filter.value || '_all_'}
                          onValueChange={(val) => filter.onChange(val === '_all_' ? '' : val)}
                        >
                          <SelectTrigger className="h-8 w-full">
                            <SelectValue placeholder="All" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="_all_">All</SelectItem>
                            {filter.options.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    ))}
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}

          {/* Columns Button */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="inline-flex items-center justify-center gap-2 text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-primary hover:text-primary-foreground h-9 w-9 rounded-md p-0 whitespace-nowrap"
                aria-label="Column Settings"
                type="button"
                aria-haspopup="menu"
                aria-expanded="false"
                data-state="closed"
              >
                <Settings2 className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[150px]">
              <DropdownMenuItem disabled className="font-semibold">
                Toggle Columns
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {columns.map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.key}
                  checked={visibleColumns.includes(column.key)}
                  onCheckedChange={(checked) => handleColumnToggle(column.key, checked)}
                >
                  {column.label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center gap-2"></div>

          <div className="flex items-center gap-2">
            {/* View Toggle */}
            {setViewMode && (
              <div className="flex border rounded-lg overflow-hidden">
                <button
                  className={`inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-9 px-3 ${
                    viewMode === 'table' 
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                      : 'bg-transparent hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 dark:hover:text-blue-400'
                  }`}
                  aria-label="Table View"
                  onClick={() => setViewMode('table')}
                >
                  <List className="h-4 w-4" />
                </button>
                <div className="w-[1px] bg-border" />
                <button
                  className={`inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-9 px-3 ${
                    viewMode === 'card' 
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                      : 'bg-transparent hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 dark:hover:text-blue-400'
                  }`}
                  aria-label="Card View"
                  onClick={() => setViewMode('card')}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableToolbar;
