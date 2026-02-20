import React from 'react';

interface SearchableSelectProps<T> {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: T[];
  placeholder?: string;
  getLabel: (option: T) => string;
  getValue: (option: T) => string;
  disabled?: boolean;
}

export const SearchableSelect = <T,>({
  label,
  value,
  onChange,
  options,
  placeholder,
  getLabel,
  getValue,
  disabled
}: SearchableSelectProps<T>) => {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {label}
        </label>
      )}
      <select
        className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        <option value="" disabled>
          {placeholder || 'Select...'}
        </option>
        {options.map((option, index) => (
          <option key={index} value={getValue(option)}>
            {getLabel(option)}
          </option>
        ))}
      </select>
    </div>
  );
};
