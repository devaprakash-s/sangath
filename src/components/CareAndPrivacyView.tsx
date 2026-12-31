import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock, Phone, ShieldCheck, Trash2, Volume2, WifiOff } from 'lucide-react';
import { COPY } from '../data/i18n';
import type { ConsentSettings, LangCode, LocationPing, ReminderItem } from '../types';

interface Props {
  lang: LangCode;
  reminders: ReminderItem[];
  consent: ConsentSettings;
  locationPings: LocationPing[];
  onBack: () => void;
  onToggleReminder: (id: string) => void;
  onUpdateConsent: (next: ConsentSettings) => void;
  onPruneLocations: () => number;
  onSpeakText: (text: string) => void;
}

export const CareAndPrivacyView: React.FC<Props> = ({
  lang,
  reminders,
  consent,
  locationPings,
  onBack,
  onToggleReminder,
  onUpdateConsent,
  onPruneLocations,
  onSpeakText
}) => {
  const c = COPY[lang];
  const [helperName, setHelperName] = useState(consent.assistedConsentHelperName || '');
  const [helperRole, setHelperRole] = useState<ConsentSettings['assistedConsentHelperRole']>(
    consent.assistedConsentHelperRole
  );
  const [pruneNotice, setPruneNotice] = useState<string | null>(null);

  const handleSaveAssisted = (e: React.FormEvent) => {
    e.preventDefault();
    if (!helperName.trim()) return;
    onUpdateConsent({
      ...consent,
      assistedConsentEnabled: true,
      assistedConsentHelperName: helperName.trim(),
      assistedConsentHelperRole: helperRole,
      assistedConsentRecordedAt: new Date().toLocaleString('en-IN')
    });
  };

  return (
    <div>
      <button type="button" className="btn btn-back" onClick={onBack} data-testid="back-home-btn">
        <ArrowLeft size={22} /> {c.backHome}
      </button>

      {/* Daily Medicine & Appointment Reminders (Requirement 7) */}
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
          <h2 className="section-heading" style={{ margin: 0 }}>Daily Voice Reminders</h2>
          <button
            type="button"
            className="pill-btn"
            style={{ minHeight: 44 }}
            onClick={() => {
              const summary = reminders
                .map((r) => `${r.time}: ${c.reminders[r.titleKey]}, ${r.taken ? 'done' : 'pending'}`)
                .join('. ');
              onSpeakText(summary);
            }}
          >
            <Volume2 size={16} /> Read All Aloud
          </button>
        </div>

        {reminders.map((r) => (
          <div key={r.id} className="toggle-row">
            <div>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--accent)' }}>{r.time}</div>
              <div style={{ fontWeight: 700 }}>{c.reminders[r.titleKey]}</div>
            </div>
            <button
              type="button"
              className={`toggle-btn ${r.taken ? 'on' : 'off'}`}
              onClick={() => onToggleReminder(r.id)}
              data-testid={`reminder-toggle-${r.id}`}
            >
              {r.taken ? (
                <>
                  <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  {c.takenDone}
                </>
              ) : (
                c.markTaken
              )}
            </button>
          </div>
        ))}
      </section>

      {/* DPDP Granular Privacy & Consent Controls (Requirement 15) */}
      <section className="card card-teal" aria-label="Privacy and Consent Controls">
        <h3 className="section-heading">
          <ShieldCheck size={22} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
          {c.privacyHeading}
        </h3>
        <p className="section-sub" style={{ color: 'var(--ink)' }}>
          {c.privacyRetentionNote}
        </p>

        <div className="toggle-row">
          <div>
            <strong>{c.privacyPoliceLabel}</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
              Independent consent 1 of 2: turning this on does NOT enable family tracking.
            </div>
          </div>
          <button
            type="button"
            className={`toggle-btn ${consent.shareLocationWithPolice ? 'on' : 'off'}`}
            onClick={() =>
              onUpdateConsent({
                ...consent,
                shareLocationWithPolice: !consent.shareLocationWithPolice
              })
            }
            aria-pressed={consent.shareLocationWithPolice}
            data-testid="consent-police-toggle"
          >
            {consent.shareLocationWithPolice ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="toggle-row">
          <div>
            <strong>{c.privacyFamilyLabel}</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
              Independent consent 2 of 2: family never sees confidential abuse complaints regardless of this switch.
            </div>
          </div>
          <button
            type="button"
            className={`toggle-btn ${consent.shareLocationWithFamily ? 'on' : 'off'}`}
            onClick={() =>
              onUpdateConsent({
                ...consent,
                shareLocationWithFamily: !consent.shareLocationWithFamily
              })
            }
            aria-pressed={consent.shareLocationWithFamily}
            data-testid="consent-family-toggle"
          >
            {consent.shareLocationWithFamily ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="toggle-row">
          <div>
            <strong>Routine Location Retention Cap ({consent.locationRetentionHours}h max)</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
              Active stored pings: {locationPings.length}. Emergency SOS alerts stay auditable; routine pings auto-purge.
            </div>
            {pruneNotice && (
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--green)', marginTop: 4 }}>
                {pruneNotice}
              </div>
            )}
          </div>
          <button
            type="button"
            className="pill-btn"
            onClick={() => {
              const removed = onPruneLocations();
              setPruneNotice(
                removed > 0
                  ? `Purged ${removed} expired routine ping(s) older than 24 hours.`
                  : 'All stored routine pings are within the 24-hour retention cap.'
              );
            }}
            data-testid="prune-pings-btn"
          >
            <Trash2 size={16} /> Purge Expired
          </button>
        </div>
      </section>

      {/* Assisted Consent Record (Requirement 6 & 15) */}
      <section className="card">
        <h3 className="section-heading">
          <Lock size={20} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
          Assisted Access & Witnessed Consent
        </h3>
        <p className="section-sub">
          If a senior citizen prefers help from an authorized family member, verified volunteer, or Goa Online e-Seva Kendra operator, record explicit witnessed consent here.
        </p>

        {consent.assistedConsentEnabled && (
          <div className="card" style={{ background: 'var(--green-soft)', borderColor: 'var(--green)', padding: 14 }}>
            <strong style={{ color: 'var(--green)' }}>
              Assisted Consent Active: {consent.assistedConsentHelperName} ({consent.assistedConsentHelperRole})
            </strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
              Recorded: {consent.assistedConsentRecordedAt}
            </div>
          </div>
        )}

        <form onSubmit={handleSaveAssisted}>
          <label htmlFor="helper-name" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
            Authorized Helper Name
          </label>
          <input
            id="helper-name"
            className="input-field"
            placeholder="e.g., Ananya Shirodkar (Verified Volunteer #GA-V-209)"
            value={helperName}
            onChange={(e) => setHelperName(e.target.value)}
            data-testid="assisted-helper-input"
          />

          <label htmlFor="helper-role" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
            Helper Role
          </label>
          <select
            id="helper-role"
            className="select-field"
            value={helperRole}
            onChange={(e) =>
              setHelperRole(e.target.value as ConsentSettings['assistedConsentHelperRole'])
            }
          >
            <option value="Verified Volunteer">Verified Volunteer</option>
            <option value="Authorized Family">Authorized Family</option>
            <option value="e-Seva Operator">e-Seva Operator</option>
          </select>

          <button type="submit" className="btn btn-primary btn-full" data-testid="save-assisted-btn">
            Record Witnessed Assisted Consent
          </button>
        </form>
      </section>

      {/* Low-Connectivity & Feature Phone Fallback (Requirement 6) */}
      <section className="card card-soft">
        <h3 className="section-heading">
          <WifiOff size={20} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
          Offline & Feature-Phone Fallback
        </h3>
        <p style={{ margin: '0 0 8px', fontSize: '0.9rem' }}>
          Sangath installs as an offline-ready lightweight PWA (&lt;250 KB) for affordable Android smartphones on 2G/3G networks.
        </p>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>
          <Phone size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          <strong>Feature-Phone Senior Bridge:</strong> Seniors without smartphones can give a missed call to the toll-free Sangath IVR gateway (integrated with Elderline 14567 &amp; Dial 112) to trigger Konkani/Marathi/Hindi voice check-in or SOS callback using BHASHINI Telephony ASR/TTS.
        </p>
      </section>
    </div>
  );
};
