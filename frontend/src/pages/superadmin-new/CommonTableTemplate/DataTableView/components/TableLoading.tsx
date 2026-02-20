import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../ui/card';

interface TableLoadingProps {
  title?: string;
  className?: string;
}

const TableLoading: React.FC<TableLoadingProps> = ({ title, className = '' }) => {
  return (
    <Card className={className}>
      {title && (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      )}
      <CardContent>
        <div className="data-table__loading">
          <div className="data-table__spinner"></div>
          <span className="data-table__loading-text">Loading data...</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default TableLoading;
