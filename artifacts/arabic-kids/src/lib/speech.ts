/* ---------------------------------------------------------------
   Arabic for Kids — TTS utility
   Priority order:
   1. Puter.js (free, OpenAI-quality, no API key required)
   2. Web Speech API (browser built-in, quality varies by OS)
--------------------------------------------------------------- */

// Puter global injected via <script> in index.html
declare global {
  interface Window {
    puter?: {
      ai: {
        txt2speech: (
          text: string,
          options?: { voice?: string }
        ) => Promise<HTMLAudioElement>;
      };
    };
  }
}

// Cache so repeated words play instantly (no second API round-trip)
const audioCache = new Map<string, HTMLAudioElement>();

// Track whether Puter is confirmed available (null = not yet tested)
let puterOk: boolean | null = null;

// The audio element currently playing (so we can stop it on overlap)
let activeAudio: HTMLAudioElement | null = null;

async function tryPuter(text: string): Promise<boolean> {
  if (puterOk === false) return false;

  try {
    if (!window.puter?.ai?.txt2speech) {
      puterOk = false;
      return false;
    }
    puterOk = true;

    // Stop any currently playing Puter audio
    if (activeAudio && !activeAudio.paused) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    }

    let audio = audioCache.get(text);
    if (!audio) {
      // Fetch from Puter / OpenAI TTS — uses "alloy" voice by default
      audio = await window.puter.ai.txt2speech(text);
      audioCache.set(text, audio);
    } else {
      // Reset cached audio to start
      audio.currentTime = 0;
    }

    activeAudio = audio;
    await audio.play();
    return true;
  } catch (err) {
    console.warn("[TTS] Puter failed, falling back to Web Speech API:", err);
    puterOk = false;
    return false;
  }
}

function webSpeech(text: string, lang: string, rate: number): void {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = lang;
  utt.rate = rate;
  // Prefer a matching system voice if available
  const voices = window.speechSynthesis.getVoices();
  const match = voices.find((v) => v.lang.startsWith(lang.slice(0, 2)));
  if (match) utt.voice = match;
  window.speechSynthesis.speak(utt);
}

/**
 * Speak Arabic text.
 * Tries Puter (OpenAI-quality) first, falls back to Web Speech API.
 * Safe to call without await — runs asynchronously in the background.
 */
export function speakArabic(text: string): void {
  tryPuter(text).then((used) => {
    if (!used) webSpeech(text, "ar-SA", 0.8);
  });
}

/**
 * Speak English text via Web Speech API.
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
 * Call this in the background when a page mounts to make
 * subsequent taps feel instant.
 */
export async function prewarmArabic(words: string[]): Promise<void> {
  if (!window.puter?.ai?.txt2speech) return;
  for (const word of words) {
    if (!audioCache.has(word)) {
      try {
        const audio = await window.puter.ai.txt2speech(word);
        audioCache.set(word, audio);
      } catch {
        // Silently skip — prewarm is best-effort only
        break;
      }
    }
  }
}
