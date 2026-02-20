import React from 'react';
import { Database, X } from 'lucide-react';
import { Button } from '../button';

const TableEmpty = ({
  message = 'No data available',
  icon,
  onReset,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-full mb-4">
        {icon || <Database className="h-8 w-8 text-gray-400 dark:text-gray-500" />}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">{message}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mb-6">
        Try adjusting your search or filter criteria to find what you're looking for.
      </p>
      {onReset && (
        <Button 
          variant="outline" 
          onClick={onReset}
          className="gap-2"
        >
          <X className="h-4 w-4" />
          Clear Filters
        </Button>
      )}
    </div>
  );
};

export default TableEmpty;
