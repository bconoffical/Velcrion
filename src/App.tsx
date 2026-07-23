import React, { useState, useEffect } from 'react';
import { AnnouncementBanner } from './components/AnnouncementBanner';
import { Toolbar } from './components/Toolbar';
import { LevelCard } from './components/LevelCard';
import { Pagination } from './components/Pagination';
import { ContestModal } from './components/ContestModal';
import { TiersModal } from './components/TiersModal';
import { SubmitRecordModal } from './components/SubmitRecordModal';
import { FilterModal } from './components/FilterModal';
import { Level } from './types';

export const App: React.FC = () => {
  const [levels, setLevels] = useState<Level[]>([]);
  const [totalLevels, setTotalLevels] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSort, setActiveSort] = useState<string>('rank');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [selectedVersion, setSelectedVersion] = useState<string>('all');
  const [twoPlayerOnly, setTwoPlayerOnly] = useState<boolean>(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [viewAll, setViewAll] = useState<boolean>(false);
  const pageSize = 10;

  // Modals state
  const [showContestModal, setShowContestModal] = useState<boolean>(false);
  const [showTiersModal, setShowTiersModal] = useState<boolean>(false);
  const [showFilterModal, setShowFilterModal] = useState<boolean>(false);
  const [selectedLevelForRecord, setSelectedLevelForRecord] = useState<Level | null>(null);

  // Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const fetchLevels = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (activeSort) params.append('sort', activeSort);
      if (selectedVersion !== 'all') params.append('version', selectedVersion);
      if (twoPlayerOnly) params.append('twoPlayer', 'true');

      const res = await fetch(`/api/levels?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setLevels(data.levels || []);
        setTotalLevels(data.total || 0);
      }
    } catch (err) {
      console.error('Error fetching levels:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLevels();
  }, [searchQuery, activeSort, selectedVersion, twoPlayerOnly]);

  const handleReset = () => {
    setSearchQuery('');
    setActiveSort('rank');
    setSelectedVersion('all');
    setTwoPlayerOnly(false);
    setCurrentPage(1);
    setViewAll(false);
  };

  // Paginated list calculation
  const displayedLevels = viewAll
    ? levels
    : levels.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="app-container">
      {/* Top Contest Banner */}
      <AnnouncementBanner
        onOpenContest={() => setShowContestModal(true)}
        onOpenTiers={() => setShowTiersModal(true)}
      />

      {/* Toolbar Controls */}
      <Toolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeSort={activeSort}
        onSortChange={setActiveSort}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onOpenFilters={() => setShowFilterModal(true)}
        onReset={handleReset}
      />

      {/* Level List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#9ca3af', fontWeight: 600 }}>
          Loading Geometry Dash impossible list levels...
        </div>
      ) : displayedLevels.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#9ca3af', fontWeight: 600 }}>
          No levels match your search criteria.
        </div>
      ) : (
        <div className={`levels-grid ${viewMode === 'grid' ? 'grid-view' : ''}`}>
          {displayedLevels.map((lvl) => (
            <LevelCard
              key={lvl.id}
              level={lvl}
              onSubmitRecord={(l) => setSelectedLevelForRecord(l)}
              onCopySuccess={() => triggerToast(`Copied Level ID ${lvl.levelIdStr}!`)}
            />
          ))}
        </div>
      )}

      {/* Pagination Footer */}
      <Pagination
        totalCount={totalLevels}
        currentPage={currentPage}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        viewAll={viewAll}
        onToggleViewAll={() => setViewAll(!viewAll)}
      />

      {/* Modals */}
      {showContestModal && (
        <ContestModal
          onClose={() => setShowContestModal(false)}
          onSubmitSuccess={() => triggerToast('Contest entry submitted successfully!')}
        />
      )}

      {showTiersModal && (
        <TiersModal onClose={() => setShowTiersModal(false)} />
      )}

      {showFilterModal && (
        <FilterModal
          selectedVersion={selectedVersion}
          onVersionChange={setSelectedVersion}
          twoPlayerOnly={twoPlayerOnly}
          onTwoPlayerToggle={setTwoPlayerOnly}
          onClose={() => setShowFilterModal(false)}
          onApply={fetchLevels}
        />
      )}

      {selectedLevelForRecord && (
        <SubmitRecordModal
          level={selectedLevelForRecord}
          onClose={() => setSelectedLevelForRecord(null)}
          onSubmitSuccess={() => triggerToast('Record submitted for approval!')}
        />
      )}

      {/* Toast Notification */}
      {toastMessage && <div className="toast-container">{toastMessage}</div>}
    </div>
  );
};

export default App;
