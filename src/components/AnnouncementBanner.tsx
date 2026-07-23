import React from 'react';

interface Props {
  onOpenContest: () => void;
  onOpenTiers: () => void;
}

export const AnnouncementBanner: React.FC<Props> = ({ onOpenContest, onOpenTiers }) => {
  return (
    <div className="announcement-banner">
      <div className="announcement-content">
        We currently have a creator contest going on! <strong>"Modernity"</strong>: Utilize 2.2 features a lot! Deadline is December 31st, 2026.{' '}
        More details about the creator contest can be found{' '}
        <span className="announcement-highlight" onClick={onOpenContest}>
          &gt; here! &lt;
        </span>
      </div>
      <button className="tiers-btn" onClick={onOpenTiers}>
        Tiers
      </button>
    </div>
  );
};
