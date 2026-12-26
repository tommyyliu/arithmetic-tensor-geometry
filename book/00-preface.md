# Preface: General Ideas Before Famous Theorems

Suppose someone handed you a pile of dense preprints announcing proofs of *abc*, Leopoldt's conjecture, the Schanuel conjecture, odd zeta independence, and even a Conditional/Effective Riemann Hypothesis variant—all claiming to draw from a single new toolbox called **Arithmetic Tensor Geometry** (ATG).

The natural temptation is to teach the subject by walking straight through the trophy room: a chapter summarizing *abc*, a chapter summarizing *ERH*, a chapter summarizing *odd zeta*. That is also the fastest way to produce unreadable glosses. When a technique set is brand new and barely digested, mirroring a finished graduate textbook creates the *illusion* of mastery while hiding the actual joints where arguments break, succeed, or generalize.

This book takes the opposite order.

This book examines a cluster of unrefereed Nov–Dec 2026 preprints released in the public repository `openai/math` (audited here at commit `25d68c071b48`)—alongside an independent Lean formalization and a suite of executable sanity checks (`checks/checks.mjs`, accessible via any clickable pill like [[C1]] and the **Proof Map** and **Labs** tabs above).

**Part I (Chapters 1–7)** teaches the **general, problem-agnostic theory**—without needing *abc*, Leopoldt, or zeta values to motivate a single step. Every chapter isolates one reusable idea:

1. **Superposition Prices** — How to price *shared labels* across multiple parties when naive matrix cuts are fooled.
2. **Forced Geometry** — Why an algebraic sum rule plus crossing forces a Euclidean inner product (`ℓ²`) and nonpositive curvature (`CAT(0)`).
3. **Diversities & Mean Width** — How discrete point sets map into convex geometry so every tensor inherits a geometric price \(W(S)\) sandwiched between diameter and Steiner tree length.
4. **Surviving Two Kinds of Error** — How to separate *tiny real noise* from *huge divisible garbage* using denominator control and random signs.
5. **Reciprocity & Transfer** — How a tensor inequality over a number field produces arithmetic obstructions via lattice coverings, field traces, and Lagrange interpolation.
6. **Local Laws & the Adelic Product Formula** — Why global bounds split into random placewise laws \(P_v\) linked across all primes and infinite embeddings simultaneously.
7. **Encoding, Explicitness & Auditing** — A working checklist for turning a mathematical problem into a tensor layout, reading the explicitness ladder, and running adversarial checks.

**Part II (Case Studies 1–6)** then puts those tools to work on six concrete proofs—starting with two small algebraic ones (**Slice Rank** and the **Matrix Multiplication 9/4 Tripod**) before auditing the four major December 2026 preprints (**Leopoldt**, ***abc***, **ERH**, and **Schanuel / Odd Zeta**).

:::principle What Kind of Subject Is This?
Arithmetic tensor geometry is **not** a single magic lemma, and it is **not** yet a finished monolithic theory like scheme theory. It sits right in the middle: a coherent *shift in perspective*—**price multi-party dependence geometrically, tolerate two incompatible error regimes, then play local places against each other via the product formula**—backed by a sharp set of tools we introduce one at a time.
:::

## How Every Chapter Works

Every chapter follows the same six-beat rhythm:

1. **Anchor** — A tiny numerical object (a `2×2` matrix, a `3`-point triangle, a `5`-element set) you can compute by hand.
2. **Principle** — The general mechanism abstracted out of the anchor, written cleanly with explicit hypotheses.
3. **Axis-Swap** — What changes if you swap the number system (e.g., integers → polynomials over a finite field), the norm (`ℓ²` → `ℓ^∞`), or the resource model (tensors → classical variables or quantum states)?
4. **Three Exercises (Instructive · Break-This · Creative)** — A hand calculation, an adversarial hypothesis test, and a design/generalization prompt, each with collapsible **Hint** and **Solution** drawers.
5. **Conceptual Limit** — An honest boundary showing where the idea stops working or hits an unverified wall.
6. **In `openai/math`** — Exact citations into commit `25d68c071b48`, logarithm base (`log₂` bits vs. `ln` nats), Lean status, and live `[[C#]]` check pills.

## Epistemic Status Scale

Throughout this book, every mathematical claim carries one of four plain-English labels. Never confuse them:

| Badge | Meaning |
| --- | --- |
| **Derived & Checked** | Re-proved from scratch here or backed by an executable test in `checks/checks.mjs` (click any pill such as [[C1]] or [[C19]] to inspect the live code and output). |
| **Followed** | Argument checked step by step against the primary LaTeX source, with routine details left to the reader. |
| **Reported** | Deep result from `openai/math@25d68c071b48` (or a cited external preprint) summarized faithfully without full independent re-proof. |
| **Delegated / Unverified Wall** | Load-bearing step that either lives in an external preprint outside this snapshot (such as `EffectiveVojta` or `[Est]`) or sits behind one of the four unverified walls summarized in Chapter 7 and the **Proof Map** tab. |

:::reading Note on `perelmanai/atg` (v5, Dec 18, 2026)
An independent AI-generated 126-page textbook (`perelmanai/atg`) covers overlapping territory and shines in its gentle onboarding examples (`Alice/Bob/Carol`, slice rank, small masking toys) and consistent `log₂` usage. Where this book differs is in keeping every proof joint, Lean mismatch, external delegation, and unverified wall visible rather than smoothing them over into a finished-textbook facade.
:::

## Prerequisites & Outside Reading

You only need comfort with linear algebra (rank, singular values, determinant, tensor products), basic probability/convexity, and elementary modular arithmetic. Whenever a chapter draws on deeper background (asymptotic spectra, `CAT(0)` spaces, convex geometry, or number-field heights), a compact **Outside Reading** note points to the classical reference.

Let's begin with the most basic question of all: how do you measure how much "connectedness" a tensor contains when naive cuts lie to you?
