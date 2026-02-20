import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import { Button } from '../button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../dropdown-menu';

const TableActionsDropdown = ({ actions, row }) => {
  // Filter actions based on condition if provided
  const availableActions = actions.filter(
    (action) => !action.condition || action.condition(row)
  );

  if (availableActions.length === 0) {
    return null;
  }

  // If only one action, show it directly as a button
  if (availableActions.length === 1) {
    const action = availableActions[0];
    return (
      <Button
        variant={action.variant || 'ghost'}
        size="sm"
        disabled={action.disabled}
        onClick={(e) => {
          e.stopPropagation();
          action.onClick(row);
        }}
        className="h-8 w-8 p-0 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white text-gray-500"
        title={action.label}
      >
        {action.icon ? (
          <span className="h-4 w-4">{action.icon}</span>
        ) : (
          <span className="text-xs">{action.label}</span>
        )}
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white rounded-md h-8 w-8 p-0 text-gray-500"
          type="button"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {availableActions.map((action, index) => (
          <DropdownMenuItem
            key={index}
            disabled={action.disabled}
            onClick={(e) => {
              e.stopPropagation();
              action.onClick(row);
            }}
            className={action.variant === 'destructive' ? 'text-red-600 focus:text-red-600' : ''}
          >
            {action.icon && <span className="mr-2 h-4 w-4">{action.icon}</span>}
            {action.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default TableActionsDropdown;
