import React, { useState } from 'react';
import { X, Send, Video } from 'lucide-react';
import { Level } from '../types';

interface Props {
  level: Level;
  onClose: () => void;
  onSubmitSuccess: () => void;
}

export const SubmitRecordModal: React.FC<Props> = ({ level, onClose, onSubmitSuccess }) => {
  const [player, setPlayer] = useState('');
  const [percentage, setPercentage] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [fpsTps, setFpsTps] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          levelId: level.id,
          player,
          percentage,
          videoUrl,
          fpsTps,
          notes,
        }),
      });
      onSubmitSuccess();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Video size={22} style={{ color: '#6366f1' }} />
            <span className="modal-title">Submit Record for #{level.rank} {level.title}</span>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="form-group">
              <label className="form-label">Player Name *</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g. Emethist"
                value={player}
                onChange={(e) => setPlayer(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Percentage Achieved *</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g. 100% or 0-0.7%"
                value={percentage}
                onChange={(e) => setPercentage(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Video Proof URL (YouTube / Twitch) *</label>
              <input
                type="url"
                required
                className="form-input"
                placeholder="https://www.youtube.com/watch?v=..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">FPS / TPS Used</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. 6000 FPS"
                value={fpsTps}
                onChange={(e) => setFpsTps(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Additional Notes / Proof Info</label>
              <textarea
                className="form-textarea"
                rows={3}
                placeholder="Raw video link, click counter, mod details..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={submitting}
              style={{ justifyContent: 'center', marginTop: '0.5rem' }}
            >
              <Send size={15} />
              <span>{submitting ? 'Submitting Record...' : 'Submit Record'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
