import { TableColumn } from '../types';

export const formatCellValue = (value: any, column: TableColumn): any => {
  if (value === null || value === undefined) {
    return '—';
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No';
  }

  if (typeof value === 'number') {
    return value.toLocaleString();
  }

  if (value instanceof Date) {
    return value.toLocaleDateString();
  }

  if (typeof value === 'string' && value.length > 50) {
    return `${value.substring(0, 50)}...`;
  }

  return String(value);
};

export const getColumnWidth = (column: TableColumn): string => {
  if (column.width) return column.width;

  // Auto-width based on content type
  switch (column.key) {
    case 'id':
      return '80px';
    case 'actions':
      return '100px';
    case 'status':
      return '120px';
    case 'date':
    case 'createdAt':
    case 'updatedAt':
      return '140px';
    default:
      return 'auto';
  }
};

export const validateTableData = (data: any[], columns: TableColumn[]): string[] => {
  const errors: string[] = [];

  if (!Array.isArray(data)) {
    errors.push('Data must be an array');
    return errors;
  }

  if (!Array.isArray(columns) || columns.length === 0) {
    errors.push('Columns must be a non-empty array');
    return errors;
  }

  // Check if all columns have required properties
  columns.forEach((column, index) => {
    if (!column.key) {
      errors.push(`Column at index ${index} is missing required 'key' property`);
    }
    if (!column.label) {
      errors.push(`Column at index ${index} is missing required 'label' property`);
    }
  });

  // Check if data has the column keys
  if (data.length > 0) {
    const firstRow = data[0];
    const missingKeys = columns.map((col) => col.key).filter((key) => !(key in firstRow));

    if (missingKeys.length > 0) {
      errors.push(`Data is missing columns: ${missingKeys.join(', ')}`);
    }
  }

  return errors;
};

export const generateTableId = (prefix: string = 'table'): string => {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
};

export const createColumn = (
  key: string,
  label: string,
  options: Partial<TableColumn> = {},
): TableColumn => {
  return {
    key,
    label,
    sortable: true,
    searchable: true,
    ...options,
  };
};

export const createColumns = (
  columnDefinitions: Array<[string, string] | [string, string, Partial<TableColumn>]>,
): TableColumn[] => {
  return columnDefinitions.map(([key, label, options = {}]) => createColumn(key, label, options));
};

export const filterVisibleColumns = (
  columns: TableColumn[],
  hiddenColumns: string[] = [],
): TableColumn[] => {
  return columns.filter((column) => !hiddenColumns.includes(column.key));
};

export const sortColumns = (columns: TableColumn[], order: string[]): TableColumn[] => {
  const columnMap = new Map(columns.map((col) => [col.key, col]));
  const sortedColumns: TableColumn[] = [];

  // Add columns in specified order
  order.forEach((key) => {
    const column = columnMap.get(key);
    if (column) {
      sortedColumns.push(column);
      columnMap.delete(key);
    }
  });

  // Add remaining columns
  columnMap.forEach((column) => {
    sortedColumns.push(column);
  });

  return sortedColumns;
};
