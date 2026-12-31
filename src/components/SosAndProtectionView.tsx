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
  const sv = c.sosView;
  const policy = resolveSosRecipients(consent);
  const localizedPolicy = [
    sv.policyDial,
    policy.shareLocationWithPolice ? sv.policyPoliceOn : sv.policyPoliceOff,
    policy.shareLocationWithFamily ? sv.policyFamilyOn : sv.policyFamilyOff
  ].join(' | ');

  const [countdown, setCountdown] = useState<number | null>(null);
  const [issueType, setIssueType] = useState(sv.abuseTypes[0]);
  const [reportText, setReportText] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setIssueType(COPY[lang].sosView.abuseTypes[0]);
  }, [lang]);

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
    const cleaned = reportText.trim() || `${issueType}`;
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
      <section className="card card-danger" aria-label={c.doors.sos.title}>
        <h2 className="section-heading" style={{ color: 'var(--red)' }}>
          <ShieldAlert size={24} style={{ verticalAlign: 'text-bottom', marginRight: 8 }} />
          {c.doors.sos.title}
        </h2>
        <p className="section-sub" style={{ color: 'var(--ink)' }}>
          {localizedPolicy}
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
              {sv.beatOfficerLabel}: <strong>{c.beatOfficerDisplayName}</strong> ({activeSos.policeStation})
            </p>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
              {sv.policeGpsLabel}: <strong>{activeSos.sharedWithPolice ? sv.yesConsented : sv.noLabel}</strong> | {sv.familyGpsLabel}:{' '}
              <strong>{activeSos.sharedWithFamily ? sv.yesConsented : sv.noWithheld}</strong>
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
                {sv.sendNowBtn}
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
            <span>{c.helplines.police}</span>
          </a>
          <a href="tel:108" className="helpline-card">
            <span className="helpline-num">108</span>
            <span>{c.helplines.ambulance}</span>
          </a>
          <a href="tel:14567" className="helpline-card">
            <span className="helpline-num">14567</span>
            <span>{c.helplines.elderline}</span>
          </a>
        </div>

        <p style={{ margin: '14px 0 0', fontSize: '0.86rem', color: 'var(--muted)' }}>
          <PhoneCall size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          {sv.assignedOfficerLabel}: <strong>{c.beatOfficerDisplayName}</strong> ({senior.beatOfficerPhone})
        </p>
      </section>

      {/* Confidential Abuse, Abandonment & Fraud Reporting (Requirement 9 & 15) */}
      <section className="card card-secure" aria-label={c.confidentialTitle}>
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
            {sv.quickHide}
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
              {sv.confSealed} ({submittedRef})
            </p>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              {sv.confSealedSub}
            </p>
          </div>
        ) : (
          <form onSubmit={handleConfidentialSubmit}>
            <label htmlFor="abuse-type" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
              {sv.abuseTypeLabel}
            </label>
            <select
              id="abuse-type"
              className="select-field"
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
            >
              {sv.abuseTypes.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>

            <label htmlFor="abuse-notes" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
              {sv.abuseNotesLabel}
            </label>
            <textarea
              id="abuse-notes"
              className="textarea-field"
              placeholder={sv.abusePlaceholder}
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
              <Lock size={20} /> {sv.confSubmitBtn}
            </button>
          </form>
        )}
      </section>
    </div>
  );
};
