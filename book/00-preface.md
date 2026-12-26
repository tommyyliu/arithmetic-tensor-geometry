# Preface: General Ideas Before Famous Theorems

Suppose someone handed you a pile of dense preprints announcing proofs of *abc*, Leopoldt's conjecture, the Schanuel conjecture, odd zeta independence, and even a Conditional/Effective Riemann Hypothesis variant—all claiming to draw from a single new toolbox called **Arithmetic Tensor Geometry** (ATG).

The natural temptation is to teach the subject by walking straight through the trophy room: a chapter summarizing *abc*, a chapter summarizing *ERH*, a chapter summarizing *odd zeta*. That is also the fastest way to produce unreadable glosses. When a technique set is brand new and barely digested, mirroring a finished graduate textbook creates the *illusion* of mastery while hiding the actual joints where arguments break, succeed, or generalize.

This book takes the opposite order.

**Part I (Chapters 1–7)** teaches the **general, problem-agnostic theory**—without needing *abc*, Leopoldt, or zeta values to motivate a single step. Every chapter isolates one reusable idea:

1. **Superposition Prices** — How to price *shared labels* across multiple parties when naive matrix cuts are fooled.
2. **Forced Geometry** — Why an abstract algebraic sum rule plus crossing forces an inner product (`ℓ²`) and nonpositive curvature (`CAT(0)`).
3. **Diversities & Mean Width** — How discrete sets map into convex geometry so every tensor inherits a geometric price \(W(S)\) bounded between diameter and Steiner tree length.
4. **Surviving Two Kinds of Error** — How to separate *tiny real noise* from *huge divisible garbage* using denominator control and random signs.
5. **Reciprocity & Transfer** — How a tensor inequality over a number field produces sharp arithmetic obstructions via coverings, traces, and Laurent truncation.
6. **Local Laws & the Adelic Product Formula** — Why global bounds splinter into random placewise laws \(P_v\) connected by \(\sum_v n_v(\mathbb{E}[P_v(T)] - H(T)) \ge 0\), and where \(\lambda/2\) at infinity comes from.
7. **Encoding, Explicitness & Auditing** — A working checklist for turning a mathematical problem into a tensor layout, reading the explicitness ladder, and running adversarial "break-this" diagnostics.

**Part II (Case Studies 1–6)** then puts those tools to work on six concrete theorems—starting with two small, completely self-contained ones (**Slice Rank** and the **Matrix Multiplication 9/4 Tripod**) before auditing the four major December 2026 preprints (**Leopoldt**, ***abc***, **ERH**, and **Schanuel / Odd Zeta**).

:::principle What Kind of Subject Is This?
Arithmetic tensor geometry is **not** a single magic lemma, and it is **not** yet a finished monolithic theory like scheme theory. It sits right in the middle: a coherent *shift in perspective*—**price multi-party dependence geometrically, tolerate two incompatible error regimes, then play local places against each other via the product formula**—backed by a sharp bag of tools (exterior algebra anticommutation, fermionic crossings, Behrend sets, Banaszczyk covering, Lagrange truncation, random signed permutations).
:::

## How Every Chapter Works

Instead of stating polished theorems and deferring all intuition to exercises at the back, every chapter follows the same six-beat rhythm:

1. **Anchor** — A tiny numerical object (a `2×2` matrix, a `3`-point triangle, a `5`-element set) you can compute by hand.
2. **Principle** — The general mechanism abstracted out of the anchor, written cleanly with explicit hypotheses.
3. **Axis-Swap** — What changes if you swap the field (`ℚ` → `𝔽_q(t)`), the norm (`ℓ²` → `ℓ^∞`), the resource model (tensors → quantum states / LOCC), or the error model (modular → stabilizer)?
4. **Break-This Exercise** — At least one adversarial exercise with collapsible **Hint** and **Solution** drawers designed to make you break a hypothesis on purpose.
5. **Conceptual Limit** — An honest boundary showing where the idea stops working or runs into an unverified construction.
6. **In `openai/math`** — Exact theorem citations, base-of-logarithm conventions (`log₂` bits vs. `ln` nats), Lean formalization reality, and live `[[C#]]` verification pills.

## Epistemic Status Scale

Throughout this book, every mathematical claim carries one of four plain-English labels. Never confuse them:

| Badge | Meaning |
| --- | --- |
| **Derived & Checked** | Re-proved from scratch here or backed by an executable test in `checks/checks.mjs` (click any pill such as [[C1]] or [[C19]] to inspect the live code and output). |
| **Followed** | Argument checked step by step against the primary LaTeX source, with minor routine details left to the reader. |
| **Reported** | Deep result from `openai/math@25d68c071b48` (or a cited external preprint) summarized faithfully without full independent re-proof. |
| **Delegated / Unverified Wall** | Load-bearing step that either lives in an external preprint not in this snapshot (such as `EffectiveVojta` or `[Est]`) or sits behind one of the four audited gaps in the Proof Map & Labs view. |

:::reading Comparing with `perelmanai/atg` (v5, Dec 18, 2026)
An independent AI-generated 126-page textbook (`perelmanai/atg`) covers overlapping territory. It genuinely shines in its gentle introductory chapters (`Alice/Bob/Carol`, slice rank, and small masking examples), consistent `log₂` usage, and exercise hints. However, it treats Euclidean rigidity almost as a black box (omitting fermionic crossings, Schneider's theorem, and the CAT(0) tripod), compresses modular flats to half a page, drops the `1/√r` sharpening in the matrix adelic bound on p. 80, and does not audit Lean mismatches like `Spec.lean`'s phantom *"Theorem 6.4"* citation or downstream delegations. This book borrows that same commitment to accessible examples—while keeping every joint, failure mode, and unverified wall in plain sight.
:::

## Prerequisites & Outside Reading

You only need comfort with linear algebra (rank, singular values, determinant, tensor products), basic probability/convexity, and elementary modular arithmetic. Whenever a chapter touches a deeper background field—such as *asymptotic spectra of tensors* (Strassen; Christandl–Vrana–Zuiddam), *CAT(0) metric spaces* (Bridson–Haefliger), *convex mean width* (Schneider), or *height theory / adeles* (Bombieri–Gubler)—a compact **Outside Reading** box points you straight to the classical source without derailing the main thread.

Let's begin with the most basic question of all: how do you measure how much "connectedness" a tensor contains when naive cuts lie to you?
