# Arithmetic Tensor Geometry — Full Book, Case Studies & Audit

A maintainable, verifiable interactive **book and lab suite** teaching the general ideas of **arithmetic tensor geometry** first (**Part I, Chapters 1–7**), then dissecting six concrete proofs grounded directly in primary LaTeX and Lean sources from [`openai/math`](https://github.com/openai/math) (commit `25d68c071b48`, Nov–Dec 2026) (**Part II, Case Studies 1–6**).

> **Epistemic stance:** The underlying manuscripts in `openai/math` are unrefereed model-generated preprints. Every claim in this repository is explicitly separated into **Derived & Checked** (backed by executable code in `checks/checks.mjs`), **Followed**, **Reported**, or **Delegated / Unverified Wall** (such as `EffectiveVojta` for *abc* `Thm A`, `[Est]`/`[Estimates]` for Schanuel & Odd Zeta, and the four unverified walls).

## Architecture

* **Single-source Markdown book (`book/*.md`):**
  * **Preface (`00-preface.md`)** — Why general ideas come before famous theorems, epistemic scale, and comparison with `perelmanai/atg` (v5).
  * **Part I — General Theory (`01`–`07`):** Prices & superposition, forced `ℓ²`/`CAT(0)` geometry, diversities & mean width, surviving two kinds of error, reciprocity & transfer (`Lem 16.2/16.3`), local laws & the adelic product formula (`+λ/2`), and encoding/explicitness/auditing (`[[C28]]`).
  * **Part II — Six Case Studies (`08`–`13`):** Arithmetic slice rank, CAT(0) tripod & MM `9/4`, Leopoldt & Gross–Kuz'min, *abc* (`Theorem D` vs. delegated `Theorem A`), ERH (`Thm 5.5` vs. `Thm 5.6`, masking digit & `P_k(X)`), and Schanuel & Odd Zeta (via `[Est]`/`[Estimates]`).
* **Four streamlined views (`src/views/`):**
  1. **Book (`#book`)**: Desktop sticky TOC sidebar, mobile chapter picker, reading progress bar, callout cards, collapsible Hint/Solution drawers, KaTeX, clickable `C1`–`C28` pills, and inline interactive widgets (legacy `#guide` and `#transfer` alias to `#book:ch1` and `#book:ch4`).
  2. **Labs (`#labs`)**: Seven live matrix-level interactive labs (`2×2` impostor, fermionic crossings, `Grid.lean`, Laurent truncation, slice rank, ERH masking/`P_k(X)`, and *abc* placewise choice/`LTE` sharpness) plus the four explicit unverified walls.
  3. **Proof Map (`#audit`)**: Interactive proof dependency DAG, Lean scope vs. prose findings (`Spec.lean`'s phantom *"Theorem 6.4"*, `Price.lean` `TP L 0 0`, unformalized Hilbert/adelic gaps), attribution ledger, and live `C1`–`C28` check ledger.
  4. **Reference (`#reference`)**: Overloaded-symbol resolver, searchable glossary, outside-reading primers, and open audit priorities.
* **Executable verification (`checks/`):** `npm run checks` runs all **28 checks (`C1`–`C28`)** and writes `src/data/checks-manifest.json` directly so UI badges never drift.
* **Shareable build outputs:** Static site (`dist/`) auto-deployed to GitHub Pages via `.github/workflows/deploy.yml`, plus standalone bundle via `npm run build:singlefile`.

## Local Development

```bash
npm install
npm run checks        # Execute C1–C28 & regenerate src/data/checks-manifest.json
npm test              # Run unit tests (31 tests)
npm run dev           # Start local Vite dev server
npm run build         # Run checks + build static site to dist/
npm run build:singlefile
```

## Documentation

* [Pedagogical Design & Book Architecture](docs/PEDAGOGY.md)
* [Primary Source Audit (`openai/math@25d68c071b48`)](docs/SOURCE_AUDIT.md)
