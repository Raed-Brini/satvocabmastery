import test from 'node:test';
import assert from 'node:assert/strict';
import {
  recordAnswer,
  getNextSentenceIndex,
  selectNextWordsQueue,
  calculateDashboardMetrics,
  createFreshUserStats,
  normalizeStatsForDate,
  applySessionToStats,
  getLocalDateString,
  MASTERY_CONSECUTIVE_REQUIRED,
} from './srsEngine.ts';
import {
  blankOutWord,
  highlightWord,
  generateQuestion,
  getDistractorWords,
  areSemanticallyTooClose,
} from './questionGenerator.ts';
import { VOCAB_LIST } from '../data/vocabList.ts';

test('SRS: Wrong answer resets consecutive correct and sets status to learning', () => {
  const wordId = 'high_1_abate';
  const initial = recordAnswer(undefined, wordId, true);
  assert.equal(initial.status, 'reviewing');
  assert.equal(initial.consecutiveCorrect, 1);
  assert.equal(initial.timesTested, 1);

  // Now answer incorrectly
  const wrongAttempt = recordAnswer(initial, wordId, false, {
    questionType: 'sentence-completion',
    questionText: 'Test sentence ______',
    userAnswer: 'augment',
    correctAnswer: 'abate',
  });

  assert.equal(wrongAttempt.status, 'learning');
  assert.equal(wrongAttempt.consecutiveCorrect, 0);
  assert.equal(wrongAttempt.timesIncorrect, 1);
  assert.equal(wrongAttempt.timesTested, 2);
  assert.ok(wrongAttempt.lastErrorContext);
  assert.equal(wrongAttempt.lastErrorContext.userAnswer, 'augment');
});

test('SRS: Three consecutive correct answers transitions word to mastered (retired)', () => {
  const wordId = 'high_1_abate';
  let state = recordAnswer(undefined, wordId, true);
  assert.equal(state.status, 'reviewing');
  assert.equal(state.consecutiveCorrect, 1);

  state = recordAnswer(state, wordId, true);
  assert.equal(state.status, 'reviewing');
  assert.equal(state.consecutiveCorrect, 2);

  state = recordAnswer(state, wordId, true);
  assert.equal(state.status, 'mastered');
  assert.equal(state.consecutiveCorrect, MASTERY_CONSECUTIVE_REQUIRED);
});

test('SRS: Rotating sentence index avoids showing the exact same sentence consecutively', () => {
  const availableCount = 3;
  const lastIndex = 1;
  for (let i = 0; i < 20; i++) {
    const nextIdx = getNextSentenceIndex(availableCount, lastIndex);
    assert.notEqual(nextIdx, lastIndex, 'Next index should differ from last index');
  }
});

test('Blanking and Highlighting logic matches exact target word rather than unrelated stem matches', () => {
  const sentence = 'As the howling blizzard began to abate, rescue teams mobilized.';
  const blanked = blankOutWord(sentence, 'Abate');
  assert.ok(blanked.blanked.includes('_______________'));
  assert.ok(!blanked.blanked.includes('abate'));
  assert.equal(blanked.matched, 'abate');

  const highlighted = highlightWord(sentence, 'Abate');
  assert.ok(highlighted.highlighted.includes('underline'));
  assert.ok(highlighted.highlighted.includes('abate'));
  assert.equal(highlighted.matched, 'abate');

  // Regression guard: stem prefix must never hijack an unrelated word earlier in the sentence
  const regressionSentence = 'Ecologists noticed remarkable stability despite stark winter winds.';
  const starkBlank = blankOutWord(regressionSentence, 'Stark');
  assert.equal(starkBlank.matched, 'stark');
  assert.ok(
    starkBlank.blanked.includes('stability'),
    'Must not blank out unrelated word "stability"',
  );
});

test('Question generator creates 4 distinct options with 1 objective answer across all 386 words and 1,158 sentences', () => {
  const seenDefinitions = new Set<string>();
  for (const target of VOCAB_LIST) {
    assert.equal(target.sentences.length, 3, `${target.id} must have 3 sentences`);
    assert.ok(
      !seenDefinitions.has(target.definition.toLowerCase()),
      `Duplicate definition on ${target.id}: ${target.definition}`,
    );
    seenDefinitions.add(target.definition.toLowerCase());

    const distractors = getDistractorWords(target, VOCAB_LIST);
    assert.equal(distractors.length, 3, `${target.id} must have 3 distractors`);
    for (const d of distractors) {
      assert.equal(d.pos, target.pos, `${target.id} distractor ${d.id} must match POS`);
      assert.equal(
        areSemanticallyTooClose(target, d),
        false,
        `${target.id} paired with close synonym ${d.id}`,
      );
    }

    for (let sIdx = 0; sIdx < target.sentences.length; sIdx++) {
      const q1 = generateQuestion(target, 'sentence-completion', (sIdx + 2) % 3, VOCAB_LIST);
      assert.equal(q1.options.length, 4);
      assert.equal(q1.options.filter((o) => o.isCorrect).length, 1);
      assert.equal(new Set(q1.options.map((o) => o.text.toLowerCase())).size, 4);
      assert.ok(
        q1.formattedSentenceHtml.includes('_______________'),
        `${target.id} missing blank in sentence ${sIdx}`,
      );
      assert.equal(q1.underlinedWord?.toLowerCase(), target.word.toLowerCase());

      const q2 = generateQuestion(target, 'words-in-context', (sIdx + 2) % 3, VOCAB_LIST);
      assert.equal(q2.options.length, 4);
      assert.equal(q2.options.filter((o) => o.isCorrect).length, 1);
      assert.equal(new Set(q2.options.map((o) => o.text.toLowerCase())).size, 4);
      assert.ok(
        q2.formattedSentenceHtml.includes('underline'),
        `${target.id} missing highlight in sentence ${sIdx}`,
      );
      assert.equal(q2.underlinedWord?.toLowerCase(), target.word.toLowerCase());
    }
  }
});

test('Queue selector prioritizes learning and missed words first', () => {
  const mockProgress: Record<string, any> = {
    [VOCAB_LIST[0].id]: {
      status: 'learning',
      timesIncorrect: 3,
      timesTested: 4,
      consecutiveCorrect: 0,
    },
    [VOCAB_LIST[1].id]: {
      status: 'mastered',
      timesIncorrect: 0,
      timesTested: 3,
      consecutiveCorrect: 3,
    },
  };

  const queue = selectNextWordsQueue(VOCAB_LIST, mockProgress, 5);
  assert.equal(queue[0].id, VOCAB_LIST[0].id, 'Failed word must be at top of queue');
  assert.ok(
    !queue.some((w) => w.id === VOCAB_LIST[1].id),
    'Mastered word must be excluded from active queue by default',
  );
});

test('Dashboard metrics compute accurate counts and tier breakdowns', () => {
  const mockProgress: Record<string, any> = {
    [VOCAB_LIST[0].id]: {
      status: 'mastered',
      timesIncorrect: 0,
      timesTested: 3,
      consecutiveCorrect: 3,
    },
    [VOCAB_LIST[1].id]: {
      status: 'learning',
      timesIncorrect: 2,
      timesTested: 3,
      consecutiveCorrect: 0,
    },
  };

  const metrics = calculateDashboardMetrics(VOCAB_LIST, mockProgress);
  assert.equal(metrics.totalWords, 386);
  assert.equal(metrics.masteredCount, 1);
  assert.equal(metrics.learningCount, 1);
  assert.equal(metrics.incorrectSavedCount, 1);
  assert.equal(metrics.unseenCount, 384);
});

test('Streak progresses across 4 consecutive local days without getting stuck at 1 on page reload', () => {
  const day1 = new Date(2026, 11, 10, 21, 30, 0);
  const day2 = new Date(2026, 11, 11, 9, 15, 0);
  const day3 = new Date(2026, 11, 12, 20, 45, 0);
  const day4 = new Date(2026, 11, 13, 18, 10, 0);
  const day6 = new Date(2026, 11, 15, 10, 0, 0);

  let stats = createFreshUserStats(20);
  assert.equal(stats.lastActiveDate, '');

  // Day 1: load, then finish two sessions
  stats = normalizeStatsForDate(stats, day1);
  stats = applySessionToStats(stats, 5, 4, day1);
  assert.equal(stats.currentStreak, 1);
  assert.equal(stats.lastActiveDate, getLocalDateString(day1));
  stats = applySessionToStats(stats, 5, 5, day1);
  assert.equal(stats.currentStreak, 1);
  assert.equal(stats.todayCount, 10);

  // Day 2: page reload must NOT overwrite lastActiveDate before session finishes
  stats = normalizeStatsForDate(stats, day2);
  assert.equal(stats.currentStreak, 1);
  assert.equal(stats.todayCount, 0);
  assert.equal(stats.lastActiveDate, getLocalDateString(day1));
  stats = applySessionToStats(stats, 5, 5, day2);
  assert.equal(stats.currentStreak, 2);

  // Day 3: reload then complete session
  stats = normalizeStatsForDate(stats, day3);
  stats = applySessionToStats(stats, 5, 4, day3);
  assert.equal(stats.currentStreak, 3);

  // Day 4: reload then complete session
  stats = normalizeStatsForDate(stats, day4);
  stats = applySessionToStats(stats, 5, 5, day4);
  assert.equal(stats.currentStreak, 4);
  assert.equal(stats.bestStreak, 4);

  // Day 6 (missed Day 5): streak resets cleanly to 0 on load, then 1 after session
  stats = normalizeStatsForDate(stats, day6);
  assert.equal(stats.currentStreak, 0);
  stats = applySessionToStats(stats, 5, 5, day6);
  assert.equal(stats.currentStreak, 1);
  assert.equal(stats.bestStreak, 4);
});
