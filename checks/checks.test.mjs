import test from 'node:test';
import assert from 'node:assert/strict';
import { CHECKS } from './checks.mjs';
import { executeAllChecks } from './run-checks.mjs';
import {
  abcSharpnessTriple,
  cutIntegralVsCeiling,
  cwDecoyBounds,
  erhBitIdentityPoly,
  placewiseChoiceStats,
  strassenSlopeSplit,
  twoErrorSingleCutBound,
  zagierMzvDims,
} from '../src/utils/math.js';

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

import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { inspectBookMarkdown } from '../src/utils/render-book-md.js';

test('Case-study helpers handle edge cases cleanly', () => {
  assert.equal(strassenSlopeSplit(0, 0, 5, 1).lhs, strassenSlopeSplit(0, 0, 5, 1).rhs);
  assert.equal(placewiseChoiceStats({ sigma: 1, h0: 0.5 }).validH0, false);
  assert.equal(abcSharpnessTriple(1).v2, 3);
  assert.deepEqual(erhBitIdentityPoly(2).map(Number), [0, 0, 3, -2]);
  assert.deepEqual(zagierMzvDims(5), [1, 0, 1, 1, 1, 2]);
});

test('All 14 book/*.md chapters have balanced fences, valid check/widget IDs, and valid KaTeX', () => {
  const bookDir = path.resolve(process.cwd(), 'book');
  const files = fs.readdirSync(bookDir).filter((f) => f.endsWith('.md')).sort();
  assert.equal(files.length, 14, 'Expected 14 markdown chapters in book/');

  const validChecks = new Set(CHECKS.map((c) => c.id));
  const validWidgets = new Set([
    'hero-geometry',
    'cw-decoy',
    'crossing-rigidity',
    'cut-integral-plot',
    'two-error-explorer',
    'covering-budget',
    'padic-depth',
    'lab-impostor',
    'lab-fermion',
    'lab-grid-signs',
    'lab-transfer-toy',
    'lab-slice-rank',
    'lab-erh-masking',
    'lab-abc-placewise',
  ]);

  const latexErrors = [];
  for (const file of files) {
    const md = fs.readFileSync(path.join(bookDir, file), 'utf8');
    const report = inspectBookMarkdown(md);
    assert.deepEqual(report.errors, [], `${file} has admonition errors: ${report.errors.join('; ')}`);
    for (const cid of report.checks) {
      assert(validChecks.has(cid), `${file} references unknown check [[${cid}]]`);
    }
    for (const wid of report.widgets) {
      assert(validWidgets.has(wid), `${file} references unknown widget [[WIDGET:${wid}]]`);
    }
    // Strict KaTeX parse on every inline \(...\) and display \[...\] (outside backticks)
    const stripped = md.replace(/```[\s\S]*?```/g, '').replace(/`[^`]+`/g, '');
    for (const m of stripped.matchAll(/(\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\))/g)) {
      const token = m[0];
      const displayMode = token.startsWith('\\[');
      const tex = token.slice(2, -2).trim();
      try {
        katex.renderToString(tex, { displayMode, throwOnError: true, strict: false });
      } catch (err) {
        latexErrors.push(`${file}: ${err.message} in "${tex}"`);
      }
    }
  }
  assert.deepEqual(latexErrors, [], `KaTeX errors in book chapters:\n${latexErrors.join('\n')}`);
});
