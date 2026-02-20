import React, { useMemo, useCallback, useState, useEffect, useRef } from 'react';
import { TableColumn, TableAction } from '../types';
import TableHeader from './TableHeader';
import TableRow from './TableRow';
import TableEmpty from './TableEmpty';

interface VirtualizedTableProps {
  data: any[];
  columns: TableColumn[];
  actions: TableAction[];
  selectable: boolean;
  expandable: boolean;
  selectedRows: any[];
  expandedRows: Set<string>;
  onSort: (key: string) => void;
  onSelectAll: (selected: boolean) => void;
  onRowSelection: (row: any, selected: boolean) => void;
  onRowExpansion: (rowId: string) => void;
  onRowClick?: (row: any, index: number) => void;
  onEdit?: (rowId: any, columnKey: string, newValue: any) => Promise<void>;
  sortConfig: any;
  sortable: boolean;
  columnWidths: Record<string, number>;
  onColumnResize: (columnKey: string, width: number) => void;
  striped: boolean;
  bordered: boolean;
  hover: boolean;
  expandComponent?: (row: any) => React.ReactNode;
  rowHeight?: number;
  containerHeight?: number;
  navigate?: (path: string) => void;
}

const VirtualizedTable: React.FC<VirtualizedTableProps> = ({
  data,
  columns,
  actions,
  selectable,
  expandable,
  selectedRows,
  expandedRows,
  onSort,
  onSelectAll,
  onRowSelection,
  onRowExpansion,
  onRowClick,
  onEdit,
  sortConfig,
  sortable,
  columnWidths,
  onColumnResize,
  striped,
  bordered,
  hover,
  expandComponent,
  rowHeight = 60,
  containerHeight = 400,
  navigate,
}) => {
  const [scrollTop, setScrollTop] = useState(0);
  const scrollElementRef = useRef<HTMLDivElement>(null);

  // Calculate which rows to render based on scroll position
  const visibleRange = useMemo(() => {
    const startIndex = Math.floor(scrollTop / rowHeight);
    const visibleCount = Math.ceil(containerHeight / rowHeight);
    const endIndex = Math.min(startIndex + visibleCount + 5, data.length); // Buffer of 5 rows

    return {
      startIndex: Math.max(0, startIndex - 5), // Buffer above
      endIndex,
      visibleCount,
    };
  }, [scrollTop, rowHeight, containerHeight, data.length]);

  const visibleData = useMemo(() => {
    return data.slice(visibleRange.startIndex, visibleRange.endIndex);
  }, [data, visibleRange]);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  // Scroll to top when data changes significantly
  useEffect(() => {
    if (scrollElementRef.current && data.length < 1000) {
      scrollElementRef.current.scrollTop = 0;
      setScrollTop(0);
    }
  }, [data.length]);

  const totalHeight = data.length * rowHeight;
  const offsetY = visibleRange.startIndex * rowHeight;

  if (data.length === 0) {
    return (
      <div className="data-table__container">
        <table className="data-table__table">
          <TableHeader
            columns={columns}
            actions={actions}
            sortConfig={sortConfig}
            sortable={sortable}
            selectable={selectable}
            expandable={expandable}
            selectedRows={selectedRows}
            totalRows={data.length}
            onSort={onSort}
            onSelectAll={onSelectAll}
            resizableColumns={true}
            onColumnResize={onColumnResize}
            columnWidths={columnWidths}
          />
          <tbody>
            <TableEmpty
              colSpan={
                columns.length +
                (actions.length > 0 ? 1 : 0) +
                (selectable ? 1 : 0) +
                (expandable ? 1 : 0)
              }
              message="No data available"
            />
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="data-table__virtualized-container">
      {/* Fixed Header */}
      <div className="data-table__virtualized-header">
        <table
          className={`
          data-table__table
          ${striped ? 'data-table__table--striped' : ''}
          ${bordered ? 'data-table__table--bordered' : ''}
          ${hover ? 'data-table__table--hover' : ''}
        `}
        >
          <TableHeader
            columns={columns}
            actions={actions}
            sortConfig={sortConfig}
            sortable={sortable}
            selectable={selectable}
            expandable={expandable}
            selectedRows={selectedRows}
            totalRows={data.length}
            onSort={onSort}
            onSelectAll={onSelectAll}
            resizableColumns={true}
            onColumnResize={onColumnResize}
            columnWidths={columnWidths}
          />
        </table>
      </div>

      {/* Scrollable Body */}
      <div
        className="data-table__virtualized-body"
        style={{ height: containerHeight }}
        onScroll={handleScroll}
        ref={scrollElementRef}
      >
        <div style={{ height: totalHeight, position: 'relative' }}>
          <div style={{ transform: `translateY(${offsetY}px)` }}>
            <table
              className={`
              data-table__table
              ${striped ? 'data-table__table--striped' : ''}
              ${bordered ? 'data-table__table--bordered' : ''}
              ${hover ? 'data-table__table--hover' : ''}
            `}
            >
              <tbody>
                {visibleData.map((row, index) => {
                  const actualIndex = visibleRange.startIndex + index;
                  return (
                    <React.Fragment key={row.id || actualIndex}>
                      <TableRow
                        row={row}
                        index={actualIndex}
                        columns={columns}
                        actions={actions}
                        selectable={selectable}
                        expandable={expandable}
                        expanded={expandedRows.has(row.id || actualIndex.toString())}
                        selected={selectedRows.some((r) => {
                          const selectedRowId = r.id || r.key || JSON.stringify(r);
                          const currentRowId = row.id || row.key || JSON.stringify(row);
                          return selectedRowId === currentRowId;
                        })}
                        onClick={onRowClick}
                        onSelect={onRowSelection}
                        onExpand={() => onRowExpansion(row.id || actualIndex.toString())}
                        onEdit={onEdit}
                        columnWidths={columnWidths}
                        navigate={navigate}
                      />
                      {expandable &&
                        expandComponent &&
                        expandedRows.has(row.id || actualIndex.toString()) && (
                          <tr className="data-table__expanded-row">
                            <td
                              colSpan={
                                columns.length +
                                (actions.length > 0 ? 1 : 0) +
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
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(VirtualizedTable);
