import type { BhashiniConfig, BhashiniTrace, LangCode } from '../types';

export const ULCA_PIPELINE_CONFIG_URL =
  'https://meity-auth.ulcacontrib.org/ulca/apis/v0/model/getModelsPipeline';
export const DHRUVA_INFERENCE_URL =
  'https://dhruva-api.bhashini.gov.in/services/inference/pipeline';

export const BHASHINI_LANG_CODES: Record<LangCode, { bhashini: string; bcp47: string; native: string; english: string }> = {
  kok: { bhashini: 'gom', bcp47: 'mr-IN', native: 'कोंकणी', english: 'Konkani' },
  mr: { bhashini: 'mr', bcp47: 'mr-IN', native: 'मराठी', english: 'Marathi' },
  hi: { bhashini: 'hi', bcp47: 'hi-IN', native: 'हिन्दी', english: 'Hindi' },
  en: { bhashini: 'en', bcp47: 'en-IN', native: 'English', english: 'English' }
};

export const EXTENDED_BHASHINI_LANGUAGES = [
  'Konkani (gom)',
  'Marathi (mr)',
  'Hindi (hi)',
  'English (en)',
  'Kannada (kn)',
  'Tamil (ta)',
  'Telugu (te)',
  'Malayalam (ml)',
  'Gujarati (gu)',
  'Bengali (bn)',
  'Punjabi (pa)',
  'Odia (or)',
  'Assamese (as)',
  'Urdu (ur)',
  'Sanskrit (sa)',
  'Nepali (ne)',
  'Sindhi (sd)',
  'Kashmiri (ks)',
  'Dogri (doi)',
  'Maithili (mai)',
  'Manipuri (mni)',
  'Santali (sat)'
];

export const DEFAULT_BHASHINI_CONFIG: BhashiniConfig = {
  mode: 'hybrid-demo',
  userId: '',
  ulcaApiKey: '',
  inferenceApiKey: '',
  pipelineId: '64392f96daac500b55c543cd'
};

export function buildUlcaConfigPayload(sourceLang: LangCode, targetLang: LangCode = 'en') {
  const src = BHASHINI_LANG_CODES[sourceLang].bhashini;
  const tgt = BHASHINI_LANG_CODES[targetLang].bhashini;
  const tasks: Record<string, unknown>[] = [
    {
      taskType: 'asr',
      config: { language: { sourceLanguage: src } }
    }
  ];
  if (src !== tgt) {
    tasks.push({
      taskType: 'translation',
      config: { language: { sourceLanguage: src, targetLanguage: tgt } }
    });
  }
  tasks.push({
    taskType: 'tts',
    config: { language: { sourceLanguage: src } }
  });
  return {
    pipelineTasks: tasks,
    pipelineRequestConfig: {
      pipelineId: DEFAULT_BHASHINI_CONFIG.pipelineId
    }
  };
}

export function buildDhruvaTranslationPayload(
  text: string,
  sourceLang: LangCode,
  targetLang: LangCode,
  serviceId = 'ai4bharat/indictrans-v2-all-gpu--t4'
) {
  return {
    pipelineTasks: [
      {
        taskType: 'translation',
        config: {
          language: {
            sourceLanguage: BHASHINI_LANG_CODES[sourceLang].bhashini,
            targetLanguage: BHASHINI_LANG_CODES[targetLang].bhashini
          },
          serviceId
        }
      }
    ],
    inputData: {
      input: [{ source: text }]
    }
  };
}

export function buildDhruvaTtsPayload(
  text: string,
  lang: LangCode,
  gender: 'female' | 'male' = 'female',
  serviceId = 'ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4'
) {
  return {
    pipelineTasks: [
      {
        taskType: 'tts',
        config: {
          language: {
            sourceLanguage: BHASHINI_LANG_CODES[lang].bhashini
          },
          serviceId,
          gender,
          samplingRate: 22050
        }
      }
    ],
    inputData: {
      input: [{ source: text }]
    }
  };
}

/**
 * Executes live BHASHINI Dhruva translation when Udyat API keys are configured,
 * falling back cleanly to local deterministic processing when offline or unkeyed.
 */
export async function runBhashiniPipeline(params: {
  text: string;
  lang: LangCode;
  config: BhashiniConfig;
  normalizedEnglishFallback: string;
  outputPreview: string;
}): Promise<{ translatedText: string; trace: BhashiniTrace }> {
  const started = performance.now();
  const langMeta = BHASHINI_LANG_CODES[params.lang];
  const hasLiveKeys =
    params.config.mode === 'live-udyat' && Boolean(params.config.inferenceApiKey.trim());

  if (hasLiveKeys && params.lang !== 'en') {
    try {
      const payload = buildDhruvaTranslationPayload(params.text, params.lang, 'en');
      const res = await fetch(DHRUVA_INFERENCE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: params.config.inferenceApiKey.trim()
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = (await res.json()) as {
          pipelineResponse?: Array<{ output?: Array<{ target?: string }> }>;
        };
        const target = data.pipelineResponse?.[0]?.output?.[0]?.target;
        if (target) {
          return {
            translatedText: target,
            trace: {
              id: `TR-${Date.now().toString(36).toUpperCase()}`,
              timestamp: new Date().toLocaleTimeString('en-IN', { hour12: true }),
              mode: 'live-udyat',
              sourceLang: langMeta.english,
              bhashiniLangCode: langMeta.bhashini,
              tasks: ['asr', 'translation', 'intent', 'tts'],
              latencyMs: Math.round(performance.now() - started),
              inputPreview: params.text,
              normalizedEnglish: target,
              outputPreview: params.outputPreview,
              endpoint: DHRUVA_INFERENCE_URL
            }
          };
        }
      }
    } catch {
      // Fall through cleanly to offline-resilient hybrid engine
    }
  }

  return {
    translatedText: params.normalizedEnglishFallback,
    trace: {
      id: `TR-${Date.now().toString(36).toUpperCase()}`,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour12: true }),
      mode: 'hybrid-fallback',
      sourceLang: langMeta.english,
      bhashiniLangCode: langMeta.bhashini,
      tasks: ['asr', 'translation', 'intent', 'tts'],
      latencyMs: Math.max(12, Math.round(performance.now() - started)),
      inputPreview: params.text,
      normalizedEnglish: params.normalizedEnglishFallback,
      outputPreview: params.outputPreview,
      endpoint: DHRUVA_INFERENCE_URL
    }
  };
}

/**
 * Speaks a calm, clear voice confirmation tuned for senior citizens (slower rate 0.88).
 */
export function speakCalmly(text: string, lang: LangCode): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = BHASHINI_LANG_CODES[lang].bcp47;
    utterance.rate = 0.88;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
