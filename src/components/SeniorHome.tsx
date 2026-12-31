import React, { useState } from 'react';
import {
  Ambulance,
  BadgeCheck,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  IndianRupee,
  Lock,
  Mic,
  MicOff,
  PhoneCall,
  Send,
  Shield,
  ShieldAlert,
  ShieldBan,
  Square,
  Stethoscope,
  Sun,
  Volume2
} from 'lucide-react';
import { COPY } from '../data/i18n';
import {
  CarePrivacyArt,
  CheckInSunArt,
  DigitalIdQrArt,
  GoaSunriseBackdrop,
  MedicineVisualArt,
  SeniorPortraitAvatar,
  ServicesPassbookArt,
  SosBeaconArt,
  VoiceComplaintArt
} from './SeniorVisuals';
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

  const dateLocale =
    lang === 'hi' ? 'hi-IN' : lang === 'mr' || lang === 'kok' ? 'mr-IN' : 'en-IN';
  const todayLabel = new Date().toLocaleDateString(dateLocale, {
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
      {/* LEFT STAGE: The Living Voice Companion with Goa Sunrise Motif */}
      <section className="voice-sanctuary" aria-label="Voice Companion">
        <GoaSunriseBackdrop />
        <div className="sanctuary-content">
          <div className="hero-meta-row">
            <div className="hero-date-pill">
              <Sun size={14} style={{ color: 'var(--accent)' }} />
              <span>{todayLabel}</span>
            </div>
            <span className="bhashini-micro-tag">
              <Cpu size={12} /> {c.bhashiniBadge}
            </span>
          </div>

          <p className="greeting-line">{c.greeting}</p>

          {/* 3-Step Visual Pictogram Guide (100% Native Localized) */}
          <div className="visual-steps" aria-hidden="true">
            <span className="v-step"><Mic size={13} /> {c.steps[0]}</span>
            <span className="v-arrow">&rarr;</span>
            <span className="v-step"><Volume2 size={13} /> {c.steps[1]}</span>
            <span className="v-arrow">&rarr;</span>
            <span className="v-step v-step-green"><CheckCircle2 size={13} /> {c.steps[2]}</span>
          </div>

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
                  <strong>{c.inlineCards.scamTitle}</strong>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                    {c.inlineCards.scamSub}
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <SeniorPortraitAvatar size={46} />
                    <div>
                      <span style={{ fontSize: '0.68rem', letterSpacing: '0.06em', color: '#fde68a', fontWeight: 800 }}>
                        {c.inlineCards.idHeader}
                      </span>
                      <div style={{ fontSize: '1.02rem', fontWeight: 800, marginTop: 2 }}>
                        {c.seniorDisplayName} ({senior.age} {c.inlineCards.idAgeSuffix}) - {senior.id}
                      </div>
                    </div>
                  </div>
                  <DigitalIdQrArt size={46} />
                </div>
                <div className="id-grid">
                  <div>
                    <span className="id-k">{c.inlineCards.idPensionLabel}</span>
                    <span className="id-v">{c.dsssStatusDisplay}</span>
                  </div>
                  <div>
                    <span className="id-k">{c.inlineCards.idBusLabel}</span>
                    <span className="id-v">{c.inlineCards.idBusValue}</span>
                  </div>
                </div>
              </div>
            )}

            {lastIntent?.inlineCard === 'pension_status' && (
              <div className="inline-info-card" data-testid="inline-pension-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <strong>{c.inlineCards.pensionTitle}</strong>
                  <span className="badge badge-green">{c.inlineCards.pensionActiveBadge}</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--body)', marginTop: 4 }}>
                  {c.inlineCards.pensionLastCredited}: <strong>{senior.lastPensionDate}</strong> | {c.inlineCards.pensionIdLabel}: <strong>{senior.dsssId}</strong>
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
                {c.inlineCards.callBtnPrefix}: {lastIntent.callTarget.name} - {lastIntent.callTarget.phone}
              </a>
            )}

            {lastIntent?.inlineCard === 'scam_guard' && (
              <div style={{ marginBottom: 8 }}>
                <a href="tel:1930" className="btn btn-red btn-full" style={{ minHeight: 50 }}>
                  <PhoneCall size={19} /> {c.inlineCards.scamCallBtn}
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
                    ? c.inlineCards.scamConfirmBtn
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

        {/* 6 Crisp Pictorial Voice Chips */}
        <div className="sample-prompts-wrap">
          <p className="sample-label">{c.tryVoiceLabel}</p>
          <div className="sample-grid">
            {c.samplePrompts.map((p, idx) => {
              const chipIcon =
                idx === 0 ? (
                  <IndianRupee size={15} />
                ) : idx === 1 ? (
                  <ShieldBan size={15} />
                ) : idx === 2 ? (
                  <BadgeCheck size={15} />
                ) : idx === 3 ? (
                  <Stethoscope size={15} />
                ) : idx === 4 ? (
                  <PhoneCall size={15} />
                ) : (
                  <Lock size={15} />
                );
              const toneClass =
                idx === 1
                  ? 'chip-ico-red'
                  : idx === 0
                    ? 'chip-ico-amber'
                    : idx === 2
                      ? 'chip-ico-navy'
                      : idx === 3
                        ? 'chip-ico-teal'
                        : idx === 4
                          ? 'chip-ico-green'
                          : 'chip-ico-purple';
              return (
                <button
                  key={p.label}
                  type="button"
                  className="sample-chip"
                  onClick={() => onSamplePhrase(p.text)}
                  data-testid={`sample-prompt-${idx}`}
                >
                  <span className={`chip-ico ${toneClass}`}>{chipIcon}</span>
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        </div>
      </section>

      {/* RIGHT STAGE: Pictorial Living Day - Minimal Text, Maximum Clarity */}
      <div className="living-day">
        <div className="daily-strip">
          <button
            type="button"
            className={`checkin-bar ${checkedInToday ? 'done' : ''}`}
            onClick={onDailyCheckIn}
            data-testid="daily-checkin-btn"
          >
            <CheckInSunArt done={checkedInToday} />
            <div style={{ flex: 1 }}>
              <p className="checkin-title">{checkedInToday ? c.checkinDone : c.checkinTitle}</p>
              <p className="checkin-sub">
                {checkedInToday && senior.lastCheckInAt
                  ? `${
                      senior.lastCheckInAt === 'Verified by Beat Visit'
                        ? c.verifiedByBeatVisit
                        : senior.lastCheckInAt.replace(/^(Today|आज|आयज)/, c.todayPrefix).replace(/\s*(AM|PM|am|pm)/g, '')
                    } · ${c.beatLabel}`
                  : `${c.beatLabel} · ${c.checkinQuickSub}`}
              </p>
            </div>
          </button>

          <button
            type="button"
            className="next-med-card"
            onClick={() => (nextMed ? onToggleReminder(nextMed.id) : onNavigate('care'))}
            data-testid="home-next-med-btn"
          >
            <MedicineVisualArt />
            <div style={{ flex: 1 }}>
              <div className="next-med-k">
                {nextMed ? `${c.nextMedLabel} · ${c.reminderTimes[nextMed.titleKey]}` : c.nextMedLabel}
              </div>
              <div className="next-med-v">
                {nextMed ? c.reminders[nextMed.titleKey] : c.allMedsDone}
              </div>
            </div>
          </button>
        </div>

        {/* Sculpted Four Pictorial Doors (Big Custom Art + 2-3 Visual Pills, Minimal Prose) */}
        <nav className="doors-grid" aria-label="Main Services">
          <button
            type="button"
            className="door-card door-sos"
            onClick={() => onNavigate('sos')}
            data-testid="door-sos"
          >
            <div className="door-top">
              <SosBeaconArt />
              <span className="door-meta">{c.doorMeta.sos}</span>
            </div>
            <div>
              <h3 className="door-title">{c.doors.sos.title}</h3>
              <div className="door-visual-chips">
                <span className="mini-pill"><ShieldAlert size={13} /> {c.doorPills.sos[0]}</span>
                <span className="mini-pill"><Lock size={13} /> {c.doorPills.sos[1]}</span>
              </div>
            </div>
          </button>

          <button
            type="button"
            className="door-card door-services"
            onClick={() => onNavigate('services')}
            data-testid="door-services"
          >
            <div className="door-top">
              <ServicesPassbookArt />
              <span className="door-meta">{c.doorMeta.services}</span>
            </div>
            <div>
              <h3 className="door-title">{c.doors.services.title}</h3>
              <div className="door-visual-chips">
                <span className="mini-pill"><BadgeCheck size={13} /> {c.doorPills.services[0]}</span>
                <span className="mini-pill"><Stethoscope size={13} /> {c.doorPills.services[1]}</span>
              </div>
            </div>
          </button>

          <button
            type="button"
            className="door-card door-grievance"
            onClick={() => onNavigate('grievance')}
            data-testid="door-grievance"
          >
            <div className="door-top">
              <VoiceComplaintArt />
              <span className="door-meta">{c.doorMeta.grievance}</span>
            </div>
            <div>
              <h3 className="door-title">{c.doors.grievance.title}</h3>
              <div className="door-visual-chips">
                <span className="mini-pill"><Mic size={13} /> {c.doorPills.grievance[0]}</span>
                <span className="mini-pill"><CheckCircle2 size={13} /> {c.doorPills.grievance[1]}</span>
              </div>
            </div>
          </button>

          <button
            type="button"
            className="door-card door-care"
            onClick={() => onNavigate('care')}
            data-testid="door-care"
          >
            <div className="door-top">
              <CarePrivacyArt />
              <span className="door-meta">
                {pendingMeds} {c.doorMeta.careLeft} · {consent.shareLocationWithPolice ? c.gpsOn : c.gpsOff}
              </span>
            </div>
            <div>
              <h3 className="door-title">{c.doors.care.title}</h3>
              <div className="door-visual-chips">
                <span className="mini-pill"><Shield size={13} /> {c.doorPills.care[0]}</span>
                <span className="mini-pill"><HeartHandshake size={13} /> {c.doorPills.care[1]}</span>
              </div>
            </div>
          </button>
        </nav>

        {/* Always-Ready Pictorial 1-Tap Goa Helplines Strip */}
        <div className="quick-helplines" aria-label="Direct Emergency Helplines">
          <a href="tel:112" className="qh-item">
            <span className="qh-ico qh-ico-red"><Shield size={17} /></span>
            <div>
              <div className="qh-num">112</div>
              <div className="qh-lbl">{c.helplines.police}</div>
            </div>
          </a>
          <a href="tel:108" className="qh-item">
            <span className="qh-ico qh-ico-teal"><Ambulance size={17} /></span>
            <div>
              <div className="qh-num">108</div>
              <div className="qh-lbl">{c.helplines.ambulance}</div>
            </div>
          </a>
          <a href="tel:14567" className="qh-item">
            <span className="qh-ico qh-ico-amber"><PhoneCall size={17} /></span>
            <div>
              <div className="qh-num">14567</div>
              <div className="qh-lbl">{c.helplines.elderline}</div>
            </div>
          </a>
          <a href="tel:1930" className="qh-item">
            <span className="qh-ico qh-ico-purple"><ShieldBan size={17} /></span>
            <div>
              <div className="qh-num">1930</div>
              <div className="qh-lbl">{c.helplines.cyber}</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};
