# Arithmetic Tensor Geometry — Coherent Interactive Guide & Audit

A maintainable, verifiable, four-view interactive explainer of the **arithmetic tensor geometry** cluster in [`openai/math`](https://github.com/openai/math) (commit `25d68c071b48`, Nov–Dec 2026), plus an executable mathematical verification suite (`checks/`) and source-reconciled audit (`docs/SOURCE_AUDIT.md`).

> **Epistemic stance:** The underlying manuscripts in `openai/math` are unrefereed model-generated preprints (*"raw research data"*). This repository treats them as a map to examine—not a verdict—separating elementary verified checks from deep unverified theorems and checking Lean scope claims directly against the repository sources.

## Structure

* **Five navigable views (`src/views/`)**:
  1. **Geometry (`#guide`)**: The wire-vs.-shared-bit game, cut-rank failure (little Coppersmith–Winograd), crossing rigidity (ℓ² & CAT(0)), and the Euclidean mean-width law.
  2. **Arithmetic (`#transfer`)**: The 5-rung escalation ladder, 2×2 denominator impostor, two simultaneous errors (`ATG §2 & §8`), transfer (`ATG §16`), and adelic comparison with a live bits ↔ nats toggle.
  3. **Deep Dives (`#labs`)**: Five live toy-model dissections opening the hardest black boxes directly (`2×2` impostor, fermionic crossing matrices over ℤ, random signed permutations + `Grid.lean` discrete integration, Lemma 16.2 Laurent truncation via Lagrange interpolation, and the capstone slice-rank bound), followed by 4 explicit unverified attack surfaces.
  4. **Proof Map (`#audit`)**: Interactive proof dependency DAG, Lean scope vs. prose reality check, attribution ledger, and live inspection of every numerical check (`C1`–`C23`).
  5. **Reference (`#reference`)**: Overloaded-symbol resolver, searchable glossary with *do-not-confuse* notes, outside-reading primers (including `perelmanai/atg` comparison notes), and open audit questions.
* **Executable verification (`checks/`)**: Every elementary identity, matrix crossing block, discrete integration grid, and bound cited in the text is computed and tested in Node, generating `src/data/checks-manifest.json` so UI check badges and totals never drift out of sync.
* **Shareable build outputs**:
  * Static multi-asset site (`dist/`) auto-deployed to GitHub Pages via `.github/workflows/deploy.yml`.
  * Single-file self-contained bundle (`dist-singlefile/arithmetic-tensor-geometry.html`) via `npm run build:singlefile`.

## Local Development

```bash
npm install
npm run checks        # Execute elementary mathematical checks & update checks-manifest.json
npm test              # Run verification unit tests
npm run dev           # Start local Vite dev server
npm run build         # Run checks + build static site to dist/
npm run build:singlefile
```

## Documentation

* [Pedagogical Redesign & Anti-Slop Notes](docs/PEDAGOGY.md)
* [Primary Source Audit (`openai/math@25d68c071b48`)](docs/SOURCE_AUDIT.md)
