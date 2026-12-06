import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-audit-hash-chain', () => {
  assert.equal(mod.nextChainHash('GENESIS', '{"a":1}').length, 64);
});
