import test from 'node:test';
import assert from 'node:assert/strict';
import { VOCAB_LIST, VocabWord } from '../data/vocabList.ts';
import {
  generateQuestion,
  getDistractorWords,
  shuffle,
  hasSimilarDefinitionLength,
} from './questionGenerator.ts';
import { getPracticeKeyAction } from './practiceKeys.ts';
import { getSpokenFormForWord, pickBestVoice, getSpeakableBlankedSentence } from './speech.ts';
import { buildWeeklyChartData, niceAxisMax } from './weeklyChartData.ts';
import {
  getQuestionTypeForMode,
  selectSessionWords,
  QUICK_QUIZ_LENGTH,
} from './practiceSession.ts';
import { getAuthErrorMessage, getDeleteAccountErrorMessage } from './authErrors.ts';
import {
  sanitizeHistoryForCloud,
  sanitizeStatsForCloud,
  sanitizeDisplayName,
  sanitizeSafePhotoUrl,
} from './cloudSanitize.ts';
import { createFreshUserStats } from './srsEngine.ts';

/** Small deterministic PRNG so statistical tests never flake. */
function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

// ---------- Answer choices ----------

test('shuffle: every position is equally likely (no bias toward A)', () => {
  const random = seededRandom(42);
  const counts = [0, 0, 0, 0];
  const runs = 40_000;
  for (let i = 0; i < runs; i++) {
    counts[shuffle([0, 1, 2, 3], random).indexOf(0)]++;
  }
  for (const c of counts) {
    assert.ok(Math.abs(c / runs - 0.25) < 0.015, `position share ${c / runs} should be ~25%`);
  }
});

test('shuffle: returns a permutation and leaves the input untouched', () => {
  const input = ['A', 'B', 'C', 'D'];
  const out = shuffle(input);
  assert.deepEqual([...out].sort(), input);
  assert.deepEqual(input, ['A', 'B', 'C', 'D']);
});

test('generated questions spread the correct answer evenly across A–D', () => {
  const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  const runs = 4000;
  for (let i = 0; i < runs; i++) {
    const q = generateQuestion(
      VOCAB_LIST[i % VOCAB_LIST.length],
      i % 2 ? 'sentence-completion' : 'words-in-context',
    );
    counts[q.correctOptionId]++;
  }
  for (const letter of ['A', 'B', 'C', 'D']) {
    assert.ok(
      counts[letter] / runs > 0.2,
      `${letter} is correct ${(counts[letter] / runs) * 100}% of the time`,
    );
  }
});

test('distractors: same part of speech, and same tier whenever enough exist', () => {
  for (const word of VOCAB_LIST) {
    const picks = getDistractorWords(word, VOCAB_LIST, { random: seededRandom(7) });
    assert.equal(picks.length, 3, word.word);
    for (const p of picks) assert.equal(p.pos, word.pos, `${word.word} -> ${p.word}`);
    const sameTierPool = VOCAB_LIST.filter(
      (w) => w.id !== word.id && w.pos === word.pos && w.tier === word.tier,
    );
    if (sameTierPool.length >= 12) {
      assert.ok(
        picks.every((p) => p.tier === word.tier),
        `${word.word} should get ${word.tier}-tier distractors`,
      );
    }
  }
});

test('distractors: a hard word falls back to medium before high', () => {
  const hardNoun = VOCAB_LIST.find((w) => w.tier === 'hard' && w.pos === 'n.')!;
  const pool: VocabWord[] = [
    hardNoun,
    { ...hardNoun, id: 'm1', word: 'Mone', tier: 'medium', definition: 'alpha thing' },
    { ...hardNoun, id: 'm2', word: 'Mtwo', tier: 'medium', definition: 'bravo object' },
    { ...hardNoun, id: 'm3', word: 'Mthree', tier: 'medium', definition: 'charlie item' },
    { ...hardNoun, id: 'h1', word: 'Hone', tier: 'high', definition: 'delta piece' },
    { ...hardNoun, id: 'h2', word: 'Htwo', tier: 'high', definition: 'echo unit' },
  ];
  const picks = getDistractorWords(hardNoun, pool, { random: seededRandom(3) });
  assert.deepEqual(
    picks.map((p) => p.tier),
    ['medium', 'medium', 'medium'],
  );
});

test('words-in-context: wrong definitions are usually about as long as the right one', () => {
  let similar = 0;
  let total = 0;
  for (const word of VOCAB_LIST) {
    const picks = getDistractorWords(word, VOCAB_LIST, {
      matchDefinitionLength: true,
      random: seededRandom(11),
    });
    for (const p of picks) {
      total++;
      if (hasSimilarDefinitionLength(p, word)) similar++;
    }
  }
  assert.ok(similar / total > 0.9, `${((similar / total) * 100).toFixed(1)}% similar length`);
});

// ---------- Keyboard shortcuts ----------

const before = { isAnswerSubmitted: false, hasSelection: false };
const selected = { isAnswerSubmitted: false, hasSelection: true };
const after = { isAnswerSubmitted: true, hasSelection: true };

test('keys: A–D and 1–4 pick answers', () => {
  assert.deepEqual(getPracticeKeyAction({ key: 'a' }, before), { type: 'select', optionId: 'A' });
  assert.deepEqual(getPracticeKeyAction({ key: 'D' }, before), { type: 'select', optionId: 'D' });
  assert.deepEqual(getPracticeKeyAction({ key: '1' }, before), { type: 'select', optionId: 'A' });
  assert.deepEqual(getPracticeKeyAction({ key: '4' }, before), { type: 'select', optionId: 'D' });
  assert.equal(getPracticeKeyAction({ key: '5' }, before), null);
  assert.equal(getPracticeKeyAction({ key: 'e' }, before), null);
});

test('keys: Enter submits only with a selection, then moves on', () => {
  assert.equal(getPracticeKeyAction({ key: 'Enter' }, before), null);
  assert.deepEqual(getPracticeKeyAction({ key: 'Enter' }, selected), { type: 'submit' });
  assert.deepEqual(getPracticeKeyAction({ key: 'Enter' }, after), { type: 'next' });
  assert.equal(
    getPracticeKeyAction({ key: 'b' }, after),
    null,
    'cannot change answer after submitting',
  );
});

test('keys: browser shortcuts and key repeat are ignored', () => {
  assert.equal(getPracticeKeyAction({ key: 'd', metaKey: true }, before), null, 'Cmd+D (bookmark)');
  assert.equal(getPracticeKeyAction({ key: 'c', ctrlKey: true }, before), null, 'Ctrl+C (copy)');
  assert.equal(getPracticeKeyAction({ key: 'a', altKey: true }, before), null);
  assert.equal(
    getPracticeKeyAction({ key: 'Enter', repeat: true }, after),
    null,
    'held Enter must not skip questions',
  );
  assert.equal(getPracticeKeyAction({ key: 'Enter', defaultPrevented: true }, selected), null);
});

test('keys: typing in a text field or using the nav bar is left alone', () => {
  const fakeEl = (matches: string[]) =>
    ({
      closest: (sel: string) => (matches.some((m) => sel.includes(m)) ? {} : null),
    }) as unknown as EventTarget;
  assert.equal(getPracticeKeyAction({ key: 'a', target: fakeEl(['input']) }, before), null);
  assert.equal(
    getPracticeKeyAction({ key: 'Enter', target: fakeEl(['button']) }, after),
    null,
    'nav button outside practice',
  );
  assert.deepEqual(
    getPracticeKeyAction({ key: 'Enter', target: fakeEl(['button', 'data-practice-root']) }, after),
    { type: 'next' },
    'a focused button inside the practice screen still advances',
  );
});

// ---------- Pronunciation ----------

test('speech: words with two pronunciations are said with the meaning taught', () => {
  assert.equal(getSpokenFormForWord('Advocate'), 'to advocate');
  assert.equal(getSpokenFormForWord('Articulate'), 'an articulate speaker');
  assert.equal(getSpokenFormForWord('Delegate'), 'a delegate');
  assert.equal(getSpokenFormForWord('Abate'), 'abate');
});

test('speech: every disambiguated word exists in the glossary with the expected part of speech', () => {
  const expected: Record<string, VocabWord['pos']> = {
    advocate: 'v.',
    exploit: 'v.',
    implement: 'v.',
    redress: 'v.',
    articulate: 'adj.',
    delegate: 'n.',
  };
  for (const [word, pos] of Object.entries(expected)) {
    const entry = VOCAB_LIST.find((w) => w.word.toLowerCase() === word);
    assert.ok(entry, `${word} in glossary`);
    assert.equal(entry!.pos, pos, word);
  }
});

test('speech: picks a natural US English voice over a robotic or non-English one', () => {
  const voices = [
    { name: 'Thomas', lang: 'fr-FR', localService: true, default: true },
    { name: 'Fred', lang: 'en-US', localService: true, default: false },
    { name: 'Daniel', lang: 'en-GB', localService: true, default: false },
    { name: 'Samantha (Enhanced)', lang: 'en-US', localService: true, default: false },
  ];
  assert.equal(pickBestVoice(voices)?.name, 'Samantha (Enhanced)');
  assert.equal(pickBestVoice([voices[0]]), undefined);
});

test('speech: the passage read before answering says "blank", never the answer', () => {
  const q = generateQuestion(VOCAB_LIST[0], 'sentence-completion');
  const spoken = getSpeakableBlankedSentence(q.sentenceParts.before);
  assert.ok(spoken.includes('blank'));
  assert.ok(!new RegExp(`\\b${VOCAB_LIST[0].word}\\b`, 'i').test(spoken));
});

// ---------- Dashboard chart data ----------

test('chart data: buckets the last 7 days and ignores older sessions', () => {
  const now = new Date(2026, 11, 14, 15, 0, 0);
  const day = 86_400_000;
  const session = (daysAgo: number, total: number, correct: number, mastered: string[] = []) => ({
    id: `s${daysAgo}-${total}`,
    timestamp: now.getTime() - daysAgo * day,
    mode: 'adaptive',
    total,
    correct,
    incorrectWords: [],
    masteredWords: mastered,
  });
  const { dailyData, summary } = buildWeeklyChartData(
    [
      session(0, 10, 8, ['Abate']),
      session(0, 10, 6, ['Abate', 'Wane']),
      session(2, 20, 10),
      session(9, 50, 50),
    ],
    now,
  );
  assert.equal(dailyData.length, 7);
  assert.equal(dailyData[6].dayLabel, 'Today');
  assert.equal(dailyData[6].totalQuestions, 20);
  assert.equal(dailyData[6].accuracy, 70);
  assert.equal(dailyData[6].wordsRetired, 2, 'same word retired twice counts once');
  assert.equal(dailyData[4].accuracy, 50);
  assert.equal(dailyData[5].accuracy, null);
  assert.equal(summary.totalQuestionsWeek, 40, '9-day-old session excluded');
  assert.equal(summary.weeklyAccuracy, 60);
});

test('chart axis: rounds up to tidy whole-number steps', () => {
  assert.equal(niceAxisMax(0), 4);
  assert.equal(niceAxisMax(3), 4);
  assert.equal(niceAxisMax(30), 40);
  assert.equal(niceAxisMax(32), 40);
  assert.equal(niceAxisMax(85), 100);
  assert.equal(niceAxisMax(150), 200);
  for (const v of [1, 7, 13, 29, 41, 99, 333]) {
    const max = niceAxisMax(v);
    assert.ok(max >= v && Number.isInteger(max / 4), `${v} -> ${max}`);
  }
});

// ---------- Practice sessions ----------

test('session: Sentence Completion mode only asks sentence-completion questions', () => {
  for (let i = 0; i < 50; i++) {
    assert.equal(getQuestionTypeForMode('completion', i), 'sentence-completion');
    assert.equal(getQuestionTypeForMode('context', i), 'words-in-context');
  }
  assert.equal(getQuestionTypeForMode('mixed', 0), 'sentence-completion');
  assert.equal(getQuestionTypeForMode('mixed', 1), 'words-in-context');
});

test('session: quick quiz is always 5 words; tier filter is respected', () => {
  assert.equal(
    selectSessionWords(VOCAB_LIST, {}, 'quick-quiz', 'all', 20).length,
    QUICK_QUIZ_LENGTH,
  );
  const hard = selectSessionWords(VOCAB_LIST, {}, 'adaptive', 'hard', 10);
  assert.equal(hard.length, 10);
  assert.ok(hard.every((w) => w.tier === 'hard'));
});

// ---------- Account helpers ----------

test('auth errors: Firebase codes become friendly messages', () => {
  assert.match(
    getAuthErrorMessage(new Error('Firebase: Error (auth/wrong-password).')),
    /Incorrect email or password/,
  );
  assert.match(getAuthErrorMessage(new Error('auth/email-already-in-use')), /already exists/);
  assert.equal(getAuthErrorMessage(null), 'Unable to authenticate. Please try again.');
  assert.match(
    getDeleteAccountErrorMessage(new Error('auth/requires-recent-login')),
    /sign out and sign back in/,
  );
  assert.match(getDeleteAccountErrorMessage(undefined), /data remains intact/);
});

test('cloud sanitize: values are clamped to what firestore.rules accepts', () => {
  const stats = sanitizeStatsForCloud({
    ...createFreshUserStats(),
    totalAnswered: -5,
    dailyGoal: 9999,
    lastActiveDate: 'nope',
  });
  assert.equal(stats.totalAnswered, 0);
  assert.equal(stats.dailyGoal, 500);
  assert.equal(stats.lastActiveDate, '');

  const longHistory = Array.from({ length: 80 }, (_, i) => ({
    id: `s${i}`,
    timestamp: 1,
    mode: 'x'.repeat(100),
    total: 9999,
    correct: 3,
    incorrectWords: [],
    masteredWords: [],
  }));
  const history = sanitizeHistoryForCloud(longHistory);
  assert.equal(history.length, 50);
  assert.equal(history[0].mode.length, 40);
  assert.equal(history[0].total, 500);

  assert.equal(sanitizeDisplayName('  Ada   Lovelace ', null), 'Ada Lovelace');
  assert.equal(sanitizeDisplayName('', 'student@example.com'), 'student');
  assert.equal(sanitizeSafePhotoUrl('http://insecure.example/p.png'), null);
});

import { getDefaultQuestionCount } from './practiceSession.ts';
import { recordAnswer } from './srsEngine.ts';

test('session length: a brand-new student starts with 5 questions, then 10', () => {
  assert.equal(getDefaultQuestionCount({}), 5);
  const wordId = VOCAB_LIST[0].id;
  assert.equal(getDefaultQuestionCount({ [wordId]: recordAnswer(undefined, wordId, true) }), 10);
});
