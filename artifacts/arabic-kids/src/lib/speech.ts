/* ---------------------------------------------------------------
   Arabic for Kids — TTS utility
   Priority order:
   1. Google Translate TTS  (free, no key, native Google Arabic quality)
   2. Web Speech API        (browser built-in, quality varies by OS/browser)
--------------------------------------------------------------- */

// Audio element currently playing — stopped before each new utterance
let activeAudio: HTMLAudioElement | null = null;

// Cache: text → pre-built Audio element (avoids re-fetching the same word)
const audioCache = new Map<string, HTMLAudioElement>();

/** Build the Google Translate TTS URL for a given text + language code. */
function gttsUrl(text: string, lang: string, speed = 0.9): string {
  const params = new URLSearchParams({
    ie: "UTF-8",
    q: text,
    tl: lang,
    client: "gtx",
    ttsspeed: String(speed),
  });
  return `https://translate.googleapis.com/translate_tts?${params}`;
}

/** Stop and reset whatever is currently playing. */
function stopCurrent(): void {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
}

/** Play via Google Translate TTS; returns true on success. */
async function playGTTS(text: string, lang: string, speed: number): Promise<boolean> {
  try {
    let audio = audioCache.get(text);
    if (!audio) {
      audio = new Audio(gttsUrl(text, lang, speed));
      // Pre-load so repeated taps are instant
      audio.preload = "auto";
      audioCache.set(text, audio);
    }

    stopCurrent();
    audio.currentTime = 0;
    activeAudio = audio;
    await audio.play();
    return true;
  } catch {
    return false;
  }
}

/** Speak via the browser's built-in Web Speech API (fallback). */
function webSpeech(text: string, lang: string, rate: number): void {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = lang;
  utt.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const match = voices.find((v) => v.lang.startsWith(lang.slice(0, 2)));
  if (match) utt.voice = match;
  window.speechSynthesis.speak(utt);
}

/**
 * Speak Arabic text.
 * Uses Google Translate TTS first (high quality), falls back to
 * the browser's Web Speech API if the network request fails.
 * Safe to call without await.
 */
export function speakArabic(text: string): void {
  playGTTS(text, "ar", 0.87).then((ok) => {
    if (!ok) webSpeech(text, "ar-SA", 0.8);
  });
}

/**
 * Speak English text — always uses Web Speech API
 * (no need for the network round-trip for English).
 */
export function speakEnglish(text: string): void {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "en-US";
  utt.rate = 0.9;
  window.speechSynthesis.speak(utt);
}

/**
 * Pre-warm the audio cache for a list of Arabic strings.
 * Call this in the background when a page mounts so subsequent
 * taps feel instant. Silently skips on any network error.
 */
export async function prewarmArabic(words: string[]): Promise<void> {
  for (const word of words) {
    if (audioCache.has(word)) continue;
    try {
      const audio = new Audio(gttsUrl(word, "ar", 0.87));
      audio.preload = "auto";
      audioCache.set(word, audio);
      // Small gap between requests to avoid rate-limiting
      await new Promise((r) => setTimeout(r, 80));
    } catch {
      break; // Stop pre-warming silently if network fails
    }
  }
}
