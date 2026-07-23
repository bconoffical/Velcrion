import React from 'react';
import { X, Filter, Check } from 'lucide-react';

interface Props {
  selectedVersion: string;
  onVersionChange: (ver: string) => void;
  twoPlayerOnly: boolean;
  onTwoPlayerToggle: (val: boolean) => void;
  onClose: () => void;
  onApply: () => void;
}

export const FilterModal: React.FC<Props> = ({
  selectedVersion,
  onVersionChange,
  twoPlayerOnly,
  onTwoPlayerToggle,
  onClose,
  onApply,
}) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Filter size={22} style={{ color: '#8b5cf6' }} />
            <span className="modal-title">Filter Levels</span>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Geometry Dash Version</label>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
              {['all', '2.1', '2.2'].map((ver) => (
                <button
                  key={ver}
                  type="button"
                  className={`sort-pill ${selectedVersion === ver ? 'active' : ''}`}
                  onClick={() => onVersionChange(ver)}
                  style={{ textTransform: 'capitalize' }}
                >
                  {ver === 'all' ? 'All Versions' : `Version ${ver}`}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '0.75rem' }}>
            <label className="form-label">Player Mode</label>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontSize: '0.9rem',
                color: '#e2e8f0',
                cursor: 'pointer',
                marginTop: '0.25rem',
              }}
            >
              <input
                type="checkbox"
                checked={twoPlayerOnly}
                onChange={(e) => onTwoPlayerToggle(e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: '#6366f1' }}
              />
              <span>2 Player Levels Only</span>
            </label>
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              onApply();
              onClose();
            }}
            style={{ justifyContent: 'center', marginTop: '1rem' }}
          >
            <Check size={16} />
            <span>Apply Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
};
