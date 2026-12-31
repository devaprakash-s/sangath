import type {
  ConsentSettings,
  FieldVisitLog,
  GrievanceTicket,
  LocationPing,
  ReminderItem,
  SeniorProfile,
  ServiceRequest,
  SosAlert
} from '../types';

export const PRIMARY_SENIOR: SeniorProfile = {
  id: 'GA-SC-2026-0142',
  name: 'Lakshmi Naik',
  age: 74,
  gender: 'Female',
  preferredLang: 'kok',
  district: 'North Goa',
  policeStation: 'Panaji Town Police Station',
  beatCode: 'NG-PNJ-B04',
  address: 'House 14, Altinho Slope, Panaji, North Goa 403001',
  bloodGroup: 'O+',
  dsssId: 'DSSS-GA-094812',
  dsssStatus: 'Active - Rs 2,000/month Credited',
  lastPensionDate: '04 Dec 2026',
  lifeCertDueDate: '30 Nov 2027 (Verified)',
  familyContactName: 'Rohan Naik',
  familyContactRelation: 'Son',
  familyContactPhone: '+91 98221 00419',
  beatOfficerName: 'PSI Sandeep Dessai',
  beatOfficerPhone: '+91 832 242 8482',
  livesAlone: true,
  lastCheckInAt: null,
  checkInStatus: 'pending'
};

export const GOA_SENIOR_ROSTER: SeniorProfile[] = [
  PRIMARY_SENIOR,
  {
    id: 'GA-SC-2026-0189',
    name: 'Antonio Fernandes',
    age: 81,
    gender: 'Male',
    preferredLang: 'en',
    district: 'South Goa',
    policeStation: 'Margao Town Police Station',
    beatCode: 'SG-MRG-B02',
    address: 'Flat 3B, Pajifond Residency, Margao, South Goa 403601',
    bloodGroup: 'A+',
    dsssId: 'DSSS-GA-081204',
    dsssStatus: 'Active - Rs 2,000/month Credited',
    lastPensionDate: '04 Dec 2026',
    lifeCertDueDate: '15 Jan 2027 (Due Soon)',
    familyContactName: 'Clara Dsouza',
    familyContactRelation: 'Daughter',
    familyContactPhone: '+91 98230 00811',
    beatOfficerName: 'HC Pravin Kamat',
    beatOfficerPhone: '+91 832 271 4242',
    livesAlone: true,
    lastCheckInAt: 'Yesterday, 09:10 AM',
    checkInStatus: 'missed_24h'
  },
  {
    id: 'GA-SC-2026-0215',
    name: 'Sunita Sawant',
    age: 69,
    gender: 'Female',
    preferredLang: 'mr',
    district: 'North Goa',
    policeStation: 'Mapusa Police Station',
    beatCode: 'NG-MPS-B01',
    address: 'Ward 7, Khorlim, Mapusa, North Goa 403507',
    bloodGroup: 'B+',
    dsssId: 'DSSS-GA-112908',
    dsssStatus: 'Life Certificate Due',
    lastPensionDate: '04 Nov 2026',
    lifeCertDueDate: 'Pending Renewal',
    familyContactName: 'Mahesh Sawant',
    familyContactRelation: 'Nephew',
    familyContactPhone: '+91 98224 00733',
    beatOfficerName: 'PSI Sandeep Dessai',
    beatOfficerPhone: '+91 832 226 2231',
    livesAlone: true,
    lastCheckInAt: 'Today, 08:20 AM',
    checkInStatus: 'ok'
  },
  {
    id: 'GA-SC-2026-0304',
    name: 'Harishchandra Kulkarni',
    age: 77,
    gender: 'Male',
    preferredLang: 'hi',
    district: 'South Goa',
    policeStation: 'Vasco Police Station',
    beatCode: 'SG-VSC-B03',
    address: 'Near Chicalim Church, Vasco da Gama, South Goa 403711',
    bloodGroup: 'AB+',
    dsssId: 'DSSS-GA-074521',
    dsssStatus: 'Active - Rs 2,000/month Credited',
    lastPensionDate: '04 Dec 2026',
    lifeCertDueDate: '30 Nov 2027 (Verified)',
    familyContactName: 'Priya Kulkarni',
    familyContactRelation: 'Daughter',
    familyContactPhone: '+91 98233 00944',
    beatOfficerName: 'ASI Vishal Naik',
    beatOfficerPhone: '+91 832 251 2304',
    livesAlone: false,
    lastCheckInAt: 'Today, 07:55 AM',
    checkInStatus: 'ok'
  }
];

export const INITIAL_CONSENT: ConsentSettings = {
  privacyNoticeAccepted: true,
  privacyAcceptedAt: '2026-12-31T09:00:00.000Z',
  shareLocationWithPolice: true,
  shareLocationWithFamily: false, // Explicitly independent from Police consent!
  locationRetentionHours: 24,
  dailyCheckInAlertsFamily: true,
  assistedConsentEnabled: false,
  assistedConsentHelperName: '',
  assistedConsentHelperRole: 'Verified Volunteer'
};

export const INITIAL_REMINDERS: ReminderItem[] = [
  { id: 'rem-1', time: '08:30 AM', titleKey: 'bp_med', taken: false },
  { id: 'rem-2', time: '02:00 PM', titleKey: 'sugar_check', taken: false },
  { id: 'rem-3', time: '05:30 PM', titleKey: 'evening_walk', taken: false },
  { id: 'rem-4', time: 'Monthly', titleKey: 'life_cert', taken: true }
];

export const INITIAL_GRIEVANCES: GrievanceTicket[] = [
  {
    id: 'SNG-GA-2026-1041',
    seniorId: 'GA-SC-2026-0215',
    seniorName: 'Sunita Sawant',
    district: 'North Goa',
    policeStation: 'Mapusa Police Station',
    language: 'mr',
    category: 'Pension & DSSS',
    department: 'Directorate of Social Welfare (DSSS)',
    summary: 'November DSSS pension credit delayed pending biometric Life Certificate refresh.',
    originalUtterance: 'माझी नोव्हेंबरची DSSS पेन्शन अजून खात्यात जमा झालेली नाही.',
    status: 'In Progress',
    createdAt: '29 Dec 2026, 10:15 AM',
    elderlineRef: 'EL-14567-GA-8821',
    confidential: false,
    visibleToFamily: true,
    maintenanceTribunalRouted: false,
    slaDaysRemaining: 4,
    updates: [
      { time: '29 Dec, 10:15 AM', note: 'Registered via voice in Marathi and linked to Elderline 14567.' },
      { time: '30 Dec, 02:40 PM', note: 'Assigned to North Goa DSSS Cell; e-Seva volunteer scheduled for home Jeevan Pramaan.' }
    ]
  },
  {
    id: 'SNG-GA-2026-1042',
    seniorId: 'GA-SC-2026-0189',
    seniorName: 'Antonio Fernandes',
    district: 'South Goa',
    policeStation: 'Margao Town Police Station',
    language: 'en',
    category: 'Abuse / Abandonment / Fraud',
    department: 'Elderline 14567 & Maintenance Tribunal (Confidential)',
    summary: 'Reported suspicious bank OTP phone scam and intimidation by tenant.',
    originalUtterance: 'Someone called pretending to be bank staff and threatened to freeze my pension.',
    status: 'Assigned',
    createdAt: '30 Dec 2026, 04:05 PM',
    elderlineRef: 'EL-14567-GA-8840',
    confidential: true,
    visibleToFamily: false,
    maintenanceTribunalRouted: true,
    slaDaysRemaining: 2,
    updates: [
      { time: '30 Dec, 04:05 PM', note: 'Confidential ticket sealed. Family visibility strictly blocked.' },
      { time: '30 Dec, 05:10 PM', note: 'Routed to South Goa Maintenance Tribunal & Margao Beat Officer.' }
    ]
  }
];

export const INITIAL_SOS_ALERTS: SosAlert[] = [
  {
    id: 'SOS-GA-901',
    seniorId: 'GA-SC-2026-0189',
    seniorName: 'Antonio Fernandes',
    district: 'South Goa',
    policeStation: 'Margao Town Police Station',
    beatCode: 'SG-MRG-B02',
    triggeredAt: 'Today, 09:30 AM',
    triggerMethod: 'Missed Check-In Escalation',
    locationLabel: 'Pajifond Residency, Margao (Registered Address)',
    lat: 15.2725,
    lng: 73.9581,
    sharedWithPolice: true,
    sharedWithFamily: true,
    status: 'Officer En Route',
    assignedOfficer: 'HC Pravin Kamat',
    notes: 'Missed 24h daily check-in; Elderline call unanswered. Beat officer dispatched for welfare check.'
  }
];

export const INITIAL_VISITS: FieldVisitLog[] = [
  {
    id: 'VST-401',
    seniorId: 'GA-SC-2026-0215',
    seniorName: 'Sunita Sawant',
    officerName: 'PSI Sandeep Dessai',
    beatCode: 'NG-MPS-B01',
    timestamp: '30 Dec 2026, 11:20 AM',
    geoTag: '15.5937 N, 73.8142 E (Khorlim, Mapusa)',
    outcome: 'Safe & Assisted',
    notes: 'Confirmed senior is healthy. Assisted with Goa Online e-Seva volunteer booking for Life Certificate.'
  }
];

export const INITIAL_SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: 'SRV-301',
    seniorId: 'GA-SC-2026-0215',
    seniorName: 'Sunita Sawant',
    district: 'North Goa',
    type: 'Life Certificate Help',
    detail: 'Home biometric Jeevan Pramaan renewal via verified e-Seva volunteer.',
    preferredSlot: 'Tomorrow, 10:30 AM',
    status: 'Assigned',
    assignedTo: 'Ananya Shirodkar (Verified Volunteer #GA-V-209)',
    createdAt: '30 Dec 2026, 03:00 PM'
  }
];

export const INITIAL_LOCATION_PINGS: LocationPing[] = [
  {
    id: 'ping-old',
    timestamp: Date.now() - 30 * 60 * 60 * 1000, // 30h old - should be pruned
    lat: 15.4909,
    lng: 73.8278,
    label: 'Altinho, Panaji (Routine)',
    kind: 'routine'
  },
  {
    id: 'ping-recent',
    timestamp: Date.now() - 2 * 60 * 60 * 1000,
    lat: 15.4909,
    lng: 73.8278,
    label: 'Altinho, Panaji (Routine)',
    kind: 'routine'
  }
];

export const GOA_SCHEMES_CATALOG = [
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
];

export const GOA_HEALTH_CENTRES = [
  { name: 'Goa Medical College & Hospital (GMC)', area: 'Bambolim, North Goa', phone: '0832-2458727', distance: '6.2 km' },
  { name: 'Urban Health Centre Panaji', area: 'Campal, Panaji', phone: '0832-2225538', distance: '1.8 km' },
  { name: 'North Goa District Hospital (Asilo)', area: 'Mapusa, North Goa', phone: '0832-2262372', distance: '12.4 km' },
  { name: 'South Goa District Hospital', area: 'Margao, South Goa', phone: '0832-2705664', distance: '33.0 km' }
];
