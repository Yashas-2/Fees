import { TableColumn } from '../types';

export const exportToCSV = (data: any[], columns: TableColumn[], filename: string) => {
  // Create CSV headers
  const headers = columns.map((col) => col.label).join(',');

  // Create CSV rows
  const rows = data.map((row) =>
    columns
      .map((col) => {
        const value = row[col.key];
        // Escape commas and quotes in CSV
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value || '';
      })
      .join(','),
  );

  // Combine headers and rows
  const csvContent = [headers, ...rows].join('\n');

  // Download the file
  downloadFile(csvContent, `${filename}.csv`, 'text/csv');
};

export const exportToXLSX = (data: any[], columns: TableColumn[], filename: string) => {
  // This is a simple implementation without external libraries
  // For full XLSX support, consider using libraries like 'xlsx' or 'exceljs'

  console.warn('XLSX export requires additional library. Falling back to CSV.');
  exportToCSV(data, columns, filename);
};

export const exportToPDF = (data: any[], columns: TableColumn[], filename: string) => {
  // This would require a PDF library like 'jspdf' or 'pdfmake'
  console.warn('PDF export requires additional library implementation.');
};

export const exportToJSON = (data: any[], columns: TableColumn[], filename: string) => {
  const exportData = data.map((row) => {
    const exportRow: any = {};
    columns.forEach((col) => {
      exportRow[col.label] = row[col.key];
    });
    return exportRow;
  });

  const jsonContent = JSON.stringify(exportData, null, 2);
  downloadFile(jsonContent, `${filename}.json`, 'application/json');
};

const downloadFile = (content: string, filename: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

export const formatDataForExport = (data: any[], columns: TableColumn[]) => {
  return data.map((row) => {
    const formattedRow: any = {};
    columns.forEach((col) => {
      let value = row[col.key];

      // Format different data types for export
      if (value instanceof Date) {
        value = value.toLocaleDateString();
      } else if (typeof value === 'boolean') {
        value = value ? 'Yes' : 'No';
      } else if (value === null || value === undefined) {
        value = '';
      }

      formattedRow[col.key] = value;
    });
    return formattedRow;
  });
};
