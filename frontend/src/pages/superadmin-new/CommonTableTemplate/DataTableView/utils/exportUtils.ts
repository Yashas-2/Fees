import { TableColumn } from '../types';

/**
 * Export utilities for DataTable
 * Supports CSV, Excel (XLSX), and PDF formats
 */

// CSV Export
export const exportToCSV = (data: any[], columns: TableColumn[], filename: string = 'export') => {
  try {
    const headers = columns.map((col) => col.label);
    const csvContent = [
      headers.join(','),
      ...data.map((row) =>
        columns
          .map((col) => {
            const value = row[col.key];
            if (value === null || value === undefined) return '';

            // Handle special characters and quotes
            const stringValue = String(value);
            if (
              stringValue.includes(',') ||
              stringValue.includes('"') ||
              stringValue.includes('\n')
            ) {
              return `"${stringValue.replace(/"/g, '""')}"`;
            }
            return stringValue;
          })
          .join(','),
      ),
    ].join('\n');

    downloadFile(csvContent, `${filename}.csv`, 'text/csv');
    return { success: true };
  } catch (error) {
    console.error('CSV Export Error:', error);
    return { success: false, error: String(error) };
  }
};

// Excel Export (using simple XML format for Excel compatibility)
export const exportToExcel = (data: any[], columns: TableColumn[], filename: string = 'export') => {
  try {
    const headers = columns.map((col) => col.label);

    // Create Excel XML structure
    let xmlContent = `<?xml version="1.0"?>
    <Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
     xmlns:o="urn:schemas-microsoft-com:office:office"
     xmlns:x="urn:schemas-microsoft-com:office:excel"
     xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
     xmlns:html="http://www.w3.org/TR/REC-html40">
     <Worksheet ss:Name="Sheet1">
      <Table>
       <Row>`;

    // Add headers
    headers.forEach((header) => {
      xmlContent += `<Cell><Data ss:Type="String">${escapeXml(header)}</Data></Cell>`;
    });
    xmlContent += '</Row>';

    // Add data rows
    data.forEach((row) => {
      xmlContent += '<Row>';
      columns.forEach((col) => {
        const value = row[col.key];
        let cellValue = '';
        let dataType = 'String';

        if (value !== null && value !== undefined) {
          if (typeof value === 'number') {
            cellValue = String(value);
            dataType = 'Number';
          } else if (value instanceof Date) {
            cellValue = value.toISOString().split('T')[0];
            dataType = 'String';
          } else {
            cellValue = escapeXml(String(value));
          }
        }

        xmlContent += `<Cell><Data ss:Type="${dataType}">${cellValue}</Data></Cell>`;
      });
      xmlContent += '</Row>';
    });

    xmlContent += '</Table></Worksheet></Workbook>';

    downloadFile(xmlContent, `${filename}.xls`, 'application/vnd.ms-excel');
    return { success: true };
  } catch (error) {
    console.error('Excel Export Error:', error);
    return { success: false, error: String(error) };
  }
};

// Modern XLSX Export (if library is available)
export const exportToXLSX = async (
  data: any[],
  columns: TableColumn[],
  filename: string = 'export',
) => {
  try {
    // Check if XLSX library is available (would need to be installed)
    const XLSX = (window as any).XLSX;
    if (!XLSX) {
      // Fallback to Excel XML format
      return exportToExcel(data, columns, filename);
    }

    const worksheet = XLSX.utils.json_to_sheet(
      data.map((row) => {
        const newRow: any = {};
        columns.forEach((col) => {
          newRow[col.label] = row[col.key];
        });
        return newRow;
      }),
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');

    XLSX.writeFile(workbook, `${filename}.xlsx`);
    return { success: true };
  } catch (error) {
    console.error('XLSX Export Error:', error);
    // Fallback to Excel XML
    return exportToExcel(data, columns, filename);
  }
};

// JSON Export
export const exportToJSON = (data: any[], columns: TableColumn[], filename: string = 'export') => {
  try {
    const exportData = data.map((row) => {
      const newRow: any = {};
      columns.forEach((col) => {
        newRow[col.label] = row[col.key];
      });
      return newRow;
    });

    const jsonContent = JSON.stringify(exportData, null, 2);
    downloadFile(jsonContent, `${filename}.json`, 'application/json');
    return { success: true };
  } catch (error) {
    console.error('JSON Export Error:', error);
    return { success: false, error: String(error) };
  }
};

// PDF Export (basic table format)
export const exportToPDF = (data: any[], columns: TableColumn[], filename: string = 'export') => {
  try {
    // Create a simple HTML table for PDF conversion
    let htmlContent = `
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; }
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; font-weight: bold; }
          tr:nth-child(even) { background-color: #f9f9f9; }
        </style>
      </head>
      <body>
        <h2>Data Export</h2>
        <table>
          <thead>
            <tr>
    `;

    // Add headers
    columns.forEach((col) => {
      htmlContent += `<th>${escapeHtml(col.label)}</th>`;
    });
    htmlContent += '</tr></thead><tbody>';

    // Add data rows
    data.forEach((row) => {
      htmlContent += '<tr>';
      columns.forEach((col) => {
        const value = row[col.key];
        let cellValue = '';
        if (value !== null && value !== undefined) {
          cellValue = escapeHtml(String(value));
        }
        htmlContent += `<td>${cellValue}</td>`;
      });
      htmlContent += '</tr>';
    });

    htmlContent += '</tbody></table></body></html>';

    // Open in new window for printing/saving as PDF
    const newWindow = window.open('', '_blank');
    if (newWindow) {
      newWindow.document.write(htmlContent);
      newWindow.document.close();
      newWindow.print();
    }

    return { success: true };
  } catch (error) {
    console.error('PDF Export Error:', error);
    return { success: false, error: String(error) };
  }
};

// Main export function
export const exportData = async (
  format: 'csv' | 'xlsx' | 'json' | 'pdf',
  data: any[],
  columns: TableColumn[],
  filename?: string,
) => {
  const baseFilename = filename || `export_${new Date().toISOString().split('T')[0]}`;

  switch (format.toLowerCase()) {
    case 'csv':
      return exportToCSV(data, columns, baseFilename);
    case 'xlsx':
    case 'excel':
      return exportToXLSX(data, columns, baseFilename);
    case 'json':
      return exportToJSON(data, columns, baseFilename);
    case 'pdf':
      return exportToPDF(data, columns, baseFilename);
    default:
      return { success: false, error: `Unsupported format: ${format}` };
  }
};

// Helper functions
const downloadFile = (content: string, filename: string, contentType: string) => {
  const blob = new Blob([content], { type: contentType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

const escapeXml = (text: string): string => {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

const escapeHtml = (text: string): string => {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
};

// Generate template for import
export const generateImportTemplate = (columns: TableColumn[], format: 'csv' | 'xlsx' = 'xlsx') => {
  const templateColumns = columns.filter((col) => col.editable !== false);
  const sampleData = [{}]; // Empty row for template

  templateColumns.forEach((col) => {
    sampleData[0][col.key] = getSampleValue(col);
  });

  return exportData(format, sampleData, templateColumns, `import_template`);
};

const getSampleValue = (column: TableColumn): string => {
  switch (column.editType) {
    case 'number':
      return 'Enter number';
    case 'select':
      return column.editOptions?.[0]?.label || 'Select option';
    case 'textarea':
      return 'Enter long text here';
    default:
      return `Enter ${column.label.toLowerCase()}`;
  }
};
