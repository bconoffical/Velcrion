import React, { useState } from 'react';
import { X, Trophy, Calendar, Sparkles, Send } from 'lucide-react';

interface Props {
  onClose: () => void;
  onSubmitSuccess: () => void;
}

export const ContestModal: React.FC<Props> = ({ onClose, onSubmitSuccess }) => {
  const [creatorName, setCreatorName] = useState('');
  const [levelName, setLevelName] = useState('');
  const [levelId, setLevelId] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/contest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ creatorName, levelName, levelIdStr: levelId, videoUrl, notes }),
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
            <Trophy className="text-amber-400" size={22} style={{ color: '#f59e0b' }} />
            <span className="modal-title">"Modernity" Creator Contest 2026</span>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1rem', borderRadius: '12px', fontSize: '0.9rem', color: '#e2e8f0' }}>
            <div style={{ fontWeight: 700, color: '#34d399', marginBottom: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={16} /> Guidelines & Rules
            </div>
            Build an innovative Geometry Dash 2.2 level utilizing new mechanics: camera triggers, particle effects, shader animations, and reverse controls!
            <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#9ca3af', fontSize: '0.82rem' }}>
              <Calendar size={14} /> Deadline: December 31st, 2026
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="form-group">
              <label className="form-label">Creator / Team Name *</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g. crmsn & Sakura"
                value={creatorName}
                onChange={(e) => setCreatorName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Level Name *</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g. Cybernetic Drift"
                value={levelName}
                onChange={(e) => setLevelName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Level ID *</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g. 104982931"
                value={levelId}
                onChange={(e) => setLevelId(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">YouTube Video Showcasing Level *</label>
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
              <label className="form-label">2.2 Features Used & Notes</label>
              <textarea
                className="form-textarea"
                rows={3}
                placeholder="Describe key 2.2 triggers and gameplay mechanics..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={submitting} style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
              <Send size={15} />
              <span>{submitting ? 'Submitting Entry...' : 'Submit Contest Entry'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
