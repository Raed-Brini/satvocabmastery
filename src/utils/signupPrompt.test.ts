import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldShowSignupPrompt, SIGNUP_PROMPT_SNOOZE_MS } from './signupPrompt.ts';

const now = 1_800_000_000_000;

test('sign-up prompt: shown to guests on a site with accounts enabled', () => {
  assert.equal(shouldShowSignupPrompt({ isSignedIn: false, isCloudConfigured: true, dismissedAt: null, now }), true);
});

test('sign-up prompt: never shown to signed-in students or when accounts are off', () => {
  assert.equal(shouldShowSignupPrompt({ isSignedIn: true, isCloudConfigured: true, dismissedAt: null, now }), false);
  assert.equal(shouldShowSignupPrompt({ isSignedIn: false, isCloudConfigured: false, dismissedAt: null, now }), false);
});

test('sign-up prompt: "Not now" hides it for 3 days, then it returns', () => {
  const justDismissed = now - 60_000;
  assert.equal(shouldShowSignupPrompt({ isSignedIn: false, isCloudConfigured: true, dismissedAt: justDismissed, now }), false);
  const longAgo = now - SIGNUP_PROMPT_SNOOZE_MS - 1;
  assert.equal(shouldShowSignupPrompt({ isSignedIn: false, isCloudConfigured: true, dismissedAt: longAgo, now }), true);
});
