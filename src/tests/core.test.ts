import { describe, expect, it } from 'vitest';
import { classifyVoiceIntent } from '../lib/intent';
import {
  buildAssistedConsent,
  enforceTicketPrivacy,
  getFamilyVisibleTickets,
  MAX_ROUTINE_LOCATION_RETENTION_HOURS,
  pruneExpiredLocationPings,
  resolveSosRecipients
} from '../lib/privacy';
import {
  BHASHINI_LANG_CODES,
  buildDhruvaTranslationPayload,
  buildDhruvaTtsPayload,
  buildUlcaConfigPayload,
  DEFAULT_BHASHINI_CONFIG,
  runBhashiniPipeline
} from '../lib/bhashini';
import { INITIAL_CONSENT, INITIAL_GRIEVANCES, INITIAL_LOCATION_PINGS } from '../data/seed';
import type { GrievanceTicket, LangCode } from '../types';

describe('Multilingual Voice Intent Engine (Konkani, Marathi, Hindi, English)', () => {
  it('classifies SOS alerts across all 4 languages with confirmation required', () => {
    const cases: [LangCode, string][] = [
      ['en', 'Help me, I fell down in the bathroom'],
      ['hi', 'बचाओ, मुझे छाती में दर्द हो रहा है'],
      ['mr', 'मदत करा, मी पडलो आहे'],
      ['kok', 'मदत कर, हांव पडलों']
    ];
    for (const [lang, text] of cases) {
      const res = classifyVoiceIntent(text, lang);
      expect(res.intent).toBe('sos');
      expect(res.requiresConfirmation).toBe(true);
      expect(res.spokenResponse.length).toBeGreaterThan(20);
    }
  });

  it('routes abuse, property coercion, and fraud strictly as confidential protection', () => {
    const cases: [LangCode, string][] = [
      ['en', 'My relative is forcing me to sign property papers'],
      ['hi', 'रिश्तेदार मुझे प्रॉपर्टी के लिए धमकी दे रहे हैं'],
      ['mr', 'मालमत्तेसाठी माझा छळ केला जात आहे'],
      ['kok', 'संपत्ति खातीर म्हाका त्रास आनी धमकी दितात']
    ];
    for (const [lang, text] of cases) {
      const res = classifyVoiceIntent(text, lang);
      expect(res.intent).toBe('confidential_protection');
      expect(res.confidential).toBe(true);
      expect(res.requiresConfirmation).toBe(true);
    }
  });

  it('recognizes delayed DSSS pension as a Social Welfare grievance across languages', () => {
    const cases: [LangCode, string][] = [
      ['en', 'My DSSS pension has not come for two months'],
      ['hi', 'मेरी DSSS पेंशन दो महीने से नहीं आई है'],
      ['mr', 'माझी DSSS पेन्शन दोन महिन्यांपासून आली नाही'],
      ['kok', 'म्हजी DSSS पेन्शन दोन म्हयन्यां पासून येवक ना']
    ];
    for (const [lang, text] of cases) {
      const res = classifyVoiceIntent(text, lang);
      expect(res.intent).toBe('grievance');
      expect(res.category).toBe('Pension & DSSS');
      expect(res.requiresConfirmation).toBe(true);
    }
  });

  it('recognizes daily well-being check-ins without extra confirmation friction', () => {
    expect(classifyVoiceIntent('I am fine today', 'en').intent).toBe('checkin');
    expect(classifyVoiceIntent('मैं ठीक हूँ', 'hi').intent).toBe('checkin');
    expect(classifyVoiceIntent('मी बरा आहे', 'mr').intent).toBe('checkin');
    expect(classifyVoiceIntent('आयज हांव बरो आसां', 'kok').intent).toBe('checkin');
    expect(classifyVoiceIntent('I am fine today', 'en').requiresConfirmation).toBe(false);
  });

  it('handles healthcare and volunteer requests properly', () => {
    expect(classifyVoiceIntent('I need a doctor home visit', 'en').intent).toBe('healthcare');
    expect(classifyVoiceIntent('म्हाका घरांत दॉतोर आनी वखद जाय', 'kok').intent).toBe('healthcare');
    expect(classifyVoiceIntent('I need a volunteer for bank work', 'en').intent).toBe('volunteer');
  });

  it('responds warmly to natural greetings, loneliness, and gratitude without creating tickets', () => {
    const gm = classifyVoiceIntent('Hi good morning', 'en');
    expect(gm.intent).toBe('greeting');
    expect(gm.requiresConfirmation).toBe(false);
    expect(gm.voiceClipId).toBe('en_good_morning');
    expect(gm.quickSuggestions?.length).toBeGreaterThanOrEqual(2);

    const comfort = classifyVoiceIntent('I feel lonely today', 'en');
    expect(comfort.intent).toBe('wellbeing_comfort');
    expect(comfort.voiceClipId).toBe('en_care_comfort');

    const ty = classifyVoiceIntent('Thank you so much', 'en');
    expect(ty.intent).toBe('gratitude');
    expect(ty.requiresConfirmation).toBe(false);
    expect(ty.voiceClipId).toBe('en_thanks');
  });

  it('triggers Voice Scam Guard, Instant Bus Pass ID Card, and 1-Tap Direct Call cards', () => {
    const scam = classifyVoiceIntent('Someone called asking for my bank OTP and digital arrest', 'en');
    expect(scam.intent).toBe('scam_guard');
    expect(scam.inlineCard).toBe('scam_guard');
    expect(scam.confidential).toBe(true);
    expect(scam.voiceClipId).toBe('en_scam_guard');

    const kokScam = classifyVoiceIntent('कोणे तरी बँक फोन करून ओटीपी मागलो', 'kok');
    expect(kokScam.intent).toBe('scam_guard');
    expect(kokScam.voiceClipId).toBe('kok_scam_guard');

    const idRes = classifyVoiceIntent('Show my Senior Citizen ID card and KTC bus pass', 'en');
    expect(idRes.intent).toBe('id_card');
    expect(idRes.inlineCard).toBe('digital_id');

    const callRes = classifyVoiceIntent('Call my son Rohan right now', 'en');
    expect(callRes.intent).toBe('direct_call');
    expect(callRes.inlineCard).toBe('direct_call');
    expect(callRes.callTarget?.phone).toContain('98221');
  });

  it('answers natural open-ended questions like "मुझे करना क्या है अभी" warmly without false tickets and enforces 100% native MP3 parity across all 4 languages', () => {
    const qHi = classifyVoiceIntent('मुझे करना क्या है अभी', 'hi');
    expect(qHi.intent).toBe('daily_guide');
    expect(qHi.requiresConfirmation).toBe(false);
    expect(qHi.voiceClipId).toBe('hi_daily_guide');

    const qKok = classifyVoiceIntent('आतां कितें करचें', 'kok');
    expect(qKok.intent).toBe('daily_guide');
    expect(qKok.voiceClipId).toBe('kok_daily_guide');

    // Arbitrary casual phrase must NOT ask to file an Elderline grievance
    const casual = classifyVoiceIntent('Nice weather in Panaji today', 'kok');
    expect(casual.intent).toBe('general_help');
    expect(casual.requiresConfirmation).toBe(false);
    expect(casual.voiceClipId).toBe('kok_general_help');

    // Strict audio parity audit across ALL 4 languages & 11 intents: zero cross-language voice leaks!
    const probes = [
      'Good morning',
      'What should I do now',
      'I am fine today',
      'My DSSS pension has not come',
      'Someone asked for OTP digital arrest',
      'Show my Senior Citizen ID card and bus pass',
      'I need a doctor home visit',
      'Call my son Rohan',
      'Relative forcing me to sign property papers',
      'Help me I fell down',
      'Random casual sentence about tea'
    ];
    for (const lang of ['en', 'hi', 'mr', 'kok'] as LangCode[]) {
      for (const phrase of probes) {
        const res = classifyVoiceIntent(phrase, lang);
        expect(res.voiceClipId, `Missing clip for ${lang} / ${phrase}`).toBeTruthy();
        expect(
          res.voiceClipId!.startsWith(`${lang}_`),
          `Cross-language voice leak! lang=${lang} got ${res.voiceClipId} for "${phrase}"`
        ).toBe(true);
      }
    }
  });
});

describe('DPDP Privacy, Granular Consent & Abuse Confidentiality Safeguards', () => {
  it('enforces strictly independent Police vs Family location consent', () => {
    const policeOnly = resolveSosRecipients({
      ...INITIAL_CONSENT,
      shareLocationWithPolice: true,
      shareLocationWithFamily: false
    });
    expect(policeOnly.shareLocationWithPolice).toBe(true);
    expect(policeOnly.shareLocationWithFamily).toBe(false);
    expect(policeOnly.notifyFamily).toBe(false);

    const familyOnly = resolveSosRecipients({
      ...INITIAL_CONSENT,
      shareLocationWithPolice: false,
      shareLocationWithFamily: true
    });
    expect(familyOnly.shareLocationWithPolice).toBe(false);
    expect(familyOnly.shareLocationWithFamily).toBe(true);
  });

  it('blocks family visibility on confidential abuse/abandonment/fraud complaints even if misconfigured', () => {
    const unsafeDraft: GrievanceTicket = {
      ...INITIAL_GRIEVANCES[0],
      id: 'SNG-TEST-99',
      category: 'Abuse / Abandonment / Fraud',
      confidential: true,
      visibleToFamily: true // attempt to leak
    };
    const safeTicket = enforceTicketPrivacy(unsafeDraft);
    expect(safeTicket.confidential).toBe(true);
    expect(safeTicket.visibleToFamily).toBe(false);
    expect(safeTicket.maintenanceTribunalRouted).toBe(true);

    const familyView = getFamilyVisibleTickets([INITIAL_GRIEVANCES[0], safeTicket]);
    expect(familyView.some((t) => t.id === 'SNG-TEST-99')).toBe(false);
    expect(familyView.some((t) => t.id === INITIAL_GRIEVANCES[0].id)).toBe(true);
  });

  it('prunes routine location pings older than retention limit while keeping emergency pings', () => {
    const now = Date.now();
    const pings = [
      ...INITIAL_LOCATION_PINGS,
      {
        id: 'ping-emergency-old',
        timestamp: now - 72 * 60 * 60 * 1000,
        lat: 15.49,
        lng: 73.82,
        label: 'Emergency SOS',
        kind: 'emergency' as const
      }
    ];
    const pruned = pruneExpiredLocationPings(pings, MAX_ROUTINE_LOCATION_RETENTION_HOURS, now);
    expect(pruned.some((p) => p.id === 'ping-old')).toBe(false);
    expect(pruned.some((p) => p.id === 'ping-recent')).toBe(true);
    expect(pruned.some((p) => p.id === 'ping-emergency-old')).toBe(true);
  });

  it('records assisted consent with helper identity and timestamp', () => {
    const updated = buildAssistedConsent(INITIAL_CONSENT, 'Ananya Shirodkar', 'Verified Volunteer');
    expect(updated.assistedConsentEnabled).toBe(true);
    expect(updated.assistedConsentHelperName).toBe('Ananya Shirodkar');
    expect(updated.assistedConsentRecordedAt).toBeTruthy();
  });
});

describe('BHASHINI ULCA & Dhruva Pipeline Builders', () => {
  it('maps Konkani to official BHASHINI language code gom', () => {
    expect(BHASHINI_LANG_CODES.kok.bhashini).toBe('gom');
    const ulcaPayload = buildUlcaConfigPayload('kok', 'en');
    expect(ulcaPayload.pipelineTasks).toHaveLength(3);
    const nmtPayload = buildDhruvaTranslationPayload('म्हजी पेन्शन येवक ना', 'kok', 'en');
    expect(nmtPayload.pipelineTasks[0].config.language.sourceLanguage).toBe('gom');
    const ttsPayload = buildDhruvaTtsPayload('तुमी सुरक्षीत आसात', 'kok');
    expect(ttsPayload.pipelineTasks[0].config.language.sourceLanguage).toBe('gom');
  });

  it('falls back cleanly in hybrid offline mode without keys', async () => {
    const res = await runBhashiniPipeline({
      text: 'म्हजी पेन्शन येवक ना',
      lang: 'kok',
      config: DEFAULT_BHASHINI_CONFIG,
      normalizedEnglishFallback: 'My pension has not arrived',
      outputPreview: 'Grievance ready'
    });
    expect(res.translatedText).toBe('My pension has not arrived');
    expect(res.trace.bhashiniLangCode).toBe('gom');
    expect(res.trace.mode).toBe('hybrid-fallback');
  });
});
