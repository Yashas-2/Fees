import { useState, useCallback } from 'react';

export const useTablePagination = (initialPageSize: number = 10) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const handlePageChange = useCallback(
    (page: number, newPageSize?: number) => {
      setCurrentPage(page);
      if (newPageSize && newPageSize !== pageSize) {
        setPageSize(newPageSize);
        setCurrentPage(1); // Reset to first page when page size changes
      }
    },
    [pageSize],
  );

  const resetPagination = useCallback(() => {
    setCurrentPage(1);
  }, []);

  const goToFirstPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  const goToLastPage = useCallback((totalPages: number) => {
    setCurrentPage(totalPages);
  }, []);

  return {
    currentPage,
    pageSize,
    handlePageChange,
    resetPagination,
    goToFirstPage,
    goToLastPage,
    setCurrentPage,
    setPageSize,
  };
};
