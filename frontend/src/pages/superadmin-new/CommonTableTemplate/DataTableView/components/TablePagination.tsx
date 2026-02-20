import React,{useEffect} from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../../../../ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../../ui/select';

interface TablePaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  startIndex: number;
  endIndex: number;
  pageSizeOptions: number[];
  onPageChange: (page: number, pageSize: number) => void;
}

const TablePagination: React.FC<TablePaginationProps> = ({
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
  // 🧠 Load saved page size from localStorage on first render
  const savedPageSize = localStorage.getItem("tablePageSize");
  if (savedPageSize) {
    onPageChange(1, parseInt(savedPageSize));
  }
}, []);

const handlePageSizeChange = (newSize: string) => {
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
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-gray-700 dark:text-gray-300">
        {/* Pagination Info */}
        <div className=" sm:block">
          Showing{" "}
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            {startIndex + 1}
          </span>{" "}
          to{" "}
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            {endIndex}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            {totalItems}
          </span>{" "}
          results
        </div>

        {/* Pagination Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Previous */}
          <Button
            variant="outline"
            size="sm"
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            // className="border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4 sm:mr-1" />
            <span className="hidden">Previous</span>
          </Button>

          {/* Page Numbers */}
          <div className="flex items-center gap-1">
            {generatePageNumbers().map((page, index) =>
              page === "..." ? (
                <span
                  key={index}
                  className="px-2 sm:px-3 py-2 text-gray-400 dark:text-gray-500"
                >
                  ...
                </span>
              ) : (
                <Button
                  key={index}
                  variant={page === currentPage ? "default" : "outline"}
                  size="sm"
                  onClick={() => onPageChange(page as number, pageSize)}
                  className={`min-w-[2rem] sm:min-w-[2.5rem] h-8 sm:h-10 px-2 sm:px-3 font-medium transition-all duration-200
                    ${
                      page === currentPage
                        ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
                        : "border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                >
                  {page}
                </Button>
              )
            )}
          </div>

          {/* Next */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            // className="border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="hidden">Next</span>
            <ChevronRight className="h-4 w-4 sm:ml-1" />
          </Button>
        </div>

        {/* Page Size Selector */}
        <div className="flex items-center gap-2">
          <span className=" sm:inline text-gray-700 dark:text-gray-300">
            Show
          </span>
          <Select value={pageSize.toString()} onValueChange={handlePageSizeChange}>
            <SelectTrigger className="w-16 sm:w-20 h-8 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900 hover:border-gray-400 dark:hover:border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-lg">
              {[5,10,25,50,100,250,500,1000].map((size) => (
                <SelectItem
                  key={size}
                  value={size.toString()}
                  className="text-white-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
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
