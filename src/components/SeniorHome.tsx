import React from 'react';
import {
  CheckCircle2,
  FileText,
  HeartHandshake,
  Mic,
  MicOff,
  Pill,
  ShieldAlert,
  Volume2,
  Lock
} from 'lucide-react';
import { COPY } from '../data/i18n';
import type { IntentResult, LangCode, SeniorProfile, SeniorScreen } from '../types';

interface Props {
  lang: LangCode;
  senior: SeniorProfile;
  isListening: boolean;
  lastTranscript: string;
  pendingIntent: IntentResult | null;
  voiceReply: string;
  onStartVoice: () => void;
  onStopVoice: () => void;
  onSamplePhrase: (text: string) => void;
  onConfirmIntent: () => void;
  onCancelIntent: () => void;
  onDailyCheckIn: () => void;
  onNavigate: (screen: SeniorScreen) => void;
  onSpeakText: (text: string) => void;
}

export const SeniorHome: React.FC<Props> = ({
  lang,
  senior,
  isListening,
  lastTranscript,
  pendingIntent,
  voiceReply,
  onStartVoice,
  onStopVoice,
  onSamplePhrase,
  onConfirmIntent,
  onCancelIntent,
  onDailyCheckIn,
  onNavigate,
  onSpeakText
}) => {
  const c = COPY[lang];
  const checkedInToday = senior.checkInStatus === 'ok';

  return (
    <div>
      {/* Centerpiece Voice Companion */}
      <section className="voice-hero" aria-label="Voice Companion">
        <p className="greeting-line">{c.greeting}</p>

        <div className="mic-wrap">
          <button
            type="button"
            className={`mic-orb ${isListening ? 'listening' : ''}`}
            onClick={isListening ? onStopVoice : onStartVoice}
            aria-label={isListening ? c.micListening : c.micPrompt}
            data-testid="home-mic-button"
          >
            {isListening ? <MicOff size={44} strokeWidth={2.4} /> : <Mic size={44} strokeWidth={2.4} />}
            <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>
              {isListening ? 'STOP' : 'VOICE'}
            </span>
          </button>
        </div>

        <h2 className="mic-label">{isListening ? c.micListening : c.micPrompt}</h2>
        <p className="mic-sub">{c.micSub}</p>

        {/* Live Voice Response / Confirmation Card */}
        {(voiceReply || pendingIntent) && (
          <div
            className={`voice-reply-card ${pendingIntent?.confidential ? 'confidential' : ''}`}
            role="status"
            aria-live="polite"
            data-testid="voice-reply-card"
          >
            {lastTranscript && (
              <p className="voice-heard">You said: &quot;{lastTranscript}&quot;</p>
            )}
            {pendingIntent?.confidential && (
              <p style={{ margin: '0 0 8px' }}>
                <span className="badge badge-purple">
                  <Lock size={14} /> {c.confidentialBadge}
                </span>
              </p>
            )}
            <p className="voice-answer">{voiceReply}</p>
            <div style={{ display: 'flex', gap: '8px', marginBottom: pendingIntent?.requiresConfirmation ? '12px' : '0' }}>
              <button
                type="button"
                className="pill-btn"
                onClick={() => onSpeakText(voiceReply)}
              >
                <Volume2 size={18} /> {c.listenPage}
              </button>
            </div>
            {pendingIntent?.requiresConfirmation && (
              <div className="confirm-row">
                <button
                  type="button"
                  className={pendingIntent.intent === 'sos' ? 'btn btn-red' : 'btn btn-green'}
                  onClick={onConfirmIntent}
                  data-testid="voice-confirm-yes"
                >
                  {c.confirmYes}
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={onCancelIntent}
                  data-testid="voice-confirm-no"
                >
                  {c.confirmNo}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tap-to-Test Multilingual Spoken Phrases */}
        <div className="sample-prompts-wrap">
          <p className="sample-label">{c.tryVoiceLabel}</p>
          <div className="sample-grid">
            {c.samplePrompts.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                className="sample-chip"
                onClick={() => onSamplePhrase(p.text)}
                data-testid={`sample-prompt-${idx}`}
              >
                <Mic size={18} style={{ flexShrink: 0, color: 'var(--accent)' }} />
                <span>{p.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Daily 1-Tap Well-Being Check-In */}
      <button
        type="button"
        className={`checkin-bar ${checkedInToday ? 'done' : ''}`}
        onClick={onDailyCheckIn}
        data-testid="daily-checkin-btn"
      >
        <div>
          <p className="checkin-title">{checkedInToday ? c.checkinDone : c.checkinTitle}</p>
          <p className="checkin-sub">
            {checkedInToday && senior.lastCheckInAt
              ? `Recorded at ${senior.lastCheckInAt} - Beat ${senior.beatCode}`
              : c.checkinSub}
          </p>
        </div>
        <CheckCircle2 size={36} strokeWidth={2.4} style={{ flexShrink: 0 }} />
      </button>

      {/* The Four Calm Doors */}
      <nav className="doors-grid" aria-label="Main Services">
        <button
          type="button"
          className="door-card door-sos"
          onClick={() => onNavigate('sos')}
          data-testid="door-sos"
        >
          <div className="door-icon">
            <ShieldAlert size={28} />
          </div>
          <div>
            <h3 className="door-title">{c.doors.sos.title}</h3>
            <p className="door-sub">{c.doors.sos.sub}</p>
          </div>
        </button>

        <button
          type="button"
          className="door-card"
          onClick={() => onNavigate('services')}
          data-testid="door-services"
        >
          <div className="door-icon">
            <HeartHandshake size={28} />
          </div>
          <div>
            <h3 className="door-title">{c.doors.services.title}</h3>
            <p className="door-sub">{c.doors.services.sub}</p>
          </div>
        </button>

        <button
          type="button"
          className="door-card"
          onClick={() => onNavigate('grievance')}
          data-testid="door-grievance"
        >
          <div className="door-icon">
            <FileText size={28} />
          </div>
          <div>
            <h3 className="door-title">{c.doors.grievance.title}</h3>
            <p className="door-sub">{c.doors.grievance.sub}</p>
          </div>
        </button>

        <button
          type="button"
          className="door-card"
          onClick={() => onNavigate('care')}
          data-testid="door-care"
        >
          <div className="door-icon">
            <Pill size={28} />
          </div>
          <div>
            <h3 className="door-title">{c.doors.care.title}</h3>
            <p className="door-sub">{c.doors.care.sub}</p>
          </div>
        </button>
      </nav>
    </div>
  );
};
