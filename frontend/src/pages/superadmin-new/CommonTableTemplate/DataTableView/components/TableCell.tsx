import React from 'react';
import { Badge } from '../../../../ui/badge';
import { Button } from '../../../../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../../../../ui/avatar';
import { TableColumn } from '../types';
import InlineEdit from './InlineEdit';
import TableTooltip from './TableTooltip';
import DynamicContentRenderer from '@/pages/DynamicContentRender';

interface TableCellProps {
  column: TableColumn;
  value: any;
  row: any;
  index: number;
  onEdit?: (rowId: any, columnKey: string, newValue: any) => Promise<void>;
  navigate?: (path: string) => void;
}

const TableCell: React.FC<TableCellProps> = ({ column, value, row, index, onEdit, navigate }) => {
  const handleEdit = async (newValue: any) => {
    if (onEdit) {
      await onEdit(row.id, column.key, newValue);
    }
  };

  const getTooltipContent = () => {
    if (!column.tooltip) return null;
    return typeof column.tooltip === 'function' ? column.tooltip(value, row) : column.tooltip;
  };

  const handleButtonClick = () => {
    if (column.onButtonClick) {
      column.onButtonClick(row, index);
    }
  };

  const handleLinkClick = () => {
    if (column.navigateTo) {
      const path =
        typeof column.navigateTo === 'function' ? column.navigateTo(row) : column.navigateTo;
      if (navigate) {
        navigate(path);
      }
    }
  };

  const renderCellContent = () => {
    // If column has custom render function and is not editable, use it
    if (column.render && !column.editable) {
      return column.render(value, row, index);
    }

    // If column is editable, wrap in InlineEdit
    if (column.editable && onEdit) {
      return (
        <InlineEdit
          value={value}
          type={column.editType || 'text'}
          options={column.editOptions}
          onSave={handleEdit}
          placeholder={`Edit ${column.label}`}
        />
      );
    }

    // Handle different column types
    switch (column.type) {
      case 'button':
        return (
          <Button
            variant={column.buttonVariant || 'outline'}
            size={column.buttonSize || 'sm'}
            onClick={handleButtonClick}
            className="inline-flex items-center gap-1"
          >
            {column.buttonIcon}
            {value || column.label}
          </Button>
        );

      case 'link':
        const linkUrl = typeof column.linkUrl === 'function' ? column.linkUrl(row) : column.linkUrl;

        if (linkUrl) {
          return (
            <a
              href={linkUrl}
              target={column.linkTarget || '_self'}
              className="text-blue-600 hover:text-blue-800 underline cursor-pointer"
              rel={column.linkTarget === '_blank' ? 'noopener noreferrer' : undefined}
            >
              {value}
            </a>
          );
        } else if (column.navigateTo) {
          return (
            <button
              onClick={handleLinkClick}
              className="text-blue-600 hover:text-blue-800 underline cursor-pointer bg-transparent border-none p-0"
            >
              {value}
            </button>
          );
        }
        return String(value);

      case 'badge':
        let badgeVariant: any = column.badgeVariant || 'default';
        let badgeColor = '';

        if (column.badgeColorMap && column.badgeColorMap[value]) {
          badgeColor = column.badgeColorMap[value];
        }

        return (
          <Badge variant={badgeVariant} className={badgeColor}>
            {value}
          </Badge>
        );

      case 'avatar':
        return (
          <Avatar className="h-8 w-8">
            <AvatarImage src={value} alt="" />
            <AvatarFallback>
              {String(value || '?')
                .substring(0, 2)
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
        );

      case 'date':
        if (value instanceof Date) {
          return value.toLocaleDateString();
        }
        if (typeof value === 'string') {
          return new Date(value).toLocaleDateString();
        }
        return String(value);

      case 'currency':
        if (typeof value === 'number') {
          return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
          }).format(value);
        }
        return String(value);

      default:
        // Default text handling
        if (column.render) {
          return column.render(value, row, index);
        }

       if (
  typeof value === 'boolean' ||
  (typeof value === 'string' && (value === 'true' || value === 'false'))
) {
  const boolValue =
    typeof value === 'boolean' ? value : value.toLowerCase() === 'true';

  return (
    <Badge variant={boolValue ? 'default' : 'secondary'}>
      {boolValue ? 'Yes' : 'No'}
    </Badge>
  );
}


        if (value === null || value === undefined) {
          return <span className="text-gray-400">—</span>;
        }

        if (typeof value === 'number') {
          return value.toLocaleString();
        }

        if (value instanceof Date) {
          return value.toLocaleDateString();
        }

        if (typeof value === 'string' && value.length > 50) {
          return (
            <div className="data-table__cell-text" title={value}>
              {value}
            </div>
          );
        }

        return String(value);
    }
  };

  const cellContent = renderCellContent();
  const tooltipContent = getTooltipContent();

  // Determine text handling based on content length and column width
  const shouldWrapText = typeof value === 'string' && value.length > 30;
  const cellClassName = shouldWrapText
    ? 'data-table__cell-content data-table__cell-content--wrap'
    : 'data-table__cell-content data-table__cell-content--truncate';

  return (
    <>
      {tooltipContent ? (
        <TableTooltip content={tooltipContent}>
          <div className={cellClassName}>
            {/* Always pass the original value prop for rendering dynamic content */}
            <DynamicContentRenderer content={typeof value === 'string' ? value : cellContent} />
          </div>
        </TableTooltip>
      ) : (
        <div className={cellClassName}>
          <DynamicContentRenderer content={typeof value === 'string' ? value : cellContent} />
        </div>
      )}
    </>
  );
};

export default React.memo(TableCell, (prevProps, nextProps) => {
  return (
    prevProps.value === nextProps.value &&
    prevProps.row === nextProps.row &&
    prevProps.column === nextProps.column &&
    prevProps.index === nextProps.index
  );
});
