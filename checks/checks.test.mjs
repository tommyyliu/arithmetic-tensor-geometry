import test from 'node:test';
import assert from 'node:assert/strict';
import { CHECKS } from './checks.mjs';
import { executeAllChecks } from './run-checks.mjs';
import { twoErrorSingleCutBound, cwDecoyBounds, cutIntegralVsCeiling } from '../src/utils/math.js';

for (const chk of CHECKS) {
  test(`${chk.id}: ${chk.title}`, () => {
    const out = chk.run();
    assert.equal(out.passed, true, `${chk.id} should pass`);
  });
}

test('Manifest summary matches total CHECKS count with zero failures', () => {
  const manifest = executeAllChecks();
  assert.equal(manifest.totalChecks, CHECKS.length);
  assert.equal(manifest.passedChecks, CHECKS.length);
});

test('Negative bounds & edge cases behave safely', () => {
  assert.equal(twoErrorSingleCutBound({ r: 6, q: 1, b: 10, eps: 0.99 }), 0);
  assert.equal(twoErrorSingleCutBound({ r: 0, q: 10, b: 50, eps: 0 }), 0);
  assert(cwDecoyBounds(24).cwUpper > cwDecoyBounds(24).deltaPrice);
  assert(cwDecoyBounds(25).cwUpper < cwDecoyBounds(25).deltaPrice);
  assert(cutIntegralVsCeiling(2).excess > 0);
  assert.equal(cutIntegralVsCeiling(1).excess, 0);
});
