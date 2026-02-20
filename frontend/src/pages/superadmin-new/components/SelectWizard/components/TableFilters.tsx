import React from 'react';
import { Filter, X } from 'lucide-react';
import { Button } from '../../../../ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../../ui/select';
import { Input } from '../../../../ui/input';



export interface TableFilter {
  key?: string;
  label?: string;
  type?: 'select' | 'multiselect' | 'date' | 'daterange' | 'number';
  options?: Array<{ label: string; value: any }>;
  placeholder?: string;
}

interface TableFiltersProps {
  filters: TableFilter[];
  values: Record<string, any>;
  onChange: (filters: Record<string, any>) => void;
}

const TableFilters: React.FC<TableFiltersProps> = ({ filters, values, onChange }) => {
  const handleFilterChange = (key: string, value: any) => {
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

  const renderFilter = (filter: TableFilter) => {
    const currentValue = values[filter.key] || '__all__';

    switch (filter.type) {
      case 'select':
        return (
          <Select
            value={currentValue}
            onValueChange={(value) => handleFilterChange(filter.key, value)}
          >
            <SelectTrigger className="data-table__filter">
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

      case 'multiselect':
        return (
          <Select
            value={currentValue === '__all__' ? undefined : currentValue}
            onValueChange={(value) => handleFilterChange(filter.key, value)}
          >
            <SelectTrigger className="data-table__filter">
              <SelectValue placeholder={filter.placeholder || filter.label} />
            </SelectTrigger>
            <SelectContent>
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
            className="data-table__filter"
          />
        );

      case 'date':
        return (
          <Input
            type="date"
            placeholder={filter.placeholder || filter.label}
            value={currentValue === '__all__' ? '' : currentValue}
            onChange={(e) => handleFilterChange(filter.key, e.target.value)}
            className="data-table__filter"
          />
        );

      case 'daterange':
  return (
    <div className="flex flex-wrap gap-2 w-full">
      <Input
        type="date"
        placeholder="From"
        value={currentValue?.from || ''}
        onChange={(e) =>
          handleFilterChange(filter.key, {
            ...currentValue,
            from: e.target.value,
          })
        }
        className="data-table__filter"
      />
      <Input
        type="date"
        placeholder="To"
        value={currentValue?.to || ''}
        onChange={(e) =>
          handleFilterChange(filter.key, {
            ...currentValue,
            to: e.target.value,
          })
        }
        className="data-table__filter"
      />
    </div>
  );

      default:
        return null;
    }
  };

  return (
    <div className="data-table__filters">
      <Filter className="h-4 w-5 text-gray-500" />

      {filters.map((filter) => (
        <div key={filter.key}>{renderFilter(filter)}</div>
      ))}

      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={clearAllFilters}
          className="flex items-center gap-1"
        >
          <X className="h-4 w-4" />
          Clear Filters
        </Button>
      )}
    </div>
  );
};

export default TableFilters;
