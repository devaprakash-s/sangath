export type LangCode = 'en' | 'hi' | 'mr' | 'kok';

export type AppRole = 'senior' | 'officer' | 'control' | 'bhashini';

export type SeniorScreen = 'home' | 'sos' | 'services' | 'grievance' | 'care';

export type IntentKind =
  | 'greeting'
  | 'daily_guide'
  | 'general_help'
  | 'wellbeing_comfort'
  | 'gratitude'
  | 'scam_guard'
  | 'direct_call'
  | 'sos'
  | 'confidential_protection'
  | 'checkin'
  | 'pension'
  | 'healthcare'
  | 'volunteer'
  | 'grievance'
  | 'reminders'
  | 'id_card'
  | 'unknown';

export interface ConsentSettings {
  privacyNoticeAccepted: boolean;
  privacyAcceptedAt: string;
  shareLocationWithPolice: boolean;
  shareLocationWithFamily: boolean;
  locationRetentionHours: number; // max 24h for routine pings
  dailyCheckInAlertsFamily: boolean;
  assistedConsentEnabled: boolean;
  assistedConsentHelperName: string;
  assistedConsentHelperRole: 'Authorized Family' | 'Verified Volunteer' | 'e-Seva Operator';
  assistedConsentRecordedAt?: string;
}

export interface LocationPing {
  id: string;
  timestamp: number;
  lat: number;
  lng: number;
  label: string;
  kind: 'routine' | 'emergency';
}

export interface SeniorProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  preferredLang: LangCode;
  district: 'North Goa' | 'South Goa';
  policeStation: string;
  beatCode: string;
  address: string;
  bloodGroup: string;
  dsssId: string;
  dsssStatus: 'Active - Rs 2,000/month Credited' | 'Life Certificate Due' | 'Under Verification';
  lastPensionDate: string;
  lifeCertDueDate: string;
  familyContactName: string;
  familyContactRelation: string;
  familyContactPhone: string;
  beatOfficerName: string;
  beatOfficerPhone: string;
  livesAlone: boolean;
  lastCheckInAt: string | null;
  checkInStatus: 'ok' | 'pending' | 'missed_24h' | 'escalated';
}

export interface GrievanceTicket {
  id: string;
  seniorId: string;
  seniorName: string;
  district: 'North Goa' | 'South Goa';
  policeStation: string;
  language: LangCode;
  category:
    | 'Pension & DSSS'
    | 'Healthcare'
    | 'Police & Safety'
    | 'Civic & Utility'
    | 'Abuse / Abandonment / Fraud';
  department: string;
  summary: string;
  originalUtterance: string;
  status: 'Registered' | 'Assigned' | 'In Progress' | 'Resolved';
  createdAt: string;
  elderlineRef: string;
  confidential: boolean;
  visibleToFamily: boolean;
  maintenanceTribunalRouted: boolean;
  slaDaysRemaining: number;
  updates: { time: string; note: string }[];
}

export interface SosAlert {
  id: string;
  seniorId: string;
  seniorName: string;
  district: 'North Goa' | 'South Goa';
  policeStation: string;
  beatCode: string;
  triggeredAt: string;
  triggerMethod: 'Voice Command' | 'SOS Button' | 'Missed Check-In Escalation';
  locationLabel: string;
  lat: number;
  lng: number;
  sharedWithPolice: boolean;
  sharedWithFamily: boolean;
  status: 'Active' | 'Officer En Route' | 'Resolved';
  assignedOfficer: string;
  notes: string;
}

export interface FieldVisitLog {
  id: string;
  seniorId: string;
  seniorName: string;
  officerName: string;
  beatCode: string;
  timestamp: string;
  geoTag: string;
  outcome: 'Safe & Assisted' | 'Medical Referral (108)' | 'Follow-Up Required' | 'Tribunal Support';
  notes: string;
}

export interface ServiceRequest {
  id: string;
  seniorId: string;
  seniorName: string;
  district: 'North Goa' | 'South Goa';
  type: 'Doctor Home Visit' | 'Medicine Delivery' | 'Verified Volunteer' | 'Life Certificate Help';
  detail: string;
  preferredSlot: string;
  status: 'Requested' | 'Assigned' | 'Completed';
  assignedTo: string;
  createdAt: string;
}

export interface ReminderItem {
  id: string;
  time: string;
  titleKey: 'bp_med' | 'sugar_check' | 'evening_walk' | 'life_cert';
  taken: boolean;
}

export interface BhashiniConfig {
  mode: 'hybrid-demo' | 'live-udyat';
  userId: string;
  ulcaApiKey: string;
  inferenceApiKey: string;
  pipelineId: string;
}

export interface BhashiniTrace {
  id: string;
  timestamp: string;
  mode: 'live-udyat' | 'hybrid-fallback';
  sourceLang: string;
  bhashiniLangCode: string;
  tasks: ('asr' | 'translation' | 'intent' | 'tts')[];
  latencyMs: number;
  inputPreview: string;
  normalizedEnglish: string;
  outputPreview: string;
  endpoint: string;
}

export interface IntentResult {
  intent: IntentKind;
  confidence: number;
  normalizedEnglish: string;
  spokenResponse: string;
  voiceClipId?: string;
  requiresConfirmation: boolean;
  department?: string;
  category?: GrievanceTicket['category'];
  confidential?: boolean;
  targetScreen?: SeniorScreen;
  inlineCard?: 'scam_guard' | 'digital_id' | 'pension_status' | 'direct_call';
  callTarget?: { name: string; relation: string; phone: string };
  quickSuggestions?: { label: string; utterance: string }[];
}
