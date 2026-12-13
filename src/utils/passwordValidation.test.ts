import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSignUpPassword } from './passwordValidation.ts';

test('accepts a valid password meeting all five criteria', () => {
  const res = validateSignUpPassword('Scholar1!');
  assert.equal(res.valid, true);
  assert.equal(res.error, null);
  assert.ok(res.rules.every((r) => r.met));
});

test('rejects passwords shorter than 8 characters even with all character classes', () => {
  const res = validateSignUpPassword('Abc1!xy');
  assert.equal(res.valid, false);
  assert.match(res.error ?? '', /at least 8 characters/);
});

test('rejects passwords missing an uppercase letter', () => {
  const res = validateSignUpPassword('scholar1!');
  assert.equal(res.valid, false);
  assert.match(res.error ?? '', /one uppercase letter/);
});

test('rejects passwords missing a lowercase letter', () => {
  const res = validateSignUpPassword('SCHOLAR1!');
  assert.equal(res.valid, false);
  assert.match(res.error ?? '', /one lowercase letter/);
});

test('rejects passwords missing a number', () => {
  const res = validateSignUpPassword('Scholar!!');
  assert.equal(res.valid, false);
  assert.match(res.error ?? '', /one number/);
});

test('rejects passwords missing a non-letter symbol (spaces and digits do not count as symbols)', () => {
  const resNoSymbol = validateSignUpPassword('Scholar12');
  assert.equal(resNoSymbol.valid, false);
  assert.match(resNoSymbol.error ?? '', /one symbol/);

  const resSpaceOnly = validateSignUpPassword('Scholar 12');
  assert.equal(resSpaceOnly.valid, false);
  assert.match(resSpaceOnly.error ?? '', /one symbol/);
});
