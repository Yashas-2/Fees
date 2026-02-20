import React from 'react';
import { Filter, X } from 'lucide-react';
import { Button } from '../button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../select';
import { Input } from '../input';

const TableFilters = ({ filters, values, onChange }) => {
  const handleFilterChange = (key, value) => {
    const newFilters = { ...values };

    if (
      (value === '' || value === null || value === undefined || value === '__all__') ||
      (typeof value === 'object' && value.from === '' && value.to === '')
    ) {
      delete newFilters[key];
    } else {
      newFilters[key] = value;
    }

    onChange(newFilters);
  };

  const clearAllFilters = () => {
    onChange({});
  };

  const hasActiveFilters = Object.keys(values).length > 0;

  const renderFilter = (filter) => {
    const currentValue = values[filter.key] || '__all__';

    switch (filter.type) {
      case 'select':
        return (
          <Select
            value={currentValue}
            onValueChange={(value) => handleFilterChange(filter.key, value)}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={filter.placeholder || filter.label} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__all__">All {filter.label}</SelectItem>
              {filter.options?.map((option) => (
                <SelectItem key={option.value} value={option.value.toString()}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case 'number':
        return (
          <Input
            type="number"
            placeholder={filter.placeholder || filter.label}
            value={currentValue === '__all__' ? '' : currentValue}
            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
            className="w-[180px]"
          />
        );

      case 'date':
        return (
          <Input
            type="date"
            placeholder={filter.placeholder || filter.label}
            value={currentValue === '__all__' ? '' : currentValue}
            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
            className="w-[180px]"
          />
        );

      default:
        return (
          <Input
            type="text"
            placeholder={filter.placeholder || filter.label}
            value={currentValue === '__all__' ? '' : currentValue}
            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
            className="w-[180px]"
          />
        );
    }
  };

  if (!filters || filters.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 items-center">
      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filters:</span>
      </div>
      
      {filters.map((filter) => (
        <div key={filter.key} className="flex flex-col">
          {renderFilter(filter)}
        </div>
      ))}

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearAllFilters}
          className="h-8 px-2 lg:px-3"
        >
          Reset
          <X className="ml-2 h-4 w-4" />
        </Button>
      )}
    </div>
  );
};

export default TableFilters;
