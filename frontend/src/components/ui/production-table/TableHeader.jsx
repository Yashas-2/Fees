import React, { useState, useRef, useEffect } from 'react';
import { ChevronUp, ChevronDown, ChevronRight, GripVertical, Settings2 } from 'lucide-react';
import { TableHeader as ShadcnTableHeader, TableRow, TableHead } from '../table';

const TableHeader = ({
  columns,
  actions = [],
  sortConfig,
  sortable,
  selectable,
  expandable,
  selectedRows,
  totalRows,
  onSort,
  onSelectAll,
  resizableColumns = false,
  onColumnResize,
  columnWidths = {},
}) => {
  const [resizing, setResizing] = useState(null);
  const [startX, setStartX] = useState(0);
  const [startWidth, setStartWidth] = useState(0);
  const tableRef = useRef(null);
  const checkboxRef = useRef(null);

  const handleSelectAll = (e) => {
    onSelectAll(e.target.checked);
  };

  const handleMouseDown = (e, columnKey) => {
    e.preventDefault();
    setResizing(columnKey);
    setStartX(e.clientX);

    const currentWidth = columnWidths[columnKey] || 150;
    setStartWidth(currentWidth);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!resizing || !onColumnResize) return;

      const deltaX = e.clientX - startX;
      const newWidth = Math.max(80, Math.min(500, startWidth + deltaX));
      onColumnResize(resizing, newWidth);
    };

    const handleMouseUp = () => {
      setResizing(null);
      document.body.style.cursor = '';
    };

    if (resizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [resizing, startX, startWidth, onColumnResize]);

  // Handle indeterminate checkbox state
  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate =
        selectedRows.length > 0 && selectedRows.length < totalRows;
    }
  }, [selectedRows.length, totalRows]);

  return (
    <ShadcnTableHeader
      ref={tableRef}
      className="
        sticky top-0 z-20 
        bg-gradient-to-b from-[#f8fafc] to-[#f1f5f9]
        dark:from-gray-900 dark:to-gray-800
        border-b border-gray-200 dark:border-gray-700
        shadow-[0_2px_4px_rgba(0,0,0,0.1)]
      "
    >
      <TableRow>
        {selectable && (
          <TableHead className="px-2 py-3 w-[40px] text-center border-r border-gray-200 dark:from-gray-900 dark:to-gray-800 dark:border-r dark:border-gray-700">
            <input
              ref={checkboxRef}
              type="checkbox"
              className="h-4 w-4 accent-blue-600 dark:accent-blue-400 cursor-pointer"
              checked={selectedRows.length === totalRows && totalRows > 0}
              onChange={handleSelectAll}
            />
          </TableHead>
        )}

        {expandable && (
          <TableHead className="px-2 py-3 w-[40px] border-r border-gray-200 text-center dark:border-gray-700">
            <ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400 ml-2" />
          </TableHead>
        )}

        {actions.length > 0 && (
          <TableHead
            className="
              px-3 py-3 text-center text-xs font-semibold tracking-wide
              text-gray-800 dark:text-gray-200 border-r border-gray-200 dark:border-gray-700
            "
            style={{ width: "40px", minWidth: "40px", maxWidth: "40px", padding: "0" }}
          >
            <Settings2 className="h-4 w-4 mx-auto" />
          </TableHead>
        )}

        {columns.map((column, index) => (
          <TableHead
            key={`${column.key}-${index}`}
            className={`
              relative px-3 py-3 text-xs font-semibold tracking-wide
              text-gray-800 dark:text-gray-200 whitespace-nowrap
              ${column.align === "center" ? "text-center" : ""}
              ${column.align === "right" ? "text-right" : ""}
              ${sortable && column.sortable !== false ? "cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800" : ""}
              border-r border-gray-200 dark:border-gray-700
            `}
            style={{
              width: columnWidths[column.key] || column.width || "auto",
              minWidth: resizableColumns ? "80px" : "auto",
            }}
            onClick={(e) => {
              // Prevent sort if clicking resize handle
              if (e.target.closest && e.target.closest(".cursor-col-resize")) return;
              if (sortable && column.sortable !== false) onSort(column.key);
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate">{column.label}</span>
              {sortable && column.sortable !== false && (
                <div className="flex flex-col">
                  {sortConfig?.key === column.key ? (
                    sortConfig.direction === "asc" ? (
                      <ChevronUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    )
                  ) : (
                    <div className="opacity-50">
                      <ChevronUp className="h-3 w-3 text-gray-400" />
                    </div>
                  )}
                </div>
              )}
            </div>

            {resizableColumns && column.resizable !== false && index < columns.length - 1 && (
              <div
                className="absolute right-0 top-0 bottom-0 w-2 cursor-col-resize flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-900"
                onMouseDown={(e) => handleMouseDown(e, column.key)}
              >
                <GripVertical className="h-3.5 w-3.5 text-gray-400 dark:text-gray-500" />
              </div>
            )}
          </TableHead>
        ))}
      </TableRow>
    </ShadcnTableHeader>
  );
};

export default TableHeader;
