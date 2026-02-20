import React from 'react';
import { ChevronRight } from 'lucide-react';
import { TableColumn, TableAction } from '../types';
import TableCell from './TableCell';
import TableActionsDropdown from './TableActionsDropdown';

interface TableRowProps {
  row: any;
  index: number;
  columns: TableColumn[];
  actions: TableAction[];
  selectable: boolean;
  expandable: boolean;
  expanded: boolean;
  selected: boolean;
  onClick?: (row: any, index: number) => void;
  onSelect: (row: any, selected: boolean) => void;
  onExpand: () => void;
  onEdit?: (rowId: any, columnKey: string, newValue: any) => Promise<void>;
  columnWidths?: Record<string, number>;
  navigate?: (path: string) => void;
  userData?: any;
}

const TableRow: React.FC<TableRowProps> = ({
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
  onEdit,
  columnWidths = {},
  navigate,
  userData
}) => {
  const handleRowClick = (e: React.MouseEvent) => {
    if (
      e.target instanceof HTMLElement &&
      (e.target.closest('button') ||
        e.target.closest('input') ||
        e.target.closest('[role="button"]'))
    ) {
      return;
    }
    onClick?.(row, index);
  };

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSelect(row, e.target.checked);
  };


  const isCurrentUser =
  userData &&
  row?.email &&
  row.email.toLowerCase() === userData.toLowerCase();

// Disable Delete and Block/Unblock for current user
const modifiedActions = actions.map((action) => {
  if (
    isCurrentUser &&
    (action.label === "Delete" || action.label === "Block/UnBlock" || action.label === "Unblock")
  ) {
    return { ...action, disabled: true };
  }
  return action;
});


  return (
     <tr
      data-row-index={index}
      onClick={handleRowClick}
      className={`
        transition-colors duration-150
        border-b border-gray-200 dark:border-gray-700
        ${onClick ? "cursor-pointer hover:bg-blue-50 dark:hover:bg-gray-800" : ""}
        ${selected ? "bg-blue-50 dark:bg-blue-900/40 border-l-2 border-blue-600" : "bg-white dark:bg-gray-950"}
      `}
    >
      {/* === Expand Button Column === */}
      {expandable && (
        <td className="px-3 py-3 text-center align-middle w-[40px] border-r gray-200 ">
          <button
            className="flex items-center justify-center w-6 h-6 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            onClick={(e) => {
              e.stopPropagation();
              onExpand();
            }}
          >
            <ChevronRight
              className={`h-4 w-4 text-gray-600 dark:text-gray-400 transition-transform ${
                expanded ? "rotate-90" : ""
              }`}
            />
          </button>
        </td>
      )}

      {/* === Checkbox Column === */}
      {selectable && (
        <td className="px-3 py-3 text-center border-r gray-200 ">
          <input
            type="checkbox"
            className="h-4 w-4 accent-blue-600 dark:accent-blue-500 cursor-pointer border-gray-300 dark:border-gray-600 rounded"
            checked={selected}
            onChange={handleSelect}
            onClick={(e) => e.stopPropagation()}
          />
        </td>
      )}

      {/* === Actions Column === */}
      {actions.length > 0 && (
        <td className="px-2 py-3 text-center border-r gray-200 ">
          <div className="flex items-center justify-center ">
            <TableActionsDropdown
              actions={modifiedActions.map((action) => ({
                ...action,
                disabled:
                  action.disabled ||
                  ((r: any) =>
                    userData &&
                    r?.email &&
                    r.email.toLowerCase() === userData.toLowerCase() &&
                    (action.label === "Delete" ||
                      action.label === "Block / Unblock")),
              }))}
              row={row}
              index={index}
            />
          </div>
        </td>
      )}

      {/* === Data Columns === */}
      {columns.map((column, colIndex) => {
        const hasCustomWidth = columnWidths[column.key] || column.width;
        const isExpanded =
          hasCustomWidth &&
          (columnWidths[column.key] > 150 ||
            (column.width && parseFloat(column.width) > 150));

        return (
          <td
            key={`${column.key}-${index}-${colIndex}`}
            style={{
              width: columnWidths[column.key] || column.width || "auto",
              minWidth: "80px",
              maxWidth: columnWidths[column.key] || column.width || "none",
            }}
            className={`
              px-4 py-3 text-sm align-top
              border-r border-gray-200 dark:border-gray-700
              text-black dark:text-gray-200 transition-colors duration-100
              ${column.align === "center" ? "text-center" : ""}
              ${column.align === "right" ? "text-right" : ""}
              ${column.editable ? "hover:bg-gray-50 dark:hover:bg-gray-800 cursor-text" : ""}
              ${isExpanded ? "whitespace-normal break-words" : "truncate"}
            `}
          >
            <TableCell
              column={column}
              value={row[column.key]}
              row={row}
              index={index}
              onEdit={onEdit}
              navigate={navigate}
            />
          </td>
        );
      })}
    </tr>
  );
};

export default React.memo(TableRow, (prevProps, nextProps) => {
  return (
    prevProps.row === nextProps.row &&
    prevProps.selected === nextProps.selected &&
    prevProps.expanded === nextProps.expanded &&
    prevProps.index === nextProps.index &&
    JSON.stringify(prevProps.columnWidths) === JSON.stringify(nextProps.columnWidths)
  );
});
