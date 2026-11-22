import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateEmail, validateName, validatePassword } from '../src/utils/validators.js';

test('email accepts an address with a domain', () => assert.equal(validateEmail('demo@example.test'), true));
test('email rejects missing domain or whitespace', () => {
  assert.equal(validateEmail('demo'), false);
  assert.equal(validateEmail('a b@example.test'), false);
});
test('name trims whitespace before checking length', () => {
  assert.equal(validateName('  An  '), true);
  assert.equal(validateName('  A  '), false);
});
test('password currently requires six characters in the imported frontend', () => {
  assert.equal(validatePassword('abcde'), false);
  assert.equal(validatePassword('abcdef'), true);
});
