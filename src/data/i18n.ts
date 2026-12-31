import type { GrievanceTicket, LangCode } from '../types';

export interface LocalizedScheme {
  id: string;
  title: string;
  department: string;
  benefit: string;
  howToApply: string;
}

export interface LocalizedHealthCentre {
  name: string;
  area: string;
  phone: string;
  distance: string;
}

export interface CopySet {
  appName: string;
  tagline: string;
  greeting: string;
  seniorDisplayName: string;
  beatOfficerDisplayName: string;
  dsssStatusDisplay: string;
  lifeCertDisplay: string;
  listenPage: string;
  orbTap: string;
  orbSpeaking: string;
  speakingLabel: string;
  stopVoice: string;
  youLabel: string;
  typePlaceholder: string;
  askBtn: string;
  nextMedLabel: string;
  allMedsDone: string;
  bhashiniBadge: string;
  beatLabel: string;
  todayPrefix: string;
  verifiedByBeatVisit: string;
  steps: [string, string, string];
  checkinQuickSub: string;
  nav: {
    govBadge: string;
    seniorApp: string;
    beatOfficer: string;
    stateControl: string;
    bhashiniApi: string;
    pureSenior: string;
    viewsBtn: string;
    sosBtn: string;
    fontNormal: string;
    fontLarge: string;
    fontXlarge: string;
  };
  doorPills: {
    sos: [string, string];
    services: [string, string];
    grievance: [string, string];
    care: [string, string];
  };
  helplines: { police: string; ambulance: string; elderline: string; cyber: string };
  gpsOn: string;
  gpsOff: string;
  doorMeta: { sos: string; services: string; grievance: string; careLeft: string };
  micPrompt: string;
  micListening: string;
  micSub: string;
  tryVoiceLabel: string;
  samplePrompts: { label: string; text: string }[];
  checkinTitle: string;
  checkinSub: string;
  checkinDone: string;
  doors: {
    sos: { title: string; sub: string };
    services: { title: string; sub: string };
    grievance: { title: string; sub: string };
    care: { title: string; sub: string };
  };
  backHome: string;
  confirmYes: string;
  confirmNo: string;
  sosHoldHint: string;
  sosCountdown: string;
  sosActiveBanner: string;
  confidentialTitle: string;
  confidentialSub: string;
  confidentialBadge: string;
  speakGrievanceBtn: string;
  submitGrievanceBtn: string;
  reminders: {
    bp_med: string;
    sugar_check: string;
    evening_walk: string;
    life_cert: string;
  };
  reminderTimes: {
    bp_med: string;
    sugar_check: string;
    evening_walk: string;
    life_cert: string;
  };
  markTaken: string;
  takenDone: string;
  privacyHeading: string;
  privacyPoliceLabel: string;
  privacyFamilyLabel: string;
  privacyRetentionNote: string;
  inlineCards: {
    scamTitle: string;
    scamSub: string;
    scamCallBtn: string;
    scamConfirmBtn: string;
    idHeader: string;
    idAgeSuffix: string;
    idPensionLabel: string;
    idBusLabel: string;
    idBusValue: string;
    pensionTitle: string;
    pensionActiveBadge: string;
    pensionLastCredited: string;
    pensionIdLabel: string;
    callBtnPrefix: string;
  };
  sosView: {
    sendNowBtn: string;
    beatOfficerLabel: string;
    assignedOfficerLabel: string;
    policeGpsLabel: string;
    familyGpsLabel: string;
    yesConsented: string;
    noLabel: string;
    noWithheld: string;
    quickHide: string;
    confSealed: string;
    confSealedSub: string;
    abuseTypeLabel: string;
    abuseTypes: string[];
    abuseNotesLabel: string;
    abusePlaceholder: string;
    confSubmitBtn: string;
    policyDial: string;
    policyPoliceOn: string;
    policyPoliceOff: string;
    policyFamilyOn: string;
    policyFamilyOff: string;
  };
  servicesView: {
    idCardBanner: string;
    ageUnit: string;
    ktcBadge: string;
    seniorIdLabel: string;
    dsssIdLabel: string;
    pensionStatusLabel: string;
    bloodBeatLabel: string;
    lifeCertLabel: string;
    helplinesLabel: string;
    readCardBtn: string;
    homeCareHeading: string;
    homeCareSub: string;
    bookedSuffix: string;
    bookDoctorBtn: string;
    bookVolunteerBtn: string;
    bookMedicineBtn: string;
    bookLifeCertBtn: string;
    scheduledVisitsHeading: string;
    coordinatorLabel: string;
    statusRequested: string;
    statusAssigned: string;
    schemesHeading: string;
    listenBtn: string;
    howToAccessLabel: string;
    healthCentresHeading: string;
    callLabel: string;
    schemes: LocalizedScheme[];
    healthCentres: LocalizedHealthCentre[];
  };
  grievanceView: {
    sub: string;
    createdBanner: string;
    deptLabel: string;
    deptOptions: Record<GrievanceTicket['category'], string>;
    complaintLabel: string;
    complaintPlaceholder: string;
    keepPrivateTitle: string;
    keepPrivateSub: string;
    lockedLabel: string;
    offLabel: string;
    trackedHeading: string;
    showingFamilyBtn: string;
    testFamilyBtn: string;
    familyShieldPrefix: string;
    familyShieldSuffix: string;
    hiddenFromFamilyBadge: string;
    elderlineRefLabel: string;
    slaLabel: string;
    daysUnit: string;
    listenStatusBtn: string;
  };
  careView: {
    remindersHeading: string;
    readAllBtn: string;
    policeNote: string;
    familyNote: string;
    onLabel: string;
    offLabel: string;
    retentionPrefix: string;
    retentionSuffix: string;
    activePingsLabel: string;
    retentionTail: string;
    purgeBtn: string;
    purgedPrefix: string;
    purgedSuffix: string;
    withinCapMsg: string;
    assistedHeading: string;
    assistedSub: string;
    assistedActiveLabel: string;
    recordedLabel: string;
    helperNameLabel: string;
    helperPlaceholder: string;
    helperRoleLabel: string;
    helperRoles: {
      volunteer: string;
      family: string;
      eseva: string;
    };
    saveAssistedBtn: string;
    offlineHeading: string;
    offlineP1: string;
    offlineP2Title: string;
    offlineP2Body: string;
  };
  toasts: {
    reminderUpdated: string;
    demoReset: string;
    micUnavailable: string;
    micUnclear: string;
  };
}

export const COPY: Record<LangCode, CopySet> = {
  en: {
    appName: 'Sangath',
    tagline: 'Your calm multilingual voice companion',
    greeting: 'Namaskar, Lakshmi ji',
    seniorDisplayName: 'Lakshmi Naik',
    beatOfficerDisplayName: 'PSI Sandeep Dessai',
    dsssStatusDisplay: 'Active - Rs 2,000/month Credited',
    lifeCertDisplay: '30 Nov 2027 (Verified)',
    listenPage: 'Read Aloud',
    orbTap: 'TAP TO SPEAK',
    orbSpeaking: 'SPEAKING',
    speakingLabel: 'Sangath is speaking...',
    stopVoice: 'Stop Voice',
    youLabel: 'You',
    typePlaceholder: 'Say or type anything... e.g. "What should I do?"',
    askBtn: 'Ask',
    nextMedLabel: 'Next Medicine',
    allMedsDone: 'All reminders completed today',
    bhashiniBadge: 'BHASHINI English',
    beatLabel: 'Beat NG-PNJ-B04',
    todayPrefix: 'Today',
    verifiedByBeatVisit: 'Verified by Beat Visit',
    steps: ['1. Speak', '2. Listen', '3. Confirm'],
    checkinQuickSub: '1-Tap Safe',
    nav: {
      govBadge: 'BHASHINI + Government of Goa',
      seniorApp: 'Senior App',
      beatOfficer: 'Beat Officer',
      stateControl: 'State Control',
      bhashiniApi: 'BHASHINI API',
      pureSenior: 'Pure Senior',
      viewsBtn: 'Views',
      sosBtn: 'SOS',
      fontNormal: 'A+',
      fontLarge: 'A++',
      fontXlarge: 'A'
    },
    doorPills: {
      sos: ['5s Safe SOS', 'Private Shield'],
      services: ['KTC Bus ID', 'Home Doctor'],
      grievance: ['Speak Issue', 'Track 14567'],
      care: ['Police/Family Split', 'Helper']
    },
    helplines: {
      police: 'Goa Police',
      ambulance: 'Ambulance',
      elderline: 'Elderline',
      cyber: 'Cyber Scam'
    },
    gpsOn: 'GPS On',
    gpsOff: 'GPS Off',
    doorMeta: {
      sos: '112 · 108 · 14567',
      services: 'DSSS Active · Rs 2,000',
      grievance: 'Elderline Synced',
      careLeft: 'Left'
    },
    micPrompt: 'Tap & Speak',
    micListening: 'Listening... speak calmly',
    micSub: 'Ask about pension, file a complaint, call a doctor, or get help',
    tryVoiceLabel: 'Or tap a spoken phrase to try:',
    samplePrompts: [
      { label: 'Pension Delayed', text: 'My DSSS pension has not come for two months' },
      { label: 'Scam / OTP Check', text: 'Someone called asking for my bank OTP and threatened digital arrest' },
      { label: 'Show Bus Pass & ID', text: 'Show my Senior Citizen ID card and KTC bus pass' },
      { label: 'Need Doctor', text: 'I need a doctor home visit for my blood pressure' },
      { label: 'Call My Son', text: 'Call my son Rohan right now' },
      { label: 'Private Safety', text: 'My relative is forcing me to sign property papers' }
    ],
    checkinTitle: 'I am fine today',
    checkinSub: 'Tap once so your beat officer and family know you are safe',
    checkinDone: 'Checked in today - you are marked safe',
    doors: {
      sos: { title: 'Help & SOS', sub: '112 Police, 108 Ambulance, 14567 Elderline & Confidential Safety' },
      services: { title: 'Pension & Services', sub: 'DSSS pension, Senior ID card, Home doctor & Verified volunteer' },
      grievance: { title: 'File a Complaint', sub: 'Speak your issue and track status with Elderline 14567' },
      care: { title: 'Reminders & Privacy', sub: 'Daily medicines, separate Police/Family consent & Assisted help' }
    },
    backHome: 'Back to Home',
    confirmYes: 'Yes, Confirm',
    confirmNo: 'No, Cancel',
    sosHoldHint: 'Tap to start 5-second Emergency SOS (cancel anytime)',
    sosCountdown: 'Sending SOS in',
    sosActiveBanner: 'SOS Alert Sent - Help is being coordinated',
    confidentialTitle: 'Confidential Protection Report',
    confidentialSub: 'Report neglect, abandonment, abuse, property coercion, or fraud directly to Elderline 14567 and the Maintenance Tribunal.',
    confidentialBadge: 'Strictly Hidden from Family Contacts',
    speakGrievanceBtn: 'Speak Your Complaint',
    submitGrievanceBtn: 'Confirm & Submit Complaint',
    reminders: {
      bp_med: 'Morning Blood Pressure Tablet (After Breakfast)',
      sugar_check: 'Afternoon Sugar Check & Water',
      evening_walk: 'Evening Gentle Walk & Stretch',
      life_cert: 'Jeevan Pramaan Digital Life Certificate Check'
    },
    reminderTimes: {
      bp_med: '08:30 AM',
      sugar_check: '02:00 PM',
      evening_walk: '05:30 PM',
      life_cert: 'Monthly'
    },
    markTaken: 'Mark Done',
    takenDone: 'Done Today',
    privacyHeading: 'Your Privacy & Consent Controls',
    privacyPoliceLabel: 'Share live location with Goa Police Beat Officer during SOS',
    privacyFamilyLabel: 'Share live location with Family Contact during SOS (independent switch)',
    privacyRetentionNote: 'Routine location pings auto-delete after 24 hours. Abuse reports are never visible to family.',
    inlineCards: {
      scamTitle: 'STOP - LIKELY PHONE SCAM DETECTED',
      scamSub: 'Never share OTP, PIN, or money. Goa Police & banks NEVER do "digital arrest".',
      scamCallBtn: 'Call Cyber Crime Helpline 1930',
      scamConfirmBtn: 'Alert 1930 & Beat Officer',
      idHeader: 'GOA DIGITAL SENIOR ID & KTC BUS PASS',
      idAgeSuffix: 'y',
      idPensionLabel: 'DSSS Pension',
      idBusLabel: 'Bus Pass & Helplines',
      idBusValue: '50% KTC | 112 · 108 · 14567',
      pensionTitle: 'Dayanand Social Security Scheme (DSSS)',
      pensionActiveBadge: 'Active · Rs 2,000/mo',
      pensionLastCredited: 'Last Credited',
      pensionIdLabel: 'ID',
      callBtnPrefix: 'Call'
    },
    sosView: {
      sendNowBtn: 'Send SOS Now',
      beatOfficerLabel: 'Beat Officer',
      assignedOfficerLabel: 'Assigned Beat Officer',
      policeGpsLabel: 'Police GPS Shared',
      familyGpsLabel: 'Family GPS Shared',
      yesConsented: 'YES (Consented)',
      noLabel: 'NO',
      noWithheld: 'NO (Withheld)',
      quickHide: 'Quick Hide',
      confSealed: 'Confidential Case Sealed',
      confSealedSub: 'Routed directly to Elderline 14567 & Maintenance Tribunal. Family contacts have ZERO access or notification.',
      abuseTypeLabel: 'What do you need protection from?',
      abuseTypes: [
        'Property Coercion / Financial Fraud',
        'Neglect or Abandonment',
        'Domestic Abuse or Threats',
        'Cyber / Phone Banking Scam'
      ],
      abuseNotesLabel: 'Brief details (or speak via home mic)',
      abusePlaceholder: 'Describe what happened in any language. Family members cannot see this.',
      confSubmitBtn: 'Submit Confidential Report (Hidden from Family)',
      policyDial: 'Dial 112 & Elderline 14567 notified',
      policyPoliceOn: 'Police Beat Officer receives live GPS pin (consented)',
      policyPoliceOff: 'Police Beat Officer receives registered address only (GPS off)',
      policyFamilyOn: 'Family contact receives alert and GPS pin (consented)',
      policyFamilyOff: 'Family location sharing is OFF (strictly withheld)'
    },
    servicesView: {
      idCardBanner: 'GOVERNMENT OF GOA - DIGITAL SENIOR CITIZEN ID',
      ageUnit: 'yrs',
      ktcBadge: 'KTC 50% Bus Pass',
      seniorIdLabel: 'Senior Citizen ID',
      dsssIdLabel: 'DSSS Pension ID',
      pensionStatusLabel: 'Pension Status',
      bloodBeatLabel: 'Blood Group & Beat',
      lifeCertLabel: 'Life Certificate',
      helplinesLabel: 'Emergency Helplines',
      readCardBtn: 'Read My Card & Pension Aloud',
      homeCareHeading: 'Healthcare at Home & Community Support',
      homeCareSub: 'Tap once to request a home doctor visit, medicine delivery, or a verified local volunteer for banking and e-Seva forms.',
      bookedSuffix: 'booked! Assigned coordinator will confirm via voice call.',
      bookDoctorBtn: 'Request Doctor Home Visit',
      bookVolunteerBtn: 'Request Verified Volunteer',
      bookMedicineBtn: 'Medicine Refill Delivery',
      bookLifeCertBtn: 'Home Life Certificate Help',
      scheduledVisitsHeading: 'Your Scheduled Visits',
      coordinatorLabel: 'Coordinator',
      statusRequested: 'Requested',
      statusAssigned: 'Assigned',
      schemesHeading: 'Goa Senior Citizen Schemes & Entitlements',
      listenBtn: 'Listen',
      howToAccessLabel: 'How to access',
      healthCentresHeading: 'Nearby Goa Government Health Centres',
      callLabel: 'Call',
      schemes: [
        {
          id: 'dsss',
          title: 'Dayanand Social Security Scheme (DSSS)',
          department: 'Directorate of Social Welfare, Government of Goa',
          benefit: 'Rs 2,000/month direct bank transfer (DBT) for eligible senior citizens aged 60+ domiciled in Goa.',
          howToApply: 'Speak "DSSS pension" in Sangath or visit Goa Online / nearest e-Seva Kendra with Senior Citizen Card and Aadhaar.'
        },
        {
          id: 'ktc',
          title: 'KTC Senior Citizen Transport Concession',
          department: 'Kadamba Transport Corporation & Directorate of Transport',
          benefit: '50% fare concession on KTC buses using the Digital Senior Citizen Identity Card.',
          howToApply: 'Show your Sangath Digital Senior ID Card directly on your phone screen.'
        },
        {
          id: 'dcss',
          title: 'Deen Dayal Swasthya Seva Yojana (DDSSY) & PHC Home Care',
          department: 'Directorate of Health Services, Government of Goa',
          benefit: 'Cashless medical cover plus referral to Government PHC/CHC doctors and 108 Emergency Ambulance.',
          howToApply: 'Tap "Request Doctor Home Visit" in Sangath or call 108 for emergency ambulance.'
        },
        {
          id: 'elderline',
          title: 'Elderline 14567 & Maintenance Tribunal Protection',
          department: 'National Helpline for Senior Citizens & Goa Maintenance Tribunal',
          benefit: 'Free emotional support, pension guidance, legal protection against neglect, abandonment, or property coercion under the Senior Citizens Act.',
          howToApply: 'Use Sangath Confidential Protection Report (strictly hidden from family) or tap 14567.'
        }
      ],
      healthCentres: [
        { name: 'Goa Medical College & Hospital (GMC)', area: 'Bambolim, North Goa', phone: '0832-2458727', distance: '6.2 km' },
        { name: 'Urban Health Centre Panaji', area: 'Campal, Panaji', phone: '0832-2225538', distance: '1.8 km' },
        { name: 'North Goa District Hospital (Asilo)', area: 'Mapusa, North Goa', phone: '0832-2262372', distance: '12.4 km' },
        { name: 'South Goa District Hospital', area: 'Margao, South Goa', phone: '0832-2705664', distance: '33.0 km' }
      ]
    },
    grievanceView: {
      sub: 'Speak in Konkani, Marathi, Hindi, or English. Sangath drafts your complaint, assigns the right Goa department, and links it to Elderline 14567.',
      createdBanner: 'Registered & linked to Elderline 14567',
      deptLabel: 'Department / Topic',
      deptOptions: {
        'Pension & DSSS': 'Pension & DSSS (Social Welfare)',
        Healthcare: 'Healthcare / Hospital / Medicines',
        'Civic & Utility': 'Civic, Water, Power & Goa Online',
        'Police & Safety': 'Police & Neighbourhood Safety',
        'Abuse / Abandonment / Fraud': 'Confidential: Neglect, Abuse, Property Coercion or Fraud'
      },
      complaintLabel: 'Your Complaint (Spoken or Typed)',
      complaintPlaceholder: 'Example: My DSSS pension has not been credited for two months.',
      keepPrivateTitle: 'Keep strictly confidential from family contacts',
      keepPrivateSub: 'Routes only to Elderline 14567 and Maintenance Tribunal.',
      lockedLabel: 'LOCKED',
      offLabel: 'OFF',
      trackedHeading: 'Tracked Complaints',
      showingFamilyBtn: 'Showing: Family Caregiver View',
      testFamilyBtn: 'Test Family Privacy Shield',
      familyShieldPrefix: 'Family Privacy Shield Active:',
      familyShieldSuffix: 'confidential protection complaint(s) completely hidden from family view.',
      hiddenFromFamilyBadge: 'Hidden from Family',
      elderlineRefLabel: 'Elderline Ref',
      slaLabel: 'SLA',
      daysUnit: 'days',
      listenStatusBtn: 'Listen to Status'
    },
    careView: {
      remindersHeading: 'Daily Voice Reminders',
      readAllBtn: 'Read All Aloud',
      policeNote: 'Independent consent 1 of 2: turning this on does NOT enable family tracking.',
      familyNote: 'Independent consent 2 of 2: family never sees confidential abuse complaints regardless of this switch.',
      onLabel: 'ON',
      offLabel: 'OFF',
      retentionPrefix: 'Routine Location Retention Cap (',
      retentionSuffix: 'h max)',
      activePingsLabel: 'Active stored pings',
      retentionTail: 'Emergency SOS alerts stay auditable; routine pings auto-purge.',
      purgeBtn: 'Purge Expired',
      purgedPrefix: 'Purged',
      purgedSuffix: 'expired routine ping(s) older than 24 hours.',
      withinCapMsg: 'All stored routine pings are within the 24-hour retention cap.',
      assistedHeading: 'Assisted Access & Witnessed Consent',
      assistedSub: 'If a senior citizen prefers help from an authorized family member, verified volunteer, or Goa Online e-Seva Kendra operator, record explicit witnessed consent here.',
      assistedActiveLabel: 'Assisted Consent Active',
      recordedLabel: 'Recorded',
      helperNameLabel: 'Authorized Helper Name',
      helperPlaceholder: 'e.g., Ananya Shirodkar (Verified Volunteer #GA-V-209)',
      helperRoleLabel: 'Helper Role',
      helperRoles: {
        volunteer: 'Verified Volunteer',
        family: 'Authorized Family',
        eseva: 'e-Seva Operator'
      },
      saveAssistedBtn: 'Record Witnessed Assisted Consent',
      offlineHeading: 'Offline & Feature-Phone Fallback',
      offlineP1: 'Sangath installs as an offline-ready lightweight PWA (<250 KB) for affordable Android smartphones on 2G/3G networks.',
      offlineP2Title: 'Feature-Phone Senior Bridge:',
      offlineP2Body: 'Seniors without smartphones can give a missed call to the toll-free Sangath IVR gateway (integrated with Elderline 14567 & Dial 112) to trigger Konkani/Marathi/Hindi voice check-in or SOS callback using BHASHINI Telephony ASR/TTS.'
    },
    toasts: {
      reminderUpdated: 'Reminder status updated.',
      demoReset: 'Demo state reset cleanly.',
      micUnavailable: 'Microphone API unavailable here - playing natural voice sample.',
      micUnclear: 'Could not hear clearly. Tap any spoken phrase below or type to ask.'
    }
  },
  hi: {
    appName: 'संगत',
    tagline: 'आपकी भाषा में सरल और सुरक्षित साथी',
    greeting: 'नमस्कार, लक्ष्मी जी',
    seniorDisplayName: 'लक्ष्मी नाईक',
    beatOfficerDisplayName: 'पीएसआई संदीप देसाई',
    dsssStatusDisplay: 'सक्रिय - ₹2,000/माह खाते में जमा',
    lifeCertDisplay: '30 नवंबर 2027 (सत्यापित)',
    listenPage: 'सुनें',
    orbTap: 'बोलने को दबाएँ',
    orbSpeaking: 'बोल रहा हूँ',
    speakingLabel: 'संगत बोल रहा है...',
    stopVoice: 'आवाज़ रोकें',
    youLabel: 'आप',
    typePlaceholder: 'कुछ भी बोलें या लिखें... जैसे "मुझे क्या करना है?"',
    askBtn: 'पूछें',
    nextMedLabel: 'अगली दवाई',
    allMedsDone: 'आज की सभी दवाइयाँ हो गईं',
    bhashiniBadge: 'भाषिणी · हिन्दी',
    beatLabel: 'पणजी बीट',
    todayPrefix: 'आज',
    verifiedByBeatVisit: 'बीट अधिकारी द्वारा सत्यापित',
    steps: ['1. बोलें', '2. सुनें', '3. पुष्टि'],
    checkinQuickSub: '1 टैप में सुरक्षित',
    nav: {
      govBadge: 'भाषिणी + गोवा सरकार',
      seniorApp: 'वरिष्ठ ऐप',
      beatOfficer: 'बीट अधिकारी',
      stateControl: 'राज्य नियंत्रण',
      bhashiniApi: 'भाषिणी एपीआई',
      pureSenior: 'केवल वरिष्ठ',
      viewsBtn: 'दृश्य',
      sosBtn: 'आपातकाल',
      fontNormal: 'अ+',
      fontLarge: 'अ++',
      fontXlarge: 'अ'
    },
    doorPills: {
      sos: ['5 सेकंड सुरक्षित मदद', 'गोपनीय सुरक्षा'],
      services: ['केटीसी बस कार्ड', 'घर पर डॉक्टर'],
      grievance: ['बोलकर शिकायत', '14567 स्थिति'],
      care: ['पुलिस/परिवार अलग', 'सहायक अनुमति']
    },
    helplines: {
      police: 'गोवा पुलिस',
      ambulance: 'एम्बुलेंस',
      elderline: 'एल्डरलाइन',
      cyber: 'साइबर फ्रॉड'
    },
    gpsOn: 'लोकेशन चालू',
    gpsOff: 'लोकेशन बंद',
    doorMeta: {
      sos: '112 · 108 · 14567',
      services: 'पेंशन सक्रिय · ₹2,000',
      grievance: 'एल्डरलाइन जुड़ा',
      careLeft: 'बाकी'
    },
    micPrompt: 'दबाएँ और बोलें',
    micListening: 'सुन रहा हूँ... आराम से बोलें',
    micSub: 'पेंशन पूछें, शिकायत दर्ज करें, डॉक्टर बुलाएँ या मदद माँगें',
    tryVoiceLabel: 'या बोलने का उदाहरण चुनें:',
    samplePrompts: [
      { label: 'पेंशन रुकी है', text: 'मेरी दयानंद पेंशन दो महीने से नहीं आई है' },
      { label: 'ओटीपी / फ्रॉड जांच', text: 'किसी ने बैंक से फोन करके ओटीपी और डिजिटल अरेस्ट की धमकी दी' },
      { label: 'सीनियर कार्ड', text: 'मेरा डिजिटल वरिष्ठ नागरिक पहचान पत्र और बस पास दिखाओ' },
      { label: 'डॉक्टर बुलाएँ', text: 'मुझे घर पर डॉक्टर की जांच और दवाई चाहिए' },
      { label: 'बेटे को फोन', text: 'मेरे बेटे रोहन को फोन लगाओ' },
      { label: 'गोपनीय सुरक्षा', text: 'रिश्तेदार मुझसे प्रॉपर्टी पर जबरदस्ती दस्तखत करवा रहे हैं' }
    ],
    checkinTitle: 'आज मैं ठीक हूँ',
    checkinSub: 'एक बार दबाएँ ताकि सबको पता चले कि आप सुरक्षित हैं',
    checkinDone: 'आज का चेक-इन दर्ज हो गया - आप सुरक्षित हैं',
    doors: {
      sos: { title: 'मदद और आपातकाल', sub: '112 पुलिस, 108 एम्बुलेंस, 14567 एल्डरलाइन और गोपनीय सुरक्षा' },
      services: { title: 'पेंशन और सेवाएँ', sub: 'दयानंद पेंशन, वरिष्ठ पहचान पत्र, घर पर डॉक्टर और स्वयंसेवक' },
      grievance: { title: 'शिकायत दर्ज करें', sub: 'अपनी समस्या बोलकर दर्ज करें और स्थिति जानें' },
      care: { title: 'दवाई और गोपनीयता', sub: 'दवाई की याद, पुलिस/परिवार की अलग सहमति और सहायता' }
    },
    backHome: 'मुख्य स्क्रीन पर जाएँ',
    confirmYes: 'हाँ, पुष्टि करें',
    confirmNo: 'नहीं, रद्द करें',
    sosHoldHint: 'आपातकालीन मदद के लिए दबाएँ (5 सेकंड में रद्द कर सकते हैं)',
    sosCountdown: 'आपातकालीन सूचना भेजी जा रही है',
    sosActiveBanner: 'आपातकालीन सूचना भेज दी गई - मदद आ रही है',
    confidentialTitle: 'गोपनीय सुरक्षा शिकायत',
    confidentialSub: 'उपेक्षा, दुर्व्यवहार, संपत्ति दबाव या धोखाधड़ी की रिपोर्ट सीधे एल्डरलाइन 14567 और ट्रिब्यूनल को भेजें।',
    confidentialBadge: 'परिवार के सदस्यों से पूरी तरह गोपनीय',
    speakGrievanceBtn: 'अपनी शिकायत बोलें',
    submitGrievanceBtn: 'पुष्टि करें और शिकायत भेजें',
    reminders: {
      bp_med: 'सुबह की ब्लड प्रेशर की गोली (नाश्ते के बाद)',
      sugar_check: 'दोपहर की शुगर जांच और पानी',
      evening_walk: 'शाम की हल्की सैर',
      life_cert: 'जीवन प्रमाण डिजिटल लाइफ सर्टिफिकेट जांच'
    },
    reminderTimes: {
      bp_med: 'सुबह 08:30',
      sugar_check: 'दोपहर 02:00',
      evening_walk: 'शाम 05:30',
      life_cert: 'मासिक'
    },
    markTaken: 'हो गया',
    takenDone: 'आज पूरा हुआ',
    privacyHeading: 'आपकी गोपनीयता और सहमति',
    privacyPoliceLabel: 'आपातकाल के समय गोवा पुलिस बीट ऑफिसर के साथ लोकेशन साझा करें',
    privacyFamilyLabel: 'आपातकाल के समय परिवार के साथ लोकेशन साझा करें (अलग विकल्प)',
    privacyRetentionNote: 'सामान्य लोकेशन डेटा 24 घंटे में अपने आप हट जाता है। दुर्व्यवहार शिकायत परिवार को कभी नहीं दिखती।',
    inlineCards: {
      scamTitle: 'रुकिए - संदिग्ध फोन धोखाधड़ी मिली',
      scamSub: 'कभी भी ओटीपी, पिन या पैसे न दें। गोवा पुलिस और बैंक कभी "डिजिटल अरेस्ट" नहीं करते।',
      scamCallBtn: 'साइबर क्राइम हेल्पलाइन 1930 पर कॉल करें',
      scamConfirmBtn: '1930 और बीट ऑफिसर को सूचित करें',
      idHeader: 'गोवा डिजिटल वरिष्ठ नागरिक कार्ड और केटीसी बस पास',
      idAgeSuffix: 'वर्ष',
      idPensionLabel: 'दयानंद पेंशन',
      idBusLabel: 'बस पास और हेल्पलाइन',
      idBusValue: '50% केटीसी छूट | 112 · 108 · 14567',
      pensionTitle: 'दयानंद सामाजिक सुरक्षा योजना',
      pensionActiveBadge: 'सक्रिय · ₹2,000/माह',
      pensionLastCredited: 'पिछली किस्त',
      pensionIdLabel: 'पंजीकरण संख्या',
      callBtnPrefix: 'कॉल करें'
    },
    sosView: {
      sendNowBtn: 'अभी मदद भेजें',
      beatOfficerLabel: 'बीट अधिकारी',
      assignedOfficerLabel: 'नियुक्त बीट अधिकारी',
      policeGpsLabel: 'पुलिस लोकेशन साझा',
      familyGpsLabel: 'परिवार लोकेशन साझा',
      yesConsented: 'हाँ (सहमति से)',
      noLabel: 'नहीं',
      noWithheld: 'नहीं (रोका गया)',
      quickHide: 'तुरंत छिपाएँ',
      confSealed: 'गोपनीय रिपोर्ट सुरक्षित दर्ज',
      confSealedSub: 'सीधे एल्डरलाइन 14567 और भरण-पोषण ट्रिब्यूनल को भेजी गई। परिवार के पास कोई जानकारी या सूचना नहीं जाएगी।',
      abuseTypeLabel: 'आपको किस बात से सुरक्षा चाहिए?',
      abuseTypes: [
        'संपत्ति दबाव / वित्तीय धोखाधड़ी',
        'उपेक्षा या अकेला छोड़ देना',
        'घरेलू दुर्व्यवहार या धमकी',
        'साइबर / फोन बैंकिंग धोखाधड़ी'
      ],
      abuseNotesLabel: 'संक्षिप्त विवरण (या होम माइक से बोलें)',
      abusePlaceholder: 'किसी भी भाषा में लिखें। परिवार के सदस्य इसे नहीं देख सकते।',
      confSubmitBtn: 'गोपनीय रिपोर्ट भेजें (परिवार से छिपी)',
      policyDial: 'डायल 112 और एल्डरलाइन 14567 को सूचना',
      policyPoliceOn: 'पुलिस बीट अधिकारी को लाइव लोकेशन (सहमति से)',
      policyPoliceOff: 'पुलिस को केवल पंजीकृत पता (लोकेशन बंद)',
      policyFamilyOn: 'परिवार को सूचना और लोकेशन (सहमति से)',
      policyFamilyOff: 'परिवार के साथ लोकेशन साझा बंद (पूरी तरह सुरक्षित)'
    },
    servicesView: {
      idCardBanner: 'गोवा सरकार - डिजिटल वरिष्ठ नागरिक पहचान पत्र',
      ageUnit: 'वर्ष',
      ktcBadge: 'केटीसी 50% बस पास',
      seniorIdLabel: 'वरिष्ठ नागरिक संख्या',
      dsssIdLabel: 'पेंशन पहचान संख्या',
      pensionStatusLabel: 'पेंशन स्थिति',
      bloodBeatLabel: 'ब्लड ग्रुप और बीट',
      lifeCertLabel: 'जीवन प्रमाण पत्र',
      helplinesLabel: 'आपातकालीन हेल्पलाइन',
      readCardBtn: 'मेरा कार्ड और पेंशन सुनें',
      homeCareHeading: 'घर पर स्वास्थ्य सेवा और सामुदायिक मदद',
      homeCareSub: 'घर पर डॉक्टर की जांच, दवाई मंगवाने, या बैंकिंग व ई-सेवा फॉर्म के लिए सत्यापित स्वयंसेवक बुलाने को एक बार दबाएँ।',
      bookedSuffix: 'बुक हो गई! नियुक्त समन्वयक आपको फोन करके पुष्टि करेंगे।',
      bookDoctorBtn: 'घर पर डॉक्टर बुलाएँ',
      bookVolunteerBtn: 'सत्यापित स्वयंसेवक बुलाएँ',
      bookMedicineBtn: 'दवाई घर पर मँगवाएँ',
      bookLifeCertBtn: 'घर पर जीवन प्रमाण मदद',
      scheduledVisitsHeading: 'आपकी तय की गई सेवाएँ',
      coordinatorLabel: 'समन्वयक',
      statusRequested: 'अनुरोध दर्ज',
      statusAssigned: 'नियुक्त',
      schemesHeading: 'गोवा वरिष्ठ नागरिक योजनाएँ और अधिकार',
      listenBtn: 'सुनें',
      howToAccessLabel: 'लाभ कैसे लें',
      healthCentresHeading: 'नज़दीकी गोवा सरकारी स्वास्थ्य केंद्र',
      callLabel: 'कॉल करें',
      schemes: [
        {
          id: 'dsss',
          title: 'दयानंद सामाजिक सुरक्षा योजना',
          department: 'समाज कल्याण निदेशालय, गोवा सरकार',
          benefit: 'गोवा के पात्र 60+ वरिष्ठ नागरिकों को प्रति माह ₹2,000 सीधे बैंक खाते में सहायता।',
          howToApply: 'संगत में "पेंशन" बोलें या वरिष्ठ नागरिक कार्ड व आधार के साथ नज़दीकी ई-सेवा केंद्र जाएँ।'
        },
        {
          id: 'ktc',
          title: 'केटीसी वरिष्ठ नागरिक बस किराया छूट',
          department: 'कदंबा परिवहन निगम और परिवहन निदेशालय',
          benefit: 'डिजिटल वरिष्ठ नागरिक पहचान पत्र दिखाकर केटीसी बसों में 50% किराया छूट।',
          howToApply: 'बस में सीधे अपने फोन पर संगत डिजिटल वरिष्ठ कार्ड दिखाएँ।'
        },
        {
          id: 'dcss',
          title: 'दीन दयाल स्वास्थ्य सेवा योजना और घर पर देखभाल',
          department: 'स्वास्थ्य सेवा निदेशालय, गोवा सरकार',
          benefit: 'कैशलेस इलाज, सरकारी स्वास्थ्य केंद्र डॉक्टर परामर्श और 108 एम्बुलेंस सुविधा।',
          howToApply: 'संगत में "घर पर डॉक्टर बुलाएँ" दबाएँ या तुरंत एम्बुलेंस के लिए 108 डायल करें।'
        },
        {
          id: 'elderline',
          title: 'एल्डरलाइन 14567 और भरण-पोषण ट्रिब्यूनल सुरक्षा',
          department: 'राष्ट्रीय वरिष्ठ नागरिक हेल्पलाइन और गोवा ट्रिब्यूनल',
          benefit: 'मुफ़्त भावनात्मक सहायता, पेंशन मार्गदर्शन और उपेक्षा या संपत्ति दबाव से कानूनी सुरक्षा।',
          howToApply: 'संगत की गोपनीय सुरक्षा रिपोर्ट उपयोग करें या 14567 दबाएँ।'
        }
      ],
      healthCentres: [
        { name: 'गोवा मेडिकल कॉलेज एवं अस्पताल', area: 'बाम्बोलिम, उत्तर गोवा', phone: '0832-2458727', distance: '6.2 किमी' },
        { name: 'शहरी स्वास्थ्य केंद्र, पणजी', area: 'कैम्पल, पणजी', phone: '0832-2225538', distance: '1.8 किमी' },
        { name: 'उत्तर गोवा जिला अस्पताल (असिलो)', area: 'मापुसा, उत्तर गोवा', phone: '0832-2262372', distance: '12.4 किमी' },
        { name: 'दक्षिण गोवा जिला अस्पताल', area: 'मडगाँव, दक्षिण गोवा', phone: '0832-2705664', distance: '33.0 किमी' }
      ]
    },
    grievanceView: {
      sub: 'कोंकणी, मराठी, हिन्दी या अंग्रेज़ी में बोलें। संगत आपकी शिकायत तैयार कर सही गोवा विभाग और एल्डरलाइन 14567 से जोड़ देता है।',
      createdBanner: 'दर्ज हो गई और एल्डरलाइन 14567 से जुड़ गई',
      deptLabel: 'विभाग / विषय',
      deptOptions: {
        'Pension & DSSS': 'पेंशन और सामाजिक सुरक्षा (समाज कल्याण)',
        Healthcare: 'स्वास्थ्य / अस्पताल / दवाई',
        'Civic & Utility': 'नागरिक सेवाएँ, पानी, बिजली और गोवा ऑनलाइन',
        'Police & Safety': 'पुलिस और मोहल्ला सुरक्षा',
        'Abuse / Abandonment / Fraud': 'गोपनीय: उपेक्षा, दुर्व्यवहार, संपत्ति दबाव या धोखाधड़ी'
      },
      complaintLabel: 'आपकी शिकायत (बोलकर या लिखकर)',
      complaintPlaceholder: 'उदाहरण: मेरी दयानंद पेंशन दो महीने से खाते में नहीं आई है।',
      keepPrivateTitle: 'परिवार के सदस्यों से पूरी तरह गोपनीय रखें',
      keepPrivateSub: 'केवल एल्डरलाइन 14567 और भरण-पोषण ट्रिब्यूनल को भेजी जाएगी।',
      lockedLabel: 'सुरक्षित बंद',
      offLabel: 'बंद',
      trackedHeading: 'दर्ज शिकायतों की स्थिति',
      showingFamilyBtn: 'दिखा रहा है: परिवार दृश्य',
      testFamilyBtn: 'परिवार गोपनीयता कवच जांचें',
      familyShieldPrefix: 'परिवार गोपनीयता कवच सक्रिय:',
      familyShieldSuffix: 'गोपनीय सुरक्षा शिकायत(ें) परिवार से पूरी तरह छिपी हैं।',
      hiddenFromFamilyBadge: 'परिवार से छिपा',
      elderlineRefLabel: 'एल्डरलाइन संदर्भ',
      slaLabel: 'समय सीमा',
      daysUnit: 'दिन',
      listenStatusBtn: 'स्थिति सुनें'
    },
    careView: {
      remindersHeading: 'दैनिक आवाज़ अनुस्मारक',
      readAllBtn: 'सब सुनें',
      policeNote: 'स्वतंत्र सहमति 1/2: इसे चालू करने से परिवार को लोकेशन नहीं दिखती।',
      familyNote: 'स्वतंत्र सहमति 2/2: यह चालू होने पर भी गोपनीय शिकायतें परिवार को कभी नहीं दिखतीं।',
      onLabel: 'चालू',
      offLabel: 'बंद',
      retentionPrefix: 'सामान्य लोकेशन संग्रह सीमा (अधिकतम ',
      retentionSuffix: ' घंटे)',
      activePingsLabel: 'वर्तमान दर्ज लोकेशन',
      retentionTail: 'आपातकालीन सूचनाएँ सुरक्षित रहती हैं; सामान्य लोकेशन अपने आप हट जाती हैं।',
      purgeBtn: 'पुरानी हटाएँ',
      purgedPrefix: '24 घंटे से पुरानी',
      purgedSuffix: 'सामान्य लोकेशन हटा दी गईं।',
      withinCapMsg: 'सभी सामान्य लोकेशन 24 घंटे की सीमा के भीतर हैं।',
      assistedHeading: 'सहायक अनुमति और प्रमाणित सहमति',
      assistedSub: 'यदि वरिष्ठ नागरिक किसी सत्यापित स्वयंसेवक, परिवार सदस्य या ई-सेवा केंद्र की मदद लेना चाहें, तो यहाँ स्पष्ट सहमति दर्ज करें।',
      assistedActiveLabel: 'सहायक अनुमति सक्रिय',
      recordedLabel: 'दर्ज समय',
      helperNameLabel: 'अधिकृत सहायक का नाम',
      helperPlaceholder: 'जैसे: अनन्या शिरोडकर (सत्यापित स्वयंसेवक)',
      helperRoleLabel: 'सहायक की भूमिका',
      helperRoles: {
        volunteer: 'सत्यापित स्वयंसेवक',
        family: 'अधिकृत परिवार सदस्य',
        eseva: 'ई-सेवा केंद्र संचालक'
      },
      saveAssistedBtn: 'प्रमाणित सहायक सहमति दर्ज करें',
      offlineHeading: 'ऑफ़लाइन और साधारण फ़ोन सुविधा',
      offlineP1: 'संगत कम इंटरनेट (2जी/3जी) वाले किफ़ायती एंड्रॉइड फ़ोन पर भी हल्के ऑफ़लाइन ऐप के रूप में काम करता है।',
      offlineP2Title: 'साधारण कीपैड फ़ोन सुविधा:',
      offlineP2Body: 'बिना स्मार्टफोन वाले वरिष्ठ नागरिक टोल-फ़्री संगत नंबर पर मिस्ड कॉल देकर एल्डरलाइन 14567 व डायल 112 से अपनी भाषा में कॉलबैक मदद पा सकते हैं।'
    },
    toasts: {
      reminderUpdated: 'दवाई की स्थिति अपडेट हो गई।',
      demoReset: 'डेमो डेटा रीसेट हो गया।',
      micUnavailable: 'यहाँ माइक्रोफोन उपलब्ध नहीं है - आवाज़ उदाहरण चलाया जा रहा है।',
      micUnclear: 'स्पष्ट सुनाई नहीं दिया। नीचे कोई विकल्प दबाएँ या लिखकर पूछें।'
    }
  },
  mr: {
    appName: 'संगत',
    tagline: 'तुमच्या भाषेतील सोपा व सुरक्षित सोबती',
    greeting: 'नमस्कार, लक्ष्मी ताई',
    seniorDisplayName: 'लक्ष्मी नाईक',
    beatOfficerDisplayName: 'पीएसआय संदीप देसाई',
    dsssStatusDisplay: 'सुरू - ₹2,000/महिना खात्यात जमा',
    lifeCertDisplay: '30 नोव्हेंबर 2027 (सत्यापित)',
    listenPage: 'ऐका',
    orbTap: 'दाबून बोला',
    orbSpeaking: 'बोलत आहे',
    speakingLabel: 'संगत बोलत आहे...',
    stopVoice: 'आवाज थांबवा',
    youLabel: 'तुम्ही',
    typePlaceholder: 'काहीही बोला किंवा लिहा... जसे "आज काय करायचे?"',
    askBtn: 'विचारा',
    nextMedLabel: 'पुढील औषध',
    allMedsDone: 'आजची सर्व औषधे पूर्ण झाली',
    bhashiniBadge: 'भाषिणी · मराठी',
    beatLabel: 'पणजी बीट',
    todayPrefix: 'आज',
    verifiedByBeatVisit: 'बीट अधिकाऱ्याकडून सत्यापित',
    steps: ['1. बोला', '2. ऐका', '3. पुष्टी'],
    checkinQuickSub: '1 टॅप सुरक्षित',
    nav: {
      govBadge: 'भाषिणी + गोवा सरकार',
      seniorApp: 'ज्येष्ठ अ‍ॅप',
      beatOfficer: 'बीट अधिकारी',
      stateControl: 'राज्य नियंत्रण',
      bhashiniApi: 'भाषिणी एपीआय',
      pureSenior: 'फक्त ज्येष्ठ',
      viewsBtn: 'पर्याय',
      sosBtn: 'आणीबाणी',
      fontNormal: 'अ+',
      fontLarge: 'अ++',
      fontXlarge: 'अ'
    },
    doorPills: {
      sos: ['5 सेकंद सुरक्षित मदत', 'गोपनीय संरक्षण'],
      services: ['केटीसी बस कार्ड', 'घरी डॉक्टर'],
      grievance: ['बोलून तक्रार', '14567 स्थिती'],
      care: ['पोलीस/कुटुंब स्वतंत्र', 'मदतनीस संमती']
    },
    helplines: {
      police: 'गोवा पोलीस',
      ambulance: 'अ‍ॅम्ब्युलन्स',
      elderline: 'एल्डरलाइन',
      cyber: 'सायबर फसवणूक'
    },
    gpsOn: 'लोकेशन सुरू',
    gpsOff: 'लोकेशन बंद',
    doorMeta: {
      sos: '112 · 108 · 14567',
      services: 'पेन्शन सुरू · ₹2,000',
      grievance: 'एल्डरलाइन जोडलेले',
      careLeft: 'बाकी'
    },
    micPrompt: 'दाबा आणि बोला',
    micListening: 'ऐकत आहे... शांतपणे बोला',
    micSub: 'पेन्शन विचारा, तक्रार नोंदवा, डॉक्टर बोलवा किंवा मदत मागा',
    tryVoiceLabel: 'किंवा बोलण्याचा नमुना निवडा:',
    samplePrompts: [
      { label: 'पेन्शन अडकली', text: 'माझी दयानंद पेन्शन दोन महिन्यांपासून आली नाही' },
      { label: 'ओटीपी / फसवणूक', text: 'कोणीतरी बँकेतून फोन करून ओटीपी आणि डिजिटल अरेस्टची धमकी दिली' },
      { label: 'ओळखपत्र / बस पास', text: 'माझे डिजिटल ज्येष्ठ नागरिक ओळखपत्र आणि बस पास दाखवा' },
      { label: 'घरी डॉक्टर', text: 'मला घरी डॉक्टर भेट आणि औषध हवे आहे' },
      { label: 'मुलाला फोन', text: 'माझ्या मुलाला रोहनला फोन लावा' },
      { label: 'गोपनीय सुरक्षा', text: 'मालमत्तेसाठी माझ्यावर जबरदस्ती व छळ केला जात आहे' }
    ],
    checkinTitle: 'आज मी बरा / बरी आहे',
    checkinSub: 'तुम्ही सुरक्षित आहात हे कळवण्यासाठी एकदा दाबा',
    checkinDone: 'आजचे चेक-इन नोंदवले - तुम्ही सुरक्षित आहात',
    doors: {
      sos: { title: 'मदत आणि आणीबाणी', sub: '112 पोलीस, 108 अ‍ॅम्ब्युलन्स, 14567 एल्डरलाइन व गोपनीय सुरक्षा' },
      services: { title: 'पेन्शन आणि सेवा', sub: 'दयानंद पेन्शन, ओळखपत्र, घरगुती डॉक्टर व सत्यापित स्वयंसेवक' },
      grievance: { title: 'तक्रार नोंदवा', sub: 'तुमची अडचण बोलून नोंदवा व स्थिती पहा' },
      care: { title: 'औषधे आणि गोपनीयता', sub: 'गोळ्यांची आठवण, पोलीस/कुटुंब स्वतंत्र संमती व मदत' }
    },
    backHome: 'मुख्य पानावर जा',
    confirmYes: 'होय, पुष्टी करा',
    confirmNo: 'नाही, रद्द करा',
    sosHoldHint: 'आणीबाणी मदतीसाठी दाबा (5 सेकंदांत रद्द करता येते)',
    sosCountdown: 'आणीबाणी सूचना पाठवली जात आहे',
    sosActiveBanner: 'आणीबाणी सूचना पाठवली - मदत पाठवली जात आहे',
    confidentialTitle: 'गोपनीय सुरक्षा तक्रार',
    confidentialSub: 'दुर्लक्ष, छळ, मालमत्तेचा दबाव किंवा फसवणूक थेट एल्डरलाइन 14567 आणि देखभाल न्यायाधिकरणाकडे कळवा.',
    confidentialBadge: 'कुटुंबातील सदस्यांपासून पूर्ण गोपनीय',
    speakGrievanceBtn: 'तुमची तक्रार बोला',
    submitGrievanceBtn: 'पुष्टी करा व तक्रार पाठवा',
    reminders: {
      bp_med: 'सकाळची रक्तदाबाची गोळी (नाश्त्यानंतर)',
      sugar_check: 'दुपारची शुगर तपासणी आणि पाणी',
      evening_walk: 'संध्याकाळची हलकी फेरफटका',
      life_cert: 'जीवन प्रमाण डिजिटल हयातीचा दाखला'
    },
    reminderTimes: {
      bp_med: 'सकाळी 08:30',
      sugar_check: 'दुपारी 02:00',
      evening_walk: 'संध्याकाळी 05:30',
      life_cert: 'मासिक'
    },
    markTaken: 'पूर्ण झाले',
    takenDone: 'आज पूर्ण',
    privacyHeading: 'तुमची गोपनीयता व संमती नियंत्रणे',
    privacyPoliceLabel: 'आणीबाणी वेळी गोवा पोलीस बीट ऑफिसरशी लोकेशन शेअर करा',
    privacyFamilyLabel: 'आणीबाणी वेळी कुटुंबाशी लोकेशन शेअर करा (स्वतंत्र निवड)',
    privacyRetentionNote: 'नियमित लोकेशन नोंदी 24 तासांत आपोआप पुसल्या जातात. छळ तक्रारी कुटुंबाला कधीही दिसत नाहीत.',
    inlineCards: {
      scamTitle: 'थांबा - संशयास्पद फोन फसवणूक आढळली',
      scamSub: 'कधीही ओटीपी, पिन किंवा पैसे देऊ नका. गोवा पोलीस किंवा बँक कधीही "डिजिटल अरेस्ट" करत नाहीत.',
      scamCallBtn: 'सायबर क्राइम हेल्पलाइन 1930 वर कॉल करा',
      scamConfirmBtn: '1930 आणि बीट ऑफिसरला कळवा',
      idHeader: 'गोवा डिजिटल ज्येष्ठ नागरिक कार्ड व केटीसी बस पास',
      idAgeSuffix: 'वर्षे',
      idPensionLabel: 'दयानंद पेन्शन',
      idBusLabel: 'बस पास व हेल्पलाइन',
      idBusValue: '50% केटीसी सवलत | 112 · 108 · 14567',
      pensionTitle: 'दयानंद सामाजिक सुरक्षा योजना',
      pensionActiveBadge: 'सुरू · ₹2,000/महिना',
      pensionLastCredited: 'शेवटचा हप्ता',
      pensionIdLabel: 'नोंदणी क्रमांक',
      callBtnPrefix: 'कॉल करा'
    },
    sosView: {
      sendNowBtn: 'आताच मदत पाठवा',
      beatOfficerLabel: 'बीट अधिकारी',
      assignedOfficerLabel: 'नेमलेले बीट अधिकारी',
      policeGpsLabel: 'पोलीस लोकेशन शेअर',
      familyGpsLabel: 'कुटुंब लोकेशन शेअर',
      yesConsented: 'होय (संमतीने)',
      noLabel: 'नाही',
      noWithheld: 'नाही (थांबवले)',
      quickHide: 'लगेच लपवा',
      confSealed: 'गोपनीय तक्रार सुरक्षित नोंदवली',
      confSealedSub: 'थेट एल्डरलाइन 14567 आणि देखभाल न्यायाधिकरणाकडे पाठवली. कुटुंबाला कोणतीही माहिती मिळणार नाही.',
      abuseTypeLabel: 'तुम्हाला कशापासून संरक्षण हवे आहे?',
      abuseTypes: [
        'मालमत्ता दबाव / आर्थिक फसवणूक',
        'दुर्लक्ष किंवा एकटे सोडणे',
        'घरगुती छळ किंवा धमक्या',
        'सायबर / फोन बँकिंग फसवणूक'
      ],
      abuseNotesLabel: 'थोडक्यात तपशील (किंवा माइकवरून बोला)',
      abusePlaceholder: 'कोणत्याही भाषेत लिहा. कुटुंबाला हे कधीही दिसणार नाही.',
      confSubmitBtn: 'गोपनीय तक्रार पाठवा (कुटुंबापासून लपवलेली)',
      policyDial: 'डायल 112 आणि एल्डरलाइन 14567 यांना कळवले',
      policyPoliceOn: 'पोलीस बीट ऑफिसरला थेट लोकेशन (संमतीने)',
      policyPoliceOff: 'पोलिसांना फक्त नोंदणीकृत पत्ता (लोकेशन बंद)',
      policyFamilyOn: 'कुटुंबाला सूचना व लोकेशन (संमतीने)',
      policyFamilyOff: 'कुटुंबासाठी लोकेशन शेअर बंद (पूर्ण सुरक्षित)'
    },
    servicesView: {
      idCardBanner: 'गोवा सरकार - डिजिटल ज्येष्ठ नागरिक ओळखपत्र',
      ageUnit: 'वर्षे',
      ktcBadge: 'केटीसी 50% बस पास',
      seniorIdLabel: 'ज्येष्ठ नागरिक क्रमांक',
      dsssIdLabel: 'पेन्शन ओळख क्रमांक',
      pensionStatusLabel: 'पेन्शन स्थिती',
      bloodBeatLabel: 'रक्तगट व बीट',
      lifeCertLabel: 'हयातीचा दाखला',
      helplinesLabel: 'आणीबाणी हेल्पलाइन',
      readCardBtn: 'माझे कार्ड व पेन्शन ऐका',
      homeCareHeading: 'घरगुती आरोग्य सेवा आणि समुदाय मदत',
      homeCareSub: 'घरी डॉक्टर भेट, औषध पोहोच किंवा बँकिंग व ई-सेवा कामासाठी सत्यापित स्वयंसेवक बोलवण्यासाठी एकदा दाबा.',
      bookedSuffix: 'बुक झाले! नेमलेले समन्वयक फोन करून पुष्टी करतील.',
      bookDoctorBtn: 'घरी डॉक्टर बोलवा',
      bookVolunteerBtn: 'सत्यापित स्वयंसेवक बोलवा',
      bookMedicineBtn: 'औषधे घरी मागवा',
      bookLifeCertBtn: 'घरी हयातीचा दाखला मदत',
      scheduledVisitsHeading: 'तुमच्या नियोजित सेवा',
      coordinatorLabel: 'समन्वयक',
      statusRequested: 'विनंती नोंदवली',
      statusAssigned: 'नेमले',
      schemesHeading: 'गोवा ज्येष्ठ नागरिक योजना व सवलती',
      listenBtn: 'ऐका',
      howToAccessLabel: 'लाभ कसा घ्यावा',
      healthCentresHeading: 'जवळची गोवा सरकारी आरोग्य केंद्रे',
      callLabel: 'कॉल करा',
      schemes: [
        {
          id: 'dsss',
          title: 'दयानंद सामाजिक सुरक्षा योजना',
          department: 'समाज कल्याण संचालनालय, गोवा सरकार',
          benefit: 'गोव्यातील पात्र 60+ ज्येष्ठ नागरिकांना दरमहा ₹2,000 थेट बँक खात्यात.',
          howToApply: 'संगतमध्ये "पेन्शन" बोला किंवा ज्येष्ठ कार्ड व आधार घेऊन ई-सेवा केंद्रात जा.'
        },
        {
          id: 'ktc',
          title: 'केटीसी ज्येष्ठ नागरिक बस सवलत',
          department: 'कदंब परिवहन महामंडळ व परिवहन संचालनालय',
          benefit: 'डिजिटल ज्येष्ठ नागरिक ओळखपत्रावर केटीसी बसमध्ये 50% भाडे सवलत.',
          howToApply: 'तुमचे संगत डिजिटल ज्येष्ठ कार्ड थेट फोन स्क्रीनवर दाखवा.'
        },
        {
          id: 'dcss',
          title: 'दीनदयाळ स्वास्थ्य सेवा योजना व घरगुती काळजी',
          department: 'आरोग्य सेवा संचालनालय, गोवा सरकार',
          benefit: 'कॅशलेस उपचार, सरकारी आरोग्य केंद्र डॉक्टर सल्ला व 108 अ‍ॅम्ब्युलन्स सेवा.',
          howToApply: 'संगतमध्ये "घरी डॉक्टर बोलवा" दाबा किंवा 108 वर कॉल करा.'
        },
        {
          id: 'elderline',
          title: 'एल्डरलाइन 14567 व देखभाल न्यायाधिकरण संरक्षण',
          department: 'राष्ट्रीय ज्येष्ठ नागरिक हेल्पलाइन व गोवा न्यायाधिकरण',
          benefit: 'मोफत भावनिक आधार, पेन्शन मार्गदर्शन व दुर्लक्ष किंवा मालमत्ता दबावापासून कायदेशीर संरक्षण.',
          howToApply: 'संगतची गोपनीय सुरक्षा तक्रार वापरा किंवा 14567 दाबा.'
        }
      ],
      healthCentres: [
        { name: 'गोवा मेडिकल कॉलेज व रुग्णालय', area: 'बांबोलिम, उत्तर गोवा', phone: '0832-2458727', distance: '6.2 किमी' },
        { name: 'शहरी आरोग्य केंद्र, पणजी', area: 'कांपाल, पणजी', phone: '0832-2225538', distance: '1.8 किमी' },
        { name: 'उत्तर गोवा जिल्हा रुग्णालय (असिलो)', area: 'म्हापसा, उत्तर गोवा', phone: '0832-2262372', distance: '12.4 किमी' },
        { name: 'दक्षिण गोवा जिल्हा रुग्णालय', area: 'मडगाव, दक्षिण गोवा', phone: '0832-2705664', distance: '33.0 किमी' }
      ]
    },
    grievanceView: {
      sub: 'कोंकणी, मराठी, हिन्दी किंवा इंग्रजीत बोला. संगत तुमची तक्रार तयार करून योग्य गोवा विभाग व एल्डरलाइन 14567 शी जोडते.',
      createdBanner: 'नोंदवली गेली व एल्डरलाइन 14567 शी जोडली',
      deptLabel: 'विभाग / विषय',
      deptOptions: {
        'Pension & DSSS': 'पेन्शन व सामाजिक सुरक्षा (समाज कल्याण)',
        Healthcare: 'आरोग्य / रुग्णालय / औषधे',
        'Civic & Utility': 'नागरी सेवा, पाणी, वीज व गोवा ऑनलाइन',
        'Police & Safety': 'पोलीस व परिसर सुरक्षा',
        'Abuse / Abandonment / Fraud': 'गोपनीय: दुर्लक्ष, छळ, मालमत्ता दबाव किंवा फसवणूक'
      },
      complaintLabel: 'तुमची तक्रार (बोलून किंवा लिहून)',
      complaintPlaceholder: 'उदाहरण: माझी दयानंद पेन्शन दोन महिन्यांपासून खात्यात जमा झालेली नाही.',
      keepPrivateTitle: 'कुटुंबातील सदस्यांपासून पूर्ण गोपनीय ठेवा',
      keepPrivateSub: 'फक्त एल्डरलाइन 14567 व देखभाल न्यायाधिकरणाकडे पाठवली जाईल.',
      lockedLabel: 'सुरक्षित बंद',
      offLabel: 'बंद',
      trackedHeading: 'नोंदवलेल्या तक्रारींची स्थिती',
      showingFamilyBtn: 'दाखवत आहे: कुटुंब दृश्य',
      testFamilyBtn: 'कुटुंब गोपनीयता कवच तपासा',
      familyShieldPrefix: 'कुटुंब गोपनीयता कवच सक्रिय:',
      familyShieldSuffix: 'गोपनीय तक्रार(ी) कुटुंबापासून पूर्णपणे लपवल्या आहेत.',
      hiddenFromFamilyBadge: 'कुटुंबापासून लपवलेले',
      elderlineRefLabel: 'एल्डरलाइन संदर्भ',
      slaLabel: 'मुदत',
      daysUnit: 'दिवस',
      listenStatusBtn: 'स्थिती ऐका'
    },
    careView: {
      remindersHeading: 'दैनंदिन आवाज आठवणी',
      readAllBtn: 'सर्व ऐका',
      policeNote: 'स्वतंत्र संमती 1/2: हे सुरू केल्यास कुटुंबाला लोकेशन दिसत नाही.',
      familyNote: 'स्वतंत्र संमती 2/2: हे सुरू असले तरी गोपनीय तक्रारी कुटुंबाला कधीही दिसत नाहीत.',
      onLabel: 'सुरू',
      offLabel: 'बंद',
      retentionPrefix: 'नियमित लोकेशन मर्यादा (कमाल ',
      retentionSuffix: ' तास)',
      activePingsLabel: 'साठवलेले लोकेशन',
      retentionTail: 'आणीबाणी सूचना सुरक्षित राहतात; नियमित लोकेशन आपोआप पुसले जातात.',
      purgeBtn: 'जुने पुसा',
      purgedPrefix: '24 तासांपेक्षा जुने',
      purgedSuffix: 'नियमित लोकेशन पुसले गेले.',
      withinCapMsg: 'सर्व नियमित लोकेशन 24 तासांच्या मर्यादेत आहेत.',
      assistedHeading: 'मदतनीस प्रवेश व प्रमाणित संमती',
      assistedSub: 'ज्येष्ठ नागरिकांना सत्यापित स्वयंसेवक, कुटुंब सदस्य किंवा ई-सेवा केंद्राची मदत हवी असल्यास येथे स्पष्ट संमती नोंदवा.',
      assistedActiveLabel: 'मदतनीस संमती सक्रिय',
      recordedLabel: 'नोंद वेळ',
      helperNameLabel: 'अधिकृत मदतनीसाचे नाव',
      helperPlaceholder: 'उदा. अनन्या शिरोडकर (सत्यापित स्वयंसेवक)',
      helperRoleLabel: 'मदतनीसाची भूमिका',
      helperRoles: {
        volunteer: 'सत्यापित स्वयंसेवक',
        family: 'अधिकृत कुटुंब सदस्य',
        eseva: 'ई-सेवा केंद्र चालक'
      },
      saveAssistedBtn: 'प्रमाणित मदतनीस संमती नोंदवा',
      offlineHeading: 'ऑफलाइन आणि साध्या फोनची सुविधा',
      offlineP1: 'संगत कमी नेटवर्क (2जी/3जी) असलेल्या साध्या स्मार्टफोनवरही ऑफलाइन अ‍ॅप म्हणून सहज चालते.',
      offlineP2Title: 'साध्या कीपॅड फोनसाठी सेवा:',
      offlineP2Body: 'स्मार्टफोन नसलेले ज्येष्ठ नागरिक टोल-फ्री संगत क्रमांकावर मिस्ड कॉल देऊन एल्डरलाइन 14567 व डायल 112 ची आपल्या भाषेत कॉलबॅक मदत घेऊ शकतात.'
    },
    toasts: {
      reminderUpdated: 'औषधाची स्थिती अद्यतनित झाली.',
      demoReset: 'डेमो माहिती पुन्हा सुरू केली.',
      micUnavailable: 'इथे माइक उपलब्ध नाही - आवाज नमुना वाजवत आहे.',
      micUnclear: 'नीट ऐकू आले नाही. खालील पर्याय दाबा किंवा लिहून विचारा.'
    }
  },
  kok: {
    appName: 'संगत',
    tagline: 'तुमचे भाशेंत सोपो आनी सुरक्षीत वांगडी',
    greeting: 'देव बरें करूं, लक्ष्मी बाय',
    seniorDisplayName: 'लक्ष्मी नायक',
    beatOfficerDisplayName: 'पीएसआय संदीप देसाय',
    dsssStatusDisplay: 'सुरू - ₹2,000/म्हयनो खात्यांत जमा',
    lifeCertDisplay: '30 नोव्हेंबर 2027 (सत्यापित)',
    listenPage: 'आयकात',
    orbTap: 'दाबून उलयात',
    orbSpeaking: 'उलयतां',
    speakingLabel: 'संगत उलयता...',
    stopVoice: 'आवाज थांबयात',
    youLabel: 'तुमी',
    typePlaceholder: 'कितेंय उलयात वा बरयात... जशें "आतां कितें करचें?"',
    askBtn: 'विचारात',
    nextMedLabel: 'फुडली गुळी',
    allMedsDone: 'आयचीं सगळीं वखदां जालीं',
    bhashiniBadge: 'भाषिणी · कोंकणी',
    beatLabel: 'पणजी बीट',
    todayPrefix: 'आयज',
    verifiedByBeatVisit: 'बीट अधिकाऱ्यान सत्यापित केलें',
    steps: ['1. उलयात', '2. आयकात', '3. खात्री'],
    checkinQuickSub: '1 टॅप सुरक्षीत',
    nav: {
      govBadge: 'भाषिणी + गोवा सरकार',
      seniorApp: 'ज्येष्ठ अ‍ॅप',
      beatOfficer: 'बीट अधिकारी',
      stateControl: 'राज्य नियंत्रण',
      bhashiniApi: 'भाषिणी एपीआय',
      pureSenior: 'फक्त ज्येष्ठ',
      viewsBtn: 'पर्याय',
      sosBtn: 'तात्काळ',
      fontNormal: 'अ+',
      fontLarge: 'अ++',
      fontXlarge: 'अ'
    },
    doorPills: {
      sos: ['5 सेकंद सुरक्षीत मदत', 'गुप्त संरक्षण'],
      services: ['केटीसी बस कार्ड', 'घरांत दॉतोर'],
      grievance: ['उलोवन कागाळ', '14567 स्थिती'],
      care: ['पोलीस/घर वेगळें', 'मदतनीस संमती']
    },
    helplines: {
      police: 'गोवा पोलीस',
      ambulance: 'एम्ब्युलन्स',
      elderline: 'एल्डरलायन',
      cyber: 'सायबर फटोवणी'
    },
    gpsOn: 'लोकेशन सुरू',
    gpsOff: 'लोकेशन बंद',
    doorMeta: {
      sos: '112 · 108 · 14567',
      services: 'पेन्शन सुरू · ₹2,000',
      grievance: 'एल्डरलायन जोडिल्लें',
      careLeft: 'उरिल्लें'
    },
    micPrompt: 'दाबून उलयात',
    micListening: 'आयकतां... शांतपणान उलयात',
    micSub: 'पेन्शन विचारात, कागाळ करात, दॉतोर आपयात वा मदत मागात',
    tryVoiceLabel: 'वा उलवपाचो नमुनो वेंचात:',
    samplePrompts: [
      { label: 'पेन्शन येवक ना', text: 'म्हजी दयानंद पेन्शन दोन म्हयन्यां पासून येवक ना' },
      { label: 'ओटीपी / फटोवणी', text: 'कोणे तरी बँक फोन करून म्हजेकडे ओटीपी मागलो' },
      { label: 'वळेखपत्र / बस पास', text: 'म्हजें ज्येष्ठ नागरीक वळेखपत्र आनी बस पास दाखय' },
      { label: 'घरांत दॉतोर', text: 'म्हाका घरांत दॉतोर भेट आनी वखद जाय' },
      { label: 'पुताक फोन', text: 'म्हज्या पुताक रोहनाक फोन लाय' },
      { label: 'गुप्त सुरक्षा', text: 'संपत्ति खातीर म्हाका त्रास आनी धमकी दितात' }
    ],
    checkinTitle: 'आयज हांव बरो / बरी आसां',
    checkinSub: 'तुमी सुरक्षीत आसात हें कळोवपाक एक फावट दाबचें',
    checkinDone: 'आयचें चेक-इन नोंद जालें - तुमी सुरक्षीत आसात',
    doors: {
      sos: { title: 'मदत आनी तात्काळ', sub: '112 पोलीस, 108 एम्ब्युलन्स, 14567 एल्डरलायन आनी गुप्त सुरक्षा' },
      services: { title: 'पेन्शन आनी सेवा', sub: 'दयानंद पेन्शन, वळेखपत्र, घरांत दॉतोर आनी सत्यापित स्वयंसेवक' },
      grievance: { title: 'कागाळ नोंद करात', sub: 'तुमची अडचण उलोवन नोंद करात आनी स्थिती पळयात' },
      care: { title: 'वखदां आनी गुप्तताय', sub: 'गुळयांची याद, पोलीस/घरच्यांची वेगळी संमती आनी मदत' }
    },
    backHome: 'मुखेल पानाचेर वचात',
    confirmYes: 'होय, खात्री करात',
    confirmNo: 'ना, रद्द करात',
    sosHoldHint: 'तात्काळ मदती खातीर दाबचें (5 सेकंदांत रद्द करूं येता)',
    sosCountdown: 'तात्काळ सूचना धाडटां',
    sosActiveBanner: 'तात्काळ सूचना धाडली - मदत येता',
    confidentialTitle: 'गुप्त सुरक्षा कागाळ',
    confidentialSub: 'त्रास, दुर्लक्ष, संपत्ति दबाव वा फटोवणी थेट एल्डरलायन 14567 आनी ट्रायब्युनलाक कळयात.',
    confidentialBadge: 'घरच्यांक कोणांकच दिसचें ना',
    speakGrievanceBtn: 'तुमची कागाळ उलयात',
    submitGrievanceBtn: 'खात्री करात आनी कागाळ धाडात',
    reminders: {
      bp_med: 'सकाळची बीपीची गुळी (नाश्त्या उपरांत)',
      sugar_check: 'दनपारची शुगर तपासणी आनी उदक',
      evening_walk: 'सांजची साधी भोंवडी',
      life_cert: 'जिवित दाखलो तपासणी'
    },
    reminderTimes: {
      bp_med: 'सकाळीं 08:30',
      sugar_check: 'दनपारां 02:00',
      evening_walk: 'सांजेची 05:30',
      life_cert: 'म्हयन्याची'
    },
    markTaken: 'जालें',
    takenDone: 'आयज जालें',
    privacyHeading: 'तुमची गुप्तताय आनी संमती',
    privacyPoliceLabel: 'तात्काळ वेळार गोवा पोलीस बीट ऑफिसराकडे लोकेशन वांटचें',
    privacyFamilyLabel: 'तात्काळ वेळार घरच्यांकडे लोकेशन वांटचें (वेगळो पर्याय)',
    privacyRetentionNote: 'सामान्य लोकेशन 24 वरां उपरांत आपशींच पुसून वता. गुप्त कागाळ घरच्यांक केन्नाच दिसना.',
    inlineCards: {
      scamTitle: 'थांबात - संशयीत फोन फटोवणी सांपडली',
      scamSub: 'केन्नाच ओटीपी, पिन वा पयशे दिवं नाकात. गोवा पोलीस आनी बँक केन्नाच "डिजिटल अरेस्ट" करिनात.',
      scamCallBtn: 'सायबर क्रायम हेल्पलायन 1930 क फोन करात',
      scamConfirmBtn: '1930 आनी बीट ऑफिसरांक कळयात',
      idHeader: 'गोवा डिजिटल ज्येष्ठ नागरीक कार्ड आनी केटीसी बस पास',
      idAgeSuffix: 'वर्सां',
      idPensionLabel: 'दयानंद पेन्शन',
      idBusLabel: 'बस पास आनी हेल्पलायन',
      idBusValue: '50% केटीसी सवलत | 112 · 108 · 14567',
      pensionTitle: 'दयानंद सामाजिक सुरक्षा येवजण',
      pensionActiveBadge: 'सुरू · ₹2,000/म्हयनो',
      pensionLastCredited: 'निमाणो हप्तो',
      pensionIdLabel: 'नोंदणी क्रमांक',
      callBtnPrefix: 'फोन करात'
    },
    sosView: {
      sendNowBtn: 'आतांच मदत धाडात',
      beatOfficerLabel: 'बीट अधिकारी',
      assignedOfficerLabel: 'नेमिल्ले बीट अधिकारी',
      policeGpsLabel: 'पोलीस लोकेशन वांटप',
      familyGpsLabel: 'घरच्यांक लोकेशन वांटप',
      yesConsented: 'होय (संमतीन)',
      noLabel: 'ना',
      noWithheld: 'ना (थांबयलां)',
      quickHide: 'रोखडेंच लिपयात',
      confSealed: 'गुप्त कागाळ सुरक्षीत नोंद जाली',
      confSealedSub: 'थेट एल्डरलायन 14567 आनी ट्रायब्युनलाक धाडली. घरच्यांक कसलीच खबर वच्ची ना.',
      abuseTypeLabel: 'तुमकां कसल्या त्रासांतल्यान सुरक्षा जाय?',
      abuseTypes: [
        'संपत्ति दबाव / आर्थिक फटोवणी',
        'दुर्लक्ष वा एकटें सोडप',
        'घरगुती त्रास वा धमकी',
        'सायबर / फोन बँकिंग फटोवणी'
      ],
      abuseNotesLabel: 'थोडक्यांत म्हायती (वा मायकान उलयात)',
      abusePlaceholder: 'खंयचेय भाशेंत बरयात. घरच्यांक हें केन्नाच दिसचें ना.',
      confSubmitBtn: 'गुप्त कागाळ धाडात (घरच्यां पसून गुप्त)',
      policyDial: 'डायल 112 आनी एल्डरलायन 14567 क कळयलें',
      policyPoliceOn: 'पोलीस बीट ऑफिसराक थेट लोकेशन (संमतीन)',
      policyPoliceOff: 'पुलिसांक फक्त नोंदणी पत्तों (लोकेशन बंद)',
      policyFamilyOn: 'घरच्यांक सूचना आनी लोकेशन (संमतीन)',
      policyFamilyOff: 'घरच्यां कडे लोकेशन वांटप बंद (पूर्ण सुरक्षीत)'
    },
    servicesView: {
      idCardBanner: 'गोवा सरकार - डिजिटल ज्येष्ठ नागरीक वळेखपत्र',
      ageUnit: 'वर्सां',
      ktcBadge: 'केटीसी 50% बस पास',
      seniorIdLabel: 'ज्येष्ठ नागरीक क्रमांक',
      dsssIdLabel: 'पेन्शन वळेख क्रमांक',
      pensionStatusLabel: 'पेन्शन स्थिती',
      bloodBeatLabel: 'रक्तगट आनी बीट',
      lifeCertLabel: 'जिवित दाखलो',
      helplinesLabel: 'तात्काळ हेल्पलायन',
      readCardBtn: 'म्हजें कार्ड आनी पेन्शन आयकात',
      homeCareHeading: 'घरांत भलायकी सेवा आनी समुदाय मदत',
      homeCareSub: 'घरांत दॉतोर भेट, वखदां हाडप वा बँक आनी ई-सेवा कामाक सत्यापित स्वयंसेवक आपोवपाक एक फावट दाबचें.',
      bookedSuffix: 'बुक जालें! नेमिल्ले समन्वयक फोन करून खात्री करतले.',
      bookDoctorBtn: 'घरांत दॉतोर आपयात',
      bookVolunteerBtn: 'सत्यापित स्वयंसेवक आपयात',
      bookMedicineBtn: 'वखदां घरांत हाडयात',
      bookLifeCertBtn: 'घरांत जिवित दाखलो मदत',
      scheduledVisitsHeading: 'तुमच्यो थारायिल्ल्यो सेवा',
      coordinatorLabel: 'समन्वयक',
      statusRequested: 'विनंती नोंद जाली',
      statusAssigned: 'नेमिलें',
      schemesHeading: 'गोवा ज्येष्ठ नागरीक येवजण्यो आनी सवलती',
      listenBtn: 'आयकात',
      howToAccessLabel: 'लाभ कसो घेवचो',
      healthCentresHeading: 'लागींचीं गोवा सरकारी भलायकी केंद्रां',
      callLabel: 'फोन करात',
      schemes: [
        {
          id: 'dsss',
          title: 'दयानंद सामाजिक सुरक्षा येवजण',
          department: 'समाज कल्याण संचालनालय, गोवा सरकार',
          benefit: 'गोंयच्या पात्र 60+ ज्येष्ठ नागरिकांक दर म्हयन्याक ₹2,000 थेट बँक खात्यांत.',
          howToApply: 'संगतांत "पेन्शन" उलयात वा ज्येष्ठ कार्ड आनी आधार घेवन ई-सेवा केंद्रांत वचात.'
        },
        {
          id: 'ktc',
          title: 'केटीसी ज्येष्ठ नागरीक बस सवलत',
          department: 'कदंब परिवहन महामंडळ आनी परिवहन संचालनालय',
          benefit: 'डिजिटल ज्येष्ठ नागरीक वळेखपत्रार केटीसी बसींनी 50% भाडें सवलत.',
          howToApply: 'तुमचें संगत डिजिटल ज्येष्ठ कार्ड थेट फोन स्क्रीनार दाखयात.'
        },
        {
          id: 'dcss',
          title: 'दीनदयाळ भलायकी सेवा येवजण आनी घरांत काळजी',
          department: 'भलायकी सेवा संचालनालय, गोवा सरकार',
          benefit: 'कॅशलेस उपचार, सरकारी भलायकी केंद्र दॉतोर सल्लो आनी 108 एम्ब्युलन्स सेवा.',
          howToApply: 'संगतांत "घरांत दॉतोर आपयात" दाबचें वा 108 क फोन करात.'
        },
        {
          id: 'elderline',
          title: 'एल्डरलायन 14567 आनी ट्रायब्युनल संरक्षण',
          department: 'राष्ट्रीय ज्येष्ठ नागरीक हेल्पलायन आनी गोवा ट्रायब्युनल',
          benefit: 'फुकट आदार, पेन्शन मार्गदर्शन आनी दुर्लक्ष वा संपत्ति दबावा पसून कायदेशीर सुरक्षा.',
          howToApply: 'संगतची गुप्त सुरक्षा कागाळ वापरात वा 14567 दाबचें.'
        }
      ],
      healthCentres: [
        { name: 'गोवा मेडिकल कॉलेज आनी हॉस्पिटल', area: 'बांबोलिम, उत्तर गोवा', phone: '0832-2458727', distance: '6.2 किमी' },
        { name: 'शहरी भलायकी केंद्र, पणजी', area: 'कांपाल, पणजी', phone: '0832-2225538', distance: '1.8 किमी' },
        { name: 'उत्तर गोवा जिल्हा हॉस्पिटल (असिलो)', area: 'म्हापसा, उत्तर गोवा', phone: '0832-2262372', distance: '12.4 किमी' },
        { name: 'दक्षिण गोवा जिल्हा हॉस्पिटल', area: 'मडगांव, दक्षिण गोवा', phone: '0832-2705664', distance: '33.0 किमी' }
      ]
    },
    grievanceView: {
      sub: 'कोंकणी, मराठी, हिन्दी वा इंग्रजींत उलयात. संगत तुमची कागाळ तयार करून योग्य गोवा विभाग आनी एल्डरलायन 14567 क जोडटा.',
      createdBanner: 'नोंद जाली आनी एल्डरलायन 14567 क जोडली',
      deptLabel: 'विभाग / विशय',
      deptOptions: {
        'Pension & DSSS': 'पेन्शन आनी सामाजिक सुरक्षा (समाज कल्याण)',
        Healthcare: 'भलायकी / हॉस्पिटल / वखदां',
        'Civic & Utility': 'नागरी सेवा, उदक, वीज आनी गोवा ऑनलायन',
        'Police & Safety': 'पोलीस आनी वाठार सुरक्षा',
        'Abuse / Abandonment / Fraud': 'गुप्त: दुर्लक्ष, त्रास, संपत्ति दबाव वा फटोवणी'
      },
      complaintLabel: 'तुमची कागाळ (उलोवन वा बरोवन)',
      complaintPlaceholder: 'देखीक: म्हजी दयानंद पेन्शन दोन म्हयन्यां पासून खात्यांत येवक ना.',
      keepPrivateTitle: 'घरच्यां पसून पूर्ण गुप्त दवरचें',
      keepPrivateSub: 'फक्त एल्डरलायन 14567 आनी ट्रायब्युनलाक धाडटले.',
      lockedLabel: 'सुरक्षीत बंद',
      offLabel: 'बंद',
      trackedHeading: 'नोंद जाल्ल्यो कागाळी',
      showingFamilyBtn: 'दाखयता: घरच्यांचें दृश्य',
      testFamilyBtn: 'घरच्यांचें गुप्तताय कवच तपासात',
      familyShieldPrefix: 'घरच्यांचें गुप्तताय कवच सुरू:',
      familyShieldSuffix: 'गुप्त कागाळ(ी) घरच्यां पसून पूर्ण लिपयिल्ल्यो आसात.',
      hiddenFromFamilyBadge: 'घरच्यां पसून गुप्त',
      elderlineRefLabel: 'एल्डरलायन संदर्भ',
      slaLabel: 'मुदत',
      daysUnit: 'दीस',
      listenStatusBtn: 'स्थिती आयकात'
    },
    careView: {
      remindersHeading: 'दीसपट्ट्यो आवाज यादी',
      readAllBtn: 'सगळें आयकात',
      policeNote: 'वेगळी संमती 1/2: हें सुरू केल्यार घरच्यांक लोकेशन दिसना.',
      familyNote: 'वेगळी संमती 2/2: हें सुरू आसलें तरी गुप्त कागाळी घरच्यांक केन्नाच दिसनात.',
      onLabel: 'सुरू',
      offLabel: 'बंद',
      retentionPrefix: 'सामान्य लोकेशन मर्यादा (चडांत चड ',
      retentionSuffix: ' वरां)',
      activePingsLabel: 'सांठयिल्लें लोकेशन',
      retentionTail: 'तात्काळ सूचना सुरक्षीत उरतात; सामान्य लोकेशन आपशींच पुसून वतात.',
      purgeBtn: 'पोरणें पुसात',
      purgedPrefix: '24 वरां परस पोरणें',
      purgedSuffix: 'सामान्य लोकेशन पुसून उडयलें.',
      withinCapMsg: 'सगळें सामान्य लोकेशन 24 वरांचे मर्यादेंत आसा.',
      assistedHeading: 'मदतनीस परवानगी आनी प्रमाणित संमती',
      assistedSub: 'ज्येष्ठ नागरिकांक सत्यापित स्वयंसेवक, घरचो मनीस वा ई-सेवा केंद्राची मदत जाय जाल्यार हांगा संमती नोंद करात.',
      assistedActiveLabel: 'मदतनीस संमती सुरू',
      recordedLabel: 'नोंद वेळ',
      helperNameLabel: 'अधिकृत मदतनीसाचें नांव',
      helperPlaceholder: 'देखीक: अनन्या शिरोडकर (सत्यापित स्वयंसेवक)',
      helperRoleLabel: 'मदतनीसाची भूमिका',
      helperRoles: {
        volunteer: 'सत्यापित स्वयंसेवक',
        family: 'अधिकृत घरचो मनीस',
        eseva: 'ई-सेवा केंद्र चालक'
      },
      saveAssistedBtn: 'प्रमाणित मदतनीस संमती नोंद करात',
      offlineHeading: 'ऑफलायन आनी साध्या फोनाची सोय',
      offlineP1: 'संगत कमी नेटवर्क (2जी/3जी) आशिल्ल्या साध्या स्मार्टफोनारूय ऑफलायन अ‍ॅप म्हूण सहज चलता.',
      offlineP2Title: 'साध्या कीपॅड फोना खातीर सेवा:',
      offlineP2Body: 'स्मार्टफोन नाशिल्ले ज्येष्ठ नागरीक टोल-फ्री संगत नंबराचेर मिस्ड कॉल दिवन एल्डरलायन 14567 आनी डायल 112 ची आपल्या भाशेंत कॉलबॅक मदत घेवंक शकतात.'
    },
    toasts: {
      reminderUpdated: 'वखदाची स्थिती अपडेट जाली.',
      demoReset: 'डेमो म्हायती परत सुरू केली.',
      micUnavailable: 'हांगा मायक उपलब्ध ना - आवाज नमुनो वाजयतां.',
      micUnclear: 'नीट आयकूं येवक ना. सकयलो पर्याय दाबचो वा बरोवन विचारचें.'
    }
  }
};
