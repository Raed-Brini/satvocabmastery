import assert from 'node:assert/strict';
import test from 'node:test';
import { canWriteToCloud, executeSafeSignOut } from './cloudSyncGuard.ts';

test('canWriteToCloud blocks writes until cloud load succeeds for matching uid', () => {
  assert.equal(canWriteToCloud(null, 'uid_1'), false);
  assert.equal(canWriteToCloud('uid_2', 'uid_1'), false);
  assert.equal(canWriteToCloud(null, null), false);
  assert.equal(canWriteToCloud('uid_1', 'uid_1'), true);
});

test('executeSafeSignOut flushes pending save before signing out and clearing browser data', async () => {
  const events: string[] = [];

  const result = await executeSafeSignOut({
    hasUnsavedChanges: true,
    isCloudLoaded: true,
    flushSave: async () => {
      events.push('flushSave');
      return true;
    },
    signOutAuth: async () => {
      events.push('signOutAuth');
    },
    clearLocalState: () => {
      events.push('clearLocalState');
    },
  });

  assert.deepEqual(result, { signedOut: true });
  assert.deepEqual(events, ['flushSave', 'signOutAuth', 'clearLocalState']);
});

test('executeSafeSignOut aborts sign-out and preserves localStorage when offline save fails', async () => {
  const events: string[] = [];

  const result = await executeSafeSignOut({
    hasUnsavedChanges: true,
    isCloudLoaded: true,
    flushSave: async () => {
      events.push('flushSaveFailed');
      return false;
    },
    signOutAuth: async () => {
      events.push('signOutAuth');
    },
    clearLocalState: () => {
      events.push('clearLocalState');
    },
  });

  assert.equal(result.signedOut, false);
  if (!result.signedOut) {
    assert.equal(result.reason, 'save-failed');
  }
  assert.deepEqual(events, ['flushSaveFailed']);
});

test('executeSafeSignOut aborts if cloud load never succeeded and retry-merge fails', async () => {
  const events: string[] = [];

  const result = await executeSafeSignOut({
    hasUnsavedChanges: true,
    isCloudLoaded: false,
    flushSave: async () => {
      events.push('shouldNotWriteDirectly');
      return true;
    },
    retryLoadMergeAndSave: async () => {
      events.push('retryMergeFailed');
      return false;
    },
    signOutAuth: async () => {
      events.push('signOutAuth');
    },
    clearLocalState: () => {
      events.push('clearLocalState');
    },
  });

  assert.equal(result.signedOut, false);
  assert.deepEqual(events, ['retryMergeFailed']);
});

test('executeSafeSignOut allows explicit forceDiscard after user confirmation', async () => {
  const events: string[] = [];

  const result = await executeSafeSignOut({
    hasUnsavedChanges: true,
    isCloudLoaded: false,
    forceDiscard: true,
    flushSave: async () => {
      events.push('flushSave');
      return false;
    },
    signOutAuth: async () => {
      events.push('signOutAuth');
    },
    clearLocalState: () => {
      events.push('clearLocalState');
    },
  });

  assert.deepEqual(result, { signedOut: true });
  assert.deepEqual(events, ['signOutAuth', 'clearLocalState']);
});
