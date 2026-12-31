import type { LangCode } from '../types';
import { BHASHINI_LANG_CODES } from './bhashini';

export type VoiceClipId =
  | 'en_greeting'
  | 'en_good_morning'
  | 'en_good_afternoon'
  | 'en_good_evening'
  | 'en_checkin'
  | 'en_pension'
  | 'en_doctor'
  | 'en_volunteer'
  | 'en_confidential'
  | 'en_sos'
  | 'en_id_card'
  | 'en_care_comfort'
  | 'en_thanks'
  | 'en_grievance_draft'
  | 'kok_greeting'
  | 'kok_checkin'
  | 'kok_pension'
  | 'kok_doctor'
  | 'kok_confidential'
  | 'kok_sos'
  | 'mr_greeting'
  | 'mr_checkin'
  | 'mr_pension'
  | 'mr_doctor'
  | 'mr_confidential'
  | 'mr_sos'
  | 'hi_greeting'
  | 'hi_checkin'
  | 'hi_pension'
  | 'hi_doctor'
  | 'hi_confidential'
  | 'hi_sos'
  | 'en_scam_guard'
  | 'kok_scam_guard'
  | 'mr_scam_guard'
  | 'hi_scam_guard'
  | 'en_call_helper'
  | 'kok_call_helper'
  | 'mr_call_helper'
  | 'hi_call_helper'
  | 'en_daily_guide'
  | 'kok_daily_guide'
  | 'mr_daily_guide'
  | 'hi_daily_guide'
  | 'en_general_help'
  | 'kok_general_help'
  | 'mr_general_help'
  | 'hi_general_help'
  | 'kok_id_card'
  | 'mr_id_card'
  | 'hi_id_card'
  | 'kok_grievance_draft'
  | 'mr_grievance_draft'
  | 'hi_grievance_draft';

let activeAudio: HTMLAudioElement | null = null;
let speakingListener: ((speaking: boolean) => void) | null = null;
let playbackSeq = 0;
let pendingTimer: number | null = null;

// Full in-memory Blob URL cache prevents network streaming stutter at clip start
const blobCache = new Map<string, string>();
const inflightFetch = new Map<string, Promise<string | null>>();

export function onVoiceStateChange(cb: (speaking: boolean) => void) {
  speakingListener = cb;
}

async function fetchBufferedBlobUrl(clipId: string): Promise<string | null> {
  const cached = blobCache.get(clipId);
  if (cached) return cached;

  const existing = inflightFetch.get(clipId);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const res = await fetch(`./audio/${clipId}.mp3`, { cache: 'force-cache' });
      if (!res.ok) return null;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      blobCache.set(clipId, url);
      return url;
    } catch {
      return null;
    } finally {
      inflightFetch.delete(clipId);
    }
  })();

  inflightFetch.set(clipId, promise);
  return promise;
}

export function preloadCoreVoiceClips(): void {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return;
  const warmIds: VoiceClipId[] = [
    'en_greeting',
    'kok_greeting',
    'mr_greeting',
    'hi_greeting',
    'en_good_morning',
    'en_scam_guard',
    'en_pension'
  ];
  for (const id of warmIds) {
    void fetchBufferedBlobUrl(id);
  }
}

export function stopNaturalVoice() {
  playbackSeq += 1;
  if (pendingTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(pendingTimer);
    pendingTimer = null;
  }
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  speakingListener?.(false);
}

/**
 * Buffers the full studio MP3 clip in memory before starting playback (zero CDN
 * streaming stutter) and allows a brief audio-device settle pause after mic capture
 * so Windows/Android audio hardware switches cleanly from mic back to full playback.
 */
export function playNaturalVoice(
  clipId: VoiceClipId | undefined,
  fallbackText: string,
  lang: LangCode,
  options?: { afterMic?: boolean }
): void {
  stopNaturalVoice();
  if (typeof window === 'undefined') return;

  const mySeq = playbackSeq;
  const settleMs = options?.afterMic ? 220 : 0;

  const launch = async () => {
    if (mySeq !== playbackSeq) return;

    if (clipId && typeof Audio !== 'undefined') {
      const blobUrl = await fetchBufferedBlobUrl(clipId);
      if (mySeq !== playbackSeq) return;

      if (blobUrl) {
        try {
          const audio = new Audio(blobUrl);
          audio.preload = 'auto';
          activeAudio = audio;
          speakingListener?.(true);

          audio.onended = () => {
            if (activeAudio === audio) activeAudio = null;
            speakingListener?.(false);
          };
          audio.onerror = () => {
            if (activeAudio === audio) activeAudio = null;
            speakingListener?.(false);
            playBrowserFallback(fallbackText, lang);
          };

          const playPromise = audio.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
              if (activeAudio === audio) activeAudio = null;
              speakingListener?.(false);
            });
          }
          return;
        } catch {
          // fall through cleanly
        }
      }
    }

    playBrowserFallback(fallbackText, lang);
  };

  if (settleMs > 0) {
    pendingTimer = window.setTimeout(() => {
      pendingTimer = null;
      void launch();
    }, settleMs);
  } else {
    void launch();
  }
}

function playBrowserFallback(text: string, lang: LangCode) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = BHASHINI_LANG_CODES[lang].bcp47;
    u.rate = 0.9;
    u.onstart = () => speakingListener?.(true);
    u.onend = () => speakingListener?.(false);
    u.onerror = () => speakingListener?.(false);
    window.speechSynthesis.speak(u);
  } catch {
    speakingListener?.(false);
  }
}

export function resolveClipForLang(
  lang: LangCode,
  base: 'greeting' | 'checkin' | 'pension' | 'doctor' | 'confidential' | 'sos'
): VoiceClipId {
  return `${lang}_${base}` as VoiceClipId;
}
