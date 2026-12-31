import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, EyeOff, Lock, Mic, Volume2 } from 'lucide-react';
import { COPY } from '../data/i18n';
import { getFamilyVisibleTickets } from '../lib/privacy';
import type { GrievanceTicket, LangCode } from '../types';

interface Props {
  lang: LangCode;
  tickets: GrievanceTicket[];
  isListening: boolean;
  draftText: string;
  onDraftChange: (text: string) => void;
  onStartVoice: () => void;
  onBack: () => void;
  onSubmitGrievance: (
    category: GrievanceTicket['category'],
    summary: string,
    confidential: boolean
  ) => void;
  onSpeakText: (text: string) => void;
}

export const GrievanceView: React.FC<Props> = ({
  lang,
  tickets,
  isListening,
  draftText,
  onDraftChange,
  onStartVoice,
  onBack,
  onSubmitGrievance,
  onSpeakText
}) => {
  const c = COPY[lang];
  const [category, setCategory] = useState<GrievanceTicket['category']>('Pension & DSSS');
  const [confidential, setConfidential] = useState(false);
  const [simulateFamilyView, setSimulateFamilyView] = useState(false);
  const [createdId, setCreatedId] = useState<string | null>(null);

  const visibleTickets = simulateFamilyView ? getFamilyVisibleTickets(tickets) : tickets;
  const hiddenCount = tickets.length - getFamilyVisibleTickets(tickets).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftText.trim();
    if (!cleaned) return;
    onSubmitGrievance(category, cleaned, confidential);
    setCreatedId('Registered & linked to Elderline 14567');
    onDraftChange('');
    setConfidential(false);
  };

  return (
    <div>
      <button type="button" className="btn btn-back" onClick={onBack} data-testid="back-home-btn">
        <ArrowLeft size={22} /> {c.backHome}
      </button>

      {/* Voice Grievance Registration */}
      <section className="card">
        <h2 className="section-heading">{c.doors.grievance.title}</h2>
        <p className="section-sub">
          Speak in Konkani, Marathi, Hindi, or English. Sangath drafts your complaint, assigns the right Goa department, and links it to Elderline 14567.
        </p>

        {createdId && (
          <div className="card" style={{ background: 'var(--green-soft)', borderColor: 'var(--green)' }} data-testid="grievance-created-banner">
            <strong style={{ color: 'var(--green)' }}>
              <CheckCircle2 size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              {createdId}
            </strong>
          </div>
        )}

        <button
          type="button"
          className={`btn btn-full ${isListening ? 'btn-red' : 'btn-accent'}`}
          style={{ marginBottom: 14 }}
          onClick={onStartVoice}
        >
          <Mic size={22} /> {isListening ? c.micListening : c.speakGrievanceBtn}
        </button>

        <form onSubmit={handleSubmit}>
          <label htmlFor="grv-category" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
            Department / Topic
          </label>
          <select
            id="grv-category"
            className="select-field"
            value={category}
            onChange={(e) => {
              const val = e.target.value as GrievanceTicket['category'];
              setCategory(val);
              if (val === 'Abuse / Abandonment / Fraud') setConfidential(true);
            }}
            data-testid="grievance-category"
          >
            <option value="Pension & DSSS">Pension & DSSS (Social Welfare)</option>
            <option value="Healthcare">Healthcare / Hospital / Medicines</option>
            <option value="Civic & Utility">Civic, Water, Power & Goa Online</option>
            <option value="Police & Safety">Police & Neighbourhood Safety</option>
            <option value="Abuse / Abandonment / Fraud">
              Confidential: Neglect, Abuse, Property Coercion or Fraud
            </option>
          </select>

          <label htmlFor="grv-text" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
            Your Complaint (Spoken or Typed)
          </label>
          <textarea
            id="grv-text"
            className="textarea-field"
            placeholder="Example: My DSSS pension has not been credited for two months."
            value={draftText}
            onChange={(e) => onDraftChange(e.target.value)}
            data-testid="grievance-textarea"
          />

          <div className="toggle-row" style={{ paddingTop: 4, paddingBottom: 14 }}>
            <div>
              <strong>Keep strictly confidential from family contacts</strong>
              <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                Routes only to Elderline 14567 and Maintenance Tribunal.
              </div>
            </div>
            <button
              type="button"
              className={`toggle-btn ${confidential ? 'on' : 'off'}`}
              onClick={() => setConfidential((v) => !v)}
              aria-pressed={confidential}
              data-testid="grievance-confidential-toggle"
            >
              {confidential ? 'LOCKED' : 'OFF'}
            </button>
          </div>

          <button
            type="submit"
            className="btn btn-green btn-full"
            disabled={!draftText.trim()}
            data-testid="grievance-submit-btn"
          >
            {c.submitGrievanceBtn}
          </button>
        </form>
      </section>

      {/* Grievance Status Tracker */}
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
          <h3 className="section-heading" style={{ margin: 0 }}>
            Tracked Complaints ({visibleTickets.length})
          </h3>
          <button
            type="button"
            className={`pill-btn ${simulateFamilyView ? 'active' : ''}`}
            style={{ minHeight: 44, fontSize: '0.82rem' }}
            onClick={() => setSimulateFamilyView((v) => !v)}
            data-testid="family-privacy-preview-btn"
          >
            <EyeOff size={16} />
            {simulateFamilyView ? 'Showing: Family Caregiver View' : 'Test Family Privacy Shield'}
          </button>
        </div>

        {simulateFamilyView && (
          <div className="card card-secure" style={{ padding: 14, marginBottom: 14 }} data-testid="family-shield-banner">
            <strong style={{ color: '#4c1d95' }}>
              <Lock size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Family Privacy Shield Active: {hiddenCount} confidential protection complaint(s) completely hidden from family view.
            </strong>
          </div>
        )}

        {visibleTickets.map((t) => (
          <article
            key={t.id}
            className={`card ${t.confidential ? 'card-secure' : 'card-soft'}`}
            style={{ padding: 16, marginBottom: 12 }}
            data-testid={`ticket-card-${t.id}`}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <strong>{t.id}</strong>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className="badge badge-navy">{t.status}</span>
                {t.confidential && (
                  <span className="badge badge-purple">
                    <Lock size={12} /> Hidden from Family
                  </span>
                )}
              </div>
            </div>
            <p style={{ margin: '0 0 6px', fontWeight: 700 }}>{t.summary}</p>
            <p style={{ margin: '0 0 6px', fontSize: '0.84rem', color: 'var(--muted)' }}>
              {t.department} | Elderline Ref: <strong>{t.elderlineRef}</strong> | SLA: {t.slaDaysRemaining} days
            </p>
            <div style={{ fontSize: '0.84rem', borderTop: '1px solid var(--border)', paddingTop: 8, marginTop: 8 }}>
              {t.updates.map((u, idx) => (
                <div key={idx} style={{ marginBottom: 4 }}>
                  <strong>{u.time}:</strong> {u.note}
                </div>
              ))}
            </div>
            <button
              type="button"
              className="pill-btn"
              style={{ marginTop: 8, minHeight: 44 }}
              onClick={() =>
                onSpeakText(`Complaint ${t.id}. Status is ${t.status}. Department: ${t.department}. ${t.summary}`)
              }
            >
              <Volume2 size={16} /> Listen to Status
            </button>
          </article>
        ))}
      </section>
    </div>
  );
};
