import { useMemo } from 'react';

export const useTableData = ({
  data = [],
  columns,
  searchTerm,
  sortConfig,
  filters,
  currentPage,
  itemsPerPage,
}) => {
  return useMemo(() => {
    let processedData = [...data];

    // 1. Search
    if (searchTerm) {
      const lowerSearchTerm = searchTerm.toLowerCase();
      processedData = processedData.filter((row) => {
        return columns.some((column) => {
          const value = row[column.key];
          if (value === null || value === undefined) return false;
          return String(value).toLowerCase().includes(lowerSearchTerm);
        });
      });
    }

    // 2. Filter
    if (filters && Object.keys(filters).length > 0) {
      processedData = processedData.filter((row) => {
        return Object.entries(filters).every(([key, value]) => {
          if (!value) return true;
          const rowValue = row[key];
          return String(rowValue) === String(value);
        });
      });
    }

    // 3. Sort
    if (sortConfig && sortConfig.key) {
      processedData.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue === bValue) return 0;
        
        const direction = sortConfig.direction === 'asc' ? 1 : -1;
        
        return aValue > bValue ? direction : -direction;
      });
    }

    // 4. Pagination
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
  }, [data, columns, searchTerm, sortConfig, filters, currentPage, itemsPerPage]);
};
