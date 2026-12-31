import React, { useState } from 'react';
import { CheckCircle2, MapPin, ShieldAlert, UserCheck } from 'lucide-react';
import type { FieldVisitLog, SeniorProfile, SosAlert } from '../types';

interface Props {
  seniors: SeniorProfile[];
  sosAlerts: SosAlert[];
  visits: FieldVisitLog[];
  onUpdateSosStatus: (id: string, status: SosAlert['status']) => void;
  onLogFieldVisit: (
    seniorId: string,
    outcome: FieldVisitLog['outcome'],
    notes: string
  ) => void;
}

export const BeatOfficerView: React.FC<Props> = ({
  seniors,
  sosAlerts,
  visits,
  onUpdateSosStatus,
  onLogFieldVisit
}) => {
  const [selectedSeniorId, setSelectedSeniorId] = useState(seniors[0]?.id || '');
  const [outcome, setOutcome] = useState<FieldVisitLog['outcome']>('Safe & Assisted');
  const [visitNotes, setVisitNotes] = useState('');
  const [visitSaved, setVisitSaved] = useState(false);

  const activeAlerts = sosAlerts.filter((a) => a.status !== 'Resolved');
  const missedCheckIns = seniors.filter((s) => s.checkInStatus !== 'ok');

  const handleLogVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSeniorId) return;
    onLogFieldVisit(
      selectedSeniorId,
      outcome,
      visitNotes.trim() || 'In-person welfare visit completed; senior confirmed safe.'
    );
    setVisitNotes('');
    setVisitSaved(true);
    window.setTimeout(() => setVisitSaved(false), 3500);
  };

  return (
    <div className="ops-shell">
      <div style={{ marginBottom: 18 }}>
        <span className="badge badge-navy">Goa Police Field Interface - Beat Officer App</span>
        <h1 style={{ margin: '8px 0 4px', fontSize: '1.65rem' }}>
          Beat Officer Desk - PSI Sandeep Dessai (North &amp; South Goa Sync)
        </h1>
        <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.95rem' }}>
          Real-time SOS dispatches, missed daily check-ins, registered beat seniors, and geo-tagged physical visit logging.
        </p>
      </div>

      {/* Live SOS Alerts Queue */}
      <section className="card card-danger" data-testid="officer-sos-section">
        <h2 className="section-heading" style={{ color: 'var(--red)' }}>
          <ShieldAlert size={22} style={{ verticalAlign: 'text-bottom', marginRight: 8 }} />
          Active SOS &amp; Distress Alerts ({activeAlerts.length})
        </h2>

        {activeAlerts.length === 0 ? (
          <p style={{ margin: 0, fontWeight: 700, color: 'var(--green)' }}>
            All active SOS alerts resolved across assigned beats.
          </p>
        ) : (
          activeAlerts.map((alert) => (
            <div
              key={alert.id}
              className="card"
              style={{ borderColor: 'var(--red)', marginBottom: 12 }}
              data-testid={`officer-alert-${alert.id}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
                <strong>
                  {alert.id} - {alert.seniorName} ({alert.beatCode})
                </strong>
                <span className="badge badge-red">{alert.status}</span>
              </div>
              <p style={{ margin: '0 0 6px', fontSize: '0.9rem' }}>
                <strong>Trigger:</strong> {alert.triggerMethod} at {alert.triggeredAt} | <strong>Station:</strong> {alert.policeStation}
              </p>
              <p style={{ margin: '0 0 10px', fontSize: '0.88rem', color: 'var(--muted)' }}>
                <MapPin size={15} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                {alert.sharedWithPolice
                  ? `Consented Live GPS: ${alert.lat.toFixed(4)} N, ${alert.lng.toFixed(4)} E - ${alert.locationLabel}`
                  : `Registered Address Only (GPS consent OFF): ${alert.locationLabel}`}
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {alert.status === 'Active' && (
                  <button
                    type="button"
                    className="btn btn-accent"
                    onClick={() => onUpdateSosStatus(alert.id, 'Officer En Route')}
                    data-testid={`officer-enroute-${alert.id}`}
                  >
                    Accept &amp; Mark En Route
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-green"
                  onClick={() => onUpdateSosStatus(alert.id, 'Resolved')}
                  data-testid={`officer-resolve-${alert.id}`}
                >
                  <CheckCircle2 size={18} /> Mark Safe &amp; Resolved
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      <div className="two-col">
        {/* Beat Senior Roster & Daily Check-Ins */}
        <section className="card">
          <h3 className="section-heading">
            <UserCheck size={20} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            Registered Beat Seniors ({seniors.length}) | Pending Check-Ins: {missedCheckIns.length}
          </h3>
          {seniors.map((s) => (
            <div key={s.id} className="toggle-row" style={{ alignItems: 'flex-start' }}>
              <div>
                <strong>
                  {s.name} ({s.age}y) - {s.beatCode}
                </strong>
                <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                  {s.address} | {s.livesAlone ? 'Lives Alone' : 'Lives with Family'}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                  Last Check-In: {s.lastCheckInAt || 'Not checked in today'}
                </div>
              </div>
              <span
                className={`badge ${
                  s.checkInStatus === 'ok'
                    ? 'badge-green'
                    : s.checkInStatus === 'missed_24h'
                      ? 'badge-red'
                      : 'badge-amber'
                }`}
              >
                {s.checkInStatus === 'ok'
                  ? 'Safe Today'
                  : s.checkInStatus === 'missed_24h'
                    ? 'Missed 24h'
                    : 'Pending'}
              </span>
            </div>
          ))}
        </section>

        {/* Geo-Tagged Physical Visit Logger */}
        <section className="card">
          <h3 className="section-heading">
            <MapPin size={20} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            Record Geo-Tagged Field Visit
          </h3>

          {visitSaved && (
            <div className="card" style={{ background: 'var(--green-soft)', borderColor: 'var(--green)', padding: 12 }} data-testid="visit-logged-banner">
              <strong style={{ color: 'var(--green)' }}>
                Geo-tagged field visit recorded and synced to State Control Room.
              </strong>
            </div>
          )}

          <form onSubmit={handleLogVisit}>
            <label htmlFor="visit-senior" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
              Senior Citizen Visited
            </label>
            <select
              id="visit-senior"
              className="select-field"
              value={selectedSeniorId}
              onChange={(e) => setSelectedSeniorId(e.target.value)}
            >
              {seniors.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.beatCode} - {s.policeStation})
                </option>
              ))}
            </select>

            <label htmlFor="visit-outcome" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
              Visit Outcome
            </label>
            <select
              id="visit-outcome"
              className="select-field"
              value={outcome}
              onChange={(e) => setOutcome(e.target.value as FieldVisitLog['outcome'])}
            >
              <option value="Safe & Assisted">Safe &amp; Assisted</option>
              <option value="Medical Referral (108)">Medical Referral (108)</option>
              <option value="Follow-Up Required">Follow-Up Required</option>
              <option value="Tribunal Support">Maintenance Tribunal Support</option>
            </select>

            <label htmlFor="visit-notes" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
              Field Observations
            </label>
            <textarea
              id="visit-notes"
              className="textarea-field"
              placeholder="Record welfare check findings, medication needs, or follow-up actions..."
              value={visitNotes}
              onChange={(e) => setVisitNotes(e.target.value)}
              data-testid="visit-notes-input"
            />

            <button type="submit" className="btn btn-primary btn-full" data-testid="log-visit-btn">
              Log Geo-Tagged Visit (15.4909 N, 73.8278 E)
            </button>
          </form>

          <h4 style={{ margin: '18px 0 8px' }}>Recent Geo-Tagged Visits ({visits.length})</h4>
          {visits.map((v) => (
            <div
              key={v.id}
              style={{
                padding: 12,
                borderRadius: 12,
                background: 'var(--surface-soft)',
                marginBottom: 8,
                fontSize: '0.86rem'
              }}
            >
              <strong>
                {v.seniorName} - {v.outcome}
              </strong>
              <div style={{ color: 'var(--muted)' }}>
                {v.timestamp} | {v.geoTag}
              </div>
              <div>{v.notes}</div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};
