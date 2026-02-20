import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import { Button } from '../../../../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../../../ui/dropdown-menu';
import { TableAction } from '../types';

interface TableActionsDropdownProps {
  actions: any[];
  row: any;
  index: number;
}

const TableActionsDropdown: React.FC<TableActionsDropdownProps> = ({ actions, row, index }) => {
  const availableActions = actions.filter(
    (action) => !action.condition || action.condition(row, index),
  );

  if (availableActions.length === 0) {
    return null;
  }

  if (availableActions.length === 1) {
    const action = availableActions[0];
    return (
      <Button
        variant={action.variant || 'outline'}
        size={action.size || 'sm'}
        disabled={action.disabled?.(row, index)}
        onClick={(e) => {
          e.stopPropagation();
          action.onClick(row, index);
        }}
      >
        {action.icon && <span className="mr-1">{action.icon}</span>}
        {action.label}
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={(e) => e.stopPropagation()}
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
  align="end"
  style={{
    maxHeight: '250px',
    overflowY: 'auto',
    scrollbarWidth: 'thin', // Firefox
    scrollBehavior: 'smooth',
    scrollbarColor: 'rgba(100,116,139,0.4) transparent', // Firefox color
  }}
  className="[&::-webkit-scrollbar]:w-[3px]
             [&::-webkit-scrollbar-track]:bg-transparent
             [&::-webkit-scrollbar-thumb]:bg-slate-400/40
             [&::-webkit-scrollbar-thumb:hover]:bg-slate-400/60
             [&::-webkit-scrollbar-thumb]:rounded-full"
>
        {availableActions.map((action, actionIndex) => (
          <DropdownMenuItem
         
            key={actionIndex}
            disabled={
  typeof action.disabled === "function"
    ? action.disabled(row, index)
    : Boolean(action.disabled)
}
            onClick={(e) => {
              e.stopPropagation();
              action.onClick(row, index);
            }}
            className={action.variant === 'destructive' ? 'text-red-600 focus:text-red-600' : ''}
          >
            {action.icon && <span className="mr-2">{action.icon}</span>}
            {action.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default TableActionsDropdown;
