# Chapter 7: Encoding, Explicitness & Adversarial Auditing

You now have the entire general toolkit of Part I: **prices** (Ch. 1), **forced Euclidean / CAT(0) geometry** (Ch. 2), **mean width** (Ch. 3), **two-error robustness** (Ch. 4), **covering + Laurent transfer** (Ch. 5), and **adelic local laws** (Ch. 6).

Before reading a single proof in Part II, pause and build a **working engineer's handbook**. Why? Because when you confront a new problem—or audit someone else's 120-page preprint—90% of the action happens in **three practical questions**:

1. *How do you encode a problem as a tensor layout so the width budget works in your favor?*
2. *How explicit is the resulting bound—effective, ineffective, or delegated to another paper?*
3. *What are the fastest adversarial checks to catch a subtle bug before trusting a single theorem?*

:::principle The 4-Question Encoding Checklist
Whenever an author says *"apply arithmetic tensor geometry to problem X,"* immediately ask these four questions in order:

1. **Where do the parties sit?** Draw the finite point set \(S \subset \mathbb{R}^2\). Remember Ch. 3: collinear relays and interior points are **free** (`W` doesn't increase!), while bumping a point slightly off a line by height \(\eta\) buys independence at tiny cost `O(η)`.
   - *Slice rank (CS 1):* Equilateral triangle \(\triangle_{ABC}\) of side `1` (`W = 3/2`).
   - *Leopoldt (CS 3):* Bent `(n+2)`-point path with apex at height \(\eta = U^{-20}\) above `[0, 1]`.
   - *abc (CS 4):* Flat trapezoid `A=(-1,0), L=(0,t), M=(ℓ,t), T=(ℓ+G,0)` so `W` stays almost `ℓ + G + 1`.

2. **What is the hidden target tensor \(\Delta\) vs. the cheap upper bound?** Every proof pits a **high-value shared label** (say a matrix product, a diagonal \(\Delta\), or a hidden-position selector `X_m`) against a **low-price covering** (little CW `U_d`, a sum of slice-rank-1 terms, or prime-tailored Witt probes). Check the *exact* exponent gap!
   - *Classic trap:* Checking cut ranks instead of `W(S)` (remember `U_d` in Ch. 1!).

3. **Which two error regimes are fighting each other, and what caps `b`?** Write down `Y = Z + G + E` explicitly. Name the divisibility parameter `q` (prime modulus or `2^q`), the denominator cap `b` (and check whether Laurent truncation `Lem 16.2` is invoked instead of naive expansion!), and the real/archimedean tolerance `ε` (or `α = log₂(1 + 3ε)`).
   - *If `b ≥ q`:* Stop reading—Chapter 4's impostor kills the bound!

4. **One prime or all places—and which log base?** Does the proof route through `ATG Thm 1.1/16.4` (`log₂` **bits**, one transfer prime `2`) or through `Adelic Thm A.1` (`ln` **nats**, product formula over all `v` with `+\lambda/2` at infinity)? *Watch out for unit drift:* `abc/main.tex` literally mixes `ln` and `2^α` in `eq. prices:loss`!
:::

## The Explicitness Ladder

Not every proof using ATG delivers the same kind of output. Here is how sharply the bounds degrade as you climb from pure algebra to effective Diophantine statements:

| Rung | Mechanism | Typical Quantitative Output | Example in Part II |
| --- | --- | --- | --- |
| **1 · Exact algebraic** | Direct tensor layout + `ATG §8` (`Lem 16.2` unused) | Polynomial lower bound (e.g., `d^{1/2 - 9t/2}/27`) | Slice rank (CS 1) |
| **2 · Single-cut / metric** | `CAT(0)` crossing + shared-label upper bound | Exact rational exponent (`9/4` vs `2`) | MM 9/4 tripod (CS 2) |
| **3 · Effective local / scale count** | `Adelic Thm A.1` + placewise choice (uniform in `[K:ℚ]`) | Explicit multi-exponential count (e.g., `exp(exp(exp(10^{12}/η)))` dyadic scales) | *abc* `Theorem D` (CS 4) |
| **4 · Ineffective polynomial / compactness** | `ATG Thm 1.1` + `Lem 16.2/16.3` + contradiction or Tychonoff | Ineffective constant or `2^{(log₂ H)^C}` | Leopoldt (CS 3), ERH (CS 5) |
| **5 · External bridge / delegated** | Preprint delegates core arithmetic bound to another manuscript | Exact theorem imported via `[Est]` / `EffectiveVojta` | *abc* `Thm A`, Schanuel & Odd Zeta (CS 6) |

:::axisswap Comparing `openai/math`'s Real Dependency Graph Against Folklore
Before reading the primary LaTeX files in `openai/math@25d68c071b48`, it would be natural to assume *every* Dec 2026 preprint directly calls `Adelic Thm A.1`. **That assumption is false!** Auditing the actual `.tex` citations reveals a crisp two-track architecture:

- **Direct callers of `ATG`:** `leopoldt/main.tex` invokes `ATG Thm 1.1` (planar) directly.
- **Direct callers of `Adelic Thm A.1`:** `abc/main.tex` (`prices:input`) and `erh/main.tex` (`[ACH] Thm A.1(1)–(3)` upgraded in ERH `Thm 4.2`).
- **Routed through an external bridge paper:** **Neither** `schanuel/main.tex` **nor** `oddzeta/main.tex` cites `Euclidean`, `ATG`, or `Adelic` directly! Both route *all* tensor/adelic machinery through an external preprint titled *Monodromy and algebraic relations among periods* (`[Est]` / `[Estimates]`). And `abc/main.tex` delegates its headline explicit bound **`Theorem A`** to `EffectiveVojta`!

Always check the **citation spine**, never the press release.
:::

:::exercise Break-This: Spot the Bug in Three Adversarial Diagnostics (`[[C28]]`)
Imagine a colleague hands you three short lemmas claiming to apply Part I. Identify the **exact hypothesis violated** and the **exact numerical failure** in each (all three are executable inside [[C28]]):

1. **Lemma X ("Manhattan Spectral Flats"):** *"The unit ball of `ℓ^∞` on `ℝ²` supports an exact dual crossing inequality `‖tf + ug‖_*² + ‖tf − ug‖_*² ≤ 2(t² + u²)`."*
2. **Lemma Y ("Quick Rounding"):** *"Given a product of `d` factors rounded to `s` binary digits, truncate directly at precision `b = 100` against congruence `q = 10` (`ε = 0`) and apply ATG Theorem 2.1 to get a strong rank bound on `I₆`."*
3. **Lemma Z ("Cleaner Adelic Comparison"):** *"In Adelic Theorem A.1, we can simplify the archimedean term by dropping the ugly `+(λ/2) ln q` shift and keeping `soft_{W(S)}` uniformly at all places, finite and infinite."*

:::hint
Use the dual norm of `ℓ^∞` (`ℓ¹`) with `f=(1,0), g=(0,1)` for X; plug `r=6, q=10, b=100, ε=0` into `ATG Thm 2.1` for Y; test `Δ_S(8)` with `λ = 2` for Z.
:::

:::solution
1. **Lemma X breaks at `8 > 4`:** The dual norm of `ℓ^∞` is `ℓ¹`. For `f=(1,0), g=(0,1), t=u=1`, `‖f+g‖₁² + ‖f−g‖₁² = 2² + 2² = 8`, exceeding `2(1+1) = 4`. Any norm other than `ℓ²` violates Chapter 2's crossing law!
2. **Lemma Y collapses to `0.545` (trivial `< 1`):** `6 · 10 / (10 + 100) = 60/110 ≈ 0.5455`. When `b ≥ q` (for instance `b = ds > q` from naive expanded rounding without Lemma 16.2!), the single-cut bound collapses below `1` (and for `I₂`, the rank-1 impostor slips right in).
3. **Lemma Z fails at `−2.079 < 0`:** On `Δ_S(8)` with `λ = 2`, finite norm entries are all `1` (`0` contribution), while `F_∞(Δ_S(8)) = √8` contributes `2 ln √8 = ln 8 ≈ 2.079` nats. Dropping `+λ/2` turns an exact equality `0 = 0` into the false inequality `−2.079 ≥ 0`!
:::
:::

:::limit Conceptual Limit: The Four Unverified Walls
Even after passing all 28 executable checks ([[C1]]–[[C28]]) in this book, four major load-bearing constructions inside `openai/math@25d68c071b48` remain **unverified** by both this repository and `perelmanai/atg`:

1. **Wall 1 · Expander & port-graph degree refresh (`Euclidean §11 & §13.4`):** Maintaining uniform Poincaré constant `γ` across iterative 6-party motif compressions (and infinite-dim Hilbert flats remain unformalized per `379.md:17`).
2. **Wall 2 · Modular spectral flats & diagonalisation (`ATG Part III, §§9–15, Thm 5.8`):** Repairing carry-boundary columns without blowing up denominators (bypassed in Lean via `Grid.lean`).
3. **Wall 3 · Adelic mixed-product gradient & compactness (`Adelic §§A7–A8`):** Joint law extraction across all places + Hodge comparison (`382.md:24` notes unformalized).
4. **Wall 4 · Simultaneous global law on `ℚ̄` (`Simultaneous §2, Thm 1.3`):** Closing uncountably many constraints across all real `λ > 0` and finite placements in `ℝ²` via Prokhorov compactness.
:::

:::source In `openai/math@25d68c071b48`
- **Executable adversarial suite:** [[C28]] checks all three broken lemmas above in `checks/checks.mjs`.
- **Lean reality audit:** See the **Proof Map & Audit** tab for line-cited notes on `Spec.lean:10` (*"Theorem 6.4"*), `Price.lean:69-80` (`TP L 0 0`), `379.md:17`, and `382.md:24`.
- **Ready for Part II?** Next we put every tool from Chapters 1–7 to work on six concrete proofs, starting small and honest (**Slice Rank** and **MM 9/4**) before opening the four headline December 2026 preprints.
:::
