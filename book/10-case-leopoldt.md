# Case Study 3: Leopoldt's Conjecture & Gross–Kuz'min (`leopoldt`, Dec 8)

Now we enter the headline December 2026 number-theory preprints! Start with **`leopoldt/main.tex`** (Dec 8, 2026), because it is the **cleanest direct caller of Part I's single-prime transfer engine (`ATG Thm 1.1`, `Lem 16.2`, `Lem 16.3`)**—it does *not* even need the adelic comparison theorems of Chapter 6!

Its target is an ineffective polynomial `p`-adic linear-independence measure for logarithms of algebraic numbers—implying **Leopoldt's conjecture** and **Gross–Kuz'min** via a `p`-adic linear form bound of the shape
\[
-\log_2 |A_0(L)|_p \;\le\; 2^{(\log_2 H)^C}.
\]

## The Ch. 7 Encoding Card

| Axis | Answer for Leopoldt (`leopoldt/main.tex`) |
| --- | --- |
| **Placement** | Planar `(n + 2)`-point **bent path**: `x_0 = (0,0)`, `x_{n+1} = (1,0)`, intermediate apexes at height `η = U^{-20}` above `[0, 1]`, with `γ ~ U^{-40}` and width `Δ(S) = 1 + γ`. |
| **Target vs. Cover** | \(T_{\mathrm{id}} = \bigl(\bigotimes_{j=1}^n D_{x_0, x_j, x_{n+1}}(2)\bigr) \otimes D_{x_0, x_{n+1}}(d_0)\) vs. matrix-product realization along the bent stations. |
| **Error regime** | Two-error rounding via **`Lem 16.2`** (`2ds+1` Lagrange evaluations) + **`Lem 16.3`** (Banaszczyk covering). |
| **Transfer / Log base** | **Direct caller of `ATG Thm 1.1` (planar)**; **`log₂` (bits)**. *Warning: overloads `t, S, s, m, q, H`.* |

:::toy Anchor: Why Rounding a Rank-1 Matrix Destroys Everything (`l.2897–2903`)
Before watching the bent path move, look at the **exact 2×2 counterexample** `leopoldt/main.tex` puts right in front of its rounding section!
Start with the rank-1 integer matrix:
\[
M \;=\; \begin{pmatrix}25 & 35 \\ 35 & 49\end{pmatrix} \;=\; \begin{pmatrix}5 \\ 7\end{pmatrix}\begin{pmatrix}5 & 7\end{pmatrix}, \qquad \det M = 0.
\]
Now divide every entry by `2^5 = 32` and take the integer floor:
\[
\left\lfloor \frac{1}{32}\begin{pmatrix}25 & 35 \\ 35 & 49\end{pmatrix}\right\rfloor
\;=\; \begin{pmatrix}0 & 1 \\ 1 & 1\end{pmatrix}, \qquad \det = -1!
\]
Entrywise rounding instantly turned a **rank-1** matrix into a **unimodular full-rank** matrix (checked in [[C24]]!). That is why `leopoldt` **never** rounds the expanded matrix product—it rounds the **parameters** of each station matrix, keeps the product factored, replaces `2^j` by `x^j`, and invokes **Ch. 5 Gear 3 (`ATG Lemma 16.2`)**!
:::

:::principle Two Signature Geometric-Algebraic Tricks Inside `leopoldt`

**1 · The Nearly-Collinear Bent Path (`Δ(S) = 1 + γ`):**
Put the endpoints at `x_0 = (0, 0)` and `x_{n+1} = (1, 0)`. Remember Ch. 3: putting intermediate points `x_1, …, x_n` strictly *on* the segment `[0, 1]` would cost **zero** extra width (`W = 1.0`). Instead, push the apex to height `η = U^{-20}`!
- By Pythagoras, the bent path length only grows by `O(η²) = O(U^{-40})`, so the width excess is a tiny **`γ ~ U^{-40}`** (`Δ(S) = 1 + γ`)!
- Yet the *geometric non-collinearity* separates the `n` channels \(D_{x_0, x_j, x_{n+1}}(2)\) cleanly along the path so the matrix-product stations can carry independent multiplicative relations.

**2 · Strassen Slope-Intercept Routing (`leopoldt/main.tex:2471`):**
How do you force a chain of matrix-product stations `A_{j,z}(x)` to select *only* a target diagonal shift `s` without blowing up tensor price?
Conjugate station `j` by a diagonal matrix \(D_j = \operatorname{diag}(x^{-2sy + js^2})\), using the exact telescoping quadratic identity (verified across a 3-station chain in [[C24]]!):
\[
(y' - y - s)^2 \;=\; (y' - y)^2 \;+\; (-2sy' + js^2) \;-\; (-2sy + (j-1)s^2).
\]
Notice the magic:
- The cross-terms involving `s` **cancel identically** between consecutive stations (`D_j D_j^{-1} = I`)!
- What remains on the main transition is simply **`x^{(y' - y)^2}`**—completely **independent of `s`**!
- Finally, **Bini specialization at `x = 0`** kills every off-diagonal transition with `(y' - y)² > 0`, isolating the exact `(1, 1)` entry out of `{(2, 0), (1, 1), (0, 2)}` (checked in [[C24]]!)!
:::

:::axisswap Why `leopoldt` Doesn't Need Adelic Comparison (Yet Stops at Ineffective Bounds)
- **Single prime vs. all primes:** Leopoldt's conjecture asks whether a single `p`-adic regulator vanishes—meaning one prime `p` gives the huge congruence, while archimedean height bounds the algebraic integers. So `ATG Thm 1.1` + `Lem 16.2/16.3` (Ch. 5) suffices without invoking `Adelic Thm A.1` (Ch. 6)!
- **Compare with `abc` (CS 4):** In *abc*, the radical obstruction is spread across *arbitrarily many primes*, forcing `abc/main.tex` to abandon `ATG Thm 1.1` and switch to `Adelic Thm A.1` (`ln` nats) plus placewise choice!
- **Explicitness trade-off:** Because `leopoldt` fights the `g^{-4}` covering tax and parameter rounding via a planar bent path (`η = U^{-20}`), its headline measure lands on Rung 4 of Ch. 7's ladder: `−log₂|A_0(L)|_p ≤ 2^{(log₂ H)^C}` (with an ineffective/large constant `C`).
:::

:::exercise Break-This: Verify the Telescoping Cancellation by Hand!
Take a 3-station path with states `y_0 = 3, y_1 = 5, y_2 = 2, y_3 = 7` and slope shift `s = 4`.
1. Compute \(\sum_{j=1}^3 (y_j - y_{j-1} - s)^2\) directly.
2. Compute \(\sum_{j=1}^3 (y_j - y_{j-1})^2\) plus the **boundary-only** residual `(-2 s y_3 + 3 s²) - (-2 s y_0 + 0)`.
3. Confirm they match—and explain why intermediate `D_1, D_2` need **not** be tensor restrictions!

:::hint
In step 1, the three differences `y_j - y_{j-1} - s` are `-2, -7, 1`. Square and add them! In step 2, the differences `y_j - y_{j-1}` are `2, -3, 5`.
:::

:::solution
1. `(-2)² + (-7)² + 1² = 4 + 49 + 1 = 54`.
2. `2² + (-3)² + 5² = 4 + 9 + 25 = 38`. Boundary term: `(-8·7 + 3·16) - (-8·3 + 0) = (-56 + 48) - (-24) = -8 + 24 = 16`. Total: `38 + 16 = 54`! (Exact match verified in [[C24]].)
3. Even though `D_j` couples indices along the two routes and isn't itself a local tensor restriction, it sits **strictly inside the internal matrix-product multiplication** `A_{j} D_{j-1} · D_{j-1}^{-1} A_{j-1}`—so the matrices cancel algebraically before you ever measure the tensor's outer spectral price!
:::
:::

:::limit Conceptual Limit & Verification Status
- **Derived & Checked ([[C24]]):** The Strassen telescoping identity, the `x = 0` Bini selection of `(1, 1)`, and the `det = −1` naive flooring counterexample are all verified verbatim.
- **Reported / Unverified Dependencies:** Because `leopoldt/main.tex` invokes **`ATG Theorem 1.1` (planar)** directly, the full theorem inherits **Unverified Wall 2** (modular spectral flats in `ATG Part III`) unless routed through the single-flattening shortcut (`ATG Thm 16.5`). Also note the notation hazard when reading the primary `.tex`: `leopoldt` overloads the letters `t, S, s, m, q, H` across sections.
:::

:::source In `openai/math@25d68c071b48`
- **Primary file:** `leopoldt/main.tex` (Dec 8, 2026, `log₂` bits).
- **Strassen slope split:** `leopoldt/main.tex:2471`. Checked in [[C24]].
- **Rank-1 rounding counterexample:** `leopoldt/main.tex:2897–2903`. Checked in [[C24]].
- **External citations inside paper:** Calls `ATG Thm 1.1`, `Lem 16.2`, `Lem 16.3` (`[Transfer]`).
- **Outside reading:** A. Baker & G. Wüstholz, *Logarithmic Forms and Diophantine Geometry* (for classical linear-form-in-logarithms bounds and Leopoldt's conjecture background).
:::
