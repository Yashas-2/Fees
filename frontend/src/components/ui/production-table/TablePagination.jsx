import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../select';

const TablePagination = ({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  startIndex,
  endIndex,
  pageSizeOptions,
  onPageChange,
}) => {

  useEffect(() => {
    // Load saved page size from localStorage on first render
    const savedPageSize = localStorage.getItem("tablePageSize");
    if (savedPageSize) {
      onPageChange(1, parseInt(savedPageSize));
    }
  }, []);

  const handlePageSizeChange = (newSize) => {
    const parsedSize = parseInt(newSize) || 10; // fallback
    localStorage.setItem("tablePageSize", parsedSize.toString());
    onPageChange(1, parsedSize);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1, pageSize);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1, pageSize);
    }
  };

  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const halfVisible = Math.floor(maxVisiblePages / 2);
      let startPage = Math.max(1, currentPage - halfVisible);
      let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

      if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
      }

      if (startPage > 1) {
        pages.push(1);
        if (startPage > 2) {
          pages.push('...');
        }
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pages.push('...');
        }
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-b-lg px-4 py-3 transition-colors duration-300">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left: Showing X to Y of Z results */}
        <div className="text-sm text-gray-500 dark:text-gray-400 order-2 sm:order-1">
          Showing <span className="font-medium text-gray-900 dark:text-gray-100">{startIndex + 1}</span> to <span className="font-medium text-gray-900 dark:text-gray-100">{Math.min(endIndex, totalItems)}</span> of <span className="font-medium text-gray-900 dark:text-gray-100">{totalItems}</span> results
        </div>

        {/* Center: Pagination Controls */}
        <div className="flex items-center gap-1 order-1 sm:order-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className="h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {generatePageNumbers().map((page, index) => (
            <React.Fragment key={index}>
              {page === '...' ? (
                <span className="px-2 text-gray-400">...</span>
              ) : (
                <Button
                  variant={currentPage === page ? "default" : "ghost"}
                  size="sm"
                  onClick={() => onPageChange(page, pageSize)}
                  className={`h-8 w-8 ${
                    currentPage === page
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {page}
                </Button>
              )}
            </React.Fragment>
          ))}

          <Button
            variant="ghost"
            size="icon"
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Right: Show [Select] */}
        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 order-3">
          <span>Show</span>
          <Select
            value={pageSize.toString()}
            onValueChange={handlePageSizeChange}
          >
            <SelectTrigger className="h-8 w-[70px]">
              <SelectValue placeholder={pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={size.toString()}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

      </div>
    </div>
  );
};

export default TablePagination;
