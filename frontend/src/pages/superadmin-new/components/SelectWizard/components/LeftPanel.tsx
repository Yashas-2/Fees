/* LeftPanel.tsx (Popover + Combobox based filters, full implementation) */
import React, { useMemo, useState } from "react";
import { Button } from "../../../../ui/button";
import { Input } from "../../../../ui/input";
import { Badge } from "../../../../ui/badge";
import { Checkbox } from "../../../../ui/checkbox";
import { Card, CardContent } from "../../../../ui/card";
import {
  Search,
  Filter,
  Plus,
  Check,
  RefreshCw,
  Database,
  Clock,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "../../../../ui/dropdown-menu";
import { TableView } from "../../../CommonTableTemplate/DataViews";
import { TableColumn, TableAction } from "../../../CommonTableTemplate/DataTableView/types";
import { DisplayConfiguration, FeatureConfiguration } from "../types";



/* ---- NEW imports for popover & combobox (you said Option A) ---- */
import { Popover, PopoverTrigger, PopoverContent } from "../../../../ui/popover";
import { Combobox } from "@/components/ui/combobox";

export interface TableFilter {
  key?: string;
  label?: string;
  type?: "select" | "multiselect" | "date" | "daterange" | "number";
  options?: Array<{ label: string; value: any }>;
  placeholder?: string;
}

interface LeftPanelProps<T = any> {
  availableItems: T[];
  selectedItems: T[];
  displayConfig: DisplayConfiguration<T>;
  viewMode: "table" | "card";
  searchTerm: string;
  loading: boolean;
  features?: any[];
  bulkSelected: T[];
  onItemSelect: (item: T) => void;
  onItemDeselect: (item: T) => void;
  onSearch: (term: string) => void;
  onViewModeChange: (mode: "table" | "card") => void;
  onBulkSelect: (items: T[]) => void;
  onBulkSelectionChange: (items: T[]) => void;
  onRefresh: () => void;
  filterColumns?: TableFilter[];
}

const LeftPanel = <T extends Record<string, any>>({
  availableItems = [],
  selectedItems = [],
  displayConfig,
  viewMode,
  searchTerm,
  loading,
  features = [],
  bulkSelected = [],
  onItemSelect,
  onItemDeselect,
  onSearch,
  onViewModeChange,
  onBulkSelect,
  onBulkSelectionChange,
  onRefresh,
  filterColumns = [],
  
}: LeftPanelProps<T>) => {
  // legacy/other states (kept for compatibility)
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [sortField, setSortField] = useState<string>("");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");


  // 4) Sorting (default created_at DESC)



  // ---- Popover filter states ----
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});

  // helpers: selection checks
  const isSelected = (item: T): boolean =>
    selectedItems.some(
      (selected) => selected[displayConfig.itemKeyField] === item[displayConfig.itemKeyField]
    );

  const isBulkSelected = (item: T): boolean =>
    bulkSelected.some(
      (bulkItem) => bulkItem[displayConfig.itemKeyField] === item[displayConfig.itemKeyField]
    );

  // Count active filters for badge
  const activeFilterCount = Object.values(activeFilters).filter((v) => {
    if (v === undefined || v === null) return false;
    if (v === "__all__") return false;
    if (typeof v === "object" && Object.keys(v).length === 0) return false;
    if (v === "") return false;
    return true;
  }).length;

  // Build dynamicFilters: prefer provided filterColumns, else auto-generate
  const dynamicFilters: TableFilter[] = useMemo(() => {
    if (filterColumns && filterColumns.length > 0) {
      // clone to avoid accidental mutation
      return filterColumns.map((f) => {
  const newFilter = { ...f };

  // Auto-generate options if missing
  if (f.type === "select" && (!f.options || f.options.length === 0)) {
    const uniqueValues = Array.from(
      new Set(
        availableItems
          .map((item) => item[f.key!])
          .filter((v) => v !== undefined && v !== null && v !== "")
      )
    );

    newFilter.options = uniqueValues.map((v) => ({
      label: String(v),
      value: String(v),
    }));
  }

  return newFilter;
});

    }

    // Auto-generate from first item keys (only when items exist)
    if (!availableItems || availableItems.length === 0) return [];

    const sample = availableItems[0];
    const keys = Object.keys(sample);

    // guess types & options
    return keys.map((k) => {
      // gather unique values for potential select options (limit to small set)
      const uniqueValues = Array.from(
        new Set(
          availableItems
            .map((it) => it[k])
            .filter((v) => v !== undefined && v !== null && v !== "")
            .slice(0, 500) // cap to avoid perf issues
        )
      ).slice(0, 30); // only 30 options max

      // choose type heuristics
      const nameLower = String(k).toLowerCase();
      if (nameLower.includes("date") || nameLower.includes("joined") || nameLower.includes("created")) {
        return { key: k, label: k.replace(/_/g, " "), type: "date" } as TableFilter;
      }
      if (uniqueValues.length > 0 && uniqueValues.length <= 30 && uniqueValues.every((v) => typeof v === "string")) {
        // treat as select
        return {
          key: k,
          label: k.replace(/_/g, " "),
          type: "select",
          options: uniqueValues.map((v) => ({ label: String(v), value: String(v) })),
        } as TableFilter;
      }
      // default to text/select fallback
      return { key: k, label: k.replace(/_/g, " "), type: "select", options: [] } as TableFilter;
    });
  }, [filterColumns, availableItems]);

  // Handler: change single filter
  const handleFilterChange = (key: string, value: any) => {
    setActiveFilters((prev) => {
      const next = { ...prev };
      // treat "__all__", "", null, undefined as clear
      const isEmpty =
        value === undefined || value === null || value === "" || value === "__all__" || (typeof value === "object" && Object.keys(value).length === 0);
      if (isEmpty) {
        delete next[key];
      } else {
        next[key] = value;
      }
      return next;
    });
  };

  const clearAllFilters = () => {
    setActiveFilters({});
  };

  // Utility: treat empty values as no-filter
  const isEmptyFilterValue = (v: any) =>
    v === undefined || v === null || v === "" || v === "__all__" || (typeof v === "object" && Object.keys(v).length === 0);

  function parseCustomDate(dateStr: string) {
  if (!dateStr) return null;

  const months: Record<string, number> = {
    Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
    Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11
  };

  // Example: "13 Nov 2025, 12:11 PM"
  const regex = /(\d{1,2}) (\w{3}) (\d{4}), (\d{1,2}):(\d{2}) (AM|PM)/;
  const match = dateStr.match(regex);
  if (!match) return null;

  let [_, day, mon, year, hour, min, ampm] = match;
  let h = parseInt(hour, 10);

  if (ampm === "PM" && h !== 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;

  return new Date(
    Number(year),
    months[mon],
    Number(day),
    h,
    Number(min)
  ).getTime();
}


  
  // =================== FILTERED + SORTED DATA ===================
  const processedItems = useMemo(() => {
    if (!availableItems || !Array.isArray(availableItems)) return [];

    let items = [...availableItems];


    

    // 1) Search
    if (searchTerm && displayConfig?.searchFields) {
      const q = searchTerm.toLowerCase();
      items = items.filter((it) =>
        displayConfig.searchFields.some((f) => String(it[f] || "").toLowerCase().includes(q))
      );
    }

    // 2) Apply Popover activeFilters
    if (Object.keys(activeFilters).length > 0) {
      items = items.filter((it) => {
        return Object.entries(activeFilters).every(([key, val]) => {
          if (isEmptyFilterValue(val)) return true;
          const colDef = dynamicFilters.find((d) => d.key === key);
          const type = (colDef?.type || typeof it[key]) as string;
          const itemValue = it[key];

          try {
            if (type === "select") {
              // val may be "__all__" or specific value
              if (val === "__all__" || val === "") return true;
              // direct equality is used for selects
              return String(itemValue) === String(val);
            }

            if (type === "multiselect") {
              if (!val || (Array.isArray(val) && val.length === 0)) return true;
              if (Array.isArray(val)) return val.includes(itemValue);
              return String(itemValue) === String(val);
            }

            if (type === "number") {
              const numItem = Number(itemValue);
              if (typeof val === "object" && (val.from || val.to)) {
                if (val.from && Number(val.from) > numItem) return false;
                if (val.to && Number(val.to) < numItem) return false;
                return true;
              }
              return !Number.isNaN(Number(val)) ? numItem === Number(val) : true;
            }

            if (type === "date") {
              if (!val) return true;
              const itemDate = new Date(itemValue).toISOString().slice(0, 10);
              const filterDate = new Date(val).toISOString().slice(0, 10);
              return itemDate === filterDate;
            }

            if (type === "daterange") {
              if (!val || (!val.from && !val.to)) return true;
              const itemTime = new Date(itemValue).getTime();
              if (val.from && new Date(val.from).getTime() > itemTime) return false;
              if (val.to && new Date(val.to).getTime() < itemTime) return false;
              return true;
            }

            // default: string contains
            return String(itemValue || "").toLowerCase().includes(String(val).toLowerCase());
          } catch (e) {
            return true; // don't accidentally drop on error
          }
        });
      });
    }

    // 3) legacy filters (if still used)
    if (filters && Object.keys(filters).length) {
      Object.entries(filters).forEach(([field, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          items = items.filter((item) => {
            const itemValue = item[field];
            if (Array.isArray(value)) return value.includes(itemValue);
            return String(itemValue).toLowerCase().includes(String(value).toLowerCase());
          });
        }
      });
    }

    // 4) Sorting
    // 4) Sorting
const effectiveSortField = sortField || (items[0] && "created_at" in items[0] ? "created_at" : "");
if (effectiveSortField) {
  const sf = effectiveSortField;
  items.sort((a, b) => {
    const aValue = a[sf];
    const bValue = b[sf];

    if (aValue === undefined && bValue === undefined) return 0;
    if (aValue === undefined) return sortDirection === "asc" ? -1 : 1;
    if (bValue === undefined) return sortDirection === "asc" ? 1 : -1;

    const dateLike = /date|time|created|updated/i.test(sf);
    if (dateLike && typeof aValue === "string" && typeof bValue === "string") {
const da = parseCustomDate(aValue);
const db = parseCustomDate(bValue);
      if (!isNaN(da) && !isNaN(db)) {
        return sortDirection === "asc" ? da - db : db - da;
      }
    }

    if (typeof aValue === "string" && typeof bValue === "string") {
      const cmp = aValue.localeCompare(bValue);
      return sortDirection === "asc" ? cmp : -cmp;
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      const diff = aValue - bValue;
      return sortDirection === "asc" ? diff : -diff;
    }

    try {
      const cmp = String(aValue).localeCompare(String(bValue));
      return sortDirection === "asc" ? cmp : -cmp;
    } catch {
      return 0;
    }
  });
}


    return items;
  }, [availableItems, searchTerm, activeFilters, filters, sortField, sortDirection, displayConfig, dynamicFilters]);

  // ---------------- BULK toggle ----------------
  const handleBulkToggle = (item: T) => {
    const isCurrently = isBulkSelected(item);
    if (isCurrently) {
      const newSel = bulkSelected.filter((b) => b[displayConfig.itemKeyField] !== item[displayConfig.itemKeyField]);
      onBulkSelectionChange(newSel);
    } else {
      onBulkSelectionChange([...bulkSelected, item]);
    }
  };

  // ---------------- CARD RENDERER ----------------
  const renderItemCard = (item: T, index: number) => {
    const isItemSelected = isSelected(item);
    const isItemBulkSelected = isBulkSelected(item);

    if (displayConfig.cardRenderer) {
      return (
        <div key={item[displayConfig.itemKeyField]} className="relative">
          {features?.[0]?.bulkOperations && (
            <div className="absolute top-2 left-2 z-10">
              <Checkbox checked={isItemBulkSelected} onCheckedChange={() => handleBulkToggle(item)} />
            </div>
          )}
          {displayConfig.cardRenderer(item, isItemSelected)}
        </div>
      );
    }

    return (
      <Card key={item[displayConfig.itemKeyField]} className={`transition-all duration-200 relative group ${isItemSelected ? "" : "hover:border-blue-300"}`}>
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div className="pr-4 flex-1">
              {displayConfig.displayFields?.[0] && (
                <p title={item[displayConfig.displayFields[0].key]} className="text-md font-medium text-black-900 dark:text-white line-clamp-2 mb-2">
                  {item[displayConfig.displayFields[0].key]}
                </p>
              )}
              {displayConfig.displayFields?.[1] && (
                <div className="text-sm text-black-600 dark:text-black-300">
                  {item[displayConfig.displayFields[1].key]}
                </div>
              )}
            </div>

            <Button
              size="sm"
              onClick={() => onItemSelect(item)}
              disabled={isItemSelected}
              className={`h-8 w-8 p-0 rounded-full shadow-lg transition-all duration-200 ${isItemSelected ? "bg-green-500 hover:bg-green-600 cursor-default" : "bg-blue-600 hover:bg-blue-700 hover:scale-110 active:scale-95"}`}
              title={isItemSelected ? "Already added" : "Click to add"}
            >
              {isItemSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </Button>
          </div>

          <div className="pt-2 pr-12">
            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              {displayConfig?.chipFields?.map((field) => {
                const value = item[field];
                if (!value) return null;
                return (
                  <Badge key={field} variant="outline" className="bg-purple-100 text-purple-700 border-purple-300 text-xs font-medium">
                    {value}
                  </Badge>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              {displayConfig?.chipFields2?.map((field) => {
                const value = item[field];
                if (!value) return null;
                return (
                  <Badge key={field} variant="outline" className="bg-blue-100 text-blue-700 border-blue-300 text-xs font-medium">
                    {value}
                  </Badge>
                );
              })}
            </div>

            {displayConfig?.footerInfo?.length > 0 && (
              <div className="flex flex-wrap items-center justify-between text-xs text-black-600 dark:text-white mt-3 gap-3">
                {displayConfig.footerInfo.map((info, i) => {
                  const Icon = info.icon;
                  let value = item[info.field];
                  if (info.fieldType === "length" && Array.isArray(value)) value = value.length;
                  return (
                    <div key={i} className="flex items-center gap-1">
                      <Icon className="h-3 w-3 text-black-400" />
                      <span>{value} {info.label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  // ----------------- RENDER -----------------
  return (
    <div className="w-1/2 border flex flex-col">
      {/* Header */}
      <div className="p-4 border bg-white dark:bg-gray-900">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Database className="h-4 w-4" />
            <h3 className="text-lg font-medium">Total Items ({processedItems.length})</h3>
            {/* active filter chips */}
            
          </div>

          <div className="flex items-center gap-1">
            {features[0]?.search && (
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-black-400" />
                <Input placeholder="Search..." className="pl-10 w-48" value={searchTerm} onChange={(e) => onSearch(e.target.value)} />
              </div>
            )}
  <DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline" size="sm">
      <ArrowUpDown className="h-4 w-4" />
     
    </Button>
  </DropdownMenuTrigger>

  <DropdownMenuContent align="end" className="">
    <DropdownMenuItem
      onClick={() => {
        setSortField("created_at");
        setSortDirection("desc");
      }}
    >
      <ArrowUp className="h-4 w-4" />Newest First
    </DropdownMenuItem>

    <DropdownMenuItem
      onClick={() => {
        setSortField("created_at");
        setSortDirection("asc");
      }}
    >
     <ArrowDown className="h-4 w-4" />Oldest First
    </DropdownMenuItem>

    

    
  </DropdownMenuContent>
</DropdownMenu>


           

            {/* Filters Popover */}
            <div className=" relative">
              <Popover open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="relative flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <span className="hidden lg:inline">Filters</span>
                    {activeFilterCount > 0 && (
                      <Badge variant="destructive" className="text-xs px-2 rounded-full absolute -top-2 -right-2">
                        {activeFilterCount}
                      </Badge>
                    )}
                  </Button>
                </PopoverTrigger>

                <PopoverContent align="end" className="min-w-[280px] max-h-[calc(100vh-200px)] overflow-y-auto p-4 rounded-lg shadow-lg border bg-white dark:bg-gray-900">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">Filters</h4>
                    {activeFilterCount > 0 && (
                      <Button variant="destructive" size="sm" onClick={clearAllFilters} className="h-7 px-2">Clear</Button>
                    )}
                  </div>

                  <div className="space-y-4">
                    {dynamicFilters.map((filter) => (
                      <div key={filter.key} className="space-y-2">
                        <label className="text-sm font-medium">{filter.label}</label>

                        {filter.type === "select" && (
                          <Combobox
                            options={[{ label: `All ${filter.label}`, value: "__all__" }, ...(filter.options || [])]}
                            value={activeFilters[filter.key] ?? "__all__"}
                            onValueChange={(v) => handleFilterChange(filter.key!, v ?? "__all__")}
                            placeholder={`Select ${filter.label}`}
                          />
                        )}

                        {filter.type === "multiselect" && (
                          <Combobox
                            options={filter.options || []}
                            value={activeFilters[filter.key] ?? undefined}
                            onValueChange={(v) => handleFilterChange(filter.key!, v)}
                            placeholder={`Select ${filter.label}`}
                          />
                        )}

                        {filter.type === "daterange" && (
                          <div className="flex gap-2">
                            <Input
                              type="date"
                              value={activeFilters[filter.key]?.from || ""}
                              onChange={(e) => handleFilterChange(filter.key!, { ...(activeFilters[filter.key] || {}), from: e.target.value })}
                            />
                            <Input
                              type="date"
                              value={activeFilters[filter.key]?.to || ""}
                              onChange={(e) => handleFilterChange(filter.key!, { ...(activeFilters[filter.key] || {}), to: e.target.value })}
                            />
                          </div>
                        )}

                        {filter.type === "date" && (
                          <Input
                            type="date"
                            value={activeFilters[filter.key] || ""}
                            onChange={(e) => handleFilterChange(filter.key!, e.target.value)}
                          />
                        )}

                        {filter.type === "number" && (
                          <Input type="number" value={activeFilters[filter.key] || ""} onChange={(e) => handleFilterChange(filter.key!, e.target.value)} />
                        )}

                        {/* fallback default for missing type -> use combobox/text */}
                        {!filter.type && (
                          <Combobox
                            options={[{ label: `All ${filter.label}`, value: "__all__" }, ...(filter.options || [])]}
                            value={activeFilters[filter.key] ?? "__all__"}
                            onValueChange={(v) => handleFilterChange(filter.key!, v ?? "__all__")}
                            placeholder={`Select ${filter.label}`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-white dark:bg-gray-900">
        <div className="p-4">
          <div className="grid grid-cols-1 gap-3">
            {(processedItems || []).slice(0, 50).map((item, index) => renderItemCard(item, index))}

            {(!processedItems || processedItems.length === 0) && (
              <div className="text-center py-12 text-black-500">
                <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-medium mb-2">No items found</p>
                <p className="text-sm">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftPanel;
