# Case Study 3: Leopoldt's Conjecture & Gross–Kuz'min (`leopoldt`, Dec 8)

Now enter the December 2026 number-theory preprints! Start with **`leopoldt/main.tex`** (Dec 8, 2026), because it is the **cleanest direct caller of Part I's single-prime transfer engine (`ATG Thm 1.1`, `Lem 16.2`, `Lem 16.3`)**—it does not even invoke Chapter 6's adelic comparison!

:::principle Problem & Symbol Decoder (`leopoldt/main.tex`)
- **What is Leopoldt's conjecture?** For a number field `F` of signature `(r_1, r_2)` and prime `p`, the map `𝒪_F^× ⊗ ℚ_p → ∏_{v|p} F_v` sending `u ↦ (log_p u)_{v|p}` is injective (rank `r_1 + r_2 − 1`). More generally, `leopoldt/main.tex:205–214` targets the **weak `p`-adic Schanuel conjecture**: if `L_i = log_p ι_p(α_i)` (`α_i ∈ ℚ̄^×`) are `ℚ`-linearly independent, they are algebraically independent over `ι_p(ℚ̄)`!
- **Key symbols decoded:**
  - `A_0(L)`: a nonzero polynomial with integer/algebraic coefficients evaluated at the `p`-adic logarithms `L = (L_1, …, L_s)`.
  - `H`: height bound on the polynomial `A_0` (headline ineffective measure: **`−log₂|A_0(L)|_p ≤ 2^{(log₂ H)^C}`**).
  - `U`: the main large scaling parameter inside the bent-path construction (apex height `η = U^{-20}`, excess `γ ~ U^{-40}`).
  - `D_{x,y,z}(d)`: a 3-party shared-label tensor (`Δ`) placed on points `{x, y, z}` of size `d`; `d_0` is the size of the endpoint wire `D_{x_0, x_{n+1}}(d_0)`.
  - *(Hazard: `leopoldt` overloads `t, S, s, m, q, H` across sections.)*
:::

## The Ch. 7 Encoding Card

| Axis | Answer for Leopoldt (`leopoldt/main.tex`) |
| --- | --- |
| **Placement** | Planar `(n + 2)`-point **bent path**: `x_0 = (0,0)`, `x_{n+1} = (1,0)`, intermediate apexes at height `η = U^{-20}` above `[0, 1]`, giving `Δ(S) = 1 + γ` (`γ ~ U^{-40}`). |
| **Target vs. Cover** | \(T_{\mathrm{id}} = \bigl(\bigotimes_{j=1}^n D_{x_0, x_j, x_{n+1}}(2)\bigr) \otimes D_{x_0, x_{n+1}}(d_0)\) vs. factored matrix-product stations along the path. |
| **Error regime** | Two-error rounding via **`Lem 16.2`** (`2ds+1` Lagrange nodes) + **`Lem 16.3`** (Banaszczyk covering). |
| **Transfer / Log base** | **Direct caller of `ATG Thm 1.1` (planar)**; **`log₂` (bits)**. |

:::toy Anchor: Why Rounding a Rank-1 Matrix Destroys Everything (`l.2897–2903`)
Right before its rounding section, `leopoldt/main.tex` puts a devastating `2 × 2` warning. Take the rank-1 integer matrix
\[
M \;=\; \begin{pmatrix}25 & 35 \\ 35 & 49\end{pmatrix} \;=\; \begin{pmatrix}5 \\ 7\end{pmatrix}\begin{pmatrix}5 & 7\end{pmatrix}, \qquad \det M = 0.
\]
Divide every entry by `2^5 = 32` and take the integer floor:
\[
\left\lfloor \frac{1}{32}\begin{pmatrix}25 & 35 \\ 35 & 49\end{pmatrix}\right\rfloor
\;=\; \begin{pmatrix}0 & 1 \\ 1 & 1\end{pmatrix}, \qquad \det = -1!
\]
Entrywise rounding instantly turned a **rank-1** matrix into a **unimodular full-rank** matrix (checked in [[C24]]!). That is why `leopoldt` **never** rounds the expanded matrix product—it rounds the **parameters** of each station matrix, keeps the product factored, replaces `2^j` by `x^j`, and applies **Ch. 5 Gear 3 (`ATG Lem 16.2`)**!
:::

:::principle Two Signature Geometric-Algebraic Tricks Inside `leopoldt`

**1 · The Nearly-Collinear Bent Path (`η = U^{-20}`, `Δ(S) = 1 + γ`):**
Put endpoints at `x_0 = (0, 0)` and `x_{n+1} = (1, 0)`. Remember Ch. 3: placing intermediate points *exactly on* `[0, 1]` adds `0` width—*except* if all points are strictly collinear, the planar triangle collapses to a `1D` line where `x_j` cannot carry a strictly `3`-party non-collinear channel separate from the direct endpoint wire `x_0 → x_{n+1}`!
Bumping the apex to height `η = U^{-20}` breaks collinearity while Pythagoras guarantees the bent path length grows by only `2(√(¼ + η²) − ½) ≈ 2η² = O(U^{-40})`—so the width excess is a negligible **`γ ~ U^{-40}`**!

**2 · Strassen Slope-Intercept Routing (`leopoldt/main.tex:2471`):**
Inside a chain of matrix-product stations `A_{j,z}(x)` tracking a state `y` (moving from `y` to `y'` across station `j`), you want to force transitions with shift **`y' − y = s`** while keeping the matrix-product price independent of `s`.
Conjugate station `j` by the diagonal matrix `D_j = diag(x^{-2sy + js²})`, using the telescoping identity (verified in [[C24]]!):
\[
(y' - y - s)^2 \;=\; (y' - y)^2 \;+\; (-2sy' + js^2) \;-\; (-2sy + (j-1)s^2).
\]
- The `s`-dependent terms **cancel identically** between consecutive stations (`D_j D_j^{-1} = I`)!
- Every main transition keeps weight **`x^{(y' - y)^2}`**—completely independent of `s`!
- Finally, **Bini specialization (`x → 0`)** kills every transition with nonzero exponent `(y' − y)² > 0`, selecting only the diagonal `(1, 1)` term out of the three exponent pairs `{(2, 0), (1, 1), (0, 2)}` (representing the `(deg_a, deg_b)` split of a degree-`2` quadratic step — checked in [[C24]]!).
:::

:::axisswap Single Prime (`Leopoldt`) vs. All Places (`abc`)
Leopoldt's conjecture asks whether a **single** `p`-adic regulator vanishes—so one prime `p` gives the congruence, and archimedean height controls the algebraic integers. That is why `ATG Thm 1.1` + `Lem 16.2/16.3` suffice without `Adelic Thm A.1`! In *abc* (CS 4), the radical spreads across arbitrarily many primes, forcing the switch to `Adelic` (`ln` nats).
:::

## Exercises

:::exercise Exercise 3.1 (CS 3) · Instructive: Verify the 3-Station Telescoping Identity by Hand!
Take states `y_0 = 3, y_1 = 5, y_2 = 2, y_3 = 7` and slope shift `s = 4`.
1. Compute `∑_{j=1}^3 (y_j − y_{j-1} − s)²` directly.
2. Compute `∑_{j=1}^3 (y_j − y_{j-1})²` plus the **boundary-only** residual `(−2sy_3 + 3s²) − (−2sy_0 + 0)`.
3. Verify they match—and explain why intermediate `D_1, D_2` need **not** be valid local tensor restrictions!

:::hint
The shifted steps `y_j − y_{j-1} − s` are `−2, −7, 1`; the unshifted steps are `2, −3, 5`.
:::

:::solution
1. `(−2)² + (−7)² + 1² = 4 + 49 + 1 = 54`.
2. `2² + (−3)² + 5² = 4 + 9 + 25 = 38`. Boundary term: `(−8·7 + 3·16) − (−8·3) = −8 + 24 = 16`. Total: **`38 + 16 = 54`** ([[C24]]!).
3. `D_j` sits *strictly inside* the internal matrix product `(A_j D_{j-1})(D_{j-1}^{-1} A_{j-1})`, so it cancels algebraically before any outer tensor price is evaluated!
:::
:::

:::exercise Exercise 3.2 (CS 3) · Break-This: Check Pythagoras for the Bent Path & Floor Another Rank-1 Matrix!
1. Put `x_0 = (0, 0)`, `x_1 = (½, η)`, `x_2 = (1, 0)`. Compute the exact excess `γ = d(x_0, x_1) + d(x_1, x_2) − 1` for `η = 1/10`, and check why it matches `2η²` as `η → 0`.
2. Find a **different** `2 × 2` rank-1 matrix `M = u vᵀ` (not `[[25,35],[35,49]]`) whose entrywise floor `⌊M / 16⌋` jumps to **nonzero determinant**!

:::hint
For part 1, `√(¼ + η²) = ½ √(1 + 4η²) ≈ ½(1 + 2η²)`. For part 2, pick `u = v = [3, 5]ᵀ` (`[[9,15],[15,25]]`)!
:::

:::solution
1. `γ = √(1 + 4η²) − 1`. At `η = 0.1`: `√1.04 − 1 ≈ 0.01980 ≈ 2(0.01) = 0.02`! That is why `η = U^{-20}` produces only `γ ~ 2 U^{-40}`!
2. Take `M = [[25, 30], [30, 36]] = [5, 6]ᵀ [5, 6]` (`det = 900 − 900 = 0`, rank `1`). Divide by `16` and floor: `⌊M/16⌋ = [[1, 1], [1, 2]]`, **`det = 2 − 1 = +1`**! Entrywise rounding breaks rank even at denominator `16`.
:::
:::

:::exercise Exercise 3.3 (CS 3) · Creative: Why `(y' − y)²` Instead of `|y' − y|`?
Strassen's telescoping identity uses the **square** `(y' − y − s)²`. Try to do the same trick with **`|y' − y − s|`** (linear absolute value) or **`(y' − y − s)³`** (cubic)! Which powers `k` allow *station-by-station* cancellation of `s` without mixing `y` and `y'` in the leftover term?

:::hint
Expand `(a − s)^k` via the binomial theorem! Which `k` only produces cross-terms of the form `f(y') − f(y)`?
:::

:::solution
- For **`k = 1` (`|y' − y − s|`):** Not smooth (non-polynomial!), so sign flips prevent telescoping altogether. (Plain `y' − y − s` telescopes, *but* doesn't stay `≥ 0` so `x → 0` blows up on negative exponents!)
- For **`k = 2` (`(y' − y − s)²`):** `(y'−y)² − 2s(y'−y) + s²`—the **only** cross-term is linear in `(y' − y)`, which splits cleanly as `(−2sy' + js²) − (−2sy + (j−1)s²)` **AND** `(y' − y)² ≥ 0` everywhere!
- For **`k = 3` (or any `k ≥ 4`):** Expanding `(y' − y − s)³` yields `−3s(y' − y)² = −3sy'² + 6syy' − 3sy²`—the mixed **`6syy'`** term **cannot** separate into `g(y') − g(y)`!
**So `k = 2` (quadratic) is unique**—a gorgeous example of why Strassen's trick pops up in both Leopoldt and *abc*!
:::
:::

:::limit Conceptual Limit & Verification Status
- **Derived & Checked ([[C24]]):** 3-station Strassen telescoping split, `x = 0` selection of `(1, 1)`, and `det = −1` naive flooring counterexample.
- **Reported / Unverified Dependencies:** Because `leopoldt/main.tex` calls **`ATG Theorem 1.1` (planar)** directly, the full theorem inherits **Unverified Wall 2** (modular flats in `ATG Part III`) unless routed via `ATG Thm 16.5`.
:::

:::source In `openai/math@25d68c071b48`
- **Primary file:** `leopoldt/main.tex` (Dec 8, 2026, `log₂` bits): Weak `p`-adic Schanuel (`l.205-214`), Leopoldt (`l.361-371`), polynomial measure (`l.1704`), slope split (`l.2471`), `det = −1` counterexample (`l.2897-2903`). Checked in [[C24]].
- **Outside reading:** A. Baker & G. Wüstholz, *Logarithmic Forms and Diophantine Geometry*.
:::
