import { useMemo } from "react";
import { UseTableDataProps, UseTableDataReturn } from "../types";

// Performance optimization: Create search regex outside of filter for better performance
const createSearchRegex = (searchTerm: string) => {
  try {
    return new RegExp(searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  } catch {
    return new RegExp(searchTerm, "i");
  }
};

export const useTableData = ({
  data,
  columns,
  searchTerm,
  sortConfig,
  filters,
  currentPage,
  itemsPerPage,
}: UseTableDataProps): UseTableDataReturn => {
  return useMemo(() => {
    // Early return for empty data
    if (!data || data.length === 0) {
      return {
        processedData: [],
        totalItems: 0,
        totalPages: 0,
        startIndex: 0,
        endIndex: 0,
      };
    }

    let processedData = data; // Don't spread for large arrays

    // Apply search filter with optimized regex
    if (searchTerm && searchTerm.trim()) {
      const searchRegex = createSearchRegex(searchTerm.trim());
      const searchableColumns = columns.filter(
        (col) => col.searchable !== false
      );

      // Helper to recursively collect primitive values from a row (handles nested objects/arrays)
      const collectPrimitiveValues = (obj: any, out: string[] = []) => {
        if (obj === null || obj === undefined) return out;
        if (
          typeof obj === "string" ||
          typeof obj === "number" ||
          typeof obj === "boolean"
        ) {
          out.push(String(obj));
          return out;
        }
        if (Array.isArray(obj)) {
          for (const item of obj) collectPrimitiveValues(item, out);
          return out;
        }
        if (typeof obj === "object") {
          for (const val of Object.values(obj))
            collectPrimitiveValues(val, out);
        }
        return out;
      };

      processedData = processedData.filter((row) => {
        // 1) Try matching against declared searchable columns first (fast path)
        for (const col of searchableColumns) {
          let value = row[col.key];

          // If value is undefined, try common alternative key formats (snake_case)
          if (value === undefined && typeof col.key === "string") {
            const snake = col.key.replace(/([A-Z])/g, "_$1").toLowerCase();
            value = row[snake];
          }

          if (value !== null && value !== undefined) {
            if (searchRegex.test(String(value))) return true;
          }
        }

        const allValues = collectPrimitiveValues(row);
        for (const v of allValues) {
          if (searchRegex.test(v)) return true;
        }

        return false;
      });
    }

    // Apply filters with optimized performance
    const filterEntries = Object.entries(filters);
    if (filterEntries.length > 0) {
      processedData = processedData.filter((row) => {
        for (const [key, value] of filterEntries) {
          if (value !== null && value !== undefined && value !== "") {
            const rowValue = row[key];

            if (typeof value === "object" && value.from && value.to) {
              // Date range filter - optimized
              const rowDate = new Date(rowValue);
              const fromDate = new Date(value.from);
              const toDate = new Date(value.to);
              if (!(rowDate >= fromDate && rowDate <= toDate)) {
                return false;
              }
            } else if (Array.isArray(value)) {
              // Multi-select filter - using Set for O(1) lookup for large arrays
              const valueSet = new Set(value);
              if (!valueSet.has(rowValue)) {
                return false;
              }
            } else {
              // Single value filter - optimized string comparison
              const rowStr = String(rowValue).toLowerCase();
              const filterStr = String(value).toLowerCase();
              if (!rowStr.includes(filterStr)) {
                return false;
              }
            }
          }
        }
        return true;
      });
    }

    // Apply sorting with performance optimization
    if (sortConfig && processedData.length > 0) {
      const { key, direction } = sortConfig;
      const multiplier = direction === "desc" ? -1 : 1;

      // Check data type of first valid value for optimization
      const firstValue = processedData.find(
        (row) => row[key] !== null && row[key] !== undefined
      )?.[key];
      const isNumeric = typeof firstValue === "number";
      const isDate = firstValue instanceof Date;

      processedData.sort((a, b) => {
        const aValue = a[key];
        const bValue = b[key];

        // Handle null/undefined values
        if (aValue === bValue) return 0;
        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;

        let comparison = 0;

        if (
          isNumeric &&
          typeof aValue === "number" &&
          typeof bValue === "number"
        ) {
          comparison = aValue - bValue;
        } else if (isDate && aValue instanceof Date && bValue instanceof Date) {
          comparison = aValue.getTime() - bValue.getTime();
        } else {
          comparison = String(aValue).localeCompare(String(bValue));
        }

        return comparison * multiplier;
      });
    }

    // Calculate pagination
    const totalItems = processedData.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
    const paginatedData = processedData.slice(startIndex, endIndex);

    return {
      processedData: paginatedData,
      totalItems,
      totalPages,
      startIndex,
      endIndex,
    };
  }, [
    data,
    columns,
    searchTerm,
    sortConfig,
    filters,
    currentPage,
    itemsPerPage,
  ]);
};
