import React from 'react';
import { Database } from 'lucide-react';

interface TableEmptyProps {
  colSpan: number;
  message?: string;
  icon?: React.ReactNode;
}

const TableEmpty: React.FC<TableEmptyProps> = ({
  colSpan,
  message = 'No data available',
  icon,
}) => {
  return (
    <tr>
      <td colSpan={colSpan} className="data-table__empty">
        <div className="flex flex-col items-center justify-center py-8">
          {icon || <Database className="data-table__empty-icon" />}
          <p className="text-lg font-medium text-gray-500 mt-2">{message}</p>
          <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filter criteria</p>
        </div>
      </td>
    </tr>
  );
};

export default TableEmpty;
