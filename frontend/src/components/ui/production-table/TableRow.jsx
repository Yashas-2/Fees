import React from 'react';
import { ChevronRight, MoreHorizontal } from 'lucide-react';
import { Checkbox } from '../checkbox';
import { TableRow as ShadcnTableRow, TableCell as ShadcnTableCell } from '../table';
import TableCell from './TableCell';
import TableActionsDropdown from './TableActionsDropdown';

const TableRow = ({
  row,
  index,
  columns,
  actions,
  selectable,
  expandable,
  expanded,
  selected,
  onClick,
  onSelect,
  onExpand,
  striped,
  hover,
  columnWidths,
}) => {
  const handleRowClick = (e) => {
    // Prevent row click when clicking on interactive elements
    if (
      e.target.closest('button') ||
      e.target.closest('input') ||
      e.target.closest('a') ||
      e.target.closest('[role="button"]') ||
      e.target.closest('[role="checkbox"]')
    ) {
      return;
    }
    onClick && onClick(row, index);
  };

  return (
    <>
      <ShadcnTableRow
        className={`
          border-b border-gray-200 dark:border-gray-700 transition-colors hover:bg-transparent
          ${striped ? 'odd:bg-gray-50 dark:odd:bg-[#1f2937] dark:even:bg-[#111827]' : ''}
          ${onClick ? 'cursor-pointer' : ''}
          ${selected ? 'bg-blue-50 dark:bg-blue-900/20' : ''}
        `}
        onClick={handleRowClick}
      >
        {/* Selection Checkbox */}
        {selectable && (
          <ShadcnTableCell className="w-[40px] px-2 py-3 align-middle text-center border-r border-gray-200 dark:border-gray-700 bg-transparent">
            <input
              type="checkbox"
              className="h-4 w-4 accent-blue-600 dark:accent-blue-400 cursor-pointer"
              checked={selected}
              onChange={(e) => onSelect && onSelect(row, e.target.checked)}
              onClick={(e) => e.stopPropagation()}
            />
          </ShadcnTableCell>
        )}

        {/* Expand Button */}
        {expandable && (
          <ShadcnTableCell className="w-[40px] px-3 py-3 align-middle border-r border-gray-200 dark:border-gray-700">
            <button
              className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                onExpand && onExpand();
              }}
            >
              <ChevronRight
                className={`h-4 w-4 text-gray-500 transition-transform ${
                  expanded ? 'rotate-90' : ''
                }`}
              />
            </button>
          </ShadcnTableCell>
        )}

        {/* Actions Column - Moved to 2nd position (after selection/expand) */}
        {actions && actions.length > 0 && (
          <ShadcnTableCell className="px-2 py-3 align-middle text-center border-r border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-center">
              <TableActionsDropdown actions={actions} row={row} />
            </div>
          </ShadcnTableCell>
        )}

        {/* Data Columns */}
        {columns.map((column) => (
          <ShadcnTableCell
            key={column.key}
            className={`px-3 py-3 align-middle border-r border-gray-200 dark:border-gray-700 ${column.className || ''}`}
            style={{ 
              width: columnWidths?.[column.key] || column.width || "auto",
              minWidth: "80px" 
            }}
          >
            <TableCell
              column={column}
              row={row}
              value={row[column.key]}
              index={index}
            />
          </ShadcnTableCell>
        ))}
      </ShadcnTableRow>
      
      {/* Expanded Content */}
      {expandable && expanded && (
        <tr className="bg-gray-50 dark:bg-gray-900/50">
          <td colSpan={columns.length + (selectable ? 1 : 0) + (expandable ? 1 : 0) + (actions && actions.length > 0 ? 1 : 0)} className="px-4 py-4">
             {/* Render expanded content here - usually passed as a prop or children */}
             <div className="p-4 border rounded bg-white dark:bg-gray-950">
                {/* Placeholder for expanded content */}
                Expanded Content for {row.id || index}
             </div>
          </td>
        </tr>
      )}
    </>
  );
};

export default TableRow;
