import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHECKS } from './checks.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const manifestPath = path.resolve(__dirname, '../src/data/checks-manifest.json');

export function executeAllChecks() {
  const results = CHECKS.map((chk) => {
    const start = performance.now();
    try {
      const outcome = chk.run();
      const durationMs = Number((performance.now() - start).toFixed(2));
      return {
        id: chk.id,
        title: chk.title,
        paper: chk.paper,
        theoremRef: chk.theoremRef,
        claim: chk.claim,
        formula: chk.formula,
        codeSummary: chk.codeSummary,
        passed: Boolean(outcome.passed),
        summary: outcome.summary,
        metrics: outcome.metrics ?? {},
        durationMs,
      };
    } catch (err) {
      const durationMs = Number((performance.now() - start).toFixed(2));
      return {
        id: chk.id,
        title: chk.title,
        paper: chk.paper,
        theoremRef: chk.theoremRef,
        claim: chk.claim,
        formula: chk.formula,
        codeSummary: chk.codeSummary,
        passed: false,
        summary: `FAILED: ${err instanceof Error ? err.message : String(err)}`,
        metrics: {},
        durationMs,
      };
    }
  });

  const passedChecks = results.filter((r) => r.passed).length;
  const manifest = {
    sourceRepo: 'openai/math',
    sourceCommit: '25d68c071b48',
    totalChecks: results.length,
    passedChecks,
    checks: results,
  };
  return manifest;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const manifest = executeAllChecks();
  fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Executed ${manifest.passedChecks} / ${manifest.totalChecks} checks -> ${path.relative(process.cwd(), manifestPath)}`);
  if (manifest.passedChecks !== manifest.totalChecks) {
    process.exitCode = 1;
  }
}
