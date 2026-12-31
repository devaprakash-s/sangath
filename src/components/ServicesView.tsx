import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  HeartPulse,
  Stethoscope,
  Users,
  Volume2
} from 'lucide-react';
import { COPY } from '../data/i18n';
import { GOA_HEALTH_CENTRES, GOA_SCHEMES_CATALOG } from '../data/seed';
import { DigitalIdQrArt, SeniorPortraitAvatar } from './SeniorVisuals';
import type { LangCode, SeniorProfile, ServiceRequest } from '../types';

interface Props {
  lang: LangCode;
  senior: SeniorProfile;
  serviceRequests: ServiceRequest[];
  onBack: () => void;
  onCreateServiceRequest: (
    type: ServiceRequest['type'],
    detail: string,
    slot: string
  ) => void;
  onSpeakText: (text: string) => void;
}

export const ServicesView: React.FC<Props> = ({
  lang,
  senior,
  serviceRequests,
  onBack,
  onCreateServiceRequest,
  onSpeakText
}) => {
  const c = COPY[lang];
  const [bookedMsg, setBookedMsg] = useState<string | null>(null);

  const bookQuickService = (type: ServiceRequest['type'], detail: string) => {
    onCreateServiceRequest(type, detail, 'Tomorrow, 10:30 AM');
    setBookedMsg(`${type} booked! Assigned coordinator will confirm via voice call.`);
  };

  const myRequests = serviceRequests.filter((r) => r.seniorId === senior.id);

  return (
    <div>
      <button type="button" className="btn btn-back" onClick={onBack} data-testid="back-home-btn">
        <ArrowLeft size={22} /> {c.backHome}
      </button>

      {/* Digital Senior Citizen Identity Card with Portrait & QR Badge (Requirement 10) */}
      <section className="id-card" aria-label="Digital Senior Citizen Identity Card" data-testid="digital-id-card">
        <div className="id-card-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <SeniorPortraitAvatar size={58} />
            <div>
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.08em', color: '#fde68a', fontWeight: 700 }}>
                GOVERNMENT OF GOA - DIGITAL SENIOR CITIZEN ID
              </span>
              <h2 style={{ margin: '4px 0 4px', fontSize: '1.28rem', fontWeight: 800 }}>
                {senior.name} ({senior.age} yrs)
              </h2>
              <span className="badge badge-green">
                <BadgeCheck size={14} /> KTC 50% Bus Pass
              </span>
            </div>
          </div>
          <DigitalIdQrArt size={58} />
        </div>

        <div className="id-grid">
          <div>
            <span className="id-k">Senior Citizen ID</span>
            <span className="id-v">{senior.id}</span>
          </div>
          <div>
            <span className="id-k">DSSS Pension ID</span>
            <span className="id-v">{senior.dsssId}</span>
          </div>
          <div>
            <span className="id-k">Pension Status</span>
            <span className="id-v">{senior.dsssStatus}</span>
          </div>
          <div>
            <span className="id-k">Blood Group & Beat</span>
            <span className="id-v">{senior.bloodGroup} | {senior.beatCode}</span>
          </div>
          <div>
            <span className="id-k">Life Certificate</span>
            <span className="id-v">{senior.lifeCertDueDate}</span>
          </div>
          <div>
            <span className="id-k">Emergency Helplines</span>
            <span className="id-v">112 | 108 | 14567</span>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-accent btn-full"
          style={{ marginTop: 14, minHeight: 48 }}
          onClick={() =>
            onSpeakText(
              `Senior Citizen ID for ${senior.name}. DSSS Pension ID ${senior.dsssId}. Status: ${senior.dsssStatus}. Eligible for 50 percent KTC bus concession.`
            )
          }
        >
          <Volume2 size={20} /> Read My Card & Pension Aloud
        </button>
      </section>

      {/* Quick Home Health & Verified Volunteer Actions (Requirements 11 & 12) */}
      <section className="card">
        <h3 className="section-heading">Healthcare at Home & Community Support</h3>
        <p className="section-sub">
          Tap once to request a home doctor visit, medicine delivery, or a verified local volunteer for banking and e-Seva forms.
        </p>

        {bookedMsg && (
          <div className="card" style={{ background: 'var(--green-soft)', borderColor: 'var(--green)' }} data-testid="service-booked-banner">
            <strong style={{ color: 'var(--green)' }}>{bookedMsg}</strong>
          </div>
        )}

        <div className="doors-grid" style={{ marginBottom: 14 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              bookQuickService(
                'Doctor Home Visit',
                'PHC Doctor home check-up requested for BP and routine vitals.'
              )
            }
            data-testid="book-doctor-btn"
          >
            <Stethoscope size={22} /> Request Doctor Home Visit
          </button>

          <button
            type="button"
            className="btn btn-green"
            onClick={() =>
              bookQuickService(
                'Verified Volunteer',
                'Verified youth-club volunteer visit requested for bank passbook & Goa Online e-Seva form.'
              )
            }
            data-testid="book-volunteer-btn"
          >
            <Users size={22} /> Request Verified Volunteer
          </button>

          <button
            type="button"
            className="btn btn-outline"
            onClick={() =>
              bookQuickService(
                'Medicine Delivery',
                'Monthly BP & diabetes prescription refill delivery requested.'
              )
            }
          >
            <HeartPulse size={22} /> Medicine Refill Delivery
          </button>

          <button
            type="button"
            className="btn btn-outline"
            onClick={() =>
              bookQuickService(
                'Life Certificate Help',
                'Home Jeevan Pramaan biometric Life Certificate support via e-Seva Kendra volunteer.'
              )
            }
          >
            <Building2 size={22} /> Home Life Certificate Help
          </button>
        </div>

        {myRequests.length > 0 && (
          <div>
            <h4 style={{ margin: '10px 0 8px' }}>Your Scheduled Visits ({myRequests.length})</h4>
            {myRequests.map((req) => (
              <div
                key={req.id}
                style={{
                  padding: 12,
                  borderRadius: 12,
                  background: 'var(--surface-soft)',
                  marginBottom: 8,
                  border: '1px solid var(--border)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <strong>{req.type}</strong>
                  <span className="badge badge-green">{req.status}</span>
                </div>
                <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--muted)' }}>
                  {req.preferredSlot} | Coordinator: {req.assignedTo}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Goa Schemes & Entitlements with Voice Read-Aloud */}
      <section className="card">
        <h3 className="section-heading">Goa Senior Citizen Schemes & Entitlements</h3>
        {GOA_SCHEMES_CATALOG.map((scheme) => (
          <div
            key={scheme.id}
            style={{
              padding: '14px 0',
              borderBottom: '1px solid var(--border)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
              <div>
                <h4 style={{ margin: '0 0 4px', fontSize: '1.02rem' }}>{scheme.title}</h4>
                <p style={{ margin: '0 0 4px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--teal)' }}>
                  {scheme.department}
                </p>
              </div>
              <button
                type="button"
                className="pill-btn"
                style={{ minHeight: 44, padding: '6px 12px', flexShrink: 0 }}
                onClick={() => onSpeakText(`${scheme.title}. ${scheme.benefit} ${scheme.howToApply}`)}
              >
                <Volume2 size={16} /> Listen
              </button>
            </div>
            <p style={{ margin: '4px 0', fontSize: '0.9rem' }}>{scheme.benefit}</p>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--muted)' }}>
              <strong>How to access:</strong> {scheme.howToApply}
            </p>
          </div>
        ))}
      </section>

      {/* Nearby Public Health Centres */}
      <section className="card card-soft">
        <h3 className="section-heading">Nearby Goa Government Health Centres</h3>
        {GOA_HEALTH_CENTRES.map((hc) => (
          <div key={hc.name} className="toggle-row">
            <div>
              <strong>{hc.name}</strong>
              <div style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>
                {hc.area} ({hc.distance})
              </div>
            </div>
            <a href={`tel:${hc.phone}`} className="pill-btn" style={{ textDecoration: 'none' }}>
              Call {hc.phone}
            </a>
          </div>
        ))}
      </section>
    </div>
  );
};
