import React, { useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Cpu,
  FileText,
  HeartHandshake,
  Lock,
  Mic,
  MicOff,
  PhoneCall,
  Pill,
  Send,
  ShieldAlert,
  ShieldBan,
  Square,
  Sun,
  Volume2
} from 'lucide-react';
import { COPY } from '../data/i18n';
import { BHASHINI_LANG_CODES } from '../lib/bhashini';
import type {
  ConsentSettings,
  IntentResult,
  LangCode,
  ReminderItem,
  SeniorProfile,
  SeniorScreen
} from '../types';

interface Props {
  lang: LangCode;
  senior: SeniorProfile;
  consent: ConsentSettings;
  reminders: ReminderItem[];
  isListening: boolean;
  isSpeaking: boolean;
  lastTranscript: string;
  pendingIntent: IntentResult | null;
  lastIntent: IntentResult | null;
  voiceReply: string;
  onStartVoice: () => void;
  onStopVoice: () => void;
  onStopSpeaking: () => void;
  onSamplePhrase: (text: string) => void;
  onConfirmIntent: () => void;
  onCancelIntent: () => void;
  onDailyCheckIn: () => void;
  onToggleReminder: (id: string) => void;
  onNavigate: (screen: SeniorScreen) => void;
  onReplayVoice: () => void;
}

export const SeniorHome: React.FC<Props> = ({
  lang,
  senior,
  consent,
  reminders,
  isListening,
  isSpeaking,
  lastTranscript,
  pendingIntent,
  lastIntent,
  voiceReply,
  onStartVoice,
  onStopVoice,
  onStopSpeaking,
  onSamplePhrase,
  onConfirmIntent,
  onCancelIntent,
  onDailyCheckIn,
  onToggleReminder,
  onNavigate,
  onReplayVoice
}) => {
  const c = COPY[lang];
  const [typedInput, setTypedInput] = useState('');
  const checkedInToday = senior.checkInStatus === 'ok';
  const nextMed = reminders.find((r) => !r.taken) || null;
  const pendingMeds = reminders.filter((r) => !r.taken).length;

  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });

  const handleTypedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = typedInput.trim();
    if (!cleaned) return;
    setTypedInput('');
    onSamplePhrase(cleaned);
  };

  return (
    <div className="home-split">
      {/* LEFT STAGE: The Living Voice Companion */}
      <section className="voice-sanctuary" aria-label="Voice Companion">
        <div className="hero-meta-row">
          <div className="hero-date-pill">
            <Sun size={14} style={{ color: 'var(--accent)' }} />
            <span>{todayLabel}</span>
          </div>
          <span className="bhashini-micro-tag">
            <Cpu size={12} /> BHASHINI {BHASHINI_LANG_CODES[lang].native} [{BHASHINI_LANG_CODES[lang].bhashini}]
          </span>
        </div>

        <p className="greeting-line">{c.greeting}</p>

        <div className="mic-wrap">
          <div className="mic-halo">
            <button
              type="button"
              className={`mic-orb ${isListening ? 'listening' : isSpeaking ? 'speaking' : ''}`}
              onClick={
                isListening ? onStopVoice : isSpeaking ? onStopSpeaking : onStartVoice
              }
              aria-label={
                isListening
                  ? c.micListening
                  : isSpeaking
                    ? c.stopVoice
                    : c.micPrompt
              }
              data-testid="home-mic-button"
            >
              {isListening ? (
                <>
                  <MicOff size={36} strokeWidth={2.4} />
                  <div className="wave-bars" aria-hidden="true">
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                  </div>
                </>
              ) : isSpeaking ? (
                <>
                  <div className="wave-bars" aria-hidden="true">
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                  </div>
                  <span style={{ fontSize: '0.74rem', fontWeight: 800, marginTop: 4 }}>
                    {c.orbSpeaking}
                  </span>
                </>
              ) : (
                <>
                  <Mic size={40} strokeWidth={2.4} />
                  <span style={{ fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.02em' }}>
                    {c.orbTap}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        <h2 className="mic-label">
          {isListening ? c.micListening : isSpeaking ? c.speakingLabel : c.micPrompt}
        </h2>
        <p className="mic-sub">{c.micSub}</p>

        {/* Conversational Reply + Instant Live Action Cards */}
        {(voiceReply || pendingIntent) && (
          <div
            className={`voice-reply-card ${
              lastIntent?.inlineCard === 'scam_guard'
                ? 'scam-alert'
                : pendingIntent?.confidential
                  ? 'confidential'
                  : ''
            }`}
            role="status"
            aria-live="polite"
            data-testid="voice-reply-card"
          >
            {lastTranscript && (
              <div className="bubble-user">
                {c.youLabel}: &quot;{lastTranscript}&quot;
              </div>
            )}

            {lastIntent?.inlineCard === 'scam_guard' && (
              <div className="inline-scam-banner" data-testid="inline-scam-guard">
                <ShieldBan size={22} style={{ flexShrink: 0 }} />
                <div>
                  <strong>STOP - LIKELY PHONE SCAM DETECTED</strong>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                    Never share OTP, PIN, or money. Goa Police &amp; banks NEVER do &quot;digital arrest&quot;.
                  </div>
                </div>
              </div>
            )}

            {pendingIntent?.confidential && lastIntent?.inlineCard !== 'scam_guard' && (
              <div style={{ marginBottom: 8 }}>
                <span className="badge badge-purple">
                  <Lock size={14} /> {c.confidentialBadge}
                </span>
              </div>
            )}

            <p className="bubble-sangath">{voiceReply}</p>

            {lastIntent?.inlineCard === 'digital_id' && (
              <div className="id-card" style={{ marginBottom: 10, padding: 14 }} data-testid="inline-digital-id">
                <div className="id-card-top" style={{ paddingBottom: 8, marginBottom: 8 }}>
                  <div>
                    <span style={{ fontSize: '0.68rem', letterSpacing: '0.06em', color: '#fde68a', fontWeight: 800 }}>
                      GOA DIGITAL SENIOR ID &amp; KTC BUS PASS
                    </span>
                    <div style={{ fontSize: '1.05rem', fontWeight: 800, marginTop: 2 }}>
                      {senior.name} ({senior.age}y) - {senior.id}
                    </div>
                  </div>
                  <span className="badge badge-green">
                    <BadgeCheck size={14} /> 50% KTC
                  </span>
                </div>
                <div className="id-grid">
                  <div>
                    <span className="id-k">DSSS Pension</span>
                    <span className="id-v">{senior.dsssStatus}</span>
                  </div>
                  <div>
                    <span className="id-k">Blood &amp; Helplines</span>
                    <span className="id-v">{senior.bloodGroup} | 112 · 108 · 14567</span>
                  </div>
                </div>
              </div>
            )}

            {lastIntent?.inlineCard === 'pension_status' && (
              <div className="inline-info-card" data-testid="inline-pension-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <strong>Dayanand Social Security Scheme (DSSS)</strong>
                  <span className="badge badge-green">Active · Rs 2,000/mo</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--body)', marginTop: 4 }}>
                  Last Credited: <strong>{senior.lastPensionDate}</strong> | ID: <strong>{senior.dsssId}</strong>
                </div>
              </div>
            )}

            {lastIntent?.inlineCard === 'direct_call' && lastIntent.callTarget && (
              <a
                href={`tel:${lastIntent.callTarget.phone}`}
                className="btn btn-green btn-full"
                style={{ minHeight: 62, fontSize: '1rem', marginBottom: 10 }}
                data-testid="inline-call-card"
              >
                <PhoneCall size={22} />
                Call {lastIntent.callTarget.name} - {lastIntent.callTarget.phone}
              </a>
            )}

            {lastIntent?.inlineCard === 'scam_guard' && (
              <div style={{ marginBottom: 8 }}>
                <a href="tel:1930" className="btn btn-red btn-full" style={{ minHeight: 50 }}>
                  <PhoneCall size={19} /> Call Cyber Crime Helpline 1930
                </a>
              </div>
            )}

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', marginBottom: pendingIntent?.requiresConfirmation ? 10 : 2 }}>
              <button
                type="button"
                className="pill-btn"
                style={{ minHeight: 42 }}
                onClick={isSpeaking ? onStopSpeaking : onReplayVoice}
              >
                {isSpeaking ? <Square size={15} /> : <Volume2 size={15} />}
                {isSpeaking ? c.stopVoice : c.listenPage}
              </button>
            </div>

            {pendingIntent?.requiresConfirmation && (
              <div className="confirm-row">
                <button
                  type="button"
                  className={
                    pendingIntent.intent === 'sos' || pendingIntent.intent === 'scam_guard'
                      ? 'btn btn-red'
                      : 'btn btn-green'
                  }
                  onClick={onConfirmIntent}
                  data-testid="voice-confirm-yes"
                >
                  {pendingIntent.intent === 'scam_guard'
                    ? 'Alert 1930 & Beat Officer'
                    : c.confirmYes}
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

            {!pendingIntent?.requiresConfirmation && lastIntent?.quickSuggestions && (
              <div className="suggestion-row">
                {lastIntent.quickSuggestions.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    className="suggestion-pill"
                    onClick={() => onSamplePhrase(s.utterance)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Quiet Type-or-Speak Pill Bar */}
        <form className="type-speak-form" onSubmit={handleTypedSubmit}>
          <input
            type="text"
            className="type-speak-input"
            placeholder={c.typePlaceholder}
            value={typedInput}
            onChange={(e) => setTypedInput(e.target.value)}
            aria-label="Speak or type your message to Sangath"
            data-testid="home-text-input"
          />
          <button
            type="submit"
            className="type-speak-send"
            aria-label="Send message"
            data-testid="home-text-send"
          >
            <Send size={16} /> {c.askBtn}
          </button>
        </form>

        {/* 6 Crisp Spoken Phrases */}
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
                <Mic size={15} style={{ flexShrink: 0, color: 'var(--accent)' }} />
                <span>{p.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* RIGHT STAGE: The Senior's Living Day - All Core Features Above the Fold */}
      <div className="living-day">
        <div className="daily-strip">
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
                  ? `Saved ${senior.lastCheckInAt} - Beat ${senior.beatCode}`
                  : c.checkinSub}
              </p>
            </div>
            <CheckCircle2 size={32} strokeWidth={2.4} style={{ flexShrink: 0 }} />
          </button>

          <button
            type="button"
            className="next-med-card"
            onClick={() => (nextMed ? onToggleReminder(nextMed.id) : onNavigate('care'))}
            data-testid="home-next-med-btn"
          >
            <div>
              <div className="next-med-k">
                {nextMed ? `${c.nextMedLabel} - ${nextMed.time}` : c.nextMedLabel}
              </div>
              <div className="next-med-v">
                {nextMed ? c.reminders[nextMed.titleKey] : c.allMedsDone}
              </div>
            </div>
            <Pill size={24} style={{ flexShrink: 0, color: 'var(--teal)' }} />
          </button>
        </div>

        {/* Sculpted Four Calm Doors */}
        <nav className="doors-grid" aria-label="Main Services">
          <button
            type="button"
            className="door-card door-sos"
            onClick={() => onNavigate('sos')}
            data-testid="door-sos"
          >
            <div className="door-top">
              <div className="door-icon">
                <ShieldAlert size={25} />
              </div>
              <span className="door-meta">{c.doorMeta.sos}</span>
            </div>
            <div>
              <h3 className="door-title">{c.doors.sos.title}</h3>
              <p className="door-sub">{c.doors.sos.sub}</p>
            </div>
          </button>

          <button
            type="button"
            className="door-card door-services"
            onClick={() => onNavigate('services')}
            data-testid="door-services"
          >
            <div className="door-top">
              <div className="door-icon">
                <HeartHandshake size={25} />
              </div>
              <span className="door-meta">{c.doorMeta.services}</span>
            </div>
            <div>
              <h3 className="door-title">{c.doors.services.title}</h3>
              <p className="door-sub">{c.doors.services.sub}</p>
            </div>
          </button>

          <button
            type="button"
            className="door-card door-grievance"
            onClick={() => onNavigate('grievance')}
            data-testid="door-grievance"
          >
            <div className="door-top">
              <div className="door-icon">
                <FileText size={25} />
              </div>
              <span className="door-meta">{c.doorMeta.grievance}</span>
            </div>
            <div>
              <h3 className="door-title">{c.doors.grievance.title}</h3>
              <p className="door-sub">{c.doors.grievance.sub}</p>
            </div>
          </button>

          <button
            type="button"
            className="door-card door-care"
            onClick={() => onNavigate('care')}
            data-testid="door-care"
          >
            <div className="door-top">
              <div className="door-icon">
                <Pill size={25} />
              </div>
              <span className="door-meta">
                {pendingMeds} {c.doorMeta.careLeft} · GPS {consent.shareLocationWithPolice ? 'ON' : 'OFF'}
              </span>
            </div>
            <div>
              <h3 className="door-title">{c.doors.care.title}</h3>
              <p className="door-sub">{c.doors.care.sub}</p>
            </div>
          </button>
        </nav>

        {/* Always-Ready 1-Tap Goa Helplines Strip */}
        <div className="quick-helplines" aria-label="Direct Emergency Helplines">
          <a href="tel:112" className="qh-item">
            <span className="qh-num">112</span>
            <span className="qh-lbl">Goa Police</span>
          </a>
          <a href="tel:108" className="qh-item">
            <span className="qh-num">108</span>
            <span className="qh-lbl">Ambulance</span>
          </a>
          <a href="tel:14567" className="qh-item">
            <span className="qh-num">14567</span>
            <span className="qh-lbl">Elderline</span>
          </a>
          <a href="tel:1930" className="qh-item">
            <span className="qh-num">1930</span>
            <span className="qh-lbl">Cyber Scam</span>
          </a>
        </div>
      </div>
    </div>
  );
};
