/**
 * TableView Component
 * Purpose: Standalone table view component using DataTable
 * Features: All DataTable functionality in a reusable component
 */

import React from 'react';
import { DataTable } from '../DataTableView';
import {
  TableColumn,
  TableAction,
  TableFilter,
  BulkOperation,
  BulkUpdateOperation,
} from '../DataTableView/types';

export interface TableViewProps {
  // Data
  data: any[];
  loading?: boolean;
  error?: string;
  handleExport ?: any;

  // Table Configuration
  columns: TableColumn[];
  actions?: TableAction[];
  title?: string;
  subtitle?: string;

  // Search & Filter
  searchable?: boolean;
  searchPlaceholder?: string;
  filterable?: boolean;
  filters?: TableFilter[];
  isStudent?:boolean;

  // Selection & Bulk Operations
  selectable?: boolean;
  onSelectionChange?: (selectedRows: any[]) => void;
  bulkOperations?: BulkOperation[];
  bulkUpdates?: BulkUpdateOperation[];

  // Export & Import
  exportable?: boolean;
  exportFormats?: ('csv' | 'xlsx' | 'pdf')[];
  importable?: boolean;

  // Pagination
  pagination?: boolean;
  itemsPerPage?: number;
  pageSizeOptions?: number[];
  setViewMode?: (mode: 'table' | 'card') => void;

  // Advanced Features
  expandable?: boolean;
  expandComponent?: (row: any) => React.ReactNode;
  inlineEditing?: boolean;
  resizableColumns?: boolean;
  showTooltips?: boolean;
  defaultVisibleColumns?: string[];

  // Styling
  striped?: boolean;
  bordered?: boolean;
  hover?: boolean;
  compactView?: boolean;
  className?: string;

  // Callbacks
  onRowClick?: (row: any, index: number) => void;
  onRefresh?: () => void | Promise<void>;
  onSort?: (sortConfig: any) => void;
  onFilter?: (filters: Record<string, any>) => void;
  onPageChange?: (page: number, pageSize: number) => void;
  onImport?: (data: any) => void;
  onCellEdit?: (rowId: any, columnKey: string, newValue: any) => Promise<void>;

  // Navigation
  navigate?: (path: string) => void;
  //import api
  importApi?: string;

  handleaddData ?: () => void;
  handleAddButtonText ?: string;

  userData?: any;
  downloadTemplate?: (format: 'csv' | 'xlsx') => void;

  AccessAction ?: any;

  innerTable?: string;


  conditionalActionTrigger?: any;

  condtionalActionField ?: any;


}

/**
 * TableView Component - Standalone table display
 */



const TableView: React.FC<TableViewProps> = ({
  data,
  loading = false,
  error,
  columns,
  actions = [],
  title,
  subtitle,
  searchable = true,
  searchPlaceholder = 'Search...',
  filterable = false,
  filters = [],
  selectable = false,
  onSelectionChange,
  bulkOperations = [],
  bulkUpdates = [],
  exportable = false,
  exportFormats = ['csv', 'xlsx'],
  importable = false,
  pagination = true,
  itemsPerPage = 25,
  pageSizeOptions = [10, 25, 50, 100],
  expandable = false,
  expandComponent,
  inlineEditing = false,
  resizableColumns = false,
  showTooltips = false,
  defaultVisibleColumns,
  striped = true,
  bordered = false,
  hover = true,
  compactView = false,
  className = '',
  onRowClick,
  onRefresh,
  onSort,
  onFilter,
  onPageChange,
  onImport,
  onCellEdit,
  navigate,
  importApi,
  isStudent=false,
  setViewMode,
  handleaddData,            
  handleAddButtonText,
  userData,
  downloadTemplate,
  AccessAction,
  innerTable,
  conditionalActionTrigger,
  condtionalActionField,
  handleExport



 
}) => {
  // console.log("TableView Component Loaded",AccessAction);
  
  return (
    <div className={`table-view h-full ${className}`}>
      <DataTable
      //hanldeexport
      handleExport={handleExport}
        //For Button
        handleAddButtonText={handleAddButtonText}
        handleaddData={handleaddData}
        userData={userData}
        // Data
        data={data}
        loading={loading}
        error={error}
        // Structure
        columns={columns}
        actions={actions}
        title={title}
        subtitle={subtitle}
        // Search & Filter
        searchable={searchable}
        searchPlaceholder={searchPlaceholder}
        filterable={filterable}
        filters={filters}
        // Selection & Bulk Operations
        selectable={selectable}
        onSelectionChange={onSelectionChange}
        bulkOperations={bulkOperations}
        bulkUpdates={bulkUpdates}
        // Export & Import
        exportable={exportable}
        exportFormats={exportFormats}
        importable={importable}
        onImport={onImport}
        // Pagination
        pagination={pagination}
        itemsPerPage={itemsPerPage}
        pageSizeOptions={pageSizeOptions}
        // Advanced Features
        expandable={expandable}
        expandComponent={expandComponent}
        inlineEditing={inlineEditing}
        resizableColumns={resizableColumns}
        showTooltips={showTooltips}
        defaultVisibleColumns={defaultVisibleColumns}
        // Styling
        striped={striped}
        bordered={bordered}
        hover={hover}
        compactView={compactView}
        // Callbacks
        onRowClick={onRowClick}
        onRefresh={onRefresh}
        onSort={onSort}
        onFilter={onFilter}
        onPageChange={onPageChange}
        onCellEdit={onCellEdit}
        // Navigation
        navigate={navigate}
        importApi={importApi}
        isStudent={isStudent}
        setViewMode={setViewMode}
        handleImport={onImport}
        downloadTemplate={downloadTemplate}
        innerTable={innerTable}

          conditionalActionTrigger={conditionalActionTrigger}
  condtionalActionField={condtionalActionField}
     
        
      />
    </div>
  );
};


export default React.memo(TableView, (prevProps, nextProps) => {
  // Safe comparison without circular structure issues
  const columnsEqual =
    (prevProps.columns || []).length === (nextProps.columns || []).length &&
    (prevProps.columns || []).every(
      (col, index) =>
        col.key === (nextProps.columns || [])[index]?.key &&
        col.label === (nextProps.columns || [])[index]?.label &&
        col.width === (nextProps.columns || [])[index]?.width,
    );

  const actionsEqual =
    (prevProps.actions || []).length === (nextProps.actions || []).length &&
    (prevProps.actions || []).every(
      (action, index) =>
        action.label === (nextProps.actions || [])[index]?.label &&
        action.variant === (nextProps.actions || [])[index]?.variant,
    );

  return (
    prevProps.data === nextProps.data &&
    prevProps.loading === nextProps.loading &&
    prevProps.error === nextProps.error &&
    columnsEqual &&
    actionsEqual
  );
});
