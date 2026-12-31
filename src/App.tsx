import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  Contrast,
  Cpu,
  Eye,
  Mic,
  RotateCcw,
  Shield,
  ShieldAlert,
  Type,
  Volume2
} from 'lucide-react';
import { COPY } from './data/i18n';
import {
  GOA_SENIOR_ROSTER,
  INITIAL_CONSENT,
  INITIAL_GRIEVANCES,
  INITIAL_LOCATION_PINGS,
  INITIAL_REMINDERS,
  INITIAL_SERVICE_REQUESTS,
  INITIAL_SOS_ALERTS,
  INITIAL_VISITS
} from './data/seed';
import {
  BHASHINI_LANG_CODES,
  DEFAULT_BHASHINI_CONFIG,
  runBhashiniPipeline
} from './lib/bhashini';
import {
  onVoiceStateChange,
  playNaturalVoice,
  preloadCoreVoiceClips,
  resolveClipForLang,
  stopNaturalVoice,
  type VoiceClipId
} from './lib/voicePlayer';
import { classifyVoiceIntent } from './lib/intent';
import {
  enforceTicketPrivacy,
  pruneExpiredLocationPings,
  resolveSosRecipients
} from './lib/privacy';
import { SeniorHome } from './components/SeniorHome';
import { SosAndProtectionView } from './components/SosAndProtectionView';
import { ServicesView } from './components/ServicesView';
import { GrievanceView } from './components/GrievanceView';
import { CareAndPrivacyView } from './components/CareAndPrivacyView';
import { BeatOfficerView } from './components/BeatOfficerView';
import { ControlRoomView } from './components/ControlRoomView';
import { BhashiniConsoleView } from './components/BhashiniConsoleView';
import type {
  AppRole,
  BhashiniConfig,
  BhashiniTrace,
  ConsentSettings,
  FieldVisitLog,
  GrievanceTicket,
  IntentResult,
  LangCode,
  LocationPing,
  ReminderItem,
  SeniorProfile,
  SeniorScreen,
  ServiceRequest,
  SosAlert
} from './types';

type SpeechRecognitionCtor = new () => {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

export function App() {
  const [role, setRole] = useState<AppRole>('senior');
  const [kioskMode, setKioskMode] = useState(false);
  const [screen, setScreen] = useState<SeniorScreen>('home');
  const [lang, setLang] = useState<LangCode>('en');
  const [fontScale, setFontScale] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [highContrast, setHighContrast] = useState(false);

  const [seniors, setSeniors] = useState<SeniorProfile[]>(GOA_SENIOR_ROSTER);
  const [consent, setConsent] = useState<ConsentSettings>(INITIAL_CONSENT);
  const [reminders, setReminders] = useState<ReminderItem[]>(INITIAL_REMINDERS);
  const [tickets, setTickets] = useState<GrievanceTicket[]>(INITIAL_GRIEVANCES);
  const [sosAlerts, setSosAlerts] = useState<SosAlert[]>(INITIAL_SOS_ALERTS);
  const [visits, setVisits] = useState<FieldVisitLog[]>(INITIAL_VISITS);
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>(INITIAL_SERVICE_REQUESTS);
  const [locationPings, setLocationPings] = useState<LocationPing[]>(INITIAL_LOCATION_PINGS);
  const [bhashiniConfig, setBhashiniConfig] = useState<BhashiniConfig>(DEFAULT_BHASHINI_CONFIG);
  const [traces, setTraces] = useState<BhashiniTrace[]>([]);

  // Voice Interaction State
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastTranscript, setLastTranscript] = useState('');
  const [pendingIntent, setPendingIntent] = useState<IntentResult | null>(null);
  const [lastIntent, setLastIntent] = useState<IntentResult | null>(null);
  const [voiceReply, setVoiceReply] = useState('');
  const [lastClipId, setLastClipId] = useState<VoiceClipId | undefined>('en_greeting');
  const [grievanceDraft, setGrievanceDraft] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const recognitionRef = useRef<InstanceType<SpeechRecognitionCtor> | null>(null);
  const primarySenior = seniors[0];
  const activePrimarySos =
    sosAlerts.find((a) => a.seniorId === primarySenior.id && a.status !== 'Resolved') || null;

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3600);
  }, []);

  useEffect(() => {
    onVoiceStateChange(setIsSpeaking);
    preloadCoreVoiceClips();
    return () => stopNaturalVoice();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-scale', fontScale);
    document.documentElement.setAttribute('data-contrast', highContrast ? 'high' : 'standard');
  }, [fontScale, highContrast]);

  useEffect(() => {
    setToast(null);
  }, [role, screen]);

  const handleDailyCheckIn = useCallback(() => {
    const timeLocale = lang === 'hi' ? 'hi-IN' : lang === 'mr' || lang === 'kok' ? 'mr-IN' : 'en-IN';
    const timeStr = new Date().toLocaleTimeString(timeLocale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: lang === 'en'
    });
    setSeniors((prev) =>
      prev.map((s, idx) =>
        idx === 0 ? { ...s, checkInStatus: 'ok', lastCheckInAt: `${COPY[lang].todayPrefix}, ${timeStr}` } : s
      )
    );
    const spoken = COPY[lang].checkinDone;
    const clip = resolveClipForLang(lang, 'checkin');
    setLastClipId(clip);
    playNaturalVoice(clip, spoken, lang);
    showToast(spoken);
  }, [lang, showToast]);

  const handleTriggerSos = useCallback(
    (method: SosAlert['triggerMethod']) => {
      const policy = resolveSosRecipients(consent);
      const id = `SOS-GA-${Math.floor(910 + Math.random() * 89)}`;
      const newAlert: SosAlert = {
        id,
        seniorId: primarySenior.id,
        seniorName: primarySenior.name,
        district: primarySenior.district,
        policeStation: primarySenior.policeStation,
        beatCode: primarySenior.beatCode,
        triggeredAt: new Date().toLocaleTimeString('en-IN', { hour12: true }),
        triggerMethod: method,
        locationLabel: primarySenior.address,
        lat: 15.4909,
        lng: 73.8278,
        sharedWithPolice: policy.shareLocationWithPolice,
        sharedWithFamily: policy.shareLocationWithFamily,
        status: 'Active',
        assignedOfficer: primarySenior.beatOfficerName,
        notes: policy.policySummary
      };
      setSosAlerts((prev) => [newAlert, ...prev]);
      setLocationPings((prev) => [
        {
          id: `ping-sos-${Date.now()}`,
          timestamp: Date.now(),
          lat: 15.4909,
          lng: 73.8278,
          label: `SOS Alert ${id}`,
          kind: 'emergency'
        },
        ...prev
      ]);
      const msg = `${COPY[lang].sosActiveBanner} (${id})`;
      const clip = resolveClipForLang(lang, 'sos');
      setLastClipId(clip);
      playNaturalVoice(clip, msg, lang);
      showToast(msg);
      setScreen('sos');
    },
    [consent, lang, primarySenior, showToast]
  );

  const handleCreateGrievance = useCallback(
    (category: GrievanceTicket['category'], summary: string, confidentialFlag: boolean) => {
      const seq = 1043 + tickets.length;
      const raw: GrievanceTicket = {
        id: `SNG-GA-2026-${seq}`,
        seniorId: primarySenior.id,
        seniorName: primarySenior.name,
        district: primarySenior.district,
        policeStation: primarySenior.policeStation,
        language: lang,
        category,
        department:
          category === 'Pension & DSSS'
            ? 'Directorate of Social Welfare (DSSS)'
            : category === 'Healthcare'
              ? 'Directorate of Health Services'
              : category === 'Police & Safety'
                ? 'Goa Police Senior Citizen Cell'
                : 'Goa Online / Elderline 14567 Desk',
        summary,
        originalUtterance: summary,
        status: 'Registered',
        createdAt: new Date().toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit'
        }),
        elderlineRef: `EL-14567-GA-${8850 + tickets.length}`,
        confidential: confidentialFlag,
        visibleToFamily: !confidentialFlag,
        maintenanceTribunalRouted: confidentialFlag,
        slaDaysRemaining: confidentialFlag ? 2 : 7,
        updates: [
          {
            time: 'Just now',
            note: confidentialFlag
              ? 'Confidential report sealed. Family access blocked. Routed to Elderline 14567 & Maintenance Tribunal.'
              : 'Registered via Sangath multilingual voice and linked to Elderline 14567.'
          }
        ]
      };
      const enforced = enforceTicketPrivacy(raw);
      setTickets((prev) => [enforced, ...prev]);
      const msg = enforced.confidential
        ? `Confidential report ${enforced.id} sealed (hidden from family).`
        : `Complaint ${enforced.id} registered with Elderline ref ${enforced.elderlineRef}.`;
      const clip = enforced.confidential
        ? resolveClipForLang(lang, 'confidential')
        : (`${lang}_grievance_draft` as VoiceClipId);
      setLastClipId(clip);
      playNaturalVoice(clip, msg, lang);
      showToast(msg);
    },
    [lang, primarySenior, showToast, tickets.length]
  );

  const handleCreateServiceRequest = useCallback(
    (type: ServiceRequest['type'], detail: string, preferredSlot: string) => {
      const req: ServiceRequest = {
        id: `SRV-${302 + serviceRequests.length}`,
        seniorId: primarySenior.id,
        seniorName: primarySenior.name,
        district: primarySenior.district,
        type,
        detail,
        preferredSlot,
        status: 'Requested',
        assignedTo:
          type === 'Doctor Home Visit'
            ? 'UHC Panaji Mobile Medical Unit'
            : 'Ananya Shirodkar (Verified Volunteer #GA-V-209)',
        createdAt: 'Just now'
      };
      setServiceRequests((prev) => [req, ...prev]);
      const clip: VoiceClipId =
        type === 'Doctor Home Visit' ? resolveClipForLang(lang, 'doctor') : 'en_volunteer';
      setLastClipId(clip);
      playNaturalVoice(clip, `${type} scheduled`, lang);
      showToast(`${type} scheduled (${req.id})`);
    },
    [lang, primarySenior, serviceRequests.length, showToast]
  );

  const processUtterance = useCallback(
    async (spokenText: string, activeLang: LangCode = lang, fromMic = false) => {
      setLastTranscript(spokenText);
      const intentRes = classifyVoiceIntent(spokenText, activeLang);
      const pipeline = await runBhashiniPipeline({
        text: spokenText,
        lang: activeLang,
        config: bhashiniConfig,
        normalizedEnglishFallback: intentRes.normalizedEnglish,
        outputPreview: intentRes.spokenResponse
      });

      setTraces((prev) => [pipeline.trace, ...prev]);
      setLastIntent(intentRes);
      setVoiceReply(intentRes.spokenResponse);
      const clip = intentRes.voiceClipId as VoiceClipId | undefined;
      setLastClipId(clip);
      playNaturalVoice(clip, intentRes.spokenResponse, activeLang, { afterMic: fromMic });

      if (screen === 'grievance') {
        setGrievanceDraft(spokenText);
        return;
      }

      if (!intentRes.requiresConfirmation) {
        setPendingIntent(null);
        if (intentRes.intent === 'checkin') {
          const timeLocale = activeLang === 'hi' ? 'hi-IN' : activeLang === 'mr' || activeLang === 'kok' ? 'mr-IN' : 'en-IN';
          const timeStr = new Date().toLocaleTimeString(timeLocale, {
            hour: '2-digit',
            minute: '2-digit',
            hour12: activeLang === 'en'
          });
          setSeniors((prev) =>
            prev.map((s, idx) =>
              idx === 0 ? { ...s, checkInStatus: 'ok', lastCheckInAt: `${COPY[activeLang].todayPrefix}, ${timeStr}` } : s
            )
          );
        } else if (intentRes.targetScreen && intentRes.targetScreen !== 'home') {
          setScreen(intentRes.targetScreen);
        }
      } else {
        setPendingIntent(intentRes);
      }
    },
    [bhashiniConfig, lang, screen]
  );

  const startVoiceCapture = useCallback(() => {
    stopNaturalVoice();
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Rec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Rec) {
      const fallbackPhrase = COPY[lang].samplePrompts[0].text;
      showToast(COPY[lang].toasts.micUnavailable);
      void processUtterance(fallbackPhrase, lang);
      return;
    }

    try {
      const rec = new Rec();
      rec.lang = BHASHINI_LANG_CODES[lang].bcp47;
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript || '';
        setIsListening(false);
        if (transcript) {
          void processUtterance(transcript, lang, true);
        }
      };
      rec.onerror = () => {
        setIsListening(false);
        showToast(COPY[lang].toasts.micUnclear);
      };
      rec.onend = () => setIsListening(false);
      recognitionRef.current = rec;
      setIsListening(true);
      rec.start();
    } catch {
      setIsListening(false);
    }
  }, [lang, processUtterance, showToast]);

  const stopVoiceCapture = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const handleConfirmPendingIntent = useCallback(() => {
    if (!pendingIntent) return;
    if (pendingIntent.intent === 'sos') {
      handleTriggerSos('Voice Command');
    } else if (
      pendingIntent.intent === 'confidential_protection' ||
      pendingIntent.intent === 'scam_guard'
    ) {
      const prefix =
        pendingIntent.intent === 'scam_guard' ? '[Cyber Scam 1930 Alert] ' : '';
      handleCreateGrievance('Abuse / Abandonment / Fraud', `${prefix}${lastTranscript}`, true);
      setScreen('grievance');
    } else if (pendingIntent.intent === 'grievance') {
      handleCreateGrievance(
        pendingIntent.category || 'Civic & Utility',
        lastTranscript,
        Boolean(pendingIntent.confidential)
      );
      setScreen('grievance');
    } else if (pendingIntent.intent === 'healthcare') {
      handleCreateServiceRequest('Doctor Home Visit', lastTranscript, 'Tomorrow, 10:30 AM');
      setScreen('services');
    } else if (
      pendingIntent.intent === 'volunteer' ||
      pendingIntent.intent === 'wellbeing_comfort'
    ) {
      handleCreateServiceRequest('Verified Volunteer', lastTranscript, 'Tomorrow, 11:00 AM');
      setScreen('services');
    }
    setPendingIntent(null);
  }, [
    handleCreateGrievance,
    handleCreateServiceRequest,
    handleTriggerSos,
    lastTranscript,
    pendingIntent
  ]);

  const handlePruneLocations = useCallback(() => {
    const next = pruneExpiredLocationPings(locationPings, consent.locationRetentionHours);
    const removed = locationPings.length - next.length;
    setLocationPings(next);
    return removed;
  }, [consent.locationRetentionHours, locationPings]);

  const handleToggleReminder = useCallback(
    (id: string) => {
      setReminders((prev) =>
        prev.map((r) => (r.id === id ? { ...r, taken: !r.taken } : r))
      );
      showToast(COPY[lang].toasts.reminderUpdated);
    },
    [lang, showToast]
  );

  const handleResetDemo = () => {
    stopNaturalVoice();
    setSeniors(GOA_SENIOR_ROSTER);
    setConsent(INITIAL_CONSENT);
    setReminders(INITIAL_REMINDERS);
    setTickets(INITIAL_GRIEVANCES);
    setSosAlerts(INITIAL_SOS_ALERTS);
    setVisits(INITIAL_VISITS);
    setServiceRequests(INITIAL_SERVICE_REQUESTS);
    setLocationPings(INITIAL_LOCATION_PINGS);
    setPendingIntent(null);
    setLastIntent(null);
    setVoiceReply('');
    setLastTranscript('');
    setScreen('home');
    setRole('senior');
    showToast(COPY[lang].toasts.demoReset);
  };

  const c = COPY[lang];

  return (
    <div className="app-root">
      {/* Unified Frosted Top Bar - Brand + Language + Accessibility + SOS */}
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand-lockup">
            <div className="brand-mark" aria-hidden="true">
              <Mic size={20} />
            </div>
            <div>
              <h1 className="brand-title">{c.appName}</h1>
              <p className="brand-sub">{c.tagline}</p>
            </div>
          </div>

          {role === 'senior' && (
            <div className="lang-strip" role="group" aria-label="Language Selector">
              {(['kok', 'mr', 'hi', 'en'] as LangCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  className={`lang-btn ${lang === code ? 'active' : ''}`}
                  onClick={() => {
                    setLang(code);
                    setPendingIntent(null);
                    setLastIntent(null);
                    setVoiceReply('');
                    setLastTranscript('');
                    const clip = resolveClipForLang(code, 'greeting');
                    setLastClipId(clip);
                    playNaturalVoice(clip, COPY[code].greeting, code);
                  }}
                  aria-pressed={lang === code}
                  data-testid={`lang-btn-${code}`}
                >
                  {BHASHINI_LANG_CODES[code].native}
                </button>
              ))}
            </div>
          )}

          <div className="topbar-actions">
            {role === 'senior' && (
              <>
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() => {
                    const clip = resolveClipForLang(lang, 'greeting');
                    setLastClipId(clip);
                    playNaturalVoice(clip, `${c.greeting}. ${c.micSub}`, lang);
                  }}
                  aria-label={c.listenPage}
                >
                  <Volume2 size={16} /> {c.listenPage}
                </button>
                <button
                  type="button"
                  className={`pill-btn ${fontScale !== 'normal' ? 'active' : ''}`}
                  onClick={() =>
                    setFontScale((s) =>
                      s === 'normal' ? 'large' : s === 'large' ? 'xlarge' : 'normal'
                    )
                  }
                  aria-label="Increase text size"
                  data-testid="font-scale-btn"
                >
                  <Type size={16} />
                  {fontScale === 'normal' ? c.nav.fontNormal : fontScale === 'large' ? c.nav.fontLarge : c.nav.fontXlarge}
                </button>
                <button
                  type="button"
                  className={`pill-btn ${highContrast ? 'active' : ''}`}
                  onClick={() => setHighContrast((v) => !v)}
                  aria-label="Toggle high contrast mode"
                  data-testid="contrast-toggle-btn"
                >
                  <Contrast size={16} />
                </button>
                {screen !== 'sos' && (
                  <button
                    type="button"
                    className="pill-btn pill-sos"
                    onClick={() => setScreen('sos')}
                    data-testid="top-sos-pill"
                  >
                    <ShieldAlert size={16} /> {c.nav.sosBtn}
                  </button>
                )}
              </>
            )}
            {kioskMode && (
              <button
                type="button"
                className="pill-btn"
                onClick={() => setKioskMode(false)}
              >
                <Eye size={15} /> {c.nav.viewsBtn}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Whisper-Quiet Civic Views Strip (Hidden cleanly in Pure Senior Mode) */}
      {!kioskMode && (
        <div className="civic-strip" aria-label="Role Switcher">
          <div className="civic-strip-inner">
            <span className="civic-label">{c.nav.govBadge}</span>
            <div className="role-tabs">
              <button
                type="button"
                className={`role-tab ${role === 'senior' ? 'active' : ''}`}
                onClick={() => setRole('senior')}
                data-testid="role-tab-senior"
              >
                <Mic size={13} /> {c.nav.seniorApp}
              </button>
              <button
                type="button"
                className={`role-tab ${role === 'officer' ? 'active' : ''}`}
                onClick={() => setRole('officer')}
                data-testid="role-tab-officer"
              >
                <Shield size={13} /> {c.nav.beatOfficer}
              </button>
              <button
                type="button"
                className={`role-tab ${role === 'control' ? 'active' : ''}`}
                onClick={() => setRole('control')}
                data-testid="role-tab-control"
              >
                <Activity size={13} /> {c.nav.stateControl}
              </button>
              <button
                type="button"
                className={`role-tab ${role === 'bhashini' ? 'active' : ''}`}
                onClick={() => setRole('bhashini')}
                data-testid="role-tab-bhashini"
              >
                <Cpu size={13} /> {c.nav.bhashiniApi}
              </button>
              <button
                type="button"
                className="role-tab role-tab-ghost"
                onClick={() => {
                  setRole('senior');
                  setKioskMode(true);
                }}
                title={c.nav.pureSenior}
              >
                <Eye size={13} /> {c.nav.pureSenior}
              </button>
              <button
                type="button"
                className="role-tab role-tab-ghost"
                onClick={handleResetDemo}
                title="Reset demo data"
              >
                <RotateCcw size={13} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT BY ROLE */}
      {role === 'senior' && (
        <main className={screen === 'home' ? 'senior-workspace' : 'senior-subshell'}>

          {screen === 'home' && (
            <SeniorHome
              lang={lang}
              senior={primarySenior}
              consent={consent}
              reminders={reminders}
              isListening={isListening}
              isSpeaking={isSpeaking}
              lastTranscript={lastTranscript}
              pendingIntent={pendingIntent}
              lastIntent={lastIntent}
              voiceReply={voiceReply}
              onStartVoice={startVoiceCapture}
              onStopVoice={stopVoiceCapture}
              onStopSpeaking={stopNaturalVoice}
              onSamplePhrase={(text) => void processUtterance(text, lang)}
              onConfirmIntent={handleConfirmPendingIntent}
              onCancelIntent={() => {
                stopNaturalVoice();
                setPendingIntent(null);
                setVoiceReply('');
              }}
              onDailyCheckIn={handleDailyCheckIn}
              onToggleReminder={handleToggleReminder}
              onNavigate={setScreen}
              onReplayVoice={() => playNaturalVoice(lastClipId, voiceReply, lang)}
            />
          )}

          {screen === 'sos' && (
            <SosAndProtectionView
              lang={lang}
              senior={primarySenior}
              consent={consent}
              activeSos={activePrimarySos}
              onBack={() => setScreen('home')}
              onTriggerSos={handleTriggerSos}
              onSubmitConfidentialReport={(issue, notes) =>
                handleCreateGrievance('Abuse / Abandonment / Fraud', `${issue}: ${notes}`, true)
              }
            />
          )}

          {screen === 'services' && (
            <ServicesView
              lang={lang}
              senior={primarySenior}
              serviceRequests={serviceRequests}
              onBack={() => setScreen('home')}
              onCreateServiceRequest={handleCreateServiceRequest}
              onSpeakText={(t) =>
                playNaturalVoice(
                  t.includes('Senior Citizen ID') ? (`${lang}_id_card` as VoiceClipId) : undefined,
                  t,
                  lang
                )
              }
            />
          )}

          {screen === 'grievance' && (
            <GrievanceView
              lang={lang}
              tickets={tickets}
              isListening={isListening}
              draftText={grievanceDraft}
              onDraftChange={setGrievanceDraft}
              onStartVoice={startVoiceCapture}
              onBack={() => setScreen('home')}
              onSubmitGrievance={handleCreateGrievance}
              onSpeakText={(t) => playNaturalVoice(undefined, t, lang)}
            />
          )}

          {screen === 'care' && (
            <CareAndPrivacyView
              lang={lang}
              reminders={reminders}
              consent={consent}
              locationPings={locationPings}
              onBack={() => setScreen('home')}
              onToggleReminder={handleToggleReminder}
              onUpdateConsent={setConsent}
              onPruneLocations={handlePruneLocations}
              onSpeakText={(t) => playNaturalVoice(undefined, t, lang)}
            />
          )}
        </main>
      )}

      {role === 'officer' && (
        <BeatOfficerView
          seniors={seniors}
          sosAlerts={sosAlerts}
          visits={visits}
          onUpdateSosStatus={(id, status) => {
            setSosAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
            showToast(`SOS ${id} updated to ${status}`);
          }}
          onLogFieldVisit={(seniorId, outcome, notes) => {
            const target = seniors.find((s) => s.id === seniorId);
            if (!target) return;
            const log: FieldVisitLog = {
              id: `VST-${402 + visits.length}`,
              seniorId: target.id,
              seniorName: target.name,
              officerName: target.beatOfficerName,
              beatCode: target.beatCode,
              timestamp: 'Just now',
              geoTag: '15.4909 N, 73.8278 E (Verified Beat Geo-Tag)',
              outcome,
              notes
            };
            setVisits((prev) => [log, ...prev]);
            if (outcome === 'Safe & Assisted') {
              setSeniors((prev) =>
                prev.map((s) =>
                  s.id === seniorId
                    ? { ...s, checkInStatus: 'ok', lastCheckInAt: 'Verified by Beat Visit' }
                    : s
                )
              );
            }
            showToast(`Geo-tagged visit ${log.id} synced to Control Room.`);
          }}
        />
      )}

      {role === 'control' && (
        <ControlRoomView
          seniors={seniors}
          sosAlerts={sosAlerts}
          tickets={tickets}
          visits={visits}
          serviceRequests={serviceRequests}
        />
      )}

      {role === 'bhashini' && (
        <BhashiniConsoleView
          lang={lang}
          config={bhashiniConfig}
          traces={traces}
          onSaveConfig={setBhashiniConfig}
          onRunSampleTrace={(sampleLang, phrase) => void processUtterance(phrase, sampleLang)}
        />
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite" data-testid="app-toast">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
