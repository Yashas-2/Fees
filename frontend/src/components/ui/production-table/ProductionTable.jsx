import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../card';
import { Button } from '../button';
import { Settings2, Maximize2, Minimize2 } from 'lucide-react';
import { useTableData } from './useTableData';
import TableHeader from './TableHeader';
import TableRow from './TableRow';
import TablePagination from './TablePagination';
import TableSearch from './TableSearch';
import TableFilters from './TableFilters';
import TableEmpty from './TableEmpty';
import TableLoading from './TableLoading';
import { Table, TableBody, TableCell, TableRow as ShadcnTableRow } from '../table';
import TableActionsDropdown from './TableActionsDropdown';
import TableImport from './TableImport';
import TableToolbar from './TableToolbar';

const ProductionTable = ({
  data = [],
  columns = [],
  actions = [],
  title,
  subtitle,
  searchable = true,
  searchPlaceholder = 'Search...',
  filterable = false,
  filters = [],
  pagination = true,
  itemsPerPage = 10,
  pageSizeOptions = [5, 10, 25, 50],
  sortable = true,
  defaultSort,
  selectable = false,
  onSelectionChange,
  className = '',
  striped = true,
  bordered = false,
  hover = true,
  loading = false,
  error,
  emptyMessage = 'No data available',
  onRowClick,
  onSort,
  onFilter,
  onPageChange,
  exportable = false,
  exportFormats = ['csv', 'xlsx'],
  expandable = false,
  onRefresh,
  importable,
  onImport,
  downloadTemplate,
  handleAdd,
  addButtonText,
  selectedRowKeys,
  primaryKey = 'id',
}) => {
  // State
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState(defaultSort || null);
  const [activeFilters, setActiveFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(itemsPerPage);
  const [selectedRows, setSelectedRows] = useState([]);
  const [expandedRows, setExpandedRows] = useState({});
  const [visibleColumns, setVisibleColumns] = useState(
    columns.map((col) => col.key)
  );
  const [columnWidths, setColumnWidths] = useState({});
  const [isCompact, setIsCompact] = useState(false);
  const [viewMode, setViewMode] = useState('table');

  // Sync selectedRows with selectedRowKeys if provided
  useEffect(() => {
    if (selectedRowKeys && Array.isArray(selectedRowKeys)) {
      const selected = data.filter(row => selectedRowKeys.includes(row[primaryKey]));
      setSelectedRows(selected);
    }
  }, [selectedRowKeys, data, primaryKey]);

  // Use custom hook for data processing
  const {
    processedData,
    totalItems,
    totalPages,
    startIndex,
    endIndex,
  } = useTableData({
    data,
    columns,
    searchTerm,
    sortConfig,
    filters: activeFilters,
    currentPage,
    itemsPerPage: pageSize,
  });

  // Handlers
  const handleSort = (key) => {
    if (!sortable) return;
    
    let direction = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    
    const newSortConfig = { key, direction };
    setSortConfig(newSortConfig);
    onSort && onSort(newSortConfig);
  };

  const handleFilterChange = (newFilters) => {
    setActiveFilters(newFilters);
    setCurrentPage(1); // Reset to first page on filter change
    onFilter && onFilter(newFilters);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    onPageChange && onPageChange(page);
  };

  const handlePageSizeChange = (size) => {
    setPageSize(Number(size));
    setCurrentPage(1); // Reset to first page on page size change
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRows(processedData); // Select all currently visible rows
    } else {
      setSelectedRows([]);
    }
    onSelectionChange && onSelectionChange(checked ? processedData : []);
  };

  const handleSelectRow = (row, checked) => {
    let newSelectedRows;
    if (checked) {
      newSelectedRows = [...selectedRows, row];
    } else {
      newSelectedRows = selectedRows.filter((r) => r.id !== row.id);
    }
    setSelectedRows(newSelectedRows);
    onSelectionChange && onSelectionChange(newSelectedRows);
  };

  const handleExpandRow = (row) => {
    setExpandedRows((prev) => ({
      ...prev,
      [row[primaryKey]]: !prev[row[primaryKey]],
    }));
  };

  const handleColumnVisibilityChange = (newVisibleColumns) => {
    setVisibleColumns(newVisibleColumns);
  };

  const handleColumnResize = (columnKey, width) => {
    setColumnWidths((prev) => ({
      ...prev,
      [columnKey]: width,
    }));
  };

  // Derived state
  const visibleColumnObjects = columns.filter((col) =>
    visibleColumns.includes(col.key)
  );

  return (
    <Card className={`rounded-[7px] overflow-hidden border-gray-200 dark:border-gray-800 shadow-[0_2px_4px_rgba(0,0,0,0.1)] ${className}`}>
      {(title || subtitle) && (
        <CardHeader className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <div>
              {title && <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">{title}</CardTitle>}
              {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsCompact(!isCompact)}
                title={isCompact ? "Comfortable view" : "Compact view"}
              >
                {isCompact ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </CardHeader>
      )}

      <TableToolbar
        searchable={searchable}
        searchPlaceholder={searchPlaceholder}
        onSearch={setSearchTerm}
        filters={filters}
        activeFilters={activeFilters}
        onFilterChange={handleFilterChange}
        columns={columns}
        visibleColumns={visibleColumns}
        onColumnVisibilityChange={handleColumnVisibilityChange}
        onRefresh={onRefresh}
        viewMode={viewMode}
        setViewMode={setViewMode}
        exportable={exportable}
        exportFormats={exportFormats}
        importable={importable}
        onImport={onImport}
        downloadTemplate={downloadTemplate}
        handleaddData={handleAdd}
        handleAddButtonText={addButtonText}
      />

      <CardContent className="p-0">
        <div className="relative z-10 w-full">
          <Table className={`w-full text-sm text-left border-collapse ${bordered ? 'border border-gray-200 dark:border-gray-700' : ''}`}>
            <TableHeader
              columns={visibleColumnObjects}
              sortable={sortable}
              sortConfig={sortConfig}
              onSort={handleSort}
              selectable={selectable}
              onSelectAll={handleSelectAll}
              selectedRows={selectedRows}
              totalRows={processedData.length}
              expandable={expandable}
              actions={actions}
              resizableColumns={true}
              onColumnResize={handleColumnResize}
              columnWidths={columnWidths}
            />
            
            <TableBody className="divide-y divide-gray-200 dark:divide-gray-700">
              {loading ? (
                <TableLoading 
                  columns={visibleColumnObjects} 
                  rowCount={pageSize}
                  selectable={selectable}
                  expandable={expandable}
                  hasActions={actions.length > 0}
                />
              ) : processedData.length > 0 ? (
                processedData.map((row, index) => (
                  <TableRow
                    key={row[primaryKey] || index}
                    row={row}
                    index={index}
                    columns={visibleColumnObjects}
                    actions={actions}
                    selectable={selectable}
                    selected={selectedRows.some((r) => r[primaryKey] === row[primaryKey])}
                    onSelect={handleSelectRow}
                    expandable={expandable}
                    expanded={expandedRows[row[primaryKey]]}
                    onExpand={() => handleExpandRow(row)}
                    onClick={onRowClick}
                    striped={striped}
                    hover={hover}
                    columnWidths={columnWidths}
                  />
                ))
              ) : (
                <ShadcnTableRow>
                  <TableCell colSpan={visibleColumnObjects.length + (selectable ? 1 : 0) + (expandable ? 1 : 0) + (actions.length > 0 ? 1 : 0)} className="p-0">
                    <TableEmpty message={emptyMessage} onReset={() => {
                      setSearchTerm('');
                      setActiveFilters({});
                    }} />
                  </TableCell>
                </ShadcnTableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {pagination && (
          <TablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            pageSizeOptions={pageSizeOptions}
            totalItems={totalItems}
            startIndex={startIndex}
            endIndex={endIndex}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default ProductionTable;
