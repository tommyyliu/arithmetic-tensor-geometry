# Case Study 3: Leopoldt's Conjecture & Gross–Kuz'min (`leopoldt`, Dec 8)

Now enter the December 2026 number-theory preprints! Start with **`leopoldt/main.tex`** (Dec 8, 2026), because it is the **cleanest direct caller of Part I's single-prime transfer engine (`ATG Thm 1.1`, `Lem 16.2`, `Lem 16.3`)**—it does not even invoke Chapter 6's adelic comparison!

:::principle Problem & Symbol Decoder (`leopoldt/main.tex:205–214, 361–383`)
- **Leopoldt's conjecture (`thm:regulator-ranks (i)`):** For a number field `F` of signature `(r_1, r_2)` and prime `p`, the map
  \[
  \mathcal{O}_F^\times \otimes_{\mathbb{Z}} \mathbb{Q}_p \longrightarrow \prod_{v \mid p} F_v, \qquad u \longmapsto (\log_p u)_{v \mid p}
  \]
  is injective (hence has rank `r_1 + r_2 − 1`).
- **Gross–Kuz'min conjecture (`thm:regulator-ranks (ii)`, `l.373–383`):** The image of the `p`-unit regulator
  \[
  \mathcal{O}_F[1/p]^\times \otimes_{\mathbb{Z}} \mathbb{Q}_p \longrightarrow \mathbb{Q}_p^{S_p(F)}, \qquad u \longmapsto \bigl(\log_p N_{F_v/\mathbb{Q}_p}(u)\bigr)_{v \mid p}
  \]
  is the hyperplane `∑_{v|p} x_v = 0` (hence has rank `|S_p(F)| − 1`), using the **Iwasawa `p`-adic logarithm** (`log_p(p) = 0`, which ensures `log_p N_{F_v/ℚ_p}(u)` vanishes on `p`-powers and sums to `0` across `v | p`).
- **Weak `p`-adic Schanuel (`l.205–214`, implying both above):** If `L_i = log_p ι_p(α_i)` (`α_i ∈ ℚ̄^×`) are `ℚ`-linearly independent, they are algebraically independent over `ι_p(ℚ̄)`.
- **Key symbols decoded:**
  - `A_0(L)`: a nonzero polynomial with integer/algebraic coefficients evaluated at `L = (L_1, …, L_s)`.
  - `H`: height bound on `A_0` (headline ineffective measure: **`−log₂|A_0(L)|_p ≤ 2^{(log₂ H)^C}`**).
  - `U`: main large scaling parameter inside the bent-path construction (apex height `η = U^{-20}`, excess `γ ~ U^{-40}`).
  - `D_{x,y,z}(d)`: 3-party shared-label tensor (`Δ`) placed on `{x, y, z}` of size `d`; `d_0` = size of the endpoint wire `D_{x_0, x_{n+1}}(d_0)`.
  - *(Hazard: `leopoldt` overloads `t, S, s, m, q, H` across sections.)*
:::

:::principle Problem → Tensor Hook (What Is *Reported* vs. Derived Here!)
How does a tiny `p`-adic polynomial value `|A_0(L_1, …, L_s)|_p` turn into the tensor `T_id` below? In **`leopoldt/main.tex`** (graded ***Reported***—not re-proved line-by-line in this guide):
1. A putative algebraic relation `A_0(log_p α_1, …, log_p α_s) ≈ 0` drives a Baker-style auxiliary matrix-product chain whose station matrices `A_{j,z}(x)` multiply powers of the algebraic numbers `α_i` along a state counter `y`—producing a `p`-adic congruence mod `p^q` (which feeds the transfer engine using its **auxiliary trace prime `2`** on the tensor side, distinct from the regulator prime `p`!).
2. Factored rounding replaces `p`-adic/integer scaling by `x`-parameters (`Lem 16.2`, `2ds+1` Lagrange nodes) and controls archimedean height via Banaszczyk covering (`Lem 16.3`).
3. Plugging the resulting two-error tensor identity into `ATG Thm 1.1` (planar) yields a price contradiction unless `|A_0(L)|_p` stays bounded below (note: `leopoldt` calls `Thm 1.1` directly, inheriting Wall 2 unless rerouted through the Wall-2-free `ATG Thm 16.5`!).
:::

## The Ch. 7 Encoding Card

| Axis | Answer for Leopoldt (`leopoldt/main.tex`) |
| --- | --- |
| **Placement** | Planar `(n + 2)`-point **bent path**: `x_0 = (0,0)`, `x_{n+1} = (1,0)`, intermediate apexes at height `η = U^{-20}` above `[0, 1]`, giving `W(S) = 1 + γ/2` (`γ ~ 2η² = O(U^{-40})`). |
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

**1 · The Nearly-Collinear Bent Path (`η = U^{-20}`, `W(S) = 1 + γ/2`):**
Put endpoints at `x_0 = (0, 0)` and `x_{n+1} = (1, 0)`. Remember Ch. 3: placing intermediate points *exactly on* `[0, 1]` adds `0` width—*except* if all points are strictly collinear, any triangle `x_0, x_j, x_{n+1}` becomes degenerate (area `0`), and in `leopoldt`'s geometric argument the intermediate points need slight vertical separation off the baseline `[0, 1]` to isolate the 3-party factors `D_{x_0, x_j, x_{n+1}}(2)` from the flat endpoint wire `D_{x_0, x_{n+1}}(d_0)`.
Bumping a midpoint apex `(½, η)` to height `η = U^{-20}` breaks collinearity while Pythagoras guarantees the bent path length grows by only `γ = 2(√(¼ + η²) − ½) ≈ 2η² = O(U^{-40})`—so the mean width `W(S) = ½ perim(conv S)` grows by only **`γ/2 ≈ η² = O(U^{-40})`**! *(Be careful not to confuse path excess `γ ≈ 2η²` with mean-width excess `W(S) − 1 = γ/2 ≈ η²`; and notice the quadratic `2η²` scaling assumes the bend sits near the midpoint rather than arbitrarily close to an endpoint.)*

**2 · Strassen Slope-Intercept Routing (`leopoldt/main.tex:2471`):**
Inside a chain of matrix-product stations `A_{j,z}(x)` tracking a state `y` (moving from `y` to `y'` across station `j`, with `(y', y)` entry weighted by `x^{(y' - y - s)^2}`), you want to enforce transitions with shift **`y' − y = s`** while keeping the matrix-product price independent of `s`.
Define the diagonal matrix **`D_j = diag_y(x^{-2sy + js²})`** and conjugate station `j` as **`Ã_j := D_j^{-1} A_j D_{j-1}`**! Multiplying across `j = 1, …, n` gives `A_n ⋯ A_1 = D_n (Ã_n ⋯ Ã_1) D_0^{-1}`:
- Every intermediate pair **`D_{j-1} D_{j-1}^{-1} = I`** cancels identically!
- Entrywise on transition `y → y'`, `D_j^{-1}` adds `+2sy' − js²` and `D_{j-1}` adds `−2sy + (j−1)s²`, using the telescoping identity (verified in [[C24]]!):
  \[
  (y' - y - s)^2 \;+\; (2sy' - js^2) \;+\; \bigl(-2sy + (j-1)s^2\bigr) \;=\; (y' - y)^2.
  \]
- Every internal station keeps weight **`x^{(y' - y)^2}`**—completely independent of `s`! Only the **two uncancelled boundary diagonals** `D_n` (on the far left) and `D_0^{-1}` (on the far right) survive at the ends of the product!
- Finally, **Bini specialization (`x → 0`)** weights a degree-`2` split `(a, b) ∈ {(2, 0), (1, 1), (0, 2)}` by `x^{a² + b²}` (exponents `4, 2, 4`), divides out `x²`, and lets `x → 0`—killing the strictly positive excess exponents and isolating the diagonal **`(1, 1)`** term (checked in [[C24]]!).
:::

:::axisswap Single Prime (`Leopoldt`) vs. All Places (`abc`)
Leopoldt's conjecture asks whether a **single** `p`-adic regulator vanishes—so one prime `p` gives the congruence, and archimedean height controls the algebraic integers. That is why `ATG Thm 1.1` + `Lem 16.2/16.3` suffice without `Adelic Thm A.1`! In *abc* (CS 4), the radical spreads across arbitrarily many primes, forcing the switch to `Adelic` (`ln` nats).
:::

## Exercises

:::exercise Exercise 3.1 (CS 3) · Instructive: Verify the 3-Station Telescoping Identity by Hand!
Take states `y_0 = 3, y_1 = 5, y_2 = 2, y_3 = 7` and slope shift `s = 4`, with **`D_j = diag_y(x^{-2sy + js²})`** and **`Ã_j = D_j^{-1} A_j D_{j-1}`** (so `A_3 A_2 A_1 = D_3 (Ã_3 Ã_2 Ã_1) D_0^{-1}`).
1. Compute `∑_{j=1}^3 (y_j − y_{j-1} − s)²` directly.
2. Compute `∑_{j=1}^3 (y_j − y_{j-1})²` plus the **uncancelled outer boundary exponent** from `D_3` and `D_0^{-1}`: `(−2sy_3 + 3s²) − (−2sy_0 + 0)`.
3. Verify they match—and explain why intermediate `D_1, D_2` need **not** be valid local tensor restrictions!

:::hint
The shifted steps `y_j − y_{j-1} − s` are `−2, −7, 1`; the unshifted steps are `2, −3, 5`.
:::

:::solution
1. `(−2)² + (−7)² + 1² = 4 + 49 + 1 = 54`.
2. `2² + (−3)² + 5² = 4 + 9 + 25 = 38`. Boundary exponent: `exp((D_3)_{y_3}) + exp((D_0^{-1})_{y_0}) = (−2·4·7 + 3·16) + (2·4·3) = (−56 + 48) + 24 = +16`. Total: **`38 + 16 = 54`** ([[C24]]!)!
3. Each intermediate `D_{j-1}` cancels strictly inside `Ã_j Ã_{j-1} = (D_j^{-1} A_j D_{j-1})(D_{j-1}^{-1} A_{j-1} D_{j-2}) = D_j^{-1} A_j A_{j-1} D_{j-2}` before any outer tensor price is evaluated! Only the two boundary diagonals `D_3` and `D_0^{-1}` remain outside—and because they act purely on the boundary indices `y_3, y_0`, they are harmless diagonal rescalings!
:::
:::

:::exercise Exercise 3.2 (CS 3) · Break-This: Check Pythagoras for the Bent Path & Floor Another Rank-1 Matrix!
1. Put `x_0 = (0, 0)`, `x_1 = (½, η)`, `x_2 = (1, 0)`. Compute the exact path-length excess `γ = dist(x_0, x_1) + dist(x_1, x_2) − 1` (and mean-width excess `W(S) − 1 = γ/2`) for `η = 1/10`, and check why `γ ≈ 2η²` as `η → 0`.
2. Find a **different** `2 × 2` rank-1 integer matrix `M = u vᵀ` (not `[[25,35],[35,49]]`) whose entrywise floor `⌊M / 16⌋` jumps to **nonzero determinant**!

:::hint
For part 1, `√(¼ + η²) = ½ √(1 + 4η²) ≈ ½(1 + 2η²)`. For part 2, pick `u = v = [5, 6]ᵀ` (`[[25, 30], [30, 36]]`)!
:::

:::solution
1. `γ = √(1 + 4η²) − 1`. At `η = 0.1`: `γ = √1.04 − 1 ≈ 0.01980 ≈ 2(0.01) = 0.02`, so `W(S) − 1 = γ/2 ≈ 0.00990 ≈ η²`! That is why `η = U^{-20}` produces only `γ ~ 2 U^{-40}` and `W(S) − 1 ~ U^{-40}`!
2. Take `M = [[25, 30], [30, 36]] = [5, 6]ᵀ [5, 6]` (`det = 900 − 900 = 0`, rank `1`). Divide by `16` and floor: `⌊M/16⌋ = [[1, 1], [1, 2]]`, **`det = 2 − 1 = +1`**! Entrywise rounding breaks rank even at denominator `16`.
:::
:::

:::exercise Exercise 3.3 (CS 3) · Creative: Why `(y' − y)²` Instead of `|y' − y|` or `(y' − y)³`?
Strassen's telescoping identity uses the **square** `(y' − y − s)²` (with `s ≠ 0`). Try to do the same trick with **`|y' − y − s|`** (linear absolute value) or **`(y' − y − s)^k`** (`k ≥ 0`)! Which powers `k` allow *station-by-station* cancellation of `s ≠ 0` without mixing `y` and `y'` in the leftover term?

:::hint
Expand `(y' − y − s)^k` via the binomial theorem! Which `k` produces *zero* mixed terms `y^a y'^b` (`a, b ≥ 1`) in `(y' − y − s)^k − (y' − y)^k`?
:::

:::solution
- **`k = 0` (`1`):** Trivial constant—carries no transition constraint at all!
- **`k = 1` (`|y' − y − s|`):** Not smooth (non-polynomial!), so sign flips prevent telescoping altogether. (Plain `y' − y − s` telescopes, *but* can turn negative, so `x → 0` blows up on negative exponents!)
- **`k = 2` (`(y' − y − s)²`):** `(y'−y)² − 2s(y'−y) + s²`—the **only** cross-term is linear in `(y' − y)`, which splits cleanly as `(−2sy' + js²) − (−2sy + (j−1)s²)` **AND** `(y' − y)² ≥ 0` everywhere!
- **`k = 3` (or any `k ≥ 4`):** For `s ≠ 0`, expanding `(y' − y − s)^k − (y' − y)^k` contains `−k s (y' − y)^{k-1}`, whose mixed partial derivative `∂²/∂y∂y'` has nonzero leading term `k(k−1)(k−2) s (y' − y)^{k-3}` (lower-degree terms cannot cancel it; e.g., `+6syy'` at `k = 3`)—so it **cannot** separate into `g(y') − g(y)`!
**So `k = 2` (quadratic) is uniquely nontrivial**—which is why Strassen's trick pops up in both Leopoldt and *abc*!
:::
:::

:::limit Conceptual Limit & Verification Status
- **Derived & Checked ([[C24]]):** 3-station Strassen telescoping split (`D_j = diag(x^{-2sy+js²})`), `x = 0` selection of `(1, 1)`, and `det = −1` naive flooring counterexample.
- **Reported / Unverified Dependencies:** Because `leopoldt/main.tex` calls **`ATG Theorem 1.1` (planar)** directly, the full theorem inherits **Unverified Wall 2** (modular flats in `ATG Part III`) unless routed via `ATG Thm 16.5`.
:::

:::source In `openai/math@25d68c071b48`
- **Primary file:** `leopoldt/main.tex` (Dec 8, 2026, `log₂` bits): Weak `p`-adic Schanuel (`l.205-214`), Leopoldt & Gross–Kuz'min (`l.361-383`), polynomial measure (`l.1704`), slope split (`l.2471`), `det = −1` counterexample (`l.2897-2903`). Checked in [[C24]].
- **Outside reading:** A. Baker & G. Wüstholz, *Logarithmic Forms and Diophantine Geometry*.
:::
