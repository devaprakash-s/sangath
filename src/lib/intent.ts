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
  responses: Record<LangCode, string>;
}

const RULES: IntentRule[] = [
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
    responses: {
      en: 'You are safe here. I will file a strictly confidential protection report directly to Elderline 14567 and the Maintenance Tribunal. No family member will be notified or able to see it. Please confirm to submit.',
      hi: 'आप सुरक्षित हैं। मैं आपकी गोपनीय शिकायत सीधे एल्डरलाइन 14567 और मेंटेनेंस ट्रिब्यूनल को भेज रहा हूँ। परिवार के किसी सदस्य को इसकी जानकारी नहीं मिलेगी। भेजने के लिए पुष्टि करें।',
      mr: 'तुम्ही सुरक्षित आहात. मी तुमची गोपनीय तक्रार थेट एल्डरलाइन 14567 आणि देखभाल न्यायाधिकरणाकडे पाठवत आहे. कुटुंबातील कोणालाही ही माहिती दिसणार नाही. पाठवण्यासाठी होय दाबा.',
      kok: 'तुमी सुरक्षीत आसात. हांव तुमची गुप्त कागाळ थेट एल्डरलायन 14567 आनी मेंटेनन्स ट्रायब्युनलाकडे धाडटां. घरच्यांक कोणांकच हें कळचें ना. धाडपाक होय दाबचें.'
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
    responses: {
      en: 'Emergency help is ready. I will alert your Goa Police Beat Officer and Dial 112 right now, respecting your location consent. Tap Confirm SOS or call 112 immediately.',
      hi: 'आपातकालीन मदद तैयार है। मैं अभी आपके बीट ऑफिसर और डायल 112 को सूचना भेज रहा हूँ। तुरंत मदद के लिए पुष्टि करें या 112 पर कॉल करें।',
      mr: 'आणीबाणीची मदत तयार आहे. मी आताच तुमच्या बीट ऑफिसर आणि डायल 112 ला संदेश पाठवत आहे. कृपया पुष्टी करा किंवा थेट 112 वर कॉल करा.',
      kok: 'आकस्मिक मदत तयार आसा. हांव आतांच तुमच्या बीट ऑफिसरांक आनी डायल 112 क कळयतां. कृपया होय दाबचें वा 112 क फोन करचो.'
    }
  },
  {
    intent: 'checkin',
    patterns: [
      /\b(i am fine|i am okay|doing well|all good|check in|checkin|safe today|namaskar|hello)\b/i,
      /(मैं ठीक हूँ|सब ठीक|ठीक हूँ|चेक इन|नमस्कार|अच्छा हूँ|अच्छी हूँ)/,
      /(मी बरा आहे|मी बरी आहे|सर्व ठीक|चेक इन)/,
      /(हांव बरो आसां|हांव बरी आसां|सगळें बरें|देव बरें करूं)/
    ],
    normalizedPrefix: 'Daily senior well-being check-in confirmation: ',
    requiresConfirmation: false,
    targetScreen: 'home',
    responses: {
      en: 'Glad to hear you are well today! Your daily check-in has been recorded and your escalation timer is reset for 24 hours.',
      hi: 'यह सुनकर बहुत अच्छा लगा कि आप आज ठीक हैं। आपका दैनिक चेक-इन दर्ज कर लिया गया है।',
      mr: 'तुम्ही आज बरे आहात हे ऐकून खूप आनंद झाला. तुमचे आजचे चेक-इन नोंदवले गेले आहे.',
      kok: 'तुमी आयज बरे आसात हें आयकून खूब बरें दिसलें. तुमचें आयचें चेक-इन नोंद जालें.'
    }
  },
  {
    intent: 'pension',
    patterns: [
      /\b(pension|dsss|dayanand|scheme|welfare|life certificate|jeevan pramaan|money not received|bank credit|entitlement|concession|bus pass)\b/i,
      /(पेंशन|दयानंद|योजना|जीवन प्रमाण|खाते में पैसे|लाभ|बस पास|वरिष्ठ नागरिक)/,
      /(पेन्शन|दयानंद|योजना|हयातीचा दाखला|पैसे आले नाही|सवलत)/,
      /(पेन्शन|दयानंद|येवजण|जिवित दाखलो|पयशे येवक ना|सवलत)/
    ],
    normalizedPrefix: 'Pension / DSSS / Senior entitlement inquiry: ',
    requiresConfirmation: false,
    department: 'Directorate of Social Welfare (DSSS)',
    category: 'Pension & DSSS',
    targetScreen: 'services',
    responses: {
      en: 'Opening your Dayanand Social Security Scheme (DSSS) pension and entitlement details. Your Rs 2,000 monthly pension is active, and I can also help file a delayed-credit complaint or book Life Certificate assistance.',
      hi: 'आपकी दयानंद सामाजिक सुरक्षा योजना (DSSS) पेंशन और योजनाओं की जानकारी खोल रहा हूँ। आपकी ₹2,000 मासिक पेंशन सक्रिय है। यदि पैसे नहीं आए हैं, तो हम अभी शिकायत दर्ज कर सकते हैं।',
      mr: 'तुमची दयानंद सामाजिक सुरक्षा योजना (DSSS) पेन्शन आणि सवलतींची माहिती उघडत आहे. तुमची ₹2,000 मासिक पेन्शन सुरू आहे. तक्रार नोंदवायची असल्यास मला सांगा.',
      kok: 'तुमची दयानंद सामाजिक सुरक्षा येवजण (DSSS) पेन्शन आनी सवलतींची म्हायती उगडटां. तुमची ₹2,000 म्हयन्याची पेन्शन सुरू आसा. पयशे येवक ना जाल्यार कागाळ नोंद करूं येता.'
    }
  },
  {
    intent: 'healthcare',
    patterns: [
      /\b(doctor|medicine|medicines|tablet|clinic|phc|hospital|home visit|fever|bp|sugar|health|nurse|prescription)\b/i,
      /(डॉक्टर|दवाई|दवा|अस्पताल|बुखार|बीपी|शुगर|स्वास्थ्य|घर पर डॉक्टर)/,
      /(डॉक्टर|औषध|दवाखाना|ताप|तपासणी|आरोग्य|घरी डॉक्टर)/,
      /(दॉतोर|वखद|हॉस्पिटल|जोर|तपासणी|घरांत दॉतोर)/
    ],
    normalizedPrefix: 'Home healthcare or medicine support request: ',
    requiresConfirmation: true,
    department: 'Directorate of Health Services & 108 Referral',
    category: 'Healthcare',
    targetScreen: 'services',
    responses: {
      en: 'I can request a Goa PHC doctor home visit or medicine refill assistance right now. Please tap Confirm to schedule, or tap 108 if you need an ambulance urgently.',
      hi: 'मैं आपके घर पर पीएचसी डॉक्टर विजिट या दवाई पहुँचाने का अनुरोध अभी भेज सकता हूँ। कृपया पुष्टि करें, या तुरंत एम्बुलेंस के लिए 108 दबाएँ।',
      mr: 'मी तुमच्या घरी डॉक्टर भेट किंवा औषध पोहोचवण्याची विनंती आताच पाठवू शकतो. कृपया पुष्टी करा, किंवा तातडीच्या अ‍ॅम्ब्युलन्ससाठी 108 दाबा.',
      kok: 'हांव तुमच्या घरांत दॉतोर भेट वा वखद हाडपाची विनंती आतांच धाडूं शकतां. कृपया होय दाबचें, वा तातडीक एम्ब्युलन्साक 108 दाबचें.'
    }
  },
  {
    intent: 'volunteer',
    patterns: [
      /\b(volunteer|companion|lonely|talk|bank work|form|help with form|visit me|goa online|seva|escort)\b/i,
      /(स्वयंसेवक|अकेला|अकेली|बैंक का काम|फॉर्म भरना|साथी|मदद चाहिए|ई-सेवा)/,
      /(स्वयंसेवक|बँकेचे काम|फॉर्म भरायचा|सोबती|मदतनीस|एकटेपणा)/,
      /(स्वयंसेवक|बँकेचें काम|फॉर्म भरपाक|वांगडी|मदत जाय)/
    ],
    normalizedPrefix: 'Verified community volunteer assistance request: ',
    requiresConfirmation: true,
    department: 'Verified Community Volunteer Network',
    category: 'Civic & Utility',
    targetScreen: 'services',
    responses: {
      en: 'I will connect you with a verified local volunteer for companionship, banking help, or government forms. Please confirm to schedule a visit.',
      hi: 'मैं बैंकिंग, सरकारी फॉर्म या साथ के लिए एक सत्यापित स्थानीय स्वयंसेवक की विजिट बुक कर रहा हूँ। समय तय करने के लिए पुष्टि करें।',
      mr: 'बँकेचे काम, सरकारी फॉर्म किंवा सोबतीसाठी मी सत्यापित स्वयंसेवकाची भेट बुक करत आहे. कृपया पुष्टी करा.',
      kok: 'बँकेचें काम, सरकारी फॉर्म वा वांगडाखातीर हांव सत्यापित स्वयंसेवकाची भेट बुक करतां. कृपया होय दाबचें.'
    }
  },
  {
    intent: 'id_card',
    patterns: [
      /\b(id card|identity|senior card|my card|ktc|transport|pass)\b/i,
      /(पहचान पत्र|आईडी कार्ड|सीनियर कार्ड|मेरा कार्ड)/,
      /(ओळखपत्र|आयडी कार्ड|ज्येष्ठ नागरिक कार्ड)/,
      /(वळेखपत्र|आयडी कार्ड|ज्येष्ठ नागरीक कार्ड)/
    ],
    normalizedPrefix: 'Digital Senior Citizen ID Card view request: ',
    requiresConfirmation: false,
    targetScreen: 'services',
    responses: {
      en: 'Showing your Digital Senior Citizen Identity Card with your DSSS number, KTC bus concession status, blood group, and emergency numbers.',
      hi: 'आपका डिजिटल वरिष्ठ नागरिक पहचान पत्र खोल रहा हूँ जिसमें आपका DSSS नंबर, बस छूट और आपातकालीन संपर्क हैं।',
      mr: 'तुमचे डिजिटल ज्येष्ठ नागरिक ओळखपत्र उघडत आहे ज्यात DSSS क्रमांक, बस सवलत आणि आपत्कालीन क्रमांक आहेत.',
      kok: 'तुमचें डिजिटल ज्येष्ठ नागरीक वळेखपत्र उगडटां जातूंत DSSS क्रमांक, बस सवलत आनी आकस्मिक नंबर आसात.'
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
      en: 'Opening your daily medicine reminders and privacy controls. You can tap any reminder to mark it taken.',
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
      en: 'I have understood your grievance and prepared a unified complaint ticket linked to Elderline 14567. Please review and tap Confirm to submit and receive your tracking number.',
      hi: 'मैंने आपकी शिकायत समझ ली है और एल्डरलाइन 14567 से जुड़ा टिकट तैयार किया है। कृपया जांचें और दर्ज करने के लिए पुष्टि करें।',
      mr: 'मला तुमची तक्रार समजली आहे आणि एल्डरलाइन 14567 शी जोडलेली तक्रार तयार केली आहे. कृपया तपासा आणि नोंदवण्यासाठी पुष्टी करा.',
      kok: 'म्हाका तुमची कागाळ समजली आनी एल्डरलायन 14567 कडे जोडिल्ली कागाळ तयार केल्या. कृपया तपासचें आनी नोंद करपाक होय दाबचें.'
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
      spokenResponse:
        lang === 'hi'
          ? 'मैं सुन नहीं पाया। कृपया माइक दबाकर धीरे से बोलें, जैसे मेरी पेंशन या मदद चाहिए।'
          : lang === 'mr'
            ? 'मला नीट ऐकू आले नाही. कृपया माइक दाबून हळू बोला, जसे माझी पेन्शन किंवा मदत हवी आहे.'
            : lang === 'kok'
              ? 'म्हाका नीट आयकूं येवक ना. कृपया मायक दाबून हळू उलयात, जशें म्हजी पेन्शन वा मदत जाय.'
              : 'I did not catch that clearly. Please tap the microphone and speak calmly, for example: Check my pension, File a complaint, or I need help.'
    };
  }

  for (const rule of RULES) {
    if (rule.patterns.some((rx) => rx.test(cleaned))) {
      // Special check: if pension complaint mentions delay/not received, treat as grievance under Pension & DSSS
      if (
        rule.intent === 'pension' &&
        /(not come|not received|pending|delay|stopped|नहीं आई|आली नाही|येवक ना|बंद|अडक)/i.test(cleaned)
      ) {
        return {
          intent: 'grievance',
          confidence: 0.94,
          normalizedEnglish: `Delayed DSSS Pension grievance: ${cleaned}`,
          requiresConfirmation: true,
          department: 'Directorate of Social Welfare (DSSS)',
          category: 'Pension & DSSS',
          confidential: false,
          targetScreen: 'grievance',
          spokenResponse:
            lang === 'hi'
              ? 'मैंने सुना कि आपकी DSSS पेंशन रुकी हुई है। मैंने समाज कल्याण निदेशालय और एल्डरलाइन 14567 के लिए शिकायत तैयार की है। दर्ज करने के लिए पुष्टि करें।'
              : lang === 'mr'
                ? 'तुमची DSSS पेन्शन अडकली आहे हे मला समजले. मी समाज कल्याण संचालनालय आणि एल्डरलाइन 14567 साठी तक्रार तयार केली आहे. नोंदवण्यासाठी पुष्टी करा.'
                : lang === 'kok'
                  ? 'तुमची DSSS पेन्शन अडकल्या हें म्हाका समजलें. हांवें समाज कल्याण संचालनालयाखातीर कागाळ तयार केल्या. नोंद करपाक होय दाबचें.'
                  : 'I heard that your DSSS pension is delayed. I have drafted a Directorate of Social Welfare grievance linked to Elderline 14567. Tap Confirm to register it now.'
        };
      }

      return {
        intent: rule.intent,
        confidence: 0.93,
        normalizedEnglish: `${rule.normalizedPrefix}${cleaned}`,
        spokenResponse: rule.responses[lang],
        requiresConfirmation: rule.requiresConfirmation,
        department: rule.department,
        category: rule.category,
        confidential: rule.confidential,
        targetScreen: rule.targetScreen
      };
    }
  }

  // Fallback: capture as voice grievance so senior is never stranded at a dead end
  return {
    intent: 'grievance',
    confidence: 0.72,
    normalizedEnglish: `General Senior Citizen assistance request: ${cleaned}`,
    requiresConfirmation: true,
    department: 'Elderline 14567 Assisted Desk',
    category: 'Civic & Utility',
    confidential: false,
    targetScreen: 'grievance',
    spokenResponse:
      lang === 'hi'
        ? `मैंने सुना: "${cleaned}". क्या मैं इसे एल्डरलाइन 14567 सहायता अनुरोध के रूप में दर्ज करूँ?`
        : lang === 'mr'
          ? `मी ऐकले: "${cleaned}". मी ही विनंती एल्डरलाइन 14567 मदत केंद्राकडे नोंदवू का?`
          : lang === 'kok'
            ? `हांवें आयकलें: "${cleaned}". हांव ही विनंती एल्डरलायन 14567 कडे नोंद करूं काय?`
            : `I heard: "${cleaned}". Would you like me to log this with the Elderline 14567 support desk?`
  };
}
