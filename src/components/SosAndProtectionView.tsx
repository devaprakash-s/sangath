import React, { useEffect, useState } from 'react';
import { ArrowLeft, Lock, PhoneCall, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import { COPY } from '../data/i18n';
import { resolveSosRecipients } from '../lib/privacy';
import type { ConsentSettings, LangCode, SeniorProfile, SosAlert } from '../types';

interface Props {
  lang: LangCode;
  senior: SeniorProfile;
  consent: ConsentSettings;
  activeSos: SosAlert | null;
  onBack: () => void;
  onTriggerSos: (method: SosAlert['triggerMethod']) => void;
  onSubmitConfidentialReport: (categoryDetail: string, notes: string) => void;
}

export const SosAndProtectionView: React.FC<Props> = ({
  lang,
  senior,
  consent,
  activeSos,
  onBack,
  onTriggerSos,
  onSubmitConfidentialReport
}) => {
  const c = COPY[lang];
  const policy = resolveSosRecipients(consent);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [issueType, setIssueType] = useState('Property Coercion / Financial Fraud');
  const [reportText, setReportText] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      setCountdown(null);
      onTriggerSos('SOS Button');
      return;
    }
    const timer = window.setTimeout(() => setCountdown((v) => (v !== null ? v - 1 : null)), 1000);
    return () => window.clearTimeout(timer);
  }, [countdown, onTriggerSos]);

  const handleConfidentialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = reportText.trim() || `${issueType} reported via confidential protection desk`;
    onSubmitConfidentialReport(issueType, cleaned);
    setSubmittedRef(`CONF-${Date.now().toString().slice(-4)}`);
    setReportText('');
  };

  return (
    <div>
      <button type="button" className="btn btn-back" onClick={onBack} data-testid="back-home-btn">
        <ArrowLeft size={22} /> {c.backHome}
      </button>

      {/* Emergency SOS Card */}
      <section className="card card-danger" aria-label="Emergency SOS">
        <h2 className="section-heading" style={{ color: 'var(--red)' }}>
          <ShieldAlert size={24} style={{ verticalAlign: 'text-bottom', marginRight: 8 }} />
          {c.doors.sos.title}
        </h2>
        <p className="section-sub" style={{ color: 'var(--ink)' }}>
          {policy.policySummary}
        </p>

        {activeSos && activeSos.status !== 'Resolved' ? (
          <div
            className="card"
            style={{ background: '#ffffff', borderColor: 'var(--red)', marginBottom: 14 }}
            data-testid="sos-active-card"
          >
            <p style={{ margin: '0 0 6px', fontWeight: 800, color: 'var(--red)' }}>
              {c.sosActiveBanner} ({activeSos.id})
            </p>
            <p style={{ margin: '0 0 6px', fontSize: '0.9rem' }}>
              Beat Officer: <strong>{activeSos.assignedOfficer}</strong> ({activeSos.policeStation})
            </p>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
              Police GPS Shared: <strong>{activeSos.sharedWithPolice ? 'YES (Consented)' : 'NO'}</strong> | Family GPS Shared:{' '}
              <strong>{activeSos.sharedWithFamily ? 'YES (Consented)' : 'NO (Withheld)'}</strong>
            </p>
          </div>
        ) : countdown !== null ? (
          <div
            className="card"
            style={{ background: '#ffffff', borderColor: 'var(--red)', textAlign: 'center' }}
            data-testid="sos-countdown-card"
          >
            <p style={{ margin: '0 0 10px', fontSize: '1.3rem', fontWeight: 800, color: 'var(--red)' }}>
              {c.sosCountdown} {countdown}s...
            </p>
            <div className="confirm-row">
              <button
                type="button"
                className="btn btn-red"
                onClick={() => {
                  setCountdown(null);
                  onTriggerSos('SOS Button');
                }}
                data-testid="sos-send-now-btn"
              >
                Send SOS Now
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setCountdown(null)}
                data-testid="sos-cancel-btn"
              >
                <X size={20} /> {c.confirmNo}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-red btn-full"
            style={{ minHeight: 74, fontSize: '1.15rem' }}
            onClick={() => setCountdown(5)}
            data-testid="sos-trigger-btn"
          >
            <ShieldAlert size={28} /> {c.sosHoldHint}
          </button>
        )}

        {/* Direct One-Tap Emergency Helplines */}
        <div className="helpline-grid">
          <a href="tel:112" className="helpline-card">
            <span className="helpline-num">112</span>
            <span>Goa Police</span>
          </a>
          <a href="tel:108" className="helpline-card">
            <span className="helpline-num">108</span>
            <span>Ambulance</span>
          </a>
          <a href="tel:14567" className="helpline-card">
            <span className="helpline-num">14567</span>
            <span>Elderline</span>
          </a>
        </div>

        <p style={{ margin: '14px 0 0', fontSize: '0.86rem', color: 'var(--muted)' }}>
          <PhoneCall size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          Assigned Beat Officer: <strong>{senior.beatOfficerName}</strong> ({senior.beatOfficerPhone})
        </p>
      </section>

      {/* Confidential Abuse, Abandonment & Fraud Reporting (Requirement 9 & 15) */}
      <section className="card card-secure" aria-label="Confidential Protection Report">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
          <span className="badge badge-purple">
            <Lock size={14} /> {c.confidentialBadge}
          </span>
          <button
            type="button"
            className="pill-btn"
            style={{ minHeight: 40, fontSize: '0.8rem' }}
            onClick={onBack}
          >
            Quick Hide
          </button>
        </div>

        <h3 className="section-heading" style={{ color: '#4c1d95' }}>
          {c.confidentialTitle}
        </h3>
        <p className="section-sub">{c.confidentialSub}</p>

        {submittedRef ? (
          <div className="card" style={{ borderColor: '#5b21b6' }} data-testid="confidential-submitted-banner">
            <p style={{ margin: '0 0 6px', fontWeight: 800, color: '#4c1d95' }}>
              <ShieldCheck size={20} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Confidential Case Sealed ({submittedRef})
            </p>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              Routed directly to Elderline 14567 & Maintenance Tribunal. Family contacts have ZERO access or notification.
            </p>
          </div>
        ) : (
          <form onSubmit={handleConfidentialSubmit}>
            <label htmlFor="abuse-type" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
              What do you need protection from?
            </label>
            <select
              id="abuse-type"
              className="select-field"
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
            >
              <option>Property Coercion / Financial Fraud</option>
              <option>Neglect or Abandonment</option>
              <option>Domestic Abuse or Threats</option>
              <option>Cyber / Phone Banking Scam</option>
            </select>

            <label htmlFor="abuse-notes" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
              Brief details (or speak via home mic)
            </label>
            <textarea
              id="abuse-notes"
              className="textarea-field"
              placeholder="Describe what happened in any language. Family members cannot see this."
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
              data-testid="confidential-textarea"
            />

            <button
              type="submit"
              className="btn btn-primary btn-full"
              style={{ background: '#4c1d95' }}
              data-testid="confidential-submit-btn"
            >
              <Lock size={20} /> Submit Confidential Report (Hidden from Family)
            </button>
          </form>
        )}
      </section>
    </div>
  );
};
