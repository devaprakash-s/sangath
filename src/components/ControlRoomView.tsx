import React, { useState } from 'react';
import { Activity, Building, Lock, ShieldAlert } from 'lucide-react';
import type {
  FieldVisitLog,
  GrievanceTicket,
  SeniorProfile,
  ServiceRequest,
  SosAlert
} from '../types';

interface Props {
  seniors: SeniorProfile[];
  sosAlerts: SosAlert[];
  tickets: GrievanceTicket[];
  visits: FieldVisitLog[];
  serviceRequests: ServiceRequest[];
}

export const ControlRoomView: React.FC<Props> = ({
  seniors,
  sosAlerts,
  tickets,
  visits,
  serviceRequests
}) => {
  const [districtFilter, setDistrictFilter] = useState<'All' | 'North Goa' | 'South Goa'>('All');

  const fSeniors =
    districtFilter === 'All' ? seniors : seniors.filter((s) => s.district === districtFilter);
  const fSos =
    districtFilter === 'All' ? sosAlerts : sosAlerts.filter((a) => a.district === districtFilter);
  const fTickets =
    districtFilter === 'All' ? tickets : tickets.filter((t) => t.district === districtFilter);
  const fServices =
    districtFilter === 'All'
      ? serviceRequests
      : serviceRequests.filter((r) => r.district === districtFilter);

  const activeSosCount = fSos.filter((a) => a.status !== 'Resolved').length;
  const confidentialCount = fTickets.filter((t) => t.confidential).length;
  const safeCheckedInCount = fSeniors.filter((s) => s.checkInStatus === 'ok').length;

  return (
    <div className="ops-shell">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 14, flexWrap: 'wrap', marginBottom: 18 }}>
        <div>
          <span className="badge badge-navy">Government of Goa - State Control Room Dashboard</span>
          <h1 style={{ margin: '8px 0 4px', fontSize: '1.65rem' }}>
            Sangath State Senior Citizen Command &amp; Integration Monitor
          </h1>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem' }}>
            District-wise and station-wise visibility across North Goa and South Goa: SOS alerts, check-ins, Elderline 14567 grievances, and Maintenance Tribunal protection cases.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {(['All', 'North Goa', 'South Goa'] as const).map((d) => (
            <button
              key={d}
              type="button"
              className={`pill-btn ${districtFilter === d ? 'active' : ''}`}
              onClick={() => setDistrictFilter(d)}
              data-testid={`district-filter-${d.replace(' ', '-').toLowerCase()}`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Ribbon */}
      <div className="kpi-grid">
        <div className="kpi-card" style={{ borderColor: activeSosCount > 0 ? 'var(--red)' : 'var(--border)' }}>
          <div className="kpi-label">Active SOS Alerts</div>
          <div className="kpi-value" style={{ color: activeSosCount > 0 ? 'var(--red)' : 'var(--green)' }} data-testid="ctrl-active-sos">
            {activeSosCount}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Dial 112 + Beat Sync</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Daily Check-Ins Safe</div>
          <div className="kpi-value">
            {safeCheckedInCount} / {fSeniors.length}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Auto-escalation at 24h missed</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">Unified Grievances</div>
          <div className="kpi-value" data-testid="ctrl-ticket-count">{fTickets.length}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Linked to Elderline 14567</div>
        </div>

        <div className="kpi-card" style={{ borderColor: '#5b21b6' }}>
          <div className="kpi-label">Confidential Tribunal</div>
          <div className="kpi-value" style={{ color: '#4c1d95' }} data-testid="ctrl-confidential-count">
            {confidentialCount}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Family Visibility: BLOCKED</div>
        </div>
      </div>

      <div className="two-col">
        {/* Grievances & Confidential Protection Queue */}
        <section className="card">
          <h2 className="section-heading">
            <Activity size={20} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            Grievance &amp; Maintenance Tribunal Queue
          </h2>
          {fTickets.map((t) => (
            <div
              key={t.id}
              className={`card ${t.confidential ? 'card-secure' : 'card-soft'}`}
              style={{ padding: 14, marginBottom: 10 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <strong>
                  {t.id} - {t.seniorName} ({t.district})
                </strong>
                <span className="badge badge-navy">{t.status}</span>
              </div>
              <p style={{ margin: '6px 0 4px', fontSize: '0.9rem' }}>{t.summary}</p>
              <div style={{ fontSize: '0.82rem', color: 'var(--muted)', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <span>Ref: {t.elderlineRef}</span>
                <span>Station: {t.policeStation}</span>
                {t.confidential && (
                  <span style={{ color: '#4c1d95', fontWeight: 700 }}>
                    <Lock size={12} style={{ verticalAlign: 'middle' }} /> Confidential - Family Blocked
                  </span>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* Goa Government System Integrations Status (Requirement 14) */}
        <section className="card">
          <h2 className="section-heading">
            <Building size={20} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
            Government of Goa Integration Connectors
          </h2>
          <p className="section-sub">
            Standardised API adapter interfaces ready for departmental sandbox onboarding and formal MoU approvals.
          </p>

          {[
            { name: 'Elderline 14567 Unified Case Bridge', mode: 'Unified Ticket ID Active (Sandbox)', status: 'Ready' },
            { name: 'Goa Police Dial 112 & CCTNS Beat Sync', mode: 'Geo-Tagged SOS & Beat Roster Adapter', status: 'Ready' },
            { name: 'Directorate of Social Welfare (DSSS)', mode: 'Pension Status & Senior ID Schema', status: 'API Pending Approval' },
            { name: 'Goa Maintenance Tribunals Routing', mode: 'Confidential Abuse/Abandonment Queue', status: 'Ready' },
            { name: 'Directorate of Health Services & 108', mode: 'Direct Referral + Home Visit Booking', status: 'Ready' },
            { name: 'Goa Online / e-Seva Kendra Assisted Mode', mode: 'Witnessed Helper Consent Workflow', status: 'Ready' }
          ].map((item) => (
            <div key={item.name} className="toggle-row">
              <div>
                <strong>{item.name}</strong>
                <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{item.mode}</div>
              </div>
              <span className={`badge ${item.status === 'Ready' ? 'badge-green' : 'badge-amber'}`}>
                {item.status}
              </span>
            </div>
          ))}
        </section>
      </div>

      {/* Healthcare, Volunteer & Field Visit Summary */}
      <section className="card">
        <h3 className="section-heading">
          <ShieldAlert size={20} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
          Active Home Health, Volunteer Requests ({fServices.length}) &amp; Verified Field Visits ({visits.length})
        </h3>
        <div className="two-col">
          <div>
            <h4 style={{ margin: '0 0 8px' }}>Home Health &amp; Community Visits</h4>
            {fServices.map((sr) => (
              <div key={sr.id} style={{ padding: 12, borderRadius: 12, background: 'var(--surface-soft)', marginBottom: 8, fontSize: '0.88rem' }}>
                <strong>{sr.type} - {sr.seniorName}</strong> ({sr.district})
                <div style={{ color: 'var(--muted)' }}>{sr.detail}</div>
                <div style={{ color: 'var(--green)', fontWeight: 700 }}>{sr.status} - {sr.assignedTo}</div>
              </div>
            ))}
          </div>
          <div>
            <h4 style={{ margin: '0 0 8px' }}>Completed Beat Officer Field Visits</h4>
            {visits.map((v) => (
              <div key={v.id} style={{ padding: 12, borderRadius: 12, background: 'var(--surface-soft)', marginBottom: 8, fontSize: '0.88rem' }}>
                <strong>{v.seniorName}</strong> ({v.beatCode}) - {v.outcome}
                <div style={{ color: 'var(--muted)' }}>{v.officerName} | {v.geoTag}</div>
                <div>{v.notes}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
