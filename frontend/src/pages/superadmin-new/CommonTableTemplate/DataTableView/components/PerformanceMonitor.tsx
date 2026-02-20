import React, { useEffect, useState } from 'react';
import { Badge } from '../../../../ui/badge';

interface PerformanceMonitorProps {
  dataSize: number;
  renderTime?: number;
  isVirtualized: boolean;
  searchTerm?: string;
  filterCount?: number;
}

const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({
  dataSize,
  renderTime,
  isVirtualized,
  searchTerm,
  filterCount = 0,
}) => {
  const [performanceLevel, setPerformanceLevel] = useState<'good' | 'medium' | 'high'>('good');

  useEffect(() => {
    if (dataSize > 10000) {
      setPerformanceLevel('high');
    } else if (dataSize > 1000) {
      setPerformanceLevel('medium');
    } else {
      setPerformanceLevel('good');
    }
  }, [dataSize]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const getPerformanceBadgeVariant = () => {
    switch (performanceLevel) {
      case 'good':
        return 'default';
      case 'medium':
        return 'secondary';
      case 'high':
        return 'destructive';
      default:
        return 'default';
    }
  };

  const getPerformanceText = () => {
    switch (performanceLevel) {
      case 'good':
        return 'Optimal';
      case 'medium':
        return 'Enhanced';
      case 'high':
        return 'Virtualized';
      default:
        return 'Normal';
    }
  };

  return (
    <div className="flex items-center gap-2 text-xs text-gray-600">
      <Badge variant={getPerformanceBadgeVariant()} className="text-xs">
        {getPerformanceText()}
      </Badge>

      <span>{formatNumber(dataSize)} rows</span>

      {isVirtualized && <span className="text-blue-600 font-medium">Virtual Scrolling</span>}

      {searchTerm && <span className="text-orange-600">Searching</span>}

      {filterCount > 0 && <span className="text-purple-600">{filterCount} filters</span>}

      {renderTime && <span className="text-gray-500">{renderTime}ms</span>}
    </div>
  );
};

export default React.memo(PerformanceMonitor);
