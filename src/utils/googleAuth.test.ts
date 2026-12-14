import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hasGoogleProvider,
  hasPasswordProvider,
  isGoogleSignInCancelled,
  profileHasAgeConfirmation,
  shouldFallBackToRedirect,
} from './googleAuth.ts';
import { getAuthErrorMessage } from './authErrors.ts';

test('detects Google and password providers', () => {
  assert.equal(hasGoogleProvider(['google.com']), true);
  assert.equal(hasGoogleProvider(['password']), false);
  assert.equal(hasPasswordProvider(['google.com', 'password']), true);
  assert.equal(hasPasswordProvider(['google.com']), false);
});

test('age confirmation must be a non-empty string', () => {
  assert.equal(profileHasAgeConfirmation({ ageConfirmedAt: '2026-12-14T00:00:00.000Z' }), true);
  assert.equal(profileHasAgeConfirmation({ ageConfirmedAt: '' }), false);
  assert.equal(profileHasAgeConfirmation({}), false);
  assert.equal(profileHasAgeConfirmation(null), false);
});

test('falls back to redirect only when the popup cannot open', () => {
  assert.equal(shouldFallBackToRedirect({ code: 'auth/popup-blocked' }), true);
  assert.equal(
    shouldFallBackToRedirect({ code: 'auth/operation-not-supported-in-environment' }),
    true,
  );
  assert.equal(shouldFallBackToRedirect({ code: 'auth/popup-closed-by-user' }), false);
  assert.equal(shouldFallBackToRedirect(new Error('Firebase: Error (auth/popup-blocked).')), true);
});

test('closing the Google window counts as a cancel, not an error', () => {
  assert.equal(isGoogleSignInCancelled({ code: 'auth/popup-closed-by-user' }), true);
  assert.equal(isGoogleSignInCancelled({ code: 'auth/cancelled-popup-request' }), true);
  assert.equal(isGoogleSignInCancelled({ code: 'auth/network-request-failed' }), false);
});

test('Google sign-in errors get friendly messages', () => {
  assert.match(
    getAuthErrorMessage(
      new Error('Firebase: Error (auth/account-exists-with-different-credential).'),
    ),
    /email and password/,
  );
  assert.match(
    getAuthErrorMessage(new Error('Firebase: Error (auth/unauthorized-domain).')),
    /isn't set up for this web address/,
  );
  assert.match(
    getAuthErrorMessage(new Error('Firebase: Error (auth/operation-not-allowed).')),
    /isn't turned on/,
  );
});
