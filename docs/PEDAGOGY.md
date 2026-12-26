# Pedagogical Design & Full Book Architecture

This document records why the repository evolved from an interactive two-view explainer into a **problem-agnostic book (Part I) followed by six source-grounded case studies (Part II)**, maintained directly as Markdown in `book/*.md` and rendered live inside the Vite app.

## 1. Why General Ideas First?

Teaching *abc*, Leopoldt, ERH, and odd zeta values one summary after another mirrors the hype cycle of a preprint cluster while obscuring the small set of reusable ideas underneath. Separating **general theory (Part I, Chapters 1–7)** from **applications (Part II, Case Studies 1–6)** fixes three structural problems:

1. **Zero forward dependencies:** A reader learns *why* cuts lie, *why* crossings force `ℓ²`/`CAT(0)`, *why* `b ≪ q` kills the `2×2` impostor, *why* Lagrange interpolation beats naive rounding, and *why* `+λ/2` appears at infinity before encountering a single Diophantine conjecture.
2. **Transferable intuition via axis-swaps:** Every chapter explicitly asks what changes when you swap the field (`ℚ` → `𝔽_q(t)`), norm (`ℓ²` → `ℓ^∞`), resource model (tensors → quantum states/LOCC), or error model (modular → stabilizers).
3. **Honest audit discipline:** Case studies open with the **4-Question Encoding Card** from Chapter 7 and surface primary-source delegations (`EffectiveVojta` for *abc* `Theorem A`; `[Est]` / `[Estimates]` for Schanuel and Odd Zeta) instead of pretending every preprint is self-contained.

## 2. Six-Beat Chapter Rhythm

Every chapter in `book/*.md` follows:

1. **Anchor** — A minimal concrete toy (`2×2` matrix, unit square, `P₂(X) = 3X²−2X³`, `1+8=9`).
2. **Principle** — The general mechanism abstracted cleanly with explicit hypotheses.
3. **Axis-Swap** — Varying the ring, metric, curvature, or model to test which hypotheses are essential.
4. **Break-This Exercise** — Adversarial prompt with collapsible `:::hint` and `:::solution` drawers.
5. **Conceptual Limit** — Exact boundary where the idea stops or hits an unverified wall.
6. **In `openai/math`** — Primary LaTeX lines, log-base unit (`log₂` vs. `ln`), Lean status, and live `[[C#]]` check pills.

## 3. Single Source of Truth

* `book/00-preface.md`–`book/13-case-schanuel-oddzeta.md` are imported via Vite `?raw` imports inside `src/data/book-registry.js` and rendered by `src/utils/render-book-md.js`.
* Editing a chapter updates **both** GitHub Markdown browsing and the live GitHub Pages reader simultaneously.
* Executable checks (`C1`–`C28`) live in `checks/checks.mjs` and generate `src/data/checks-manifest.json` on every build.
* Legacy `#guide` and `#transfer` links remain aliased to `#book:ch1` and `#book:ch4`.
