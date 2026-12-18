import test from 'node:test';
import assert from 'node:assert/strict';

// Minimal in-memory sessionStorage for the test runner
const store = new Map<string, string>();
(globalThis as any).sessionStorage = {
  getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
  setItem: (k: string, v: string) => void store.set(k, String(v)),
  removeItem: (k: string) => void store.delete(k),
};

const { rememberSignupSource, consumeSignupSource, signUpCompletedParams } = await import('./signupTracking.ts');

test('sign-up source: credits the card the student clicked', () => {
  rememberSignupSource('in_session');
  assert.deepEqual(signUpCompletedParams('email'), { method: 'email', source: 'in_session' });
});

test('sign-up source: is used once, then later sign-ups count as direct', () => {
  rememberSignupSource('dashboard');
  assert.equal(consumeSignupSource(), 'dashboard');
  assert.equal(consumeSignupSource(), 'direct');
  assert.deepEqual(signUpCompletedParams('google'), { method: 'google', source: 'direct' });
});

test('sign-up source: ignores unexpected stored values', () => {
  sessionStorage.setItem('sat_vocab_signup_source_v1', 'something-else');
  assert.equal(consumeSignupSource(), 'direct');
});

test('sign-up source: the locked streak counts as its own source', () => {
  rememberSignupSource('streak');
  assert.equal(consumeSignupSource(), 'streak');
});
