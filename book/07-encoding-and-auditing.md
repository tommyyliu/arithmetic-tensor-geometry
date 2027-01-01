# Chapter 7: Encoding, Explicitness & Adversarial Auditing

You now hold the full toolkit of Part I: **rank-like dual prices `F ∈ Spec(S)` and `soft_α`** (Ch. 1), **forced `ℓ²`/`CAT(0)` geometry** (Ch. 2), **mean width `W(S)`** (Ch. 3), **two-error robustness** (Ch. 4), **covering + Laurent transfer** (Ch. 5), and **adelic local laws** (Ch. 6).

Before entering Part II's eight case studies, turn that theory into a **working engineer's handbook** organized around **four practical checks**, a **Rosetta Stone**, and a **cross-lineage audit** separating universal concepts from implementation details:
1. How do you lay out a problem in `ℝ²` so the width budget works for you?
2. How explicit is the bound that comes out?
3. What is the real citation spine behind a preprint?
4. Which fast adversarial counterexamples catch broken lemmas in seconds?

:::principle The 4-Question Encoding Checklist
Whenever an author says *"apply arithmetic tensor geometry to problem X,"* ask these four questions in order:

1. **Where do the parties sit?** Draw \(S \subset \mathbb{R}^2\). Collinear relays and interior points are **free** (`W` unchanged), while nudging a point off a line by small height buys independence for quadratic extra width.
   - *Slice rank (CS 1):* Equilateral triangle (`W = 3/2`).
   - *Leopoldt (CS 3):* Bent `(n+2)`-point path (`η = U^{-20}` above `[0, 1]`).
   - *abc (CS 4):* Flat trapezoid `A=(−1,0), L=(0,t), M=(ℓ,t), T=(ℓ+G,0)` (height `t` is tiny).

2. **What is the hidden target vs. the cheap upper bound?** Pit a high-value shared label against a low-price cover, and check the *exact* exponent gap (never trust bare cut ranks—remember `U_d` in Ch. 1!).

3. **Which two error regimes fight each other, and what caps `b`?** Identify `q`, denominator cap `b` (confirming `Lem 16.2` Laurent truncation on **consecutive odd nodes** instead of naive product rounding!), and real tolerance `ε`. Under `ATG Thm 2.1`, `b = q` already halves the rank lower bound (`n/2`), and **`b ≥ (n − 1)q`** destroys all nontrivial rank power (leaving only `⌈bound⌉ = 1`)!

4. **One prime or all places—and which log base?** `ATG Thm 1.1/16.4` uses **`log₂` (bits)** and auxiliary trace prime `2` (distinct from any `p`-adic congruence prime `p`!); `Adelic Thm A.1` uses **`ln` (nats)** across all places with `+(λ/2)` at infinity. *(Always check the base before copying constants!)*
:::

## Notation & Source Rosetta Stone (Part I → Part II)

Because `openai/math` spans unrefereed preprints written at different times, the **same letter** often changes meaning between chapters. Keep this decoder open when reading Part II:

| Symbol | Meaning in Part I | Collisions / Renames in Part II Preprints |
| --- | --- | --- |
| **`Δ`** | `Δ_S(d)` = shared-label tensor *(spectrum is **`Spec(S)`** in Ch. 1–3!)* | `openai/math`: `Δ_S` (spectrum); `atg`: `Δ(S)` = `Δ_tot` (width scale); `abc`: `Δ` (Witt increment); `erh`: `Δ ≈ 0.027128` (integral constant) |
| **`α`** | Ch. 1: log-price scale (`= W(S)` in Ch. 3) | `atg Thm 8.1` / CS 1: `log₂(1+3ε)`; `mm94` (CS 2): rectangular exponent `α_F`; `abc` (CS 4): `σ/(2(σ+20))` |
| **`θ`** | Ch. 4: surviving clean signal `1 − α − β` | `abc` `prices:input` (CS 4): free adelic multiplier (plays Ch. 6's **`λ`**!) |
| **`E` / `L`** | Ch. 1–3: wire `E_{st}(d)`; Ch. 4 `Thm 2.1` & Ch. 5: real error `E` | `atg Thm 8.1` / CS 1: real error **`L`**; Ch. 5: lattice **`L`**; CS 6: multiplicity **`L`** (`n = Ld`); Ch. 2: pole order **`L`** |
| **`d` / `D`** | Ch. 1–3: axis dim `d`; Ch. 5: degree `d_K`, local `d_v` | Ch. 4: base `D_0 ≥ 2`; CS 2: tripod rate `D`; CS 5: prime-excess `d` (`d_p` = Dwork density); CS 6: degree `d` & MZV dim `d_w` |
| **`log`** | Ch. 1–5: **`log₂` (bits)** | Ch. 6, `adelic`, `simultaneous`, `abc` (CS 4), `erh` (CS 5): **`ln` (nats)** (`1 bit = ln 2 nats`) |
| **`W(S)`** | Scaled mean width (`½ perim(conv S)` in `ℝ²`) | Classical convex geometry uses `w_std = perim/π = (2/π) W(S)` in `ℝ²` (`κ_n` factor in `ℝⁿ`) |

## Cross-Lineage Audit: Core Concepts vs. Implementation Details (`openai/math` vs. `constantterm/gln`)

Testing our Part I abstractions against an **independent lineage**—the 18.2M-line Lean 4 repository **`constantterm/gln`** (Dec 29, 2026, Anthropic lineage), which contains **two disjoint synthetic RH cones** (`gln-A` and `gln-B`, sharing `0` `.lean` files per `massr.net`)—shows cleanly which parts of this book are **universal concepts** and which are **replaceable implementation details**:

| Core Concept (Invariant!) | `openai/math` (Ch. 1–6) | `constantterm/gln-A` (551 files*) | `constantterm/gln-B` (649 files*) |
| --- | --- | --- | --- |
| **1. Non-planarity seed** *(planar/tree nets can't simulate a 4-way crossing)* | Graded `⋀ℤ^{≥0}` + `C_{IJ}` determinant blocks (Ch. 2, [[C20]]) | `+1/4 (mod 1)` circuit diagonalization ⇒ **Buneman 4-point violation** ([[C30]]) | Tile-compression diagonalization ⇒ **`crossing(2^k) ∉ nearSpan_ℚ`** ([[C30]]) |
| **2. Spectral pricing** *(dual functional ⇒ metric + diagonal rate)* | `F ∈ Spec(S)`, `α log₂ F`, `W(S)` (Ch. 1, 3) | `AddChar` on `(tensor, log-cost)` + single `F.ghzRate` (Ch. 1) | Charged-bit Arakelov `World` + faithful Lipschitz codes* |
| **3. Curved geometry & product formula** *(no flat `ℓ^∞` collapse)* | `ℓ²` / `CAT(0)` + `Adelic Thm A.1` `+(λ/2)` (Ch. 2, 6) | `IsMinimal` tensor-power trick (`Liouville.lean`) + `defect_𝔭` Hadamard formula | Ultrametric bubbles + Lie quotient flow `Z` + rescaled `Curve L Z` |
| **4. Synthetic Arakelov height / local laws** | Random `P_v` laws + `soft_W` (Ch. 6) | **`lipschitzHeight(Λ, T, x)`** inf-convolution via Busemann `β_𝔭` ([[C30]]) | `Curve.excess_sections_le_modulus` + quadratic kernel height `+450 C₀² h²`* |
| **5. `√x` prime saving (no `𝔽₁` scheme)** | `ERH` masking + Dwork / `SAC` (CS 5, 7) | Galois-lifted `V = U + Q^r W` digit exchange canceling `r log Q`* | Two-profile periodic-orbit Bézout at `h = e^{−pos(z)/2}` + Chebyshev* |
| **6. Analytic target & Lean status** | `lean/docs/379–387` partial scopes + 4 Walls | Mathlib `NumberField.riemannHypothesis` (`dedekindZeta`) + effective *abc* | Mathlib `_root_.RiemannHypothesis` + Hecke/Idelic RH |

*\*Verification scope honesty:* Lean theorems cited in Chapters 1, 2, 6, and this table (`PlaneNet.hasNonTreeFunctional`, `Tensor.HasNonTreeFunctional`, `DiagonalArgument.lean`, `Uncrossing/Tree.lean`, `PatchLemma.lean`, `Geodesic/Liouville.lean`, `NormedPlane/Minimal.lean`, `Gaussian/Main.lean`, `ProductFormula/LocalDegree.lean`, `Lift/Height/Lipschitz.lean`, `Zeta/RiemannHypothesis/Main.lean`, `Foundations/PlanarCrossing/Defs.lean`, `Foundations/RiemannHypothesisAndCodes.lean`, `Foundations/Graphs/Main.lean`) were **read directly** via GitHub API (*Followed*); file counts, `0` shared `.lean` files, `+450 C₀² h²`, digit-exchange details, and Andrew Sutherland's independent MIT verification status (strictly standard axioms `{propext, Classical.choice, Quot.sound}`) are **Reported** via `massr.net/maths/two-synthetic-rh/` and `mrubinst/langlands_gln/`. We did **not** clone all 18.2M lines or re-run the Lean kernel locally.

## The Explicitness Ladder

| Rung | Mechanism | Typical Quantitative Output | Example in Part II |
| --- | --- | --- | --- |
| **1 · Exact algebraic** | Direct tensor layout + `ATG §8` (`Lem 16.2` unused) | Polynomial lower bound (`d^{1/2 − 9t/2}/27`) | Slice rank (CS 1) |
| **2 · Pure metric / CAT(0)** | Non-Euclidean `CAT(0)` spectral ratio (`G = E = 0`) | Exact rational exponent (`9/4` vs. `2`) | MM 9/4 tripod (CS 2) |
| **3 · Effective local / scale count** | `Adelic Thm A.1` + placewise choice (uniform in `[K:ℚ]`) | Explicit multi-exponential count (`exp(exp(exp(10^{12}/η)))`) | *abc* `Theorem D` (CS 4) |
| **4 · Ineffective / pure contradiction** | `ATG Thm 1.1` + `Lem 16.2/16.3`, or `Adelic` + Tychonoff contradiction | Ineffective `2^{(log₂ H)^C}` measure or `0 ≥ c_0 A − o(A)` contradiction | Leopoldt (CS 3), ERH (CS 5) |
| **5 · External bridge / delegated** | Preprint delegates core arithmetic bound externally | Imported theorem via `[Est]` / `EffectiveVojta` | *abc* `Thm A`, Schanuel & Odd Zeta (CS 6) |
| **6 · Stacked cohomology layer** | `ATG` + `Simultaneous` feed synthetic arithmetic cohomology (`SAC I–IV`) | Exact rank & leading-term formulas (BSD, `Sha`, Sato–Tate) | Families 385–387 (CS 7) |

:::axisswap Comparing `openai/math`'s Real Citation Spine Against Folklore
Auditing the actual `.tex` citations reveals a multi-track architecture:
- **Direct callers of `ATG`:** `leopoldt/main.tex` invokes `ATG Thm 1.1` (planar) directly.
- **Direct callers of `Adelic Thm A.1` / `Simultaneous`:** `abc/main.tex` (`prices:input`), `erh/main.tex` (`[ACH] Thm A.1(1)–(3)`), **Family 386** (`BSD19`, `erh19`, `sha19`), and **Family 387** (`SAC I:9570`, `Strong BSD:884`).
- **Routed through an intermediate paper:** **Neither** `schanuel/main.tex` **nor** `oddzeta/main.tex` cites `Euclidean`, `ATG`, or `Adelic` directly (both route through `[Est]`/`[Estimates]`). Similarly, `abc` delegates `Theorem A` to `EffectiveVojta`, and `Beal` (Family 385) routes through `Absolute Spectral Height` + `EMW`!
:::

## Exercises

:::exercise Exercise 7.1 · Instructive: Fill Out the 4-Question Card for Matrix Multiplication!
Apply the 4-Question Checklist to `n × n` matrix multiplication `T_n = ∑_{i,j,k=1}^n e_{ij} ⊗ e_{jk} ⊗ e_{ki}` over `ℂ` (assuming `T_n ⪯ Δ_{ABC}(r)`):
1. Placement: equilateral triangle of side `1` (`dist = 1`) in `ℝ²`.
2. Compute `P(T_n)` (three wires) and `P(Δ_{ABC}(r))` (one shared label).
3. Error regime and log base?
4. Lower bound on `r` (hence `ω`)—and why does `ℝ²` hit a wall at `2`?

:::hint
Each index `i, j, k` connects exactly two vertices: `T_n = E_{AB}(n) ⊗ E_{BC}(n) ⊗ E_{CA}(n)`.
:::

:::solution
1. Side lengths `1, 1, 1` → `W(△) = 3/2`.
2. `P(T_n) = 3 log₂ n`; `P(Δ_{ABC}(r)) = (3/2) log₂ r`.
3. Exact algebraic (`G = E = 0`, `b = 0`), `log₂` bits.
4. `3 log₂ n ≤ (3/2) log₂ r` ⇒ `r ≥ n²` (`ω ≥ 2`)! Because every Euclidean triangle satisfies `perim / W = 2`, flat `ℝ²` cannot prove `ω > 2`—setting up Case Study 2!
:::
:::

:::exercise Exercise 7.2 · Break-This: Spot the Bug in Three Adversarial Diagnostics (`[[C28]]`)
Identify the **exact hypothesis violated** and **exact numerical failure** in each (executed inside [[C28]]):

1. **Lemma X ("Chebyshev Spectral Flats"):** *"The unit ball of `ℓ^∞` on `ℝ²` obeys `‖tf + ug‖_*² + ‖tf − ug‖_*² ≤ 2(t² + u²)` for all unit dual vectors `‖f‖_* = ‖g‖_* = 1`."*
2. **Lemma Y ("Quick Rounding"):** *"Given a product of `d = 10` factors each rounded to `s = 10` binary digits (`b = ds = 100`), truncate directly against congruence `q = 10` (`ε = 0`) and apply `ATG Thm 2.1` to lower-bound `rank(Z)` on `I₆`."*
3. **Lemma Z ("Cleaner Adelic Comparison"):** *"In `Adelic Thm A.1`, drop `+(λ/2) ln q` at infinity and keep `soft_{W(S)}` uniformly at all places."*

:::hint
Dual norm of `ℓ^∞` is `ℓ¹`; plug `n = 6, q = 10, b = 100, ε = 0` into `ATG Thm 2.1`; test `Δ_S(8)` at `λ = 2`, `W(S) → 0`.
:::

:::solution
1. **Lemma X breaks at `8 > 4`:** With `f=(1,0), g=(0,1)` (`‖·‖₁ = 1`), `t = u = 1`: `‖f+g‖₁² + ‖f−g‖₁² = 2² + 2² = 8 > 4`.
2. **Lemma Y collapses to `0.545`:** `6 · 10 / (10 + 100) = 60/110 ≈ 0.5455`, since `b = 100 > (n−1)q = 50`—failing to force even **`R ≥ 2`**!
3. **Lemma Z fails at `−2.079 < 0`:** On `Δ_S(8)` with `λ = 2` as `W(S) → 0`, the norm-`1` contraction to scalar `√8` demands `P_∞(Δ_S(8)) ≥ 2 ln √8 = ln 8 ≈ 2.079`, whereas `soft_W` gives `0`—short by **`−2.079` nats `< 0`**!
:::
:::

:::exercise Exercise 7.3 · Creative: Design a 30-Minute Triage Protocol for a Brand-New Preprint
Suppose tomorrow a 90-page preprint appears titled *"Twin Primes via Arithmetic Tensor Geometry."* Write a 4-point first-pass triage protocol using Part I before reading past page 10!

:::hint
Check (1) citation spine, (2) log bases & `W` conventions, (3) `b` vs. `q` / rounding step, and (4) smallest toy (`d = 2, q = 2`).
:::

:::solution
1. **Citation spine:** `grep` for `Thm 1.1`, `Thm 8.1`, `Thm 16.4/16.5`, `Thm A.1`, or external `[Est]`-style bridges. Which of the **4 Unverified Walls** does it inherit?
2. **Units & constants:** Check `log₂` vs. `ln`, `soft_α` temperature `α = W(S)`, and whether `W(S)` uses `/2` (Cauchy here) or `/π` (standard convex geometry).
3. **Precision / impostor test:** Check where parameters are rounded (`Lem 16.2` on consecutive odd nodes?) and verify `b / q → 0` explicitly.
4. **Minimal toy check:** Shrink to `d = 2, q = 2, m = 1` and verify the core algebraic identity (rank/support, crossing, telescoping split, `λ/2` term) directly by hand or in 10 lines of code!
:::
:::

:::limit Conceptual Limit: The Four Unverified Walls
Even after passing all 31 executable checks ([[C1]]–[[C31]]), four major constructions in `openai/math` remain **unverified** by both this repository and `perelmanai/atg`:
1. **Wall 1 · Expander & port-graph degree refresh (`Euclidean §11 & §13.4`)** (Hilbert flats unformalized per `lean/docs/379.md:17`).
2. **Wall 2 · Modular spectral flats & diagonalisation (`ATG Part III, §§9–15, Thm 5.8`)** (bypassed in Lean via `Grid.lean`).
3. **Wall 3 · Adelic mixed-product gradient & compactness (`Adelic §§A7–A8`)** (unformalized per `lean/docs/382.md:24`).
4. **Wall 4 · Simultaneous global law on `ℚ̄` (`Simultaneous §2, Thm 1.3`)** (Prokhorov closure over real `λ > 0`).
:::

:::source In `openai/math@25d68c071b48`
- **Adversarial suite:** [[C28]] executes all three broken lemmas above in `checks/checks.mjs`.
- **Lean reality audit:** See the **Proof Map** tab for `Spec.lean:10` (*"Theorem 6.4"*), `Price.lean:69-80` (`TP L 0 0`), `379.md:17`, and `382.md:24`.
:::
