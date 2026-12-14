/**
 * Pronunciation via the browser's built-in speech synthesis (free, no server).
 */

/**
 * Words whose pronunciation depends on their part of speech. Spoken alone, many
 * voices pick the other reading (e.g. "advocate" as the noun AD-vuh-kit), so we
 * say them in a tiny phrase that forces the meaning used in the glossary.
 */
const DISAMBIGUATION_PHRASES: Record<string, string> = {
  advocate: 'to advocate', // verb: AD-vuh-kayt
  exploit: 'to exploit', // verb: ex-PLOIT
  implement: 'to implement', // verb: IM-pluh-ment
  redress: 'to redress', // verb: ri-DRESS
  articulate: 'an articulate speaker', // adjective: ar-TIK-yuh-lit
  delegate: 'a delegate', // noun: DEL-uh-git
};

export function getSpokenFormForWord(word: string): string {
  const key = word.trim().toLowerCase();
  return DISAMBIGUATION_PHRASES[key] ?? key;
}

/** Voice names that are usually the natural-sounding ones on each platform. */
const PREFERRED_VOICE_HINTS = [
  'natural',
  'premium',
  'enhanced',
  'neural',
  'google',
  'samantha',
  'ava',
  'allison',
  'aria',
  'jenny',
];

type VoiceLike = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService' | 'default'>;

/** Pick the best English voice available, preferring US English and higher-quality voices. */
export function pickBestVoice<T extends VoiceLike>(voices: readonly T[]): T | undefined {
  const english = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('en'));
  if (english.length === 0) return undefined;

  const score = (v: VoiceLike): number => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase().replace('_', '-');
    let s = 0;
    if (lang === 'en-us') s += 4;
    else if (lang === 'en-gb' || lang === 'en-ca' || lang === 'en-au') s += 2;
    const hintIndex = PREFERRED_VOICE_HINTS.findIndex((hint) => name.includes(hint));
    if (hintIndex !== -1) s += 3;
    if (v.default) s += 1;
    return s;
  };

  return [...english].sort((a, b) => score(b) - score(a))[0];
}

function getSynth(): SpeechSynthesis | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  return window.speechSynthesis;
}

export function isSpeechSupported(): boolean {
  return getSynth() !== null;
}

let cachedVoice: SpeechSynthesisVoice | undefined;

function resolveVoice(synth: SpeechSynthesis): SpeechSynthesisVoice | undefined {
  if (!cachedVoice) cachedVoice = pickBestVoice(synth.getVoices());
  return cachedVoice;
}

// Some browsers (Chrome) load voices asynchronously.
const initialSynth = getSynth();
if (initialSynth && typeof initialSynth.addEventListener === 'function') {
  initialSynth.addEventListener('voiceschanged', () => {
    cachedVoice = undefined;
  });
}

/** Read any text aloud (e.g. a passage). */
export function speakText(text: string, rate = 0.95): void {
  const synth = getSynth();
  if (!synth || !text.trim()) return;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = resolveVoice(synth);
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? 'en-US';
  utterance.rate = rate;
  synth.speak(utterance);
}

/** Pronounce a single vocabulary word, slowly and with the right reading for its meaning. */
export function speakWord(word: string): void {
  speakText(getSpokenFormForWord(word), 0.85);
}

/** Text for reading a sentence-completion passage aloud without giving away the answer. */
export function getSpeakableBlankedSentence(blankedSentence: string): string {
  return blankedSentence.replace(/_{3,}/g, 'blank');
}
