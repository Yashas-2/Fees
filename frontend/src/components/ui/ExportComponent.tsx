import React, { useState } from 'react';
import './ExportComponent.css';

type ExportFormat = 'pdf' | 'excel' | 'csv' | 'json';

interface ExportField {
  key: string;
  label: string;
  selected: boolean;
}

interface ExportComponentProps {
  data: any[];
  filename: string;
  availableFields: ExportField[];
  onExport: (format: ExportFormat, selectedFields: string[], filters?: any) => Promise<void>;
  className?: string;
  buttonText?: string;
  showFieldSelection?: boolean;
  showFormatSelection?: boolean;
  defaultFormat?: ExportFormat;
}

const ExportComponent: React.FC<ExportComponentProps> = ({
  data,
  filename,
  availableFields,
  onExport,
  className = '',
  buttonText = 'Export',
  showFieldSelection = true,
  showFormatSelection = true,
  defaultFormat = 'excel',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>(defaultFormat);
  const [fields, setFields] = useState<ExportField[]>(availableFields);
  const [isExporting, setIsExporting] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [includeHeaders, setIncludeHeaders] = useState(true);

  const formatOptions = [
    { value: 'pdf', label: 'PDF Document', icon: '📄', description: 'Formatted document' },
    { value: 'excel', label: 'Excel Spreadsheet', icon: '📊', description: 'XLSX format' },
    { value: 'csv', label: 'CSV File', icon: '📈', description: 'Comma-separated values' },
    { value: 'json', label: 'JSON Data', icon: '🔧', description: 'Structured data format' },
  ];

  const toggleField = (fieldKey: string) => {
    setFields(
      fields.map((field) =>
        field.key === fieldKey ? { ...field, selected: !field.selected } : field,
      ),
    );
  };

  const selectAllFields = () => {
    setFields(fields.map((field) => ({ ...field, selected: true })));
  };

  const deselectAllFields = () => {
    setFields(fields.map((field) => ({ ...field, selected: false })));
  };

  const getSelectedFields = () => {
    return fields.filter((field) => field.selected).map((field) => field.key);
  };

  const handleExport = async () => {
    const selectedFields = getSelectedFields();

    if (selectedFields.length === 0) {
      alert('Please select at least one field to export');
      return;
    }

    setIsExporting(true);
    try {
      const filters = {
        dateRange: dateRange.start && dateRange.end ? dateRange : undefined,
        includeHeaders,
      };

      await onExport(selectedFormat, selectedFields, filters);
      setIsOpen(false);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const getRecordCount = () => {
    return data ? data.length : 0;
  };

  return (
    <div className={`export-component ${className}`}>
      <button
        className="export-trigger-btn"
        onClick={() => setIsOpen(true)}
        disabled={!data || data.length === 0}
      >
        <span className="export-icon">📤</span>
        {buttonText}
        <span className="record-count">({getRecordCount()})</span>
      </button>

      {isOpen && (
        <div className="export-modal-overlay">
          <div className="export-modal">
            <div className="modal-header">
              <h3>Export Data</h3>
              <button className="close-btn" onClick={() => setIsOpen(false)}>
                ×
              </button>
            </div>

            <div className="modal-content">
              {/* Export Format Selection */}
              {showFormatSelection && (
                <div className="format-section">
                  <h4>Export Format</h4>
                  <div className="format-options">
                    {formatOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`format-option ${selectedFormat === option.value ? 'selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="export-format"
                          value={option.value}
                          checked={selectedFormat === option.value}
                          onChange={(e) => setSelectedFormat(e.target.value as ExportFormat)}
                        />
                        <div className="format-info">
                          <span className="format-icon">{option.icon}</span>
                          <div className="format-details">
                            <span className="format-name">{option.label}</span>
                            <span className="format-description">{option.description}</span>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Field Selection */}
              {showFieldSelection && (
                <div className="fields-section">
                  <div className="fields-header">
                    <h4>Select Fields</h4>
                    <div className="field-actions">
                      <button className="select-all-btn" onClick={selectAllFields}>
                        Select All
                      </button>
                      <button className="deselect-all-btn" onClick={deselectAllFields}>
                        Deselect All
                      </button>
                    </div>
                  </div>

                  <div className="fields-list">
                    {fields.map((field) => (
                      <label key={field.key} className="field-option">
                        <input
                          type="checkbox"
                          checked={field.selected}
                          onChange={() => toggleField(field.key)}
                        />
                        <span className="field-label">{field.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Additional Options */}
              <div className="options-section">
                <h4>Export Options</h4>

                <label className="option-checkbox">
                  <input
                    type="checkbox"
                    checked={includeHeaders}
                    onChange={(e) => setIncludeHeaders(e.target.checked)}
                  />
                  <span>Include column headers</span>
                </label>

                <div className="date-range">
                  <label>
                    Date Range (optional):
                    <div className="date-inputs">
                      <input
                        type="date"
                        value={dateRange.start}
                        onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                        placeholder="Start date"
                      />
                      <span>to</span>
                      <input
                        type="date"
                        value={dateRange.end}
                        onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                        placeholder="End date"
                      />
                    </div>
                  </label>
                </div>
              </div>

              {/* Export Summary */}
              <div className="export-summary">
                <h4>Export Summary</h4>
                <div className="summary-details">
                  <div className="summary-item">
                    <span className="summary-label">Records:</span>
                    <span className="summary-value">{getRecordCount()}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Fields:</span>
                    <span className="summary-value">{getSelectedFields().length}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Format:</span>
                    <span className="summary-value">{selectedFormat.toUpperCase()}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Filename:</span>
                    <span className="summary-value">
                      {filename}.{selectedFormat}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setIsOpen(false)}>
                Cancel
              </button>
              <button
                className="export-btn"
                onClick={handleExport}
                disabled={isExporting || getSelectedFields().length === 0}
              >
                {isExporting ? (
                  <>
                    <span className="loading-icon">⏳</span>
                    Exporting...
                  </>
                ) : (
                  <>
                    <span className="export-icon">📤</span>
                    Export Data
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportComponent;
