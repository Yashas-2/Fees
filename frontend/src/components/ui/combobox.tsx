import * as React from "react";
import { Check, ChevronsUpDown, X, Plus } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "./button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "./command";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

export interface ComboboxOption {
  value: string;
  label: string;
  search?: string;
  display?: React.ReactNode;
}

interface ComboboxProps {
  options: ComboboxOption[];
  value?: any | any[];
  onValueChange?: (value: any | any[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  className?: string;
  triggerClassName?: string;
  allowDeselect?: boolean;
  multiple?: boolean;
  allowAdd?: boolean;
  allowCustomValue?: boolean; // NEW: Allow typing custom values for single select
}

export function Combobox({
  options,
  value,
  onValueChange,
  placeholder = "Select option...",
  searchPlaceholder = "Search...",
  emptyMessage = "No option found.",
  disabled = false,
  className,
  triggerClassName,
  allowDeselect = false,
  multiple = false,
  allowAdd = true,
  allowCustomValue = false, // NEW: Allow custom values for single select
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  // Internal options (supports adding new ones)
  const [internalOptions, setInternalOptions] = React.useState(options);

  React.useEffect(() => {
    setInternalOptions(options);
  }, [options]);

  // Selected values
  const selectedValues = React.useMemo<string[]>(() => {
    if (multiple) {
      if (Array.isArray(value)) return value;
      if (!value) return [];
      return [String(value)];
    }
    return value ? [String(value)] : [];
  }, [value, multiple]);

  const selectedOption = React.useMemo(() => {
    if (Array.isArray(value))
      return internalOptions.find((o) => o.value === value[0]);
    return internalOptions.find((o) => o.value === value);
  }, [internalOptions, value]);

  const isSelected = (opt: ComboboxOption) =>
    selectedValues.includes(opt.value);

  // Search filter
  const filteredOptions = React.useMemo(() => {
    return internalOptions.filter((o) =>
      o.label.toLowerCase().includes(search.toLowerCase())
    );
  }, [internalOptions, search]);

  // Conditions to show Add button
  const canAdd =
    multiple &&
    allowAdd &&
    search.trim() !== "" &&
    !internalOptions.some(
      (o) => o.label.toLowerCase() === search.trim().toLowerCase()
    );

  // NEW: For single select with allowCustomValue
  const canAddCustomValue =
    !multiple &&
    allowCustomValue &&
    search.trim() !== "" &&
    !internalOptions.some(
      (o) => o.label.toLowerCase() === search.trim().toLowerCase()
    );

  // Add new option
  const addNewOption = () => {
    const label = search.trim();
    if (!label) return;

    const newValue = label.toLowerCase().replace(/\s+/g, "-");

    const newOption = { value: newValue, label };

    setInternalOptions((prev) => [...prev, newOption]); // Add to dropdown
    onValueChange?.([...selectedValues, newOption.value]); // Add to chips
    setSearch(""); // Clear search
  };

  // NEW: Add custom value for single select
  const addCustomValue = () => {
    const customValue = search.trim();
    if (!customValue) return;

    // Add to internal options for display
    const newOption = { value: customValue, label: customValue };
    setInternalOptions((prev) => [...prev, newOption]);
    
    // Set as selected value
    onValueChange?.(customValue);
    setSearch("");
    setOpen(false);
  };

  const handleSelect = (optValue: string) => {
    if (multiple) {
      const exists = selectedValues.includes(optValue);
      const next = exists
        ? selectedValues.filter((v) => v !== optValue)
        : [...selectedValues, optValue];

      onValueChange?.(next);
      return; // keep popover open
    }

    if (allowDeselect && optValue === value) onValueChange?.("");
    else onValueChange?.(optValue);

    setOpen(false);
  };

  const removeChip = (optValue: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!multiple) return;
    const next = selectedValues.filter((v) => v !== optValue);
    onValueChange?.(next);
  };

  const clearSelection = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (multiple) {
      onValueChange?.([]);
    } else {
      onValueChange?.("");
    }
  };

  return (
    <div className={cn("w-full", className)}>
      <Popover open={open} onOpenChange={setOpen} modal={false}>
        {/* INPUT TRIGGER */}
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn(
              "dark:bg-gray-900 w-full h-12 justify-between text-left font-normal",
              triggerClassName
            )}
            disabled={disabled}
          >
            <span className="truncate">
              {selectedOption && !multiple
                ? (selectedOption.display ?? selectedOption.label)
                : placeholder}
            </span>
            <div className="flex items-center gap-1 ml-2 shrink-0">
              {selectedOption && !multiple && (
                <button
                  type="button"
                  onClick={clearSelection}
                  className="p-0.5 rounded hover:bg-gray-200 hover:text-red-900 dark:hover:bg-gray-300 transition-colors"
                  aria-label="Clear selection"
                  title="Clear selection"
                >
                  <X className="h-4 w-4 opacity-50 hover:opacity-100" />
                </button>
              )}
              <ChevronsUpDown className="h-4 w-4 opacity-50" />
            </div>
          </Button>
        </PopoverTrigger>

        {/* SELECTED CHIPS (OUTSIDE BOX) */}
        {multiple && selectedValues.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {selectedValues.map((val) => {
              const opt = internalOptions.find((o) => o.value === val);
              return (
                <span
                  key={val}
                  className="inline-flex items-center gap-2 px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-sm hover:tex-white"
                >
                  <span className="max-w-[300px] truncate">
                    {opt ? opt.label : val}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => removeChip(val, e)}
                    className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              );
            })}
          </div>
        )}

        {/* DROPDOWN CONTENT */}
        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] p-0 z-[100]"
          align="start"
        >
          <Command>
            {/* SEARCH + ADD BUTTON */}
            <div className="flex items-center px-2 py-2 border-b border-gray-200 dark:border-b-gray-700">
              <input
                className="
  flex-1 bg-transparent h-8 text-sm
  outline-none border-none 
  focus:outline-none focus:border-transparent 
  active:outline-none active:border-transparent pl-2
"
                placeholder={searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && canAddCustomValue) {
                    e.preventDefault();
                    addCustomValue();
                  }
                }}
              />

              {canAdd && (
                <button
                  onClick={addNewOption}
                  className="ml-2 p-1 rounded text-white bg-blue-600 dark:text-white"
                  title="Add option"
                >
                  <Plus className="h-4 w-4" />
                </button>
              )}

              {canAddCustomValue && (
                <button
                  onClick={addCustomValue}
                  className="ml-2 p-1 rounded text-white bg-green-600 dark:text-white hover:bg-green-700"
                  title="Add custom value"
                >
                  <Plus className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* OPTIONS */}
            <CommandList>
              <CommandEmpty>{emptyMessage}</CommandEmpty>

              <CommandGroup>
                {filteredOptions.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.search || option.label}
                    onSelect={() => handleSelect(option.value)}
                    className="
    [&[data-selected=true]]:bg-purple-600
    [&[data-selected=true]]:text-white
    [&[data-highlighted=true]]:bg-purple-600
    [&[data-highlighted=true]]:text-white

    [&[data-selected=true]_span]:text-white
    [&[data-highlighted=true]_span]:text-white
    hover:text-white
  "
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        isSelected(option) ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <div className="flex flex-start justify-between w-full">
                      <div className="flex items-start text-left w-full ">
                        {option.display ?? option.label}
                      </div>

                      {multiple && isSelected(option) && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelect(option.value);
                          }}
                          className="ml-2 p-1 items-start text-start rounded hover:bg-gray-100  dark:hover:bg-gray-800"
                          aria-label={`Remove ${option.label}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
