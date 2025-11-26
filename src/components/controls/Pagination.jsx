import React, { useState, useEffect } from "react";

const Pagination = ({
  count = 0,
  page = 1,
  rowsPerPage = 25,
  onPageChange = () => {},
  onRowsPerPageChange = () => {},
}) => {
  const totalPages = Math.max(1, Math.ceil(count / rowsPerPage));
  const startRow = (page - 1) * rowsPerPage + 1;
  const endRow = Math.min(page * rowsPerPage, count);

  const handlePageClick = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      onPageChange(newPage);
    }
  };

  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages is less than or equal to max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);
      
      // Calculate start and end of middle pages
      let start = Math.max(2, page - 1);
      let end = Math.min(totalPages - 1, page + 1);
      
      // Adjust if we're at the beginning
      if (page <= 3) {
        end = 4;
      }
      
      // Adjust if we're at the end
      if (page >= totalPages - 2) {
        start = totalPages - 3;
      }
      
      // Add ellipsis after first page if needed
      if (start > 2) {
        pages.push('...');
      }
      
      // Add middle pages
      for (let i = start; i <= end; i++) {
        if (i > 1 && i < totalPages) {
          pages.push(i);
        }
      }
      
      // Add ellipsis before last page if needed
      if (end < totalPages - 1) {
        pages.push('...');
      }
      
      // Always show last page
      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const PaginationButtons = () => (
    <div className="flex space-x-1 justify-center mt-4 sm:mt-0">
      {/* First Page */}
      <button
        onClick={() => handlePageClick(1)}
        disabled={page === 1}
        className={`p-2 rounded-full ${
          page === 1
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
        } border border-gray-200 transition-colors duration-200`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M15.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 010 1.414zm-6 0a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 1.414L5.414 10l4.293 4.293a1 1 0 010 1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Previous Page */}
      <button
        onClick={() => handlePageClick(page - 1)}
        disabled={page === 1}
        className={`p-2 rounded-full ${
          page === 1
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
        } border border-gray-200 transition-colors duration-200`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Page Numbers */}
      {generatePageNumbers().map((pageNum, index) => (
        <button
          key={index}
          onClick={() => typeof pageNum === 'number' && handlePageClick(pageNum)}
          disabled={typeof pageNum !== 'number'}
          className={`h-9 w-9 flex items-center justify-center rounded-full ${
            page === pageNum
              ? "bg-indigo-100 text-indigo-600 border border-indigo-200"
              : typeof pageNum === 'number'
              ? "bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200"
              : "bg-transparent text-gray-400 border-transparent cursor-default"
          } transition-colors duration-200 text-sm font-medium`}
        >
          {pageNum}
        </button>
      ))}

      {/* Next Page */}
      <button
        onClick={() => handlePageClick(page + 1)}
        disabled={page >= totalPages}
        className={`p-2 rounded-full ${
          page >= totalPages
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
        } border border-gray-200 transition-colors duration-200`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Last Page */}
      <button
        onClick={() => handlePageClick(totalPages)}
        disabled={page >= totalPages}
        className={`p-2 rounded-full ${
          page >= totalPages
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
        } border border-gray-200 transition-colors duration-200`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  );

  return (
    <div className="bg-white/70">
      <div className="flex flex-col items-center">
        <PaginationButtons />
        {count > 0 && (
          <span className="text-sm text-(--text-gray) mt-2">
            Showing {startRow} to {endRow} of {count} entries
          </span>
        )}
      </div>
    </div>
  );
};

export default Pagination;