/**
 * Firestore security rules tests. They run against the local Firestore emulator:
 *
 *   bun run test:rules
 *
 * Payloads are built with the same sanitize helpers the app uses before every cloud
 * write, so a passing "allowed" test means the app's real writes still get through.
 */
import { after, before, beforeEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  Timestamp,
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  increment,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  sanitizeHistoryForCloud,
  sanitizeProgressForCloud,
  sanitizeStatsForCloud,
} from '../src/utils/cloudSanitize.ts';
import type { WordProgress, UserStats } from '../src/utils/srsEngine.ts';
import type { TestSessionResult } from '../src/utils/storage.ts';

const ALICE = 'alice_uid';
const BOB = 'bob_uid';

let env: RulesTestEnvironment;

const asUser = (uid: string) => env.authenticatedContext(uid).firestore();
const asGuest = () => env.unauthenticatedContext().firestore();

function longWord(i: number) {
  return `w${i}`.padEnd(60, 'x');
}

function fullProgress(count = 450): Record<string, WordProgress> {
  const map: Record<string, WordProgress> = {};
  for (let i = 0; i < count; i++) {
    map[`word_${i}`] = {
      wordId: `word_${i}`,
      status: 'learning',
      timesTested: 12,
      timesCorrect: 8,
      timesIncorrect: 4,
      consecutiveCorrect: 2,
      lastTestedAt: Date.now(),
      nextReviewAt: Date.now() + 86_400_000,
      lastSentenceIndex: 3,
      bookmarked: i % 2 === 0,
      lastErrorContext: {
        questionType: 'words-in-context',
        questionText: 'q'.repeat(400),
        userAnswer: 'a'.repeat(160),
        correctAnswer: 'c'.repeat(160),
        timestamp: Date.now(),
      },
    };
  }
  return sanitizeProgressForCloud(map);
}

function fullHistory(count = 50): TestSessionResult[] {
  const list: TestSessionResult[] = [];
  for (let i = 0; i < count; i++) {
    list.push({
      id: `session_${i}`,
      timestamp: Date.now() - i * 1000,
      mode: 'adaptive',
      total: 20,
      correct: 15,
      incorrectWords: Array.from({ length: 40 }, (_, j) => longWord(j)),
      masteredWords: Array.from({ length: 40 }, (_, j) => longWord(j + 40)),
    });
  }
  return sanitizeHistoryForCloud(list);
}

function stats(overrides: Partial<UserStats> = {}): UserStats {
  return sanitizeStatsForCloud({
    totalAnswered: 120,
    totalCorrect: 90,
    totalIncorrect: 30,
    currentStreak: 3,
    bestStreak: 9,
    lastActiveDate: '2026-12-14',
    dailyGoal: 20,
    todayCount: 7,
    ...overrides,
  } as UserStats);
}

/** Exactly what writeProgressToFirestore() in AuthContext sends. */
function progressPayload(history = fullHistory(), progress = fullProgress()) {
  return {
    progressMap: progress,
    stats: stats(),
    sessionHistory: history,
    updatedAt: serverTimestamp(),
  };
}

/** Exactly what runSyncUserDoc() in AuthContext sends for a new account. */
function newProfile(uid: string, extra: Record<string, unknown> = {}) {
  return {
    uid,
    email: `${uid}@example.com`,
    displayName: 'Ada Lovelace',
    photoURL: null,
    ageConfirmedAt: '2026-12-14T10:00:00.000Z',
    createdAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
    ...extra,
  };
}

const progressRef = (db: ReturnType<typeof asUser>, uid: string) =>
  doc(db, 'users', uid, 'data', 'progress');

async function seed(path: string, data: Record<string, unknown>) {
  await env.withSecurityRulesDisabled(async (ctx) => {
    await setDoc(doc(ctx.firestore(), path), data);
  });
}

async function seedAlice() {
  await seed(`users/${ALICE}`, {
    uid: ALICE,
    email: `${ALICE}@example.com`,
    displayName: 'Ada Lovelace',
    photoURL: null,
    ageConfirmedAt: '2026-12-14T10:00:00.000Z',
    createdAt: Timestamp.now(),
    lastLoginAt: Timestamp.now(),
  });
  await seed(`users/${ALICE}/data/progress`, {
    progressMap: fullProgress(5),
    stats: stats(),
    sessionHistory: fullHistory(3),
    updatedAt: Timestamp.now(),
  });
  await seed('metrics/users', { totalAccounts: 5, updatedAt: Timestamp.now() });
}

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-wordhone-rules',
    firestore: { rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8') },
  });
});

after(async () => {
  await env?.cleanup();
});

beforeEach(async () => {
  await env.clearFirestore();
});

describe("the app's real writes are allowed", () => {
  test('sign-up: profile + account counter in one batch (counter doc missing)', async () => {
    const db = asUser(ALICE);
    const batch = writeBatch(db);
    batch.set(doc(db, 'users', ALICE), newProfile(ALICE));
    batch.set(
      doc(db, 'metrics', 'users'),
      { totalAccounts: increment(1), updatedAt: serverTimestamp() },
      { merge: true },
    );
    await assertSucceeds(batch.commit());
  });

  test('sign-up: profile + account counter in one batch (counter doc exists)', async () => {
    await seed('metrics/users', { totalAccounts: 5, updatedAt: Timestamp.now() });
    const db = asUser(ALICE);
    const batch = writeBatch(db);
    batch.set(doc(db, 'users', ALICE), newProfile(ALICE));
    batch.set(
      doc(db, 'metrics', 'users'),
      { totalAccounts: increment(1), updatedAt: serverTimestamp() },
      { merge: true },
    );
    await assertSucceeds(batch.commit());
  });

  test('sign-up fallback: profile alone, without age confirmation', async () => {
    const { ageConfirmedAt: _drop, ...profile } = newProfile(ALICE);
    await assertSucceeds(setDoc(doc(asUser(ALICE), 'users', ALICE), profile));
  });

  test('returning sign-in: merge update of the profile', async () => {
    await seedAlice();
    await assertSucceeds(
      setDoc(
        doc(asUser(ALICE), 'users', ALICE),
        {
          uid: ALICE,
          lastLoginAt: serverTimestamp(),
          email: `${ALICE}@example.com`,
          displayName: 'Ada L.',
          photoURL: 'https://lh3.googleusercontent.com/a/photo.png',
        },
        { merge: true },
      ),
    );
  });

  test('progress sync: largest allowed payload (450 words, 50 sessions) creates', async () => {
    await assertSucceeds(
      setDoc(progressRef(asUser(ALICE), ALICE), progressPayload(), { merge: true }),
    );
  });

  test('progress sync: largest allowed payload updates an existing doc', async () => {
    await seedAlice();
    await assertSucceeds(
      setDoc(progressRef(asUser(ALICE), ALICE), progressPayload(), { merge: true }),
    );
  });

  test('progress sync: empty history and empty progress', async () => {
    await assertSucceeds(
      setDoc(progressRef(asUser(ALICE), ALICE), progressPayload([], {}), { merge: true }),
    );
  });

  test('progress sync: brand new student with no active date yet', async () => {
    await assertSucceeds(
      setDoc(
        progressRef(asUser(ALICE), ALICE),
        { ...progressPayload([], {}), stats: stats({ lastActiveDate: '' }) },
        { merge: true },
      ),
    );
  });

  test('owner can read their own profile and progress', async () => {
    await seedAlice();
    const db = asUser(ALICE);
    await assertSucceeds(getDoc(doc(db, 'users', ALICE)));
    await assertSucceeds(getDoc(progressRef(db, ALICE)));
  });

  test('anyone can read the account counter', async () => {
    await seedAlice();
    await assertSucceeds(getDoc(doc(asGuest(), 'metrics', 'users')));
  });

  test('account deletion: progress + profile + counter -1 in one batch', async () => {
    await seedAlice();
    const db = asUser(ALICE);
    const batch = writeBatch(db);
    batch.delete(progressRef(db, ALICE));
    batch.delete(doc(db, 'users', ALICE));
    batch.update(doc(db, 'metrics', 'users'), {
      totalAccounts: increment(-1),
      updatedAt: serverTimestamp(),
    });
    await assertSucceeds(batch.commit());
  });

  test('account deletion rollback: restore old docs + counter +1', async () => {
    await seedAlice();
    const snapshotDb = asUser(ALICE);
    const userSnap = (await getDoc(doc(snapshotDb, 'users', ALICE))).data()!;
    const progressSnap = (await getDoc(progressRef(snapshotDb, ALICE))).data()!;
    await env.withSecurityRulesDisabled(async (ctx) => {
      await deleteDoc(doc(ctx.firestore(), 'users', ALICE));
      await deleteDoc(doc(ctx.firestore(), 'users', ALICE, 'data', 'progress'));
    });

    const db = asUser(ALICE);
    const batch = writeBatch(db);
    batch.set(doc(db, 'users', ALICE), userSnap);
    batch.set(progressRef(db, ALICE), progressSnap);
    batch.update(doc(db, 'metrics', 'users'), {
      totalAccounts: increment(1),
      updatedAt: serverTimestamp(),
    });
    await assertSucceeds(batch.commit());
  });
});

describe('other people and guests are blocked', () => {
  test("a student cannot read or write someone else's data", async () => {
    await seedAlice();
    const db = asUser(BOB);
    await assertFails(getDoc(doc(db, 'users', ALICE)));
    await assertFails(getDoc(progressRef(db, ALICE)));
    await assertFails(setDoc(progressRef(db, ALICE), progressPayload([], {})));
    await assertFails(setDoc(doc(db, 'users', ALICE), newProfile(ALICE)));
    await assertFails(deleteDoc(progressRef(db, ALICE)));
    await assertFails(deleteDoc(doc(db, 'users', ALICE)));
  });

  test('guests cannot read or write any student data', async () => {
    await seedAlice();
    const db = asGuest();
    await assertFails(getDoc(doc(db, 'users', ALICE)));
    await assertFails(getDoc(progressRef(db, ALICE)));
    await assertFails(setDoc(progressRef(db, ALICE), progressPayload([], {})));
  });

  test('nobody can list all users or all progress docs', async () => {
    await seedAlice();
    await assertFails(getDocs(collection(asUser(ALICE), 'users')));
    await assertFails(getDocs(collection(asUser(ALICE), 'users', ALICE, 'data')));
  });

  test('a student cannot write a profile under a different id', async () => {
    await assertFails(setDoc(doc(asUser(ALICE), 'users', BOB), newProfile(BOB)));
    await assertFails(setDoc(doc(asUser(ALICE), 'users', ALICE), newProfile(BOB)));
  });

  test('no other documents or collections can be used', async () => {
    const db = asUser(ALICE);
    await assertFails(setDoc(doc(db, 'users', ALICE, 'data', 'other'), progressPayload([], {})));
    await assertFails(setDoc(doc(db, 'anything', 'x'), { a: 1 }));
    await assertFails(setDoc(doc(db, 'users', ALICE, 'notes', 'x'), { a: 1 }));
  });

  test('the account counter cannot be set to an arbitrary number', async () => {
    await seedAlice();
    await assertFails(
      setDoc(doc(asUser(ALICE), 'metrics', 'users'), {
        totalAccounts: 1_000_000,
        updatedAt: serverTimestamp(),
      }),
    );
    await assertFails(deleteDoc(doc(asUser(ALICE), 'metrics', 'users')));
  });
});

describe('malformed or oversized profile data is rejected', () => {
  test('extra profile fields', async () => {
    await assertFails(
      setDoc(doc(asUser(ALICE), 'users', ALICE), newProfile(ALICE, { isAdmin: true })),
    );
  });

  test('display name empty or too long', async () => {
    const db = asUser(ALICE);
    await assertFails(setDoc(doc(db, 'users', ALICE), newProfile(ALICE, { displayName: '' })));
    await assertFails(
      setDoc(doc(db, 'users', ALICE), newProfile(ALICE, { displayName: 'x'.repeat(81) })),
    );
  });

  test('photo link that is not https', async () => {
    await assertFails(
      setDoc(
        doc(asUser(ALICE), 'users', ALICE),
        newProfile(ALICE, { photoURL: 'javascript:alert(1)' }),
      ),
    );
  });

  test('timestamps set in the future', async () => {
    const future = Timestamp.fromMillis(Date.now() + 365 * 86_400_000);
    await assertFails(
      setDoc(doc(asUser(ALICE), 'users', ALICE), newProfile(ALICE, { lastLoginAt: future })),
    );
  });

  test('changing uid or createdAt on update', async () => {
    await seedAlice();
    const db = asUser(ALICE);
    await assertFails(updateDoc(doc(db, 'users', ALICE), { createdAt: Timestamp.now() }));
    await assertFails(updateDoc(doc(db, 'users', ALICE), { uid: BOB }));
  });

  test('the 13+ confirmation cannot be changed or removed once given', async () => {
    await seedAlice();
    const db = asUser(ALICE);
    await assertFails(
      updateDoc(doc(db, 'users', ALICE), { ageConfirmedAt: '2030-01-01T00:00:00.000Z' }),
    );
    await assertFails(updateDoc(doc(db, 'users', ALICE), { ageConfirmedAt: deleteField() }));
  });
});

describe('malformed or oversized progress data is rejected', () => {
  const write = (data: Record<string, unknown>) =>
    setDoc(progressRef(asUser(ALICE), ALICE), data, { merge: true });

  test('extra top-level field', async () => {
    await assertFails(write({ ...progressPayload([], {}), junk: 'x'.repeat(1000) }));
  });

  test('more than 450 words of progress', async () => {
    const tooMany: Record<string, WordProgress> = {};
    for (let i = 0; i < 451; i++) {
      tooMany[`w${i}`] = { wordId: `w${i}` } as WordProgress;
    }
    await assertFails(write(progressPayload([], tooMany)));
  });

  test('stats with extra, missing or out-of-range values', async () => {
    const base = progressPayload([], {});
    await assertFails(write({ ...base, stats: { ...stats(), coins: 5 } }));
    const { todayCount: _drop, ...missing } = stats();
    await assertFails(write({ ...base, stats: missing }));
    await assertFails(write({ ...base, stats: { ...stats(), dailyGoal: 0 } }));
    await assertFails(write({ ...base, stats: { ...stats(), totalAnswered: -1 } }));
    await assertFails(write({ ...base, stats: { ...stats(), bestStreak: 2.5 } }));
    await assertFails(write({ ...base, stats: { ...stats(), lastActiveDate: 'yesterday' } }));
  });

  test('more than 50 study sessions', async () => {
    const history = fullHistory(50);
    history.push({ ...history[0], id: 'session_extra' });
    await assertFails(write(progressPayload(history, {})));
  });

  test('a bad session among the newest four (only the first was checked before)', async () => {
    const history = fullHistory(50);
    (history[3] as any).total = 'lots';
    await assertFails(write(progressPayload(history, {})));
  });

  test('a session with an extra field', async () => {
    const history = fullHistory(10);
    (history[3] as any).payload = 'x'.repeat(10_000);
    await assertFails(write(progressPayload(history, {})));
  });

  test('a session missing a required field', async () => {
    const history = fullHistory(10);
    delete (history[1] as any).mode;
    await assertFails(write(progressPayload(history, {})));
  });

  test('a session with too many words listed', async () => {
    const history = fullHistory(10);
    history[3].incorrectWords = Array.from({ length: 41 }, (_, i) => longWord(i));
    await assertFails(write(progressPayload(history, {})));
  });

  test('a session with an over-long id or mode', async () => {
    const a = fullHistory(5);
    a[2].id = 'x'.repeat(101);
    await assertFails(write(progressPayload(a, {})));
    const b = fullHistory(5);
    b[2].mode = 'x'.repeat(41);
    await assertFails(write(progressPayload(b, {})));
  });

  test('a session that is not an object', async () => {
    const history: unknown[] = fullHistory(5);
    history[3] = 'not a session';
    await assertFails(write(progressPayload(history as TestSessionResult[], {})));
  });

  test('history that is not a list', async () => {
    await assertFails(write({ ...progressPayload([], {}), sessionHistory: { a: 1 } }));
  });

  test('an updatedAt in the future', async () => {
    await assertFails(
      write({
        ...progressPayload([], {}),
        updatedAt: Timestamp.fromMillis(Date.now() + 86_400_000),
      }),
    );
  });
});

// Make sure bun reports a failure if the emulator was not reached at all.
test('emulator is reachable', () => {
  assert.ok(env);
});
