/**
 * DataTable Component
 * Structured table with sorting, filtering, and proper alignment
 * Built on top of shadcn/ui Table components with Tanstack React Table
 */

import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * DataTable with built-in sorting and alignment
 * @param {Array} columns - Column definitions with header, accessorKey, align, cell
 * @param {Array} data - Data array
 * @param {Function} onRowClick - Optional row click handler
 */
export function DataTable({ columns, data, onRowClick, className }) {
    const [sorting, setSorting] = React.useState({ column: null, direction: 'asc' });

    const handleSort = (columnKey) => {
        if (sorting.column === columnKey) {
            setSorting({
                column: columnKey,
                direction: sorting.direction === 'asc' ? 'desc' : 'asc',
            });
        } else {
            setSorting({ column: columnKey, direction: 'asc' });
        }
    };

    const sortedData = React.useMemo(() => {
        if (!sorting.column) return data;

        return [...data].sort((a, b) => {
            const aVal = a[sorting.column];
            const bVal = b[sorting.column];

            if (typeof aVal === 'number' && typeof bVal === 'number') {
                return sorting.direction === 'asc' ? aVal - bVal : bVal - aVal;
            }

            const aStr = String(aVal || '').toLowerCase();
            const bStr = String(bVal || '').toLowerCase();

            if (sorting.direction === 'asc') {
                return aStr.localeCompare(bStr);
            } else {
                return bStr.localeCompare(aStr);
            }
        });
    }, [data, sorting]);

    return (
        <div className={cn('rounded-lg border border-border overflow-hidden', className)}>
            <Table>
                <TableHeader className="bg-muted/50">
                    <TableRow className="hover:bg-transparent">
                        {columns.map((column) => (
                            <TableHead
                                key={column.accessorKey}
                                className={cn(
                                    'text-xs font-semibold text-muted-foreground uppercase tracking-wider',
                                    column.align === 'right' && 'text-right',
                                    column.align === 'center' && 'text-center',
                                    column.sortable !== false && 'cursor-pointer select-none'
                                )}
                                onClick={() => column.sortable !== false && handleSort(column.accessorKey)}
                            >
                                <div
                                    className={cn(
                                        'flex items-center gap-2',
                                        column.align === 'right' && 'justify-end',
                                        column.align === 'center' && 'justify-center'
                                    )}
                                >
                                    {column.header}
                                    {column.sortable !== false && (
                                        <span className="inline-flex">
                                            {sorting.column === column.accessorKey ? (
                                                sorting.direction === 'asc' ? (
                                                    <ArrowUp className="h-3.5 w-3.5" />
                                                ) : (
                                                    <ArrowDown className="h-3.5 w-3.5" />
                                                )
                                            ) : (
                                                <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />
                                            )}
                                        </span>
                                    )}
                                </div>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sortedData.length === 0 ? (
                        <TableRow>
                            <TableCell
                                colSpan={columns.length}
                                className="text-center py-8 text-muted-foreground"
                            >
                                No data available
                            </TableCell>
                        </TableRow>
                    ) : (
                        sortedData.map((row, rowIndex) => (
                            <TableRow
                                key={rowIndex}
                                onClick={() => onRowClick && onRowClick(row)}
                                className={cn(
                                    'hover:bg-muted/50 transition-colors',
                                    onRowClick && 'cursor-pointer'
                                )}
                            >
                                {columns.map((column) => (
                                    <TableCell
                                        key={column.accessorKey}
                                        className={cn(
                                            'text-sm',
                                            column.align === 'right' && 'text-right',
                                            column.align === 'center' && 'text-center'
                                        )}
                                    >
                                        {column.cell
                                            ? column.cell(row[column.accessorKey], row)
                                            : row[column.accessorKey]}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </div>
    );
}

// Example Usage:
/*
const columns = [
  {
    header: 'Student Name',
    accessorKey: 'name',
    align: 'left',
  },
  {
    header: 'Class',
    accessorKey: 'class',
    align: 'center',
  },
  {
    header: 'Amount',
    accessorKey: 'amount',
    align: 'right',
    cell: (value) => `₹${value.toLocaleString()}`,
  },
  {
    header: 'Status',
    accessorKey: 'status',
    align: 'center',
    cell: (value) => (
      <Badge variant={value === 'Paid' ? 'default' : 'destructive'}>
        {value}
      </Badge>
    ),
  },
];

const data = [
  { name: 'John Doe', class: '10-A', amount: 5000, status: 'Paid' },
  { name: 'Jane Smith', class: '10-B', amount: 3000, status: 'Pending' },
];

<DataTable columns={columns} data={data} onRowClick={(row) => console.log(row)} />
*/
