import React from 'react';
import { Badge } from '../badge';
import { Button } from '../button';
import { Avatar, AvatarFallback, AvatarImage } from '../avatar';
import { Checkbox } from '../checkbox';

const TableCell = ({ column, row, value, index }) => {
  if (column.render) {
    return column.render(value, row, index);
  }

  if (column.type === 'selection') {
    return (
      <Checkbox
        checked={row.selected}
        onCheckedChange={(checked) => row.onSelect(checked)}
      />
    );
  }

  if (column.type === 'badge') {
    const badgeVariant = column.getBadgeVariant ? column.getBadgeVariant(value) : 'default';
    return <Badge variant={badgeVariant}>{value}</Badge>;
  }

  if (column.type === 'avatar') {
    return (
      <Avatar className="h-8 w-8">
        <AvatarImage src={row[column.imageKey || 'image']} alt={value} />
        <AvatarFallback>{String(value).substring(0, 2).toUpperCase()}</AvatarFallback>
      </Avatar>
    );
  }

  if (column.type === 'date') {
    // Simple date formatting, can be enhanced with date-fns or similar
    return value ? new Date(value).toLocaleDateString() : '-';
  }
  
  if (column.type === 'datetime') {
      return value ? new Date(value).toLocaleString() : '-';
  }

  if (column.type === 'currency') {
      return value ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value) : '-';
  }

  return (
    <div className="relative inline-block w-full">
      <div className="data-table__cell-content data-table__cell-content--truncate truncate">
        <span className="text-sm text-gray-700 dark:text-gray-300">{value}</span>
      </div>
    </div>
  );
};

export default TableCell;
