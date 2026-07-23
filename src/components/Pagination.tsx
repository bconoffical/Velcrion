import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  viewAll: boolean;
  onToggleViewAll: () => void;
}

export const Pagination: React.FC<Props> = ({
  totalCount,
  currentPage,
  pageSize,
  onPageChange,
  viewAll,
  onToggleViewAll,
}) => {
  const startCount = viewAll ? 1 : (currentPage - 1) * pageSize + 1;
  const endCount = viewAll ? totalCount : Math.min(currentPage * pageSize, totalCount);

  return (
    <div className="pagination-bar">
      <div className="pagination-text">
        Showing {totalCount > 0 ? `${startCount} - ${endCount}` : 0} of {totalCount} levels
      </div>

      <div className="pagination-controls">
        <button className="tiers-btn" onClick={onToggleViewAll}>
          {viewAll ? 'Show Pages' : 'View All'}
        </button>

        {!viewAll && (
          <>
            <button
              className="page-btn"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
            >
              <ChevronLeft size={16} />
            </button>

            <button
              className={`page-btn ${currentPage === 1 ? 'active' : ''}`}
              onClick={() => onPageChange(1)}
            >
              1
            </button>

            {currentPage > 3 && <span style={{ color: '#9ca3af' }}>...</span>}

            {currentPage > 1 && currentPage < 20 && (
              <button className="page-btn active">{currentPage}</button>
            )}

            <span style={{ color: '#9ca3af' }}>...</span>

            <button
              className={`page-btn ${currentPage === 20 ? 'active' : ''}`}
              onClick={() => onPageChange(20)}
            >
              20
            </button>

            <button
              className="page-btn"
              onClick={() => onPageChange(currentPage + 1)}
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};
