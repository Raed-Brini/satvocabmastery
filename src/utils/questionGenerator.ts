import { VocabWord, VOCAB_LIST } from '../data/vocabList.ts';
import { getNextSentenceIndex } from './srsEngine.ts';

export type QuestionType = 'sentence-completion' | 'words-in-context';

export interface QuestionOption {
  id: string; // 'A' | 'B' | 'C' | 'D'
  text: string;
  isCorrect: boolean;
}

export interface SentenceParts {
  before: string;
  highlighted?: string;
  after: string;
}

export interface QuestionItem {
  id: string;
  type: QuestionType;
  word: VocabWord;
  rawSentence: string;
  formattedSentenceHtml: string;
  sentenceParts: SentenceParts;
  prompt: string;
  underlinedWord?: string;
  options: QuestionOption[];
  correctOptionId: string;
  explanation: {
    definition: string;
    secondaryMeaning?: string;
    clueAnalysis: string;
    correctRationale: string;
    distractors: { text: string; meaningOrNote: string }[];
  };
}

const ESCAPE_REGEX = /[.*+?^${}()|[\]\\]/g;

function escapeRegExp(value: string): string {
  return value.replace(ESCAPE_REGEX, '\\$&');
}

/**
 * Semantic clusters of synonyms, near-synonyms, or closely overlapping SAT words.
 * Any two words appearing in the same cluster must NEVER be paired as target + distractor.
 */
const SEMANTIC_CLUSTERS: string[][] = [
  // Verbs: reduce / lessen / weaken / calm
  [
    'abate',
    'alleviate',
    'assuage',
    'attenuate',
    'curtail',
    'diminish',
    'mitigate',
    'temper',
    'wane',
    'abridge',
    'truncate',
    'deplete',
  ],
  // Verbs: increase / strengthen / improve / support
  [
    'augment',
    'bolster',
    'buttress',
    'enhance',
    'foster',
    'proliferate',
    'sustain',
    'ameliorate',
    'expedite',
    'facilitate',
  ],
  // Verbs: prove / verify / support with evidence / examine
  ['corroborate', 'substantiate', 'vindicate', 'scrutinize', 'discern'],
  // Verbs: disprove / reject / oppose / criticize
  [
    'belie',
    'contradict',
    'debunk',
    'dismiss',
    'dispute',
    'disparage',
    'negate',
    'rebut',
    'recant',
    'refute',
    'repudiate',
  ],
  // Verbs: hinder / prevent / avoid / yield
  [
    'circumvent',
    'eschew',
    'hinder',
    'impede',
    'inhibit',
    'preclude',
    'repress',
    'stymie',
    'thwart',
    'obviate',
    'forfeit',
    'succumb',
    'waive',
    'concede',
  ],
  // Verbs: worsen / stir up / harm
  ['aggravate', 'exacerbate', 'provoke', 'undermine', 'retaliate'],
  // Verbs: emphasize / assert / announce / explain / show
  [
    'accentuate',
    'assert',
    'contend',
    'delineate',
    'depict',
    'enumerate',
    'evince',
    'expound',
    'invoke',
    'posit',
    'proclaim',
    'underscore',
    'hypothesize',
  ],
  // Verbs: represent / exemplify / hint / predict
  ['embody', 'epitomize', 'exemplify', 'foretell', 'prefigure', 'allude'],
  // Verbs: combine / merge / surround / settle
  [
    'coalesce',
    'conflate',
    'encompass',
    'engulf',
    'juxtapose',
    'reconcile',
    'synthesize',
    'mediate',
    'subsume',
  ],
  // Verbs: copy / follow / obey
  ['adhere', 'cling', 'conform', 'emulate', 'imitate', 'replicate'],
  // Verbs: spread / hide / fabricate
  ['disperse', 'disseminate', 'conceal', 'fabricate', 'interject'],
  // Verbs: replace / outshine / fix
  ['eclipse', 'supersede', 'supplant', 'rectify', 'redress', 'replenish'],
  // Verbs: cause / confuse / waver / guess
  ['engender', 'elicit', 'disorient', 'misconstrue', 'vacillate', 'fluctuate', 'surmise'],
  // Verbs: control / endure / win
  ['entrench', 'regulate', 'endure', 'prevail', 'exploit', 'adorn'],
  // Cross-cluster verb overlaps
  ['bolster', 'buttress', 'corroborate', 'substantiate'],

  // Adjectives: unclear / mysterious / confusing / hidden
  [
    'ambiguous',
    'arcane',
    'enigmatic',
    'equivocal',
    'esoteric',
    'inexplicable',
    'inscrutable',
    'nebulous',
    'obscure',
    'opaque',
    'vague',
    'implicit',
    'subtle',
    'inconspicuous',
    'unobtrusive',
    'latent',
  ],
  // Adjectives: clear / obvious / outspoken / honest
  [
    'articulate',
    'candid',
    'cogent',
    'coherent',
    'compelling',
    'eloquent',
    'explicit',
    'lucid',
    'manifest',
    'pellucid',
    'unequivocal',
    'overt',
    'stark',
    'earnest',
  ],
  // Adjectives: brief / quiet / few words
  ['concise', 'laconic', 'reticent', 'taciturn', 'tacit'],
  // Adjectives: talkative / enthusiastic / emotional
  ['garrulous', 'loquacious', 'ardent', 'ebullient', 'fervent', 'rousing', 'zealous', 'poignant'],
  // Adjectives: short-lived / changeable / unpredictable / irregular
  [
    'ephemeral',
    'transient',
    'arbitrary',
    'capricious',
    'erratic',
    'fickle',
    'mercurial',
    'volatile',
    'sporadic',
    'abrupt',
  ],
  // Adjectives: steady / lasting / unavoidable / unyielding
  [
    'invariable',
    'perpetual',
    'tenacious',
    'resolute',
    'resilient',
    'obdurate',
    'recalcitrant',
    'inevitable',
    'dogmatic',
    'infallible',
  ],
  // Adjectives: careful / strict / wise / thorough
  [
    'austere',
    'ascetic',
    'fastidious',
    'meticulous',
    'measured',
    'pedantic',
    'prudent',
    'rigorous',
    'wary',
    'skeptical',
    'dubious',
  ],
  // Adjectives: careless / shallow / simple / pointless / false
  [
    'cursory',
    'desultory',
    'facile',
    'haphazard',
    'hasty',
    'perfunctory',
    'rudimentary',
    'superficial',
    'futile',
    'fruitless',
    'trivial',
    'inconsequential',
    'marginal',
    'negligible',
    'nominal',
    'spurious',
    'deceptive',
    'contrived',
    'ostensible',
    'insipid',
    'tedious',
    'mundane',
  ],
  // Adjectives: common / traditional / uniform
  [
    'commonplace',
    'conventional',
    'homogeneous',
    'prevalent',
    'pervasive',
    'ubiquitous',
    'predominant',
    'prolific',
    'copious',
  ],
  // Adjectives: rare / new / unusual / independent
  [
    'atypical',
    'eccentric',
    'idiosyncratic',
    'innovative',
    'novel',
    'unprecedented',
    'individualistic',
    'autonomous',
  ],
  // Adjectives: important / strong / workable / best / skillful
  [
    'crucial',
    'pivotal',
    'prominent',
    'salient',
    'conspicuous',
    'integral',
    'fundamental',
    'profound',
    'robust',
    'feasible',
    'viable',
    'pragmatic',
    'optimal',
    'proficient',
    'versatile',
    'credible',
    'plausible',
    'empirical',
  ],
  // Adjectives: generous / kind / polite / friendly / modest
  [
    'altruistic',
    'benevolent',
    'cordial',
    'gregarious',
    'magnanimous',
    'munificent',
    'amenable',
    'impartial',
    'unpretentious',
    'innocuous',
  ],
  // Adjectives: stingy / greedy / wasteful / showy
  ['frugal', 'parsimonious', 'prodigal', 'ostentatious', 'lucrative', 'ornamental'],
  // Adjectives: harmful / hostile / rude / divisive / rebellious
  [
    'antagonistic',
    'contentious',
    'cynical',
    'detrimental',
    'divisive',
    'impertinent',
    'insidious',
    'misanthropic',
    'pejorative',
    'pernicious',
    'subversive',
    'obsequious',
  ],
  // Adjectives: weak / uncertain / small / scant / lacking / disconnected
  [
    'faint',
    'imperceptible',
    'inadequate',
    'scant',
    'tenuous',
    'tentative',
    'precarious',
    'tangential',
    'extraneous',
    'peripheral',
    'redundant',
    'obsolete',
    'defunct',
    'stagnant',
    'disparate',
    'incongruous',
  ],
  // Adjectives: upcoming / timely / lucky / linked / complex
  [
    'imminent',
    'impending',
    'fortuitous',
    'contingent',
    'conducive',
    'pertinent',
    'analogous',
    'inherent',
    'intrinsic',
    'intricate',
    'multifaceted',
    'multifarious',
    'cumulative',
  ],
  // Adjectives: dull / tired / passive / unwilling / overly dreamy
  [
    'apathetic',
    'lethargic',
    'complacent',
    'pensive',
    'reluctant',
    'quixotic',
    'notional',
    'didactic',
    'inadvertent',
    'premeditated',
    'immature',
    'insurmountable',
    'ineffable',
    'veritable',
    'susceptible',
  ],
  // Cross-cluster adjective overlaps
  ['tacit', 'implicit'],
  ['skeptical', 'dubious', 'cynical', 'wary'],
  ['reluctant', 'reticent'],
  ['robust', 'resilient'],
  [
    'trivial',
    'inconsequential',
    'extraneous',
    'peripheral',
    'tangential',
    'marginal',
    'negligible',
    'nominal',
    'scant',
    'faint',
    'imperceptible',
    'tenuous',
  ],

  // Nouns: scarcity vs abundance
  ['dearth', 'paucity'],
  ['profusion', 'efficacy'],
  // Nouns: disagreement / hostility / resistance / mockery
  ['animosity', 'discord', 'disdain', 'quarrel', 'rebellion', 'renunciation'],
  // Nouns: precursor / earlier example / omen
  ['antecedent', 'precedent', 'precursor', 'harbinger'],
  // Nouns: theory / guess / inference / paradox
  ['conjecture', 'supposition', 'implication', 'paradox', 'anomaly', 'discrepancy'],
  // Nouns: people / roles / flattery
  ['delegate', 'proponent', 'proxy', 'iconoclast', 'sycophant'],
  // Nouns: speech / honesty / insight / restraint / feelings
  [
    'acumen',
    'candor',
    'alacrity',
    'affinity',
    'empathy',
    'ambivalence',
    'deference',
    'moderation',
    'compliance',
    'consensus',
  ],
  // Nouns: summary / addition / part / trigger / wear / appearance / boredom / rain
  [
    'synopsis',
    'supplement',
    'component',
    'catalyst',
    'attrition',
    'verisimilitude',
    'ennui',
    'precipitation',
  ],
];

const CLUSTER_LOOKUP: Map<string, Set<number>> = (() => {
  const map = new Map<string, Set<number>>();
  SEMANTIC_CLUSTERS.forEach((group, idx) => {
    for (const term of group) {
      const key = term.toLowerCase();
      if (!map.has(key)) map.set(key, new Set());
      map.get(key)!.add(idx);
    }
  });
  return map;
})();

const STOPWORDS = new Set([
  'to',
  'the',
  'a',
  'an',
  'of',
  'in',
  'or',
  'and',
  'not',
  'no',
  'with',
  'without',
  'by',
  'for',
  'on',
  'at',
  'from',
  'as',
  'be',
  'is',
  'are',
  'that',
  'which',
  'very',
  'too',
  'more',
  'most',
  'make',
  'made',
  'being',
  'having',
  'someone',
  'something',
  'way',
  'full',
  'used',
  'able',
  'capable',
  'tending',
  'showing',
  'expressing',
  'lack',
  'lacking',
  'overly',
  'extremely',
  'done',
  'only',
  'than',
]);

function extractContentStems(definition: string): string[] {
  return definition
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter((tok) => tok.length >= 4 && !STOPWORDS.has(tok))
    .map((tok) => tok.slice(0, 5));
}

export function areSemanticallyTooClose(a: VocabWord, b: VocabWord): boolean {
  const clustersA = CLUSTER_LOOKUP.get(a.word.toLowerCase());
  const clustersB = CLUSTER_LOOKUP.get(b.word.toLowerCase());
  if (clustersA && clustersB) {
    for (const idx of clustersA) {
      if (clustersB.has(idx)) return true;
    }
  }

  const stemsA = new Set(extractContentStems(a.definition));
  const stemsB = extractContentStems(b.definition);
  for (const stem of stemsB) {
    if (stemsA.has(stem)) return true;
  }

  return false;
}

/**
 * Replace the target word in the sentence with a blank for Sentence Completion.
 * Always prioritizes exact whole-word matches before any safe morphological fallback.
 */
export function blankOutWord(sentence: string, word: string): { blanked: string; matched: string } {
  const escaped = escapeRegExp(word);
  const exactRegex = new RegExp(`\\b(${escaped})\\b`, 'i');
  const exactMatch = sentence.match(exactRegex);
  if (exactMatch) {
    return {
      blanked: sentence.replace(exactMatch[0], '_______________'),
      matched: exactMatch[0],
    };
  }

  // Safe suffix fallback (strictly starts with full base word or base minus trailing 'e')
  const baseLower = word.toLowerCase();
  const root = baseLower.endsWith('e') ? baseLower.slice(0, -1) : baseLower;
  const suffixRegex = new RegExp(`\\b(${escapeRegExp(root)}(?:e|es|ed|ing|d|s)?)\\b`, 'i');
  const suffixMatch = sentence.match(suffixRegex);
  if (suffixMatch) {
    return {
      blanked: sentence.replace(suffixMatch[0], '_______________'),
      matched: suffixMatch[0],
    };
  }

  return {
    blanked: sentence,
    matched: word,
  };
}

/**
 * Split a sentence around the matched target word for safe React JSX highlighting.
 */
export function splitSentenceForHighlight(
  sentence: string,
  word: string,
): { parts: SentenceParts; matched: string } {
  const escaped = escapeRegExp(word);
  const exactRegex = new RegExp(`\\b(${escaped})\\b`, 'i');
  const exactMatch = sentence.match(exactRegex);
  if (exactMatch && exactMatch.index !== undefined) {
    const idx = exactMatch.index;
    const matched = exactMatch[0];
    return {
      parts: {
        before: sentence.slice(0, idx),
        highlighted: matched,
        after: sentence.slice(idx + matched.length),
      },
      matched,
    };
  }

  const baseLower = word.toLowerCase();
  const root = baseLower.endsWith('e') ? baseLower.slice(0, -1) : baseLower;
  const suffixRegex = new RegExp(`\\b(${escapeRegExp(root)}(?:e|es|ed|ing|d|s)?)\\b`, 'i');
  const suffixMatch = sentence.match(suffixRegex);
  if (suffixMatch && suffixMatch.index !== undefined) {
    const idx = suffixMatch.index;
    const matched = suffixMatch[0];
    return {
      parts: {
        before: sentence.slice(0, idx),
        highlighted: matched,
        after: sentence.slice(idx + matched.length),
      },
      matched,
    };
  }

  return {
    parts: { before: sentence, after: '' },
    matched: word,
  };
}

/**
 * Underline/highlight the target word for Words in Context.
 * Always prioritizes exact whole-word matches before any safe morphological fallback.
 */
export function highlightWord(
  sentence: string,
  word: string,
): { highlighted: string; matched: string } {
  const { parts, matched } = splitSentenceForHighlight(sentence, word);
  if (!parts.highlighted) {
    return { highlighted: sentence, matched };
  }
  return {
    highlighted: `${parts.before}<span class="underline decoration-brand-500 decoration-3 font-semibold text-brand-900 bg-brand-100/80 px-1 rounded">${parts.highlighted}</span>${parts.after}`,
    matched,
  };
}

/**
 * Unbiased Fisher–Yates shuffle. (`sort(() => Math.random() - 0.5)` is biased:
 * it made choice D the correct answer noticeably less often than choice A.)
 */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const TIER_ORDER: VocabWord['tier'][] = ['high', 'medium', 'hard'];

function tierDistance(a: VocabWord['tier'], b: VocabWord['tier']): number {
  return Math.abs(TIER_ORDER.indexOf(a) - TIER_ORDER.indexOf(b));
}

/** True when two definitions are similar enough in length that length alone gives nothing away. */
export function hasSimilarDefinitionLength(a: VocabWord, b: VocabWord): boolean {
  const ratio = a.definition.length / b.definition.length;
  return ratio >= 0.6 && ratio <= 1 / 0.6;
}

export interface DistractorOptions {
  /** Prefer distractors whose definitions are about as long as the target's (for words-in-context). */
  matchDefinitionLength?: boolean;
  random?: () => number;
}

/**
 * Pick 3 suitable distractors for a word of the same part of speech
 * while strictly excluding synonyms, semantic neighbors, and overlapping definitions.
 *
 * Candidates are ranked so wrong answers look as plausible as possible:
 * same difficulty tier first, then the nearest tier (hard falls back to medium
 * before high), and optionally definitions of similar length within each tier.
 */
export function getDistractorWords(
  targetWord: VocabWord,
  allWords: VocabWord[] = VOCAB_LIST,
  options: DistractorOptions = {},
): VocabWord[] {
  const random = options.random ?? Math.random;
  const samePosSafe = allWords.filter(
    (w) =>
      w.id !== targetWord.id &&
      w.pos === targetWord.pos &&
      w.definition.toLowerCase() !== targetWord.definition.toLowerCase() &&
      !areSemanticallyTooClose(targetWord, w),
  );

  const candidates: VocabWord[] = [];
  for (let distance = 0; distance < TIER_ORDER.length; distance++) {
    const group = shuffle(
      samePosSafe.filter((w) => tierDistance(w.tier, targetWord.tier) === distance),
      random,
    );
    if (options.matchDefinitionLength) {
      candidates.push(
        ...group.filter((w) => hasSimilarDefinitionLength(w, targetWord)),
        ...group.filter((w) => !hasSimilarDefinitionLength(w, targetWord)),
      );
    } else {
      candidates.push(...group);
    }
  }

  // Also avoid choosing two mutually synonymous distractors when plenty of distinct candidates exist
  const picked: VocabWord[] = [];
  for (const candidate of candidates) {
    if (picked.length === 3) break;
    if (!picked.some((existing) => areSemanticallyTooClose(existing, candidate))) {
      picked.push(candidate);
    }
  }

  // Fallback fill if strict mutual-distinctness left fewer than 3 (still strictly non-synonymous with targetWord)
  if (picked.length < 3) {
    for (const candidate of candidates) {
      if (picked.length === 3) break;
      if (!picked.some((p) => p.id === candidate.id)) {
        picked.push(candidate);
      }
    }
  }

  return picked;
}

/**
 * Generate a single SAT-style question for a target word
 */
export function generateQuestion(
  targetWord: VocabWord,
  type: QuestionType,
  lastSentenceIdx?: number,
  allWords: VocabWord[] = VOCAB_LIST,
): QuestionItem {
  // Rotate sentence to ensure variety
  const sIndex = getNextSentenceIndex(targetWord.sentences.length, lastSentenceIdx);
  const rawSentence = targetWord.sentences[sIndex] || targetWord.sentences[0];

  const distractorWords = getDistractorWords(targetWord, allWords, {
    matchDefinitionLength: type === 'words-in-context',
  });

  let prompt = '';
  let formattedSentenceHtml = '';
  let sentenceParts: SentenceParts = { before: rawSentence, after: '' };
  let matchedWord = targetWord.word;

  let optionTexts: { text: string; isCorrect: boolean; distractorRef?: VocabWord }[] = [];

  if (type === 'sentence-completion') {
    prompt = 'Which choice completes the text with the most logical and precise word or phrase?';
    const res = blankOutWord(rawSentence, targetWord.word);
    formattedSentenceHtml = res.blanked;
    sentenceParts = { before: res.blanked, after: '' };
    matchedWord = res.matched;

    optionTexts = [
      { text: targetWord.word.toLowerCase(), isCorrect: true },
      ...distractorWords.map((d) => ({
        text: d.word.toLowerCase(),
        isCorrect: false,
        distractorRef: d,
      })),
    ];
  } else {
    // words-in-context
    const splitRes = splitSentenceForHighlight(rawSentence, targetWord.word);
    const res = highlightWord(rawSentence, targetWord.word);
    formattedSentenceHtml = res.highlighted;
    sentenceParts = splitRes.parts;
    matchedWord = splitRes.matched;
    prompt = `As used in the sentence, "${matchedWord}" most nearly means:`;

    optionTexts = [
      { text: targetWord.definition, isCorrect: true },
      ...distractorWords.map((d) => ({
        text: d.definition,
        isCorrect: false,
        distractorRef: d,
      })),
    ];
  }

  // Shuffle options
  const shuffledOptions = shuffle(optionTexts);
  const letters = ['A', 'B', 'C', 'D'];
  const options: QuestionOption[] = shuffledOptions.map((opt, i) => ({
    id: letters[i],
    text: opt.text,
    isCorrect: opt.isCorrect,
  }));

  const correctOption = options.find((o) => o.isCorrect)!;

  const distractorDetails = distractorWords.map((dw) => ({
    text: type === 'sentence-completion' ? dw.word : dw.definition,
    meaningOrNote: `"${dw.word}" (${dw.pos}) means ${dw.definition}, which does not fit the sentence's logic or context.`,
  }));

  const clueAnalysis = `Look closely at the surrounding context clues in the sentence: the logic calls specifically for the meaning "${targetWord.definition}" (${targetWord.pos}).`;

  const correctRationale = `Choice ${correctOption.id} is correct because "${targetWord.word.toLowerCase()}" (${targetWord.pos}) means ${targetWord.definition}, fitting both the grammar and precise meaning of the passage.${
    targetWord.secondaryDefinition
      ? ` Note secondary meaning: ${targetWord.secondaryDefinition}.`
      : ''
  }`;

  return {
    id: `q_${targetWord.id}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    type,
    word: targetWord,
    rawSentence,
    formattedSentenceHtml,
    sentenceParts,
    prompt,
    underlinedWord: matchedWord,
    options,
    correctOptionId: correctOption.id,
    explanation: {
      definition: targetWord.definition,
      secondaryMeaning: targetWord.secondaryDefinition,
      clueAnalysis,
      correctRationale,
      distractors: distractorDetails,
    },
  };
}
