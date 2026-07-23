import React, { useState } from 'react';
import { Eye, ChevronDown, ChevronUp, Copy, Check, ExternalLink, Send } from 'lucide-react';
import { Level } from '../types';

interface Props {
  level: Level;
  onSubmitRecord: (level: Level) => void;
  onCopySuccess: () => void;
}

export const LevelCard: React.FC<Props> = ({ level, onSubmitRecord, onCopySuccess }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  // Parse JSON tags safely
  let tagList: string[] = [];
  try {
    tagList = JSON.parse(level.tags);
  } catch {
    tagList = level.tags ? level.tags.split(',').map(s => s.trim()) : [];
  }

  const handleCopyID = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(level.levelIdStr);
    setCopied(true);
    onCopySuccess();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="level-card">
      {level.hasRedEye && (
        <div className="red-eye-badge" title="Under Review / Spotlight">
          <Eye size={15} />
        </div>
      )}

      <div
        className="card-main-content"
        style={{ backgroundImage: `url(${level.thumbnailUrl})` }}
      >
        <div className="card-banner-overlay" />

        <div className="card-content-inner">
          <div className="card-left-section">
            <div className="card-thumbnail-box">
              <img
                src={level.thumbnailUrl}
                alt={level.title}
                className="card-thumbnail-img"
              />
            </div>

            <div className="card-title-info">
              <div className="card-title-header">
                <span className="rank-number">#{level.rank}</span>
                <span className="level-title">{level.title}</span>
                {level.wrHolder && (
                  <span className="wr-badge">
                    WR: {level.wrPercentage} — {level.wrHolder}
                  </span>
                )}
              </div>

              <div className="level-creators">
                by <span>{level.creators}</span>
              </div>

              <div className="tags-row">
                {tagList.map((tag, idx) => {
                  const isGold = tag.toLowerCase().includes('alignments') || tag.toLowerCase().includes('cps');
                  return (
                    <span
                      key={idx}
                      className={`tag-pill ${isGold ? 'gold' : 'purple'}`}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="card-right-section">
            <div className="fps-metric">{level.fpsTpsText}</div>
            <div className="duration-metric">{level.duration}</div>
            <div className="points-metric">{level.points}</div>

            <button
              className="details-toggle-btn"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <span>{isExpanded ? 'Hide details' : 'Show details'}</span>
              {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="expanded-drawer">
          <div className="drawer-grid">
            <div className="video-container">
              <iframe
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
                title={`${level.title} Gameplay`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="drawer-info-col">
              <div className="info-block">
                <div className="info-label">Level ID</div>
                <div className="info-val">
                  <span>{level.levelIdStr}</span>
                  <button className="copy-id-btn" onClick={handleCopyID}>
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? 'Copied' : 'Copy ID'}</span>
                  </button>
                </div>
              </div>

              <div className="info-block">
                <div className="info-label">Description & Physics</div>
                <div className="info-val">
                  <p style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>
                    {level.description || 'No description provided.'}
                  </p>
                </div>
              </div>

              <div className="action-row">
                <button
                  className="btn-primary"
                  onClick={() => onSubmitRecord(level)}
                >
                  <Send size={14} />
                  <span>Submit Record</span>
                </button>
                {level.videoUrl && (
                  <a
                    href={level.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="tiers-btn"
                    style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                  >
                    <ExternalLink size={14} />
                    <span>Watch Full Proof</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
