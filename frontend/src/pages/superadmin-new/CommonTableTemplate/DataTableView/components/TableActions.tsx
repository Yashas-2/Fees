import React from 'react';
import { Download, FileText, FileX, Trash2 } from 'lucide-react';
import { Button } from '../../../../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../../../ui/dropdown-menu';
import { TableAction, TableColumn } from '../types';
import { exportToCSV, exportToXLSX } from '../utils/exportHelpers';

interface TableActionsProps {
  selectedRows: any[];
  totalRows: number;
  exportable: boolean;
  exportFormats: ('csv' | 'xlsx' | 'pdf')[];
  bulkActions: TableAction[];
  data: any[];
  columns: TableColumn[];
}

const TableActions: React.FC<TableActionsProps> = ({
  selectedRows,
  totalRows,
  exportable,
  exportFormats,
  bulkActions,
  data,
  columns,
}) => {
  const handleExport = (format: 'csv' | 'xlsx' | 'pdf') => {
    const exportData = selectedRows.length > 0 ? selectedRows : data;
    const timestamp = new Date().toISOString().split('T')[0];
    const fileName = `table-export-${timestamp}`;

    switch (format) {
      case 'csv':
        exportToCSV(exportData, columns, fileName);
        break;
      case 'xlsx':
        exportToXLSX(exportData, columns, fileName);
        break;
      case 'pdf':
        //console('PDF export not implemented yet');
        break;
    }
  };

  const handleBulkAction = (action: TableAction) => {
    selectedRows.forEach((row, index) => {
      if (!action.condition || action.condition(row, index)) {
        action.onClick(row, index);
      }
    });
  };

  const getExportIcon = (format: string) => {
    switch (format) {
      case 'csv':
        return <FileText className="h-4 w-4" />;
      case 'xlsx':
        return <FileX className="h-4 w-4" />;
      case 'pdf':
        return <FileText className="h-4 w-4" />;
      default:
        return <Download className="h-4 w-4" />;
    }
  };

  return (
    <div className="data-table__toolbar-actions">
      {selectedRows.length > 0 && (
        <span className="text-sm text-gray-600">
          {selectedRows.length} of {totalRows} selected
        </span>
      )}

      {bulkActions.length > 0 && selectedRows.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <Trash2 className="h-4 w-4 mr-1" />
              Bulk Actions
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {bulkActions.map((action, index) => (
              <DropdownMenuItem
                key={index}
                onClick={() => handleBulkAction(action)}
                className={
                  action.variant === 'destructive' ? 'text-red-600 focus:text-red-600' : ''
                }
              >
                {action.icon && <span className="mr-2">{action.icon}</span>}
                {action.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}

      {exportable && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {exportFormats.map((format) => (
              <DropdownMenuItem key={format} onClick={() => handleExport(format)}>
                {getExportIcon(format)}
                <span className="ml-2">Export as {format.toUpperCase()}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
};

export default TableActions;
