import React from 'react';
import { Skeleton } from '../skeleton';
import { TableRow as ShadcnTableRow, TableCell } from '../table';

const TableLoading = ({ 
  columns, 
  rowCount = 5,
  selectable = false,
  expandable = false,
  hasActions = false
}) => {
  return (
    <>
      {Array.from({ length: rowCount }).map((_, rowIndex) => (
        <ShadcnTableRow key={rowIndex} className="border-b border-gray-200 dark:border-gray-700">
          {selectable && (
            <TableCell className="p-4 w-[40px]">
              <Skeleton className="h-4 w-4" />
            </TableCell>
          )}
          {expandable && (
            <TableCell className="p-4 w-[40px]">
              <Skeleton className="h-4 w-4" />
            </TableCell>
          )}
          {columns.map((column, colIndex) => (
            <TableCell key={colIndex} className="p-4">
              <Skeleton className="h-4 w-full" />
            </TableCell>
          ))}
          {hasActions && (
            <TableCell className="p-4 w-[50px]">
              <Skeleton className="h-4 w-8" />
            </TableCell>
          )}
        </ShadcnTableRow>
      ))}
    </>
  );
};

export default TableLoading;
