import React from 'react';
import { Search, Filter, RefreshCw, LayoutGrid, List } from 'lucide-react';

interface Props {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeSort: string;
  onSortChange: (sortKey: string) => void;
  viewMode: 'list' | 'grid';
  onViewModeChange: (mode: 'list' | 'grid') => void;
  onOpenFilters: () => void;
  onReset: () => void;
}

export const Toolbar: React.FC<Props> = ({
  searchQuery,
  onSearchChange,
  activeSort,
  onSortChange,
  viewMode,
  onViewModeChange,
  onOpenFilters,
  onReset,
}) => {
  const sortOptions = [
    { key: 'rank', label: 'Rank ↓' },
    { key: 'fps', label: 'FPS' },
    { key: 'length', label: 'Length' },
    { key: 'levelId', label: 'Level ID' },
    { key: 'records', label: 'Records' },
    { key: 'random', label: 'Random' },
    { key: 'creationDate', label: 'Creation Date' },
  ];

  return (
    <div className="toolbar-container">
      <div className="search-wrapper">
        <Search className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="sort-pills-group">
        {sortOptions.map((opt) => (
          <button
            key={opt.key}
            className={`sort-pill ${activeSort === opt.key ? 'active' : ''}`}
            onClick={() => onSortChange(opt.key)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="view-mode-group">
        <span>View:</span>
        <button
          className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
          onClick={() => onViewModeChange('grid')}
          title="Grid View"
        >
          <LayoutGrid size={15} />
        </button>
        <button
          className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
          onClick={() => onViewModeChange('list')}
          title="List View"
        >
          <List size={15} />
        </button>
      </div>

      <button className="icon-btn" onClick={onOpenFilters}>
        <Filter size={15} />
        <span>Filters</span>
      </button>

      <button className="icon-btn" onClick={onReset} title="Reset Controls">
        <RefreshCw size={15} />
      </button>
    </div>
  );
};
