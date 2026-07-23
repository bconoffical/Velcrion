import React from 'react';
import { X, Layers, Flame, Award, Shield } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export const TiersModal: React.FC<Props> = ({ onClose }) => {
  const tiers = [
    { title: 'Top 10 List (Extreme Tier)', range: 'Ranks #1 - #10', pts: '2500.00 - 2480.00 pts', icon: Flame, color: '#ef4444' },
    { title: 'Main List (Insane Tier)', range: 'Ranks #11 - #75', pts: '2479.00 - 1500.00 pts', icon: Award, color: '#8b5cf6' },
    { title: 'Extended List (Hard Tier)', range: 'Ranks #76 - #150', pts: '1499.00 - 500.00 pts', icon: Layers, color: '#f59e0b' },
    { title: 'Legacy List', range: 'Ranks #151+', pts: '100.00 - 10.00 pts', icon: Shield, color: '#3b82f6' },
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Layers size={22} style={{ color: '#8b5cf6' }} />
            <span className="modal-title">List Difficulty Tiers</span>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ fontSize: '0.9rem', color: '#9ca3af' }}>
            Levels on the list are categorized into 4 main difficulty tiers based on physics requirement, CPS density, and frame perfect precision.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {tiers.map((tier, idx) => {
              const IconComp = tier.icon;
              return (
                <div
                  key={idx}
                  style={{
                    background: 'var(--bg-input)',
                    border: '1px solid var(--border-subtle)',
                    padding: '1rem',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div
                      style={{
                        background: `${tier.color}20`,
                        color: tier.color,
                        padding: '0.6rem',
                        borderRadius: '10px',
                        display: 'flex',
                      }}
                    >
                      <IconComp size={20} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>{tier.title}</div>
                      <div style={{ fontSize: '0.82rem', color: '#9ca3af' }}>{tier.range}</div>
                    </div>
                  </div>
                  <div style={{ fontWeight: 700, color: '#34d399', fontSize: '0.9rem' }}>
                    {tier.pts}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
