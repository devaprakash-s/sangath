import type { IntentResult, LangCode } from '../types';

interface IntentRule {
  intent: IntentResult['intent'];
  patterns: RegExp[];
  normalizedPrefix: string;
  requiresConfirmation: boolean;
  department?: string;
  category?: IntentResult['category'];
  confidential?: boolean;
  targetScreen?: IntentResult['targetScreen'];
  clipKey?:
    | 'greeting'
    | 'daily_guide'
    | 'general_help'
    | 'checkin'
    | 'pension'
    | 'doctor'
    | 'confidential'
    | 'sos'
    | 'scam_guard'
    | 'id_card'
    | 'call_helper'
    | 'grievance_draft';
  inlineCard?: IntentResult['inlineCard'];
  responses: Record<LangCode, string>;
}

function quickPillsForLang(lang: LangCode): { label: string; utterance: string }[] {
  if (lang === 'kok') {
    return [
      { label: 'हांव बरो आसां', utterance: 'आयज हांव बरो आसां' },
      { label: 'वळेखपत्र / बस पास', utterance: 'म्हजें ज्येष्ठ नागरीक वळेखपत्र आनी बस पास दाखय' },
      { label: 'पेन्शन तपासात', utterance: 'म्हजी दयानंद पेन्शन दोन म्हयन्यां पासून येवक ना' },
      { label: 'ओटीपी / फटोवणी', utterance: 'कोणे तरी बँक फोन करून म्हजेकडे ओटीपी मागलो' }
    ];
  }
  if (lang === 'mr') {
    return [
      { label: 'मी बरा आहे', utterance: 'मी आज बरा आहे' },
      { label: 'ओळखपत्र / बस पास', utterance: 'माझे डिजिटल ज्येष्ठ नागरिक ओळखपत्र आणि बस पास दाखवा' },
      { label: 'पेन्शन तक्रार', utterance: 'माझी दयानंद पेन्शन दोन महिन्यांपासून आली नाही' },
      { label: 'ओटीपी / फसवणूक', utterance: 'कोणीतरी बँकेतून फोन करून ओटीपी आणि डिजिटल अरेस्टची धमकी दिली' }
    ];
  }
  if (lang === 'hi') {
    return [
      { label: 'मैं ठीक हूँ', utterance: 'मैं आज बिल्कुल ठीक हूँ' },
      { label: 'सीनियर कार्ड / बस पास', utterance: 'मेरा डिजिटल वरिष्ठ नागरिक पहचान पत्र और बस पास दिखाओ' },
      { label: 'पेंशन जांच', utterance: 'मेरी दयानंद पेंशन दो महीने से नहीं आई है' },
      { label: 'ओटीपी / फ्रॉड जांच', utterance: 'किसी ने बैंक से फोन करके ओटीपी और डिजिटल अरेस्ट की धमकी दी' }
    ];
  }
  return [
    { label: 'I am fine today', utterance: 'I am fine today, check in' },
    { label: 'Show Bus Pass & ID', utterance: 'Show my Senior Citizen ID card and KTC bus pass' },
    { label: 'Check Pension', utterance: 'My DSSS pension has not come for two months' },
    { label: 'Scam / OTP Check', utterance: 'Someone called asking for my bank OTP and threatened digital arrest' }
  ];
}

const RULES: IntentRule[] = [
  {
    intent: 'daily_guide',
    patterns: [
      /\b(what should i do|what do i do|what to do|what next|how do i use|how to use|guide me|my tasks|what now|tell me what)\b/i,
      /(करना क्या है|क्या करना है|क्या करूँ|क्या करू|कैसे चलाऊँ|कैसे इस्तेमाल|आगे क्या|अभी क्या|बताओ क्या)/,
      /(काय करायचे|काय करू|कसे वापरायचे|आता काय|पुढे काय)/,
      /(कितें करचें|आतां कितें|कशें वापरचें|फुडें कितें)/
    ],
    normalizedPrefix: 'Senior asking for daily guidance and next steps: ',
    requiresConfirmation: false,
    targetScreen: 'home',
    clipKey: 'daily_guide',
    responses: {
      en: 'Right now, Lakshmi ji, just two easy things for today: tap the green button to let everyone know you are safe, and take your morning blood pressure tablet. Or tap any option below for your pension, bus pass, or doctor.',
      hi: 'अभी बस दो आसान काम हैं, लक्ष्मी जी: सुरक्षित होने के लिए हरा बटन दबाएँ, और अपनी सुबह की ब्लड प्रेशर की गोली ले लें। या पेंशन, बस पास, डॉक्टर या मदद के लिए नीचे कोई भी विकल्प चुनें।',
      mr: 'सध्या फक्त दोन सोपी कामे आहेत, लक्ष्मी ताई: सुरक्षित आहात हे सांगण्यासाठी हिरवे बटण दाबा, आणि सकाळची रक्तदाबाची गोळी घ्या. किंवा खालील कोणताही पर्याय निवडा.',
      kok: 'आतां फक्त दोन सोपीं कामां आसात, लक्ष्मी बाय: सुरक्षीत आसात हें सांगपाक पाचवें बटण दाबचें, आनी सकाळची बीपीची गुळी घेवची. वा सकयलो कोणूय पर्याय वेंचात.'
    }
  },
  {
    intent: 'scam_guard',
    patterns: [
      /\b(otp|digital arrest|kyc block|account blocked|bank call|scam call|fake police|transfer money|lottery|pin number|cvv|phishing|cyber fraud|scammer)\b/i,
      /(ओटीपी|डिजिटल अरेस्ट|केवाईसी|खाता बंद|बैंक से फोन|साइबर|धोखाधड़ी का फोन|पैसे मांग)/,
      /(ओटीपी|डिजिटल अरेस्ट|केवायसी|खाते बंद|बँकेतून फोन|सायबर फसवणूक)/,
      /(ओटीपी|बँक फोन|खातें बंद|फटोवणी फोन|सायबर)/
    ],
    normalizedPrefix: 'Senior Cyber-Scam Guard Alert (OTP / Digital Arrest / KYC Fraud): ',
    requiresConfirmation: true,
    department: 'Goa Cyber Crime 1930 & Police Beat Officer',
    category: 'Abuse / Abandonment / Fraud',
    confidential: true,
    targetScreen: 'home',
    clipKey: 'scam_guard',
    inlineCard: 'scam_guard',
    responses: {
      en: 'Stop right there, Lakshmi ji! This sounds like a phone scam. Banks, police, and government NEVER ask for OTP, KYC links, or "digital arrest" on phone. Please hang up safely and tap once below to alert Cyber Crime 1930 and your Beat Officer.',
      hi: 'रुकिए, लक्ष्मी जी! यह फोन धोखाधड़ी है। बैंक, पुलिस या सरकार कभी भी फोन पर OTP या डिजिटल अरेस्ट नहीं माँगते। कृपया फोन काट दें और नीचे 1930 व बीट ऑफिसर को सूचित करें।',
      mr: 'थांबा, लक्ष्मी ताई! ही फोन फसवणूक आहे. बँक, पोलीस किंवा सरकार कधीही फोनवर OTP किंवा डिजिटल अरेस्ट मागत नाहीत. फोन ठेवा आणि 1930 व बीट ऑफिसरला कळवा.',
      kok: 'थांबात, लक्ष्मी बाय! हो फोन फटोवणी आसा. बँक, पोलीस वा सरकार केन्नाच फोनार OTP मागनात. फोन बंद करात आनी 1930 आनी बीट ऑफिसरांक कळयात.'
    }
  },
  {
    intent: 'direct_call',
    patterns: [
      /\b(call my son|call son|call family|call rohan|call beat officer|call officer|call elderline|call ambulance|call 108|call 112|phone my son)\b/i,
      /(बेटे को फोन|रोहन को फोन|ऑफिसर को फोन|एम्बुलेंस बुलाओ|बेटे से बात)/,
      /(मुलाला फोन|रोहनला फोन|ऑफिसरला फोन|अ‍ॅम्ब्युलन्सला फोन)/,
      /(पुताक फोन|रोहनाक फोन|ऑफिसराक फोन)/
    ],
    normalizedPrefix: 'Voice-activated 1-tap direct phone call request: ',
    requiresConfirmation: false,
    targetScreen: 'home',
    inlineCard: 'direct_call',
    responses: {
      en: 'I have brought up your giant 1-tap call card right here on screen. Tap once to connect immediately.',
      hi: 'मैंने बड़ा 1-टैप कॉल बटन यहीं स्क्रीन पर खोल दिया है। तुरंत बात करने के लिए एक बार दबाएँ।',
      mr: 'मी मोठे 1-टॅप कॉल बटण इथेच स्क्रीनवर आणले आहे. लगेच बोलण्यासाठी एकदा दाबा.',
      kok: 'हांवें व्हडलें 1-टॅप कॉल बटण हांगाच स्क्रीनार हाडलां. आतांच उलोवपाक एक फावट दाबचें.'
    }
  },
  {
    intent: 'confidential_protection',
    patterns: [
      /\b(abuse|abandoned|abandonment|neglect|threat|threaten|coerc|property|fraud|scam|cheat|harass|beating|forcing me)\b/i,
      /(धमकी|मारपीट|प्रॉपर्टी|संपत्ती|धोखाधड़ी|फ्रॉड|ठगी|अन्याय|घर से निकाल|बेघर)/,
      /(छळ|फसवणूक|जबरदस्ती|मालमत्ता|हाकलून|दुर्लक्ष|धमकाव)/,
      /(त्रास|फटोवणी|घरांतल्यान|धमकायता|संपत्ति|बेकायदेशीर)/
    ],
    normalizedPrefix: 'Confidential protection report (Abuse / Neglect / Property Coercion / Fraud): ',
    requiresConfirmation: true,
    department: 'Elderline 14567 & Maintenance Tribunal (Confidential)',
    category: 'Abuse / Abandonment / Fraud',
    confidential: true,
    targetScreen: 'sos',
    clipKey: 'confidential',
    responses: {
      en: 'You are safe here. This private report goes only to Elderline 14567 and the Maintenance Tribunal. Family contacts cannot see it. Tap Yes to send.',
      hi: 'आप सुरक्षित हैं। यह गोपनीय शिकायत सीधे एल्डरलाइन 14567 और ट्रिब्यूनल को जाएगी। परिवार को नहीं दिखेगी। भेजने के लिए हाँ दबाएँ।',
      mr: 'तुम्ही सुरक्षित आहात. ही गोपनीय तक्रार थेट एल्डरलाइन 14567 कडे जाईल. कुटुंबाला दिसणार नाही. पाठवण्यासाठी होय दाबा.',
      kok: 'तुमी सुरक्षीत आसात. ही गुप्त कागाळ थेट एल्डरलायन 14567 कडे वतली. घरच्यांक हें कळचें ना. धाडपाक होय दाबचें.'
    }
  },
  {
    intent: 'sos',
    patterns: [
      /\b(sos|help me|emergency|fell down|fall|chest pain|heart|breath|police|ambulance|112|108|danger|urgent|bleeding|dizzy)\b/i,
      /(बचाओ|मदद|आपातकाल|गिर गया|गिर गई|छाती में दर्द|पुलिस|एम्बुलेंस|खतरा|सांस)/,
      /(वाचवा|मदत करा|आणीबाणी|पडलो|पडले|छातीत दुख|पोलीस|अ‍ॅम्ब्युलन्स|धोका)/,
      /(मदत कर|आकस्मिक|पडलों|हृदय|दुखता|पुलिसांक|एम्ब्युलन्स|वाचयात)/
    ],
    normalizedPrefix: 'Emergency SOS distress request: ',
    requiresConfirmation: true,
    department: 'Goa Police Beat Officer & Dial 112 / 108',
    category: 'Police & Safety',
    targetScreen: 'sos',
    clipKey: 'sos',
    responses: {
      en: 'Emergency help is ready. I will alert Goa Police Beat Officer Sandeep Dessai and Dial 112 right now, respecting your privacy choices. Tap Confirm to send.',
      hi: 'आपातकालीन मदद तैयार है। मैं अभी आपके बीट ऑफिसर और डायल 112 को सूचना भेज रहा हूँ। कृपया पुष्टि करें।',
      mr: 'आणीबाणीची मदत तयार आहे. मी आताच तुमच्या बीट ऑफिसर आणि डायल 112 ला कळवत आहे. कृपया होय दाबा.',
      kok: 'आकस्मिक मदत तयार आसा. बीट ऑफिसरांक आनी 112 क कळयतां. कृपया होय दाबचें.'
    }
  },
  {
    intent: 'checkin',
    patterns: [
      /\b(i am fine|i am okay|i'm fine|im fine|i'm okay|doing well|all good|check in|checkin|safe today|feeling good|doing great)\b/i,
      /(मैं ठीक हूँ|सब ठीक|ठीक हूँ|चेक इन|अच्छा हूँ|अच्छी हूँ)/,
      /(मी बरा आहे|मी बरी आहे|सर्व ठीक|चेक इन)/,
      /(हांव बरो आसां|हांव बरी आसां|सगळें बरें)/
    ],
    normalizedPrefix: 'Daily senior well-being check-in confirmation: ',
    requiresConfirmation: false,
    targetScreen: 'home',
    clipKey: 'checkin',
    responses: {
      en: 'So glad you are well today, Lakshmi ji! Your daily check-in is saved and your beat officer knows you are safe.',
      hi: 'आप आज ठीक हैं, सुनकर बहुत अच्छा लगा। आपका दैनिक चेक-इन दर्ज हो गया है।',
      mr: 'तुम्ही आज बरे आहात हे ऐकून खूप आनंद झाला. तुमचे आजचे चेक-इन नोंदवले गेले.',
      kok: 'तुमी आयज बरे आसात हें आयकून खूब बरें दिसलें. तुमचें आयचें चेक-इन नोंद जालें.'
    }
  },
  {
    intent: 'pension',
    patterns: [
      /\b(pension|dsss|dayanand|scheme|welfare|life certificate|jeevan pramaan|money not received|bank credit|entitlement|concession)\b/i,
      /(पेंशन|दयानंद|योजना|जीवन प्रमाण|खाते में पैसे|लाभ|वरिष्ठ नागरिक)/,
      /(पेन्शन|दयानंद|योजना|हयातीचा दाखला|पैसे आले नाही|सवलत)/,
      /(पेन्शन|दयानंद|येवजण|जिवित दाखलो|पयशे येवक ना|सवलत)/
    ],
    normalizedPrefix: 'Pension / DSSS / Senior entitlement inquiry: ',
    requiresConfirmation: false,
    department: 'Directorate of Social Welfare (DSSS)',
    category: 'Pension & DSSS',
    targetScreen: 'home',
    clipKey: 'pension',
    inlineCard: 'pension_status',
    responses: {
      en: 'Opening your Dayanand Social Security Scheme (DSSS) pension and entitlements. Your Rs 2,000 monthly pension is active and your 50% KTC bus pass is ready.',
      hi: 'आपकी दयानंद सामाजिक सुरक्षा योजना (DSSS) पेंशन और योजनाओं की जानकारी खोल रहा हूँ। आपकी ₹2,000 मासिक पेंशन सक्रिय है।',
      mr: 'तुमची दयानंद सामाजिक सुरक्षा योजना (DSSS) पेन्शन आणि सवलतींची माहिती उघडत आहे. तुमची ₹2,000 मासिक पेन्शन सुरू आहे.',
      kok: 'तुमची दयानंद सामाजिक सुरक्षा येवजण (DSSS) पेन्शन आनी सवलतींची म्हायती उगडटां. तुमची ₹2,000 म्हयन्याची पेन्शन सुरू आसा.'
    }
  },
  {
    intent: 'healthcare',
    patterns: [
      /\b(doctor|medicine|medicines|tablet|clinic|phc|hospital|home visit|fever|bp|sugar|health|nurse|prescription|not feeling well|unwell|headache)\b/i,
      /(डॉक्टर|दवाई|दवा|अस्पताल|बुखार|बीपी|शुगर|स्वास्थ्य|घर पर डॉक्टर|तबीयत)/,
      /(डॉक्टर|औषध|दवाखाना|ताप|तपासणी|आरोग्य|घरी डॉक्टर|बरे वाटत नाही)/,
      /(दॉतोर|वखद|हॉस्पिटल|जोर|तपासणी|घरांत दॉतोर)/
    ],
    normalizedPrefix: 'Home healthcare or medicine support request: ',
    requiresConfirmation: true,
    department: 'Directorate of Health Services & 108 Referral',
    category: 'Healthcare',
    targetScreen: 'services',
    clipKey: 'doctor',
    responses: {
      en: 'I can book a home visit from a Panaji health centre doctor for you right now. Tap Yes to confirm, or call 108 if it is urgent.',
      hi: 'घर पर डॉक्टर की जांच और दवाई पहुँचाने का अनुरोध तैयार है। कृपया हाँ दबाएँ, या तुरंत एम्बुलेंस के लिए 108 दबाएँ।',
      mr: 'घरी डॉक्टर भेट आणि औषधाची विनंती तयार आहे. कृपया होय दाबा, किंवा तातडीसाठी 108 दाबा.',
      kok: 'घरांत दॉतोर भेट आनी वखद हाडपाची विनंती तयार आसा. कृपया होय दाबचें.'
    }
  },
  {
    intent: 'volunteer',
    patterns: [
      /\b(volunteer|companion|bank work|form|help with form|visit me|goa online|seva|escort)\b/i,
      /(स्वयंसेवक|बैंक का काम|फॉर्म भरना|साथी|ई-सेवा)/,
      /(स्वयंसेवक|बँकेचे काम|फॉर्म भरायचा|सोबती|मदतनीस)/,
      /(स्वयंसेवक|बँकेचें काम|फॉर्म भरपाक|वांगडी)/
    ],
    normalizedPrefix: 'Verified community volunteer assistance request: ',
    requiresConfirmation: true,
    department: 'Verified Community Volunteer Network',
    category: 'Civic & Utility',
    targetScreen: 'services',
    responses: {
      en: 'I can send a verified local volunteer for banking, government forms, or companionship. Tap Yes to schedule.',
      hi: 'बैंकिंग, सरकारी फॉर्म या साथ के लिए एक सत्यापित स्थानीय स्वयंसेवक की विजिट बुक करने के लिए हाँ दबाएँ।',
      mr: 'बँकेचे काम, सरकारी फॉर्म किंवा सोबतीसाठी सत्यापित स्वयंसेवकाची भेट बुक करण्यासाठी होय दाबा.',
      kok: 'बँकेचें काम, सरकारी फॉर्म वा वांगडाखातीर सत्यापित स्वयंसेवकाची भेट बुक करपाक होय दाबचें.'
    }
  },
  {
    intent: 'wellbeing_comfort',
    patterns: [
      /\b(lonely|alone|bored|sad|miss my|nobody to talk|tired|anxious|worried|talk to me)\b/i,
      /(अकेला|अकेली|उदास|बात करनी है|चिंता)/,
      /(एकटेपणा|उदास|बोलायचे आहे|काळजी)/,
      /(एकटो|उदास|उलोवपाक जाय)/
    ],
    normalizedPrefix: 'Senior companionship & emotional well-being check: ',
    requiresConfirmation: true,
    department: 'Verified Companion Volunteer & Elderline 14567',
    category: 'Civic & Utility',
    targetScreen: 'services',
    responses: {
      en: 'I am right here with you, Lakshmi ji. You are never alone. Would you like a friendly visit from a verified companion volunteer?',
      hi: 'मैं यहीं आपके साथ हूँ, लक्ष्मी जी। क्या मैं किसी सत्यापित स्थानीय साथी स्वयंसेवक की मित्रवत भेंट तय करूँ?',
      mr: 'मी इथेच तुमच्या सोबत आहे, लक्ष्मी ताई. मी सत्यापित सोबती स्वयंसेवकाची भेट ठरवू का?',
      kok: 'हांव हांगाच तुमच्या वांगडा आसां, लक्ष्मी बाय. सत्यापित वांगडी स्वयंसेवकाची भेट थारावं काय?'
    }
  },
  {
    intent: 'id_card',
    patterns: [
      /\b(id card|identity|senior card|my card|ktc|transport|bus pass|pass)\b/i,
      /(पहचान पत्र|आईडी कार्ड|सीनियर कार्ड|मेरा कार्ड|बस पास)/,
      /(ओळखपत्र|आयडी कार्ड|ज्येष्ठ नागरिक कार्ड|बस पास)/,
      /(वळेखपत्र|आयडी कार्ड|ज्येष्ठ नागरीक कार्ड|बस पास)/
    ],
    normalizedPrefix: 'Digital Senior Citizen ID Card view request: ',
    requiresConfirmation: false,
    targetScreen: 'home',
    inlineCard: 'digital_id',
    responses: {
      en: 'Here is your Digital Senior ID. Your Rs 2,000 DSSS pension is active, and your 50% KTC bus pass is ready.',
      hi: 'आपका डिजिटल वरिष्ठ नागरिक पहचान पत्र खोल रहा हूँ। आपकी ₹2,000 DSSS पेंशन और 50% KTC बस छूट सक्रिय है।',
      mr: 'तुमचे डिजिटल ज्येष्ठ नागरिक ओळखपत्र उघडत आहे. तुमची ₹2,000 DSSS पेन्शन आणि 50% KTC बस सवलत तयार आहे.',
      kok: 'तुमचें डिजिटल ज्येष्ठ नागरीक वळेखपत्र उगडटां. तुमची ₹2,000 DSSS पेन्शन आनी 50% KTC बस पास तयार आसा.'
    }
  },
  {
    intent: 'reminders',
    patterns: [
      /\b(reminder|pill|morning medicine|schedule|appointment|alarm)\b/i,
      /(याद दिला|रिमाइंडर|गोली का समय|नियुक्ति)/,
      /(आठवण|गोळीची वेळ|रिमाइंडर)/,
      /(उगडास|गुळयेचो वेळ|रिमाइंडर)/
    ],
    normalizedPrefix: 'Daily reminder and care schedule request: ',
    requiresConfirmation: false,
    targetScreen: 'care',
    responses: {
      en: 'Opening your daily medicine reminders and privacy controls. Tap any reminder to mark it taken.',
      hi: 'आपकी दैनिक दवाई की यादें और गोपनीयता सेटिंग खोल रहा हूँ।',
      mr: 'तुमच्या दैनंदिन औषधांच्या आठवणी आणि गोपनीयता सेटिंग उघडत आहे.',
      kok: 'तुमच्यो दीसपट्ट्यो वखदांच्यो यादी आनी गुप्तताय सेटिंग उगडटां.'
    }
  },
  {
    intent: 'grievance',
    patterns: [
      /\b(complaint|grievance|problem|issue|water|electricity|power|street light|road|ration|not working|delayed|stuck)\b/i,
      /(शिकायत|समस्या|पानी|बिजली|राशन|सड़क|बंद है|नहीं आ रहा|परेशानी)/,
      /(तक्रार|अडचण|पाणी|वीज|रेशन|रस्ता|बंद आहे|येत नाही)/,
      /(कागाळ|अडचण|उदक|वीज|रेशन|रस्तो|येवक ना)/
    ],
    normalizedPrefix: 'Senior citizen public service grievance: ',
    requiresConfirmation: true,
    department: 'Directorate of Social Welfare / Goa Online Grievance Cell',
    category: 'Civic & Utility',
    targetScreen: 'grievance',
    responses: {
      en: 'I have prepared your request for Elderline 14567. Tap Yes to submit and receive your tracking number.',
      hi: 'मैंने आपकी शिकायत एल्डरलाइन 14567 के लिए तैयार कर ली है। दर्ज करने के लिए हाँ दबाएँ।',
      mr: 'तुमची तक्रार एल्डरलाइन 14567 साठी तयार केली आहे. नोंदवण्यासाठी होय दाबा.',
      kok: 'तुमची कागाळ एल्डरलायन 14567 खातीर तयार केल्या. नोंद करपाक होय दाबचें.'
    }
  },
  {
    intent: 'gratitude',
    patterns: [
      /\b(thank you|thanks|thank u|bye|goodbye|good night|see you|take care)\b/i,
      /(धन्यवाद|शुक्रिया|थैंक यू|शुभ रात्रि|नमस्ते फिर मिलेंगे)/,
      /(धन्यवाद|आभारी आहे|शुभ रात्री)/,
      /(देव बरें करूं धन्यवाद|बरें रात)/
    ],
    normalizedPrefix: 'Polite gratitude / closing conversation: ',
    requiresConfirmation: false,
    targetScreen: 'home',
    responses: {
      en: 'Always here for you, Lakshmi ji. Take good care of yourself, and speak to me anytime.',
      hi: 'मैं हमेशा आपके साथ हूँ, लक्ष्मी जी। अपना ख्याल रखिए और कभी भी बात कीजिए।',
      mr: 'मी नेहमीच तुमच्या सोबत आहे, लक्ष्मी ताई. स्वतःची काळजी घ्या आणि कधीही बोला.',
      kok: 'हांव सदांच तुमच्या वांगडा आसां, लक्ष्मी बाय. तुमची काळजी घेयात आनी केन्नाय उलयात.'
    }
  },
  {
    intent: 'greeting',
    patterns: [
      /\b(hi|hey|hello|good morning|good afternoon|good evening|namaskar|namaste|how are you|what can you do|who are you|sangath)\b/i,
      /(नमस्कार|नमस्ते|सुप्रभात|शुभ प्रभात|कैसे हो|क्या हाल|हेलो|हाय)/,
      /(नमस्कार|सुप्रभात|कसे आहात|हॅलो|हाय)/,
      /(देव बरें करूं|कशें आसा|नमस्कार)/
    ],
    normalizedPrefix: 'Warm conversational greeting: ',
    requiresConfirmation: false,
    targetScreen: 'home',
    clipKey: 'greeting',
    responses: {
      en: 'Namaskar, Lakshmi ji! Lovely to hear your voice. How are you feeling today? You can tell me you are fine, ask about your pension, or book a doctor anytime.',
      hi: 'नमस्कार, लक्ष्मी जी! आपकी आवाज़ सुनकर बहुत अच्छा लगा। आज आप कैसा महसूस कर रही हैं? आप पेंशन पूछ सकती हैं, डॉक्टर बुला सकती हैं या चेक-इन कर सकती हैं।',
      mr: 'नमस्कार, लक्ष्मी ताई! तुमचा आवाज ऐकून खूप आनंद झाला. आज तुम्हाला कसे वाटत आहे? पेन्शन, डॉक्टर किंवा चेक-इनसाठी मला सांगा.',
      kok: 'देव बरें करूं, लक्ष्मी बाय! तुमचो आवाज आयकून खूब बरें दिसलें. आयज तुमकां कशें दिसता? पेन्शन, दॉतोर वा चेक-इन खातीर सांगात.'
    }
  }
];

export function classifyVoiceIntent(rawText: string, lang: LangCode): IntentResult {
  const cleaned = rawText.trim();
  if (!cleaned) {
    return {
      intent: 'unknown',
      confidence: 0,
      normalizedEnglish: '',
      requiresConfirmation: false,
      voiceClipId: `${lang}_greeting`,
      spokenResponse:
        lang === 'hi'
          ? 'मैं सुन नहीं पाया। कृपया माइक दबाकर आराम से बोलें, जैसे मेरी पेंशन या आज मैं ठीक हूँ।'
          : lang === 'mr'
            ? 'मला नीट ऐकू आले नाही. कृपया माइक दाबून शांतपणे बोला, जसे माझी पेन्शन किंवा मी बरा आहे.'
            : lang === 'kok'
              ? 'म्हाका नीट आयकूं येवक ना. कृपया मायक दाबून शांतपणान उलयात.'
              : 'I did not catch that clearly. Tap the microphone and speak calmly, for example: Good morning, Check my pension, or I am fine.'
    };
  }

  for (const rule of RULES) {
    if (rule.patterns.some((rx) => rx.test(cleaned))) {
      // Special check: delayed pension -> DSSS grievance with confirmation
      if (
        rule.intent === 'pension' &&
        /(not come|not received|pending|delay|stopped|नहीं आई|आली नाही|येवक ना|बंद|अडक)/i.test(cleaned)
      ) {
        return {
          intent: 'grievance',
          confidence: 0.95,
          normalizedEnglish: `Delayed DSSS Pension grievance: ${cleaned}`,
          requiresConfirmation: true,
          department: 'Directorate of Social Welfare (DSSS)',
          category: 'Pension & DSSS',
          confidential: false,
          targetScreen: 'grievance',
          voiceClipId: `${lang}_pension`,
          spokenResponse:
            lang === 'hi'
              ? 'आपकी DSSS पेंशन रुकी है। मैंने समाज कल्याण विभाग और एल्डरलाइन 14567 के लिए शिकायत तैयार की है। दर्ज करने के लिए हाँ दबाएँ।'
              : lang === 'mr'
                ? 'तुमची DSSS पेन्शन अडकली आहे. मी एल्डरलाइन 14567 साठी तक्रार तयार केली आहे. नोंदवण्यासाठी होय दाबा.'
                : lang === 'kok'
                  ? 'तुमची DSSS पेन्शन अडकल्या. हांवें समाज कल्याण कागाळ तयार केल्या. धाडपाक होय दाबचें.'
                  : 'Your DSSS pension is delayed. I prepared a Social Welfare complaint linked to Elderline 14567. Tap Yes to submit.'
        };
      }

      // Time-of-day natural greeting clip & wording in English
      if (rule.intent === 'greeting') {
        const lower = cleaned.toLowerCase();
        let clipId = `${lang}_greeting`;
        let reply = rule.responses[lang];
        if (lang === 'en') {
          if (lower.includes('morning')) {
            clipId = 'en_good_morning';
            reply =
              'Good morning, Lakshmi ji! Lovely to hear you. How are you feeling today? Tell me you are fine, or ask about pension, medicines, or a doctor.';
          } else if (lower.includes('afternoon')) {
            clipId = 'en_good_afternoon';
            reply =
              'Good afternoon, Lakshmi ji! Hope you are resting well. How can I help you today?';
          } else if (lower.includes('evening')) {
            clipId = 'en_good_evening';
            reply =
              'Good evening, Lakshmi ji! Hope you had a peaceful day. Tell me if you need anything at all.';
          }
        }
        return {
          intent: 'greeting',
          confidence: 0.96,
          normalizedEnglish: `${rule.normalizedPrefix}${cleaned}`,
          spokenResponse: reply,
          voiceClipId: clipId,
          requiresConfirmation: false,
          targetScreen: 'home',
          quickSuggestions:
            lang === 'kok'
              ? [
                  { label: 'हांव बरो आसां', utterance: 'आयज हांव बरो आसां' },
                  { label: 'पेन्शन तपासात', utterance: 'म्हजी DSSS पेन्शन दोन म्हयन्यां पासून येवक ना' },
                  { label: 'दॉतोर जाय', utterance: 'म्हाका घरांत दॉतोर भेट आनी वखद जाय' }
                ]
              : lang === 'mr'
                ? [
                    { label: 'मी बरा आहे', utterance: 'मी आज बरा आहे' },
                    { label: 'पेन्शन तक्रार', utterance: 'माझी DSSS पेन्शन दोन महिन्यांपासून आली नाही' },
                    { label: 'घरी डॉक्टर', utterance: 'मला घरी डॉक्टर भेट हवी आहे' }
                  ]
                : lang === 'hi'
                  ? [
                      { label: 'मैं ठीक हूँ', utterance: 'मैं आज बिल्कुल ठीक हूँ' },
                      { label: 'पेंशन जांच', utterance: 'मेरी DSSS पेंशन दो महीने से नहीं आई है' },
                      { label: 'डॉक्टर बुलाएँ', utterance: 'मुझे घर पर डॉक्टर की जांच चाहिए' }
                    ]
                  : [
                      { label: 'I am fine today', utterance: 'I am fine today, check in' },
                      { label: 'Check my pension', utterance: 'My DSSS pension has not come for two months' },
                      { label: 'Book home doctor', utterance: 'I need a doctor home visit' }
                    ]
        };
      }

      const clipId =
        rule.clipKey
          ? `${lang}_${rule.clipKey}`
          : rule.intent === 'direct_call'
            ? `${lang}_call_helper`
            : rule.intent === 'id_card'
              ? `${lang}_id_card`
              : rule.intent === 'grievance'
                ? `${lang}_grievance_draft`
                : rule.intent === 'volunteer'
                  ? lang === 'en'
                    ? 'en_volunteer'
                    : `${lang}_general_help`
                  : rule.intent === 'wellbeing_comfort'
                    ? lang === 'en'
                      ? 'en_care_comfort'
                      : `${lang}_general_help`
                    : rule.intent === 'gratitude'
                      ? lang === 'en'
                        ? 'en_thanks'
                        : `${lang}_greeting`
                      : `${lang}_greeting`;

      let callTarget: IntentResult['callTarget'];
      if (rule.intent === 'direct_call') {
        if (/108|ambulance|एम्बुलेंस|अ‍ॅम्ब्युलन्स/i.test(cleaned)) {
          callTarget = {
            name: lang === 'en' ? '108 Emergency Ambulance' : lang === 'mr' ? '108 अ‍ॅम्ब्युलन्स' : '108 एम्बुलेंस',
            relation: 'Goa DHS Emergency',
            phone: '108'
          };
        } else if (/112|police|officer|ऑफिसर/i.test(cleaned)) {
          callTarget = {
            name: lang === 'en' ? 'PSI Sandeep Dessai' : lang === 'hi' ? 'पीएसआई संदीप देसाई' : 'पीएसआय संदीप देसाई',
            relation: 'Panaji Beat Officer',
            phone: '+91 832 242 8482'
          };
        } else if (/14567|elderline/i.test(cleaned)) {
          callTarget = {
            name: lang === 'en' ? 'Elderline 14567' : lang === 'kok' ? 'एल्डरलायन 14567' : 'एल्डरलाइन 14567',
            relation: 'National Senior Helpline',
            phone: '14567'
          };
        } else {
          callTarget = {
            name: lang === 'en' ? 'Rohan Naik' : lang === 'kok' ? 'रोहन नायक (पूत)' : lang === 'mr' ? 'रोहन नाईक (मुलगा)' : 'रोहन नाईक (बेटा)',
            relation: 'Son (Family Contact)',
            phone: '+91 98221 00419'
          };
        }
      }

      return {
        intent: rule.intent,
        confidence: 0.96,
        normalizedEnglish: `${rule.normalizedPrefix}${cleaned}`,
        spokenResponse: rule.responses[lang],
        voiceClipId: clipId,
        requiresConfirmation: rule.requiresConfirmation,
        department: rule.department,
        category: rule.category,
        confidential: rule.confidential,
        targetScreen: rule.targetScreen,
        inlineCard: rule.inlineCard,
        callTarget,
        quickSuggestions: rule.intent === 'daily_guide' ? quickPillsForLang(lang) : undefined
      };
    }
  }

  // Warm conversational fallback: NEVER jumps to filing a formal Elderline complaint on casual speech!
  return {
    intent: 'general_help',
    confidence: 0.85,
    normalizedEnglish: `Conversational companion assistance: ${cleaned}`,
    requiresConfirmation: false,
    targetScreen: 'home',
    voiceClipId: `${lang}_general_help`,
    quickSuggestions: quickPillsForLang(lang),
    spokenResponse:
      lang === 'hi'
        ? `मैं सुन रहा हूँ, लक्ष्मी जी। आपने कहा "${cleaned}" - नीचे से चुनें या बताइए: पेंशन और बस पास देखें, संदिग्ध फोन जांचें, डॉक्टर बुलाएँ, या आज का चेक-इन करें।`
        : lang === 'mr'
          ? `मी ऐकत आहे, लक्ष्मी ताई. तुम्ही म्हणालात "${cleaned}" - खालील पर्याय निवडा किंवा बोला: पेन्शन व बस पास, फसवणूक तपासणी, डॉक्टर भेट, किंवा आजचे चेक-इन.`
          : lang === 'kok'
            ? `हांव आयकतां, लक्ष्मी बाय. तुमी म्हळें "${cleaned}" - सकयलो पर्याय वेंचात वा उलयात: पेन्शन आनी बस पास, फटोवणी तपासणी, दॉतोर भेट, वा आयचें चेक-इन.`
            : `I am listening, Lakshmi ji. You said "${cleaned}" - tap any quick option below or tell me if you want your pension and bus pass, scam check, a home doctor, or today's safety check-in.`
  };
}
