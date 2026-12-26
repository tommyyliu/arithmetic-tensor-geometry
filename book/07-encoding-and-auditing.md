# Chapter 7: Encoding, Explicitness & Adversarial Auditing

You now hold the full general toolkit of Part I: **prices** (Ch. 1), **forced `ℓ²`/`CAT(0)` geometry** (Ch. 2), **mean width** (Ch. 3), **two-error robustness** (Ch. 4), **covering + Laurent transfer** (Ch. 5), and **adelic local laws** (Ch. 6).

Before entering Part II's six case studies, turn that theory into a **working engineer's handbook** organized around **four practical checks**:
1. How do you lay out a problem in `ℝ²` so the width budget works for you?
2. How explicit is the bound that comes out?
3. What is the real citation spine behind a preprint?
4. Which fast adversarial counterexamples catch broken lemmas in seconds?

:::principle The 4-Question Encoding Checklist
Whenever an author says *"apply arithmetic tensor geometry to problem X,"* ask these four questions in order:

1. **Where do the parties sit?** Draw \(S \subset \mathbb{R}^2\). Remember Ch. 3: collinear relays and interior points are **free** (`W` unchanged), while nudging a point off a line by height `η` buys independence for `O(η²)` extra width.
   - *Slice rank (CS 1):* Equilateral triangle (`W = 3/2`).
   - *Leopoldt (CS 3):* Bent `(n+2)`-point path (`η = U^{-20}` above `[0, 1]`).
   - *abc (CS 4):* Flat trapezoid `A=(−1,0), L=(0,t), M=(ℓ,t), T=(ℓ+G,0)`.

2. **What is the hidden target vs. the cheap upper bound?** Pit a **high-value shared label** against a **low-price cover**, and check the *exact* exponent gap (never trust bare cut ranks—remember `U_d` in Ch. 1!).

3. **Which two error regimes fight each other, and what caps `b`?** Identify `q`, denominator cap `b` (confirming `Lem 16.2` Laurent truncation instead of naive product rounding!), and real tolerance `ε`. If `b ≥ q`, stop reading—Ch. 4's `2×2` impostor destroys the bound!

4. **One prime or all places—and which log base?** `ATG Thm 1.1/16.4` uses **`log₂` (bits)** and one auxiliary prime `2`; `Adelic Thm A.1` uses **`ln` (nats)** across all places with `+(λ/2)` at infinity. (*Watch for unit drift:* `abc/main.tex` mixes `ln` and `2^α` in `eq. prices:loss`!)
:::

## The Explicitness Ladder

| Rung | Mechanism | Typical Quantitative Output | Example in Part II |
| --- | --- | --- | --- |
| **1 · Exact algebraic** | Direct tensor layout + `ATG §8` (`Lem 16.2` unused) | Polynomial lower bound (e.g. `d^{1/2 − 9t/2}/27`) | Slice rank (CS 1) |
| **2 · Single-cut / metric** | `CAT(0)` crossing + shared-label upper bound | Exact rational exponent (`9/4` vs. `2`) | MM 9/4 tripod (CS 2) |
| **3 · Effective local / scale count** | `Adelic Thm A.1` + placewise choice (uniform in `[K:ℚ]`) | Explicit multi-exponential count (`exp(exp(exp(10^{12}/η)))`) | *abc* `Theorem D` (CS 4) |
| **4 · Ineffective polynomial / compactness** | `ATG Thm 1.1` + `Lem 16.2/16.3` + contradiction/Tychonoff | Ineffective constant or `2^{(log₂ H)^C}` | Leopoldt (CS 3), ERH (CS 5) |
| **5 · External bridge / delegated** | Preprint delegates core arithmetic bound externally | Imported theorem via `[Est]` / `EffectiveVojta` | *abc* `Thm A`, Schanuel & Odd Zeta (CS 6) |

:::axisswap Comparing `openai/math`'s Real Citation Spine Against Folklore
Auditing the actual `.tex` citations reveals a crisp three-track architecture:
- **Direct callers of `ATG`:** `leopoldt/main.tex` invokes `ATG Thm 1.1` (planar) directly.
- **Direct callers of `Adelic Thm A.1`:** `abc/main.tex` (`prices:input`) and `erh/main.tex` (`[ACH] Thm A.1(1)–(3)`, upgraded via `ERH Thm 4.2`).
- **Routed through an external bridge paper:** **Neither** `schanuel/main.tex` **nor** `oddzeta/main.tex` cites `Euclidean`, `ATG`, or `Adelic` directly! Both route *all* tensor/adelic machinery through *Monodromy and algebraic relations among periods* (`[Est]` / `[Estimates]`). And `abc/main.tex` delegates headline **`Theorem A`** to `EffectiveVojta`!
:::

## Exercises

:::exercise Exercise 7.1 · Instructive: Fill Out the 4-Question Card for Matrix Multiplication!
Before opening CS 2, apply the 4-Question Encoding Checklist to the ordinary `n × n` matrix multiplication tensor `T_n = ∑_{i,j,k=1}^n e_{ij} ⊗ e_{jk} ⊗ e_{ki}` over `ℂ` (assuming a rank-`r` decomposition `T_n ≤ Δ_{ABC}(r)`):
1. Placement: equilateral triangle of side `1` in `ℝ²`.
2. Compute `P(T_n)` (three wires) and `P(Δ_{ABC}(r))` (one 3-way shared label).
3. Error regime and log base?
4. What lower bound on `r` (hence on `ω`) do you get—and why does `ℝ²` hit a wall at `2`?

:::hint
Each index `i`, `j`, `k` connects exactly **two** vertices, so `T_n = E_{AB}(n) ⊗ E_{BC}(n) ⊗ E_{CA}(n)`.
:::

:::solution
1. Side lengths `1, 1, 1` → `W(△) = 3/2`.
2. `P(T_n) = (1 + 1 + 1) log₂ n = 3 log₂ n`; `P(Δ_{ABC}(r)) = (3/2) log₂ r`.
3. Exact algebraic (`G = E = 0`, `b = 0`), `log₂` bits.
4. Monotonicity gives `3 log₂ n ≤ (3/2) log₂ r` → `log₂ r ≥ 2 log₂ n` → `r ≥ n²` (`ω ≥ 2`)! Because *every* Euclidean triangle has `perim / W = 2`, no flat configuration in `ℝ²` can beat `2`—setting up Case Study 2's CAT(0) tripod!
:::
:::

:::exercise Exercise 7.2 · Break-This: Spot the Bug in Three Adversarial Diagnostics (`[[C28]]`)
Identify the **exact hypothesis violated** and **exact numerical failure** in each (all three run inside [[C28]]):

1. **Lemma X ("Chebyshev Spectral Flats"):** *"The unit ball of `ℓ^∞` on `ℝ²` supports the dual crossing inequality `‖tf + ug‖_*² + ‖tf − ug‖_*² ≤ 2(t² + u²)`."*
2. **Lemma Y ("Quick Rounding"):** *"Given a product of `d` factors rounded to `s` binary digits, truncate directly at precision `b = 100` against congruence `q = 10` (`ε = 0`) and apply ATG Theorem 2.1 to lower-bound `rank(Z)` on `I₆`."*
3. **Lemma Z ("Cleaner Adelic Comparison"):** *"In Adelic Theorem A.1, drop `+(λ/2) ln q` at infinity and keep `soft_{W(S)}` uniformly at all places."*

:::hint
Dual norm of `ℓ^∞` is `ℓ¹`; plug `r=6, q=10, b=100, ε=0` into `ATG Thm 2.1`; test `Δ_S(8)` at `λ = 2`.
:::

:::solution
1. **Lemma X breaks at `8 > 4`:** The dual norm of `ℓ^∞` is `ℓ¹`. For `f=(1,0), g=(0,1), t=u=1`, `‖f+g‖₁² + ‖f−g‖₁² = 2² + 2² = 8 > 4`.
2. **Lemma Y collapses to `0.545`:** `6 · 10 / (10 + 100) = 60/110 ≈ 0.5455`, which fails to force even **`R ≥ 2`** (its ceiling is just `1`—no better than ruling out `Z = 0`!). When `b ≥ q` (e.g., `b = ds` from naive rounding without `Lem 16.2`), the bound loses all nontrivial rank power.
3. **Lemma Z fails at `−2.079 < 0`:** On `Δ_S(8)` with `λ = 2`, finite terms give `0`, while `F_∞(Δ_S(8)) = √8` contributes `−2 ln √8 = −ln 8 ≈ −2.079` nats `< 0`!
:::
:::

:::exercise Exercise 7.3 · Creative: Design an Audit Protocol for a *Brand-New* Preprint
Suppose tomorrow a new 90-page preprint appears titled *"Twin Primes via Arithmetic Tensor Geometry."* Write a 4-point **first-30-minutes triage protocol** using Part I to distinguish a genuinely self-contained argument from a glossy wrapper or fragile parameter mismatch—before reading page 10!

:::hint
Check (1) citation spine, (2) log bases & constants, (3) `b` vs. `q` / rounding step, and (4) smallest non-trivial toy (`d = 2` or `3`)!
:::

:::solution
1. **Citation spine:** `grep` for `Thm 1.1`, `Thm 8.1`, `Thm 16.4`, `Thm 16.5`, `Thm A.1`, or external `[Est]`-style bridges. Which of the **4 Unverified Walls** (or external papers) does it actually inherit?
2. **Units & constants:** Check whether it uses `log₂` (bits) or `ln` (nats)—and verify mixed formulas (`ln` next to `2^α`!), plus whether `W(S)` uses `/2` (Cauchy here) or `/π` (standard convex geometry).
3. **Precision / impostor test:** Find where parameters are rounded (`Lem 16.2`?) or where `b` meets `q`. Does naive rounding sneak in, or is `b/q → 0` explicitly proved?
4. **Minimal toy check:** Shrink every parameter to `d = 2`, `q = 2`, `m = 1` and verify the core algebraic identity (masking rank, crossing, telescoping split, or `λ/2` term) directly by hand or in 10 lines of code—if a single `2×2` example breaks, stop reading!
:::
:::

:::limit Conceptual Limit: The Four Unverified Walls
Even after passing all 28 executable checks ([[C1]]–[[C28]]), four major constructions in `openai/math@25d68c071b48` remain **unverified** by both this repository and `perelmanai/atg`:
1. **Wall 1 · Expander & port-graph degree refresh (`Euclidean §11 & §13.4`)** (Hilbert flats unformalized per `379.md:17`).
2. **Wall 2 · Modular spectral flats & diagonalisation (`ATG Part III, §§9–15, Thm 5.8`)** (bypassed in Lean via `Grid.lean`).
3. **Wall 3 · Adelic mixed-product gradient & compactness (`Adelic §§A7–A8`)** (unformalized per `382.md:24`).
4. **Wall 4 · Simultaneous global law on `ℚ̄` (`Simultaneous §2, Thm 1.3`)** (Prokhorov closure over real `λ > 0`).
:::

:::source In `openai/math@25d68c071b48`
- **Adversarial suite:** [[C28]] executes all three broken lemmas above in `checks/checks.mjs`.
- **Lean reality audit:** See the **Proof Map** tab for `Spec.lean:10` (*"Theorem 6.4"*), `Price.lean:69-80` (`TP L 0 0`), `379.md:17`, and `382.md:24`.
:::
