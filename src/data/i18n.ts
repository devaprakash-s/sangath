import type { LangCode } from '../types';

export interface CopySet {
  appName: string;
  tagline: string;
  greeting: string;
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
  markTaken: string;
  takenDone: string;
  privacyHeading: string;
  privacyPoliceLabel: string;
  privacyFamilyLabel: string;
  privacyRetentionNote: string;
}

export const COPY: Record<LangCode, CopySet> = {
  en: {
    appName: 'Sangath',
    tagline: 'Your calm multilingual voice companion',
    greeting: 'Namaskar, Lakshmi ji',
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
    markTaken: 'Mark Done',
    takenDone: 'Done Today',
    privacyHeading: 'Your Privacy & Consent Controls',
    privacyPoliceLabel: 'Share live location with Goa Police Beat Officer during SOS',
    privacyFamilyLabel: 'Share live location with Family Contact during SOS (independent switch)',
    privacyRetentionNote: 'Routine location pings auto-delete after 24 hours. Abuse reports are never visible to family.'
  },
  hi: {
    appName: 'संगत',
    tagline: 'आपकी भाषा में सरल और सुरक्षित साथी',
    greeting: 'नमस्कार, लक्ष्मी जी',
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
    doorMeta: {
      sos: '112 · 108 · 14567',
      services: 'DSSS सक्रिय · ₹2,000',
      grievance: 'एल्डरलाइन जुड़ा',
      careLeft: 'बाकी'
    },
    micPrompt: 'दबाएँ और बोलें',
    micListening: 'सुन रहा हूँ... आराम से बोलें',
    micSub: 'पेंशन पूछें, शिकायत दर्ज करें, डॉक्टर बुलाएँ या मदद माँगें',
    tryVoiceLabel: 'या बोलने का उदाहरण चुनें:',
    samplePrompts: [
      { label: 'पेंशन रुकी है', text: 'मेरी DSSS पेंशन दो महीने से नहीं आई है' },
      { label: 'OTP / फ्रॉड जांच', text: 'किसी ने बैंक से फोन करके OTP और डिजिटल अरेस्ट की धमकी दी' },
      { label: 'सीनियर कार्ड', text: 'मेरा डिजिटल वरिष्ठ नागरिक पहचान पत्र और बस पास दिखाओ' },
      { label: 'डॉक्टर बुलाएँ', text: 'मुझे घर पर डॉक्टर की जांच और दवाई चाहिए' },
      { label: 'बेटे को फोन', text: 'मेरे बेटे रोहन को फोन लगाओ' },
      { label: 'गोपनीय सुरक्षा', text: 'रिश्तेदार मुझसे प्रॉपर्टी पर जबरदस्ती दस्तखत करवा रहे हैं' }
    ],
    checkinTitle: 'आज मैं ठीक हूँ',
    checkinSub: 'एक बार दबाएँ ताकि सबको पता चले कि आप सुरक्षित हैं',
    checkinDone: 'आज का चेक-इन दर्ज हो गया - आप सुरक्षित हैं',
    doors: {
      sos: { title: 'मदद और SOS', sub: '112 पुलिस, 108 एम्बुलेंस, 14567 एल्डरलाइन और गोपनीय सुरक्षा' },
      services: { title: 'पेंशन और सेवाएँ', sub: 'DSSS पेंशन, वरिष्ठ पहचान पत्र, घर पर डॉक्टर और स्वयंसेवक' },
      grievance: { title: 'शिकायत दर्ज करें', sub: 'अपनी समस्या बोलकर दर्ज करें और स्थिति जानें' },
      care: { title: 'दवाई और गोपनीयता', sub: 'दवाई की याद, पुलिस/परिवार की अलग सहमति और सहायता' }
    },
    backHome: 'मुख्य स्क्रीन पर जाएँ',
    confirmYes: 'हाँ, पुष्टि करें',
    confirmNo: 'नहीं, रद्द करें',
    sosHoldHint: 'आपातकालीन SOS के लिए दबाएँ (5 सेकंड में रद्द कर सकते हैं)',
    sosCountdown: 'SOS भेजा जा रहा है',
    sosActiveBanner: 'SOS भेज दिया गया - मदद आ रही है',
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
    markTaken: 'हो गया',
    takenDone: 'आज पूरा हुआ',
    privacyHeading: 'आपकी गोपनीयता और सहमति',
    privacyPoliceLabel: 'SOS के समय गोवा पुलिस बीट ऑफिसर के साथ लोकेशन साझा करें',
    privacyFamilyLabel: 'SOS के समय परिवार के साथ लोकेशन साझा करें (अलग विकल्प)',
    privacyRetentionNote: 'सामान्य लोकेशन डेटा 24 घंटे में अपने आप हट जाता है। दुर्व्यवहार शिकायत परिवार को कभी नहीं दिखती।'
  },
  mr: {
    appName: 'संगत',
    tagline: 'तुमच्या भाषेतील सोपा व सुरक्षित सोबती',
    greeting: 'नमस्कार, लक्ष्मी ताई',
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
    doorMeta: {
      sos: '112 · 108 · 14567',
      services: 'DSSS सुरू · ₹2,000',
      grievance: 'एल्डरलाइन जोडलेले',
      careLeft: 'बाकी'
    },
    micPrompt: 'दाबा आणि बोला',
    micListening: 'ऐकत आहे... शांतपणे बोला',
    micSub: 'पेन्शन विचारा, तक्रार नोंदवा, डॉक्टर बोलवा किंवा मदत मागा',
    tryVoiceLabel: 'किंवा बोलण्याचा नमुना निवडा:',
    samplePrompts: [
      { label: 'पेन्शन अडकली', text: 'माझी DSSS पेन्शन दोन महिन्यांपासून आली नाही' },
      { label: 'OTP / फसवणूक', text: 'कोणीतरी बँकेतून फोन करून OTP आणि डिजिटल अरेस्टची धमकी दिली' },
      { label: 'ओळखपत्र / बस पास', text: 'माझे डिजिटल ज्येष्ठ नागरिक ओळखपत्र आणि बस पास दाखवा' },
      { label: 'घरी डॉक्टर', text: 'मला घरी डॉक्टर भेट आणि औषध हवे आहे' },
      { label: 'मुलाला फोन', text: 'माझ्या मुलाला रोहनला फोन लावा' },
      { label: 'गोपनीय सुरक्षा', text: 'मालमत्तेसाठी माझ्यावर जबरदस्ती व छळ केला जात आहे' }
    ],
    checkinTitle: 'आज मी बरा / बरी आहे',
    checkinSub: 'तुम्ही सुरक्षित आहात हे कळवण्यासाठी एकदा दाबा',
    checkinDone: 'आजचे चेक-इन नोंदवले - तुम्ही सुरक्षित आहात',
    doors: {
      sos: { title: 'मदत आणि SOS', sub: '112 पोलीस, 108 अ‍ॅम्ब्युलन्स, 14567 एल्डरलाइन व गोपनीय सुरक्षा' },
      services: { title: 'पेन्शन आणि सेवा', sub: 'DSSS पेन्शन, ओळखपत्र, घरगुती डॉक्टर व सत्यापित स्वयंसेवक' },
      grievance: { title: 'तक्रार नोंदवा', sub: 'तुमची अडचण बोलून नोंदवा व स्थिती पहा' },
      care: { title: 'औषधे आणि गोपनीयता', sub: 'गोळ्यांची आठवण, पोलीस/कुटुंब स्वतंत्र संमती व मदत' }
    },
    backHome: 'मुख्य पानावर जा',
    confirmYes: 'होय, पुष्टी करा',
    confirmNo: 'नाही, रद्द करा',
    sosHoldHint: 'आणीबाणी SOS साठी दाबा (5 सेकंदांत रद्द करता येते)',
    sosCountdown: 'SOS पाठवला जात आहे',
    sosActiveBanner: 'SOS पाठवला गेला - मदत पाठवली जात आहे',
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
    markTaken: 'पूर्ण झाले',
    takenDone: 'आज पूर्ण',
    privacyHeading: 'तुमची गोपनीयता व संमती नियंत्रणे',
    privacyPoliceLabel: 'SOS वेळी गोवा पोलीस बीट ऑफिसरशी लोकेशन शेअर करा',
    privacyFamilyLabel: 'SOS वेळी कुटुंबाशी लोकेशन शेअर करा (स्वतंत्र निवड)',
    privacyRetentionNote: 'नियमित लोकेशन नोंदी 24 तासांत आपोआप पुसल्या जातात. छळ तक्रारी कुटुंबाला कधीही दिसत नाहीत.'
  },
  kok: {
    appName: 'संगत',
    tagline: 'तुमचे भाशेंत सोपो आनी सुरक्षीत वांगडी',
    greeting: 'देव बरें करूं, लक्ष्मी बाय',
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
    doorMeta: {
      sos: '112 · 108 · 14567',
      services: 'DSSS सुरू · ₹2,000',
      grievance: 'एल्डरलायन जोडिल्लें',
      careLeft: 'उरिल्लें'
    },
    micPrompt: 'दाबून उलयात',
    micListening: 'आयकतां... शांतपणान उलयात',
    micSub: 'पेन्शन विचारात, कागाळ करात, दॉतोर आपयात वा मदत मागात',
    tryVoiceLabel: 'वा उलवपाचो नमुनो वेंचात:',
    samplePrompts: [
      { label: 'पेन्शन येवक ना', text: 'म्हजी DSSS पेन्शन दोन म्हयन्यां पासून येवक ना' },
      { label: 'OTP / फटोवणी', text: 'कोणे तरी बँक फोन करून म्हजेकडे ओटीपी मागलो' },
      { label: 'वळेखपत्र / बस पास', text: 'म्हजें ज्येष्ठ नागरीक वळेखपत्र आनी बस पास दाखय' },
      { label: 'घरांत दॉतोर', text: 'म्हाका घरांत दॉतोर भेट आनी वखद जाय' },
      { label: 'पुताक फोन', text: 'म्हज्या पुताक रोहनाक फोन लाय' },
      { label: 'गुप्त सुरक्षा', text: 'संपत्ति खातीर म्हाका त्रास आनी धमकी दितात' }
    ],
    checkinTitle: 'आयज हांव बरो / बरी आसां',
    checkinSub: 'तुमी सुरक्षीत आसात हें कळोवपाक एक फावट दाबचें',
    checkinDone: 'आयचें चेक-इन नोंद जालें - तुमी सुरक्षीत आसात',
    doors: {
      sos: { title: 'मदत आनी SOS', sub: '112 पोलीस, 108 एम्ब्युलन्स, 14567 एल्डरलायन आनी गुप्त सुरक्षा' },
      services: { title: 'पेन्शन आनी सेवा', sub: 'DSSS पेन्शन, वळेखपत्र, घरांत दॉतोर आनी सत्यापित स्वयंसेवक' },
      grievance: { title: 'कागाळ नोंद करात', sub: 'तुमची अडचण उलोवन नोंद करात आनी स्थिती पळयात' },
      care: { title: 'वखदां आनी गुप्तताय', sub: 'गुळयांची याद, पोलीस/घरच्यांची वेगळी संमती आनी मदत' }
    },
    backHome: 'मुखेल पानाचेर वचात',
    confirmYes: 'होय, खात्री करात',
    confirmNo: 'ना, रद्द करात',
    sosHoldHint: 'आकस्मिक SOS खातीर दाबचें (5 सेकंदांत रद्द करूं येता)',
    sosCountdown: 'SOS धाडटां',
    sosActiveBanner: 'SOS धाडलो - मदत येता',
    confidentialTitle: 'गुप्त सुरक्षा कागाळ',
    confidentialSub: 'त्रास, दुर्लक्ष, संपत्ति दबाव वा फटोवणी थेट एल्डरलायन 14567 आनी ट्रायब्युनलाक कळयात.',
    confidentialBadge: 'घरच्यांक कोणांकच दिसचें ना',
    speakGrievanceBtn: 'तुमची कागाळ उलयात',
    submitGrievanceBtn: 'खात्री करात आनी कागाळ धाडात',
    reminders: {
      bp_med: 'सकाळची बीपीची गुळी (नाश्त्या उपरांत)',
      sugar_check: 'दनपारची शुगर तपासणी आनी उदक',
      evening_walk: 'सांजची साधी भोंवडी',
      life_cert: 'जिवित दाखलो (Jeevan Pramaan) तपासणी'
    },
    markTaken: 'जालें',
    takenDone: 'आयज जालें',
    privacyHeading: 'तुमची गुप्तताय आनी संमती',
    privacyPoliceLabel: 'SOS वेळार गोवा पोलीस बीट ऑफिसराकडे लोकेशन वांटचें',
    privacyFamilyLabel: 'SOS वेळार घरच्यांकडे लोकेशन वांटचें (वेगळो पर्याय)',
    privacyRetentionNote: 'सामान्य लोकेशन 24 वरां उपरांत आपशींच पुसून वता. गुप्त कागाळ घरच्यांक केन्नाच दिसना.'
  }
};
