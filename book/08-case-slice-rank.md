# Case Study 1: Arithmetic Slice Rank — One Complete Proof

Before auditing 100-page number-theory preprints, test every tool from Part I on a **small, self-contained payoff you can follow line-by-line**.

:::principle Problem & Symbol Decoder
- **Slice rank \(\operatorname{sr}(Z)\)** (Tao 2016, from the cap-set breakthrough): Given a 3-tensor \(Z \in (2^{-b}\mathbb{Z})^{d \times d \times d} \subset V_A \otimes V_B \otimes V_C\) (viewing entries over \(\mathbb{Q}\subset\mathbb{R}\)), write it as a sum of **rank-1-across-one-cut** slices:
  \[
  Z \;=\; \underbrace{\sum_{\ell=1}^{r_A} u_\ell \otimes M_\ell}_{Z_A\ (A\text{-slices})}
  \;+\; \underbrace{\sum_{m=1}^{r_B} v_m \otimes N_m}_{Z_B\ (B\text{-slices})}
  \;+\; \underbrace{\sum_{n=1}^{r_C} w_n \otimes P_n}_{Z_C\ (C\text{-slices})},
  \]
  where \(u_\ell \in V_A\) and \(M_\ell \in V_B \otimes V_C\) (over \(\mathbb{R}\), and cyclically for \(Z_B, Z_C\)). Then \(\operatorname{sr}(Z) := \min(r_A + r_B + r_C)\).
- **Question:** If \(\Delta_{ABC}(d) = Z + G + L\) with \(Z \in 2^{-b}\mathbb{Z}\), \(G \in 2^q\mathbb{Z}\), and \(\|L\|_F \le \varepsilon \sqrt{d}\) (so \(\|L\|_F / \|\Delta_{ABC}(d)\|_F \le \varepsilon\), matching `ATG Thm 8.1`!), how large must `r := sr(Z)` be?
- **Error budget `t`:** Using `ATG Thm 8.1` (Ch. 4), set \(t := \alpha + \beta = \log_2(1 + 3\varepsilon) + \frac{b}{b+q}\), so \(\theta = 1 - t\) *(here `α = log₂(1 + 3ε)` is Ch. 4's real-error weight, distinct from Ch. 1's price scale `α`!)*.
:::

## The Ch. 7 Encoding Card

| Axis | Answer for Slice Rank |
| --- | --- |
| **Placement** | Equilateral triangle \(A, B, C\) of side length `1` → \(W(\{A,B,C\}) = 3/2\). |
| **Target vs. Cover** | Target \(\Delta_{ABC}(d)\) (`w = (3/2) log₂ d`) vs. `Z_A + Z_B + Z_C`. |
| **Error regime** | \(G \in 2^q\mathbb{Z}\), \(Z \in 2^{-b}\mathbb{Z}\), \(\|L\|_F \le \varepsilon\sqrt{d}\) (`ATG Thm 8.1`, `t = α + β`). |
| **Transfer / Log base** | None needed (purely algebraic!); **`log₂` (bits)**. |

:::toy Anchor: The Naive `d^{1/3}` Bound — And Where It Leaks
How do you upper-bound \(\mathcal{P}(Z_A)\)?
If you merely treat \(Z_A = \sum_{\ell=1}^{r_A} u_\ell \otimes M_\ell\) as a **direct sum** of `r_A` disjoint copies of a `BC`-wire (`cost log₂ d` each), you must pass the selector index `ℓ ∈ [r_A]` to **all three** parties—because if `ℓ` is absent from `B` or `C`, summing collapses the matrices `M_ℓ` together instead of keeping a direct sum `⊕_ℓ (u_ℓ ⊗ M_ℓ)`!
Passing `ℓ` to all three corners is `Δ_{ABC}(r_A)`, costing `W(△) log₂ r_A = (3/2) log₂ r_A`! Adding the `BC`-wire gives:
\[
\mathcal{P}(Z_A) \;\le\; \tfrac{3}{2}\log_2 r_A + \log_2 d.
\]
Combining `Z_A, Z_B, Z_C` (with `r_A + r_B + r_C = r`) inside `ATG Thm 8.1` (`K_L, K_G ≤ 3 log₂ d`, `h ≤ log₂ 3`, `t ≤ 1/3`) forces `r ≳ d^{1/3 − 3t}` (or `d^{1/3 − 2t/(1−t)}` without the `t ≤ 1/3` cushion).

**The leak:** Party **`C`** does *not* actually need to know `ℓ`!
:::

:::principle Basis-Expansion Wiring: Exact Derivation of `(1/27) d^{1/2 − 9t/2}`
Write each `BC`-tensor \(M_\ell \in V_B \otimes V_C\) in the standard basis \(\{e_j\}_{j=1}^d\) on leg `C` as \(M_\ell = \sum_{j=1}^d m_{\ell,j} \otimes e_j\) (where \(m_{\ell,j} \in V_B\) is the `j`-th column of \(M_\ell\)—no dualizing needed!):
\[
Z_A \;=\; \sum_{\ell=1}^{r_A} \sum_{j=1}^d u_\ell \otimes m_{\ell,j} \otimes e_j.
\]
Look at who holds which index:
- Party **`A`** holds **`ℓ`** (range `r_A`) — never sees `j`.
- Party **`B`** holds **`(ℓ, j)`** (range `r_A · d`) — relays both!
- Party **`C`** holds **`j`** (range `d`) — **never learns `ℓ`!**

That is literally a local restriction (`⪯`) of **two unit-length wires**: `E_{AB}(r_A) ⊗ E_{BC}(d)`. By multiplicativity (Ch. 1, Property 1):
\[
\mathcal{P}(Z_A) \;\le\; \log_2 r_A + \log_2 d,
\]
and cyclically \(\mathcal{P}(Z_B) \le \log_2 r_B + \log_2 d\), \(\mathcal{P}(Z_C) \le \log_2 r_C + \log_2 d\).

Now combine the three pieces via the **Ch. 1 `soft_α` sum rule** at mean width \(\alpha = W(\{A,B,C\}) = 3/2\) (Ch. 3; remembering an ordinary sum `Z_A + Z_B + Z_C` is a local restriction of `Z_A ⊕ Z_B ⊕ Z_C` obtained by projecting out the 3-way summand tag with `⟨1, ·⟩` on each leg):
\[
2^{(2/3)\mathcal{P}(Z)} \;\le\; d^{2/3}\bigl(r_A^{2/3} + r_B^{2/3} + r_C^{2/3}\bigr).
\]
By **Hölder's inequality** (`p = 3/2, p' = 3`), \(r_A^{2/3} + r_B^{2/3} + r_C^{2/3} \le 3^{1/3}(r_A + r_B + r_C)^{2/3} = 3^{1/3} r^{2/3}\). Raising to the `3/2` power and taking `log₂` yields:
\[
\mathcal{P}(Z) \;\le\; \log_2 r + \log_2 d + \tfrac{1}{2}\log_2 3.
\]
*(Notice you can also skip Hölder and feed the three pieces `Z_A, Z_B, Z_C` directly into `ATG Thm 8.1` with `h = log₂ 3`—giving the looser additive penalty `Δ(S) h = (3/2) log₂ 3`, matching `soft_{3/2}(M, M, M) = M + (3/2) log₂ 3`!)*

Plug `w = (3/2) log₂ d`, `Δ(S) = 3/2` (`Δ_tot` in Ch. 4), `θ = 1 − t`, `K_L, K_G ≤ ∑_{v∈{A,B,C}} log₂ dim V_v = 3 log₂ d`, and the looser `h = log₂ 3` cushion (used uniformly in [[C23]] and Lab 5) into **`ATG Thm 8.1`** (Ch. 4):
\[
(1 - t)\bigl(\tfrac{3}{2}\log_2 d - \log_2 r - \log_2 d\bigr)
\;\le\; 3t\log_2 d + \tfrac{3}{2}\log_2 3.
\]
Divide both sides by `1 − t`:
\[
\tfrac{1}{2}\log_2 d - \log_2 r
\;\le\; \frac{3t}{1-t}\log_2 d + \frac{3}{2(1-t)}\log_2 3.
\]
For `t ≤ 1/3`, we have `1/(1−t) ≤ 3/2`, so `3t/(1−t) ≤ 9t/2` and `3/(2(1−t)) ≤ 9/4 < 3`, giving `log₂ r ≥ (½ − 9t/2) log₂ d − 3 log₂ 3`, i.e., **exponentiating base `2` (`2^{-3 log₂ 3} = 1/27`)**:
\[
\operatorname{sr}(Z) \;\ge\; \frac{1}{27}\,d^{1/2 - 9t/2}!
\]
*(Using the sharper Hölder constant `(1/2) log₂ 3` inside the single-term bound removes almost the entire `1/27` factor, improving the prefactor to `3^{-1/2} ≈ 0.577`; Lab 5 and [[C23]] plot the conservative uniform `(1/27) d^{1/2 − 9t/2}` bound valid across all `t ≤ 1/3`.)*
:::

[[WIDGET:lab-slice-rank]]

:::axisswap Exact Slice Rank (`d`) vs. Robust Slice Rank (`d^{1/2}`)
Over an exact field (`G = L = 0`), Tao's Slice Rank Lemma proves `sr(Δ_{ABC}(d)) = d`—completely sharp, yet completely **fragile** under `G ∈ 2^q ℤ` and `‖L‖_F ≤ ε √d`. The geometric spectral proof trades a square root (`d^{1/2}` instead of `d`) to survive **both** incompatible errors simultaneously!
:::

## Exercises

:::exercise Exercise 1.1 (CS 1) · Instructive: Compute the Threshold `d` Where `d^{1/2 − 9t/2}/27` Beats `1`
Plug `ε = 0.005, b = 1, q = 50` (the test point inside [[C23]]) into `t = log₂(1 + 3ε) + b/(b+q)`.
1. Compute `t` and the sharpened exponent `½ − 9t/2`.
2. Compare with the naive exponent **`⅓ − 3t`** (same `ATG Thm 8.1` framework and same `t ≤ 1/3` cushion, or `⅓ − 2t/(1−t)` vs. `½ − 3t/(1−t)` without it!).
3. Roughly how big must `d` be before `(1/27) d^{½ − 9t/2}` exceeds `1` (proving `sr(Z) ≥ 2`)?

:::hint
`log₂(1.015) ≈ 0.02148`, `1/51 ≈ 0.01961`. Solve `d^{exp} > 27` by taking `log₁₀`.
:::

:::solution
1. `t ≈ 0.02148 + 0.01961 = 0.04109`. Sharpened exponent: `0.5 − 4.5(0.04109) ≈ 0.3151` (or `0.5 − 3t/(1−t) ≈ 0.3714` without the `t ≤ 1/3` cushion).
2. Naive exponent in the exact same `Thm 8.1` setup: `1/3 − 3(0.04109) ≈ 0.2101` (or `1/3 − 2t/(1−t) ≈ 0.2476` without the cushion)—beaten by more than **`+0.105`**!
3. Need `d^{0.3151} > 27` → `d > 27^{1/0.3151} ≈ 34{,}873 ≈ 3.5 × 10^4` (so `d = 10^5` gives `sr(Z) ≥ 2`, and `d = 10^6` gives `10^{6×0.3151}/27 ≈ 2.88` → `sr(Z) ≥ 3`!). Notice how heavily the conservative `(1/27)` constant matters at finite `d`.
:::
:::

:::exercise Exercise 1.2 (CS 1) · Break-This: Why Does Little CW `U_d` Escape the Bound?
Recall `U_d = ∑_{j=2}^d (e_1⊗e_j⊗e_j + e_j⊗e_1⊗e_j + e_j⊗e_j⊗e_1)`.
1. Show `sr(U_d) ≤ 3` for *every* `d ≥ 2` ([[C23]] checks `d = 5`).
2. Bound `P(U_d)` using the Ch. 1 **`soft_{3/2}`** sum rule, and compare with the basis-expansion Hölder bound `log₂ r + log₂ d + (1/2) log₂ 3` at `r = 3`!
3. Why can't we plug `Y = U_d` into our proof to conclude `sr(U_d) ≥ d^{1/2}/27`?

:::hint
Write `U_d` as three explicit slices pinned to `e_1` on legs `A`, `B`, `C`!
:::

:::solution
1. `U_d = e_1^{(A)} ⊗ M_{BC} + e_1^{(B)} ⊗ M_{AC} + e_1^{(C)} ⊗ M_{AB}`, where each `M` is the `(d−1)×(d−1)` identity on `{2..d}`. That is literally **3 slices** (`r_A = r_B = r_C = 1`), so `sr(U_d) ≤ 3`!
2. Each slice costs `log₂(d−1)`, so Ch. 1's **`soft_{3/2}`** rule gives:
   \[
   \mathcal{P}(U_d) \;\le\; \tfrac{3}{2}\log_2\!\bigl(3(d-1)^{2/3}\bigr) \;=\; \log_2(d-1) + \tfrac{3}{2}\log_2 3.
   \]
   Compare with the basis-expansion Hölder bound at `r = 3`: `log₂ 3 + log₂ d + (1/2) log₂ 3 = log₂ d + (3/2) log₂ 3`—**identical** up to `d − 1` vs. `d`!
3. The upper bound works perfectly; what fails is the **target lower bound** `w(Y)`. For `Δ_{ABC}(d)`, `w = (3/2) log₂ d`, whereas `P(U_d) ≤ log₂(d−1) + (3/2) log₂ 3`. That `½ log₂ d` deficit (Ch. 1) is the exact gap that powers the slice-rank theorem!
:::
:::

:::exercise Exercise 1.3 (CS 1) · Creative: Generalize Basis-Expansion Wiring to **4-Tensors**!
Place a `4`-tensor `Z ∈ V_A ⊗ V_B ⊗ V_C ⊗ V_D` on a **unit square** (`A=(0,0), B=(1,0), C=(1,1), D=(0,1)`, perimeter `4`, so `W = 2.0` and `w(Δ_{ABCD}(d)) = 2 log₂ d`), written as a sum of `r` **1-vs-3 slices** (e.g., `Z_A = ∑_{ℓ=1}^{r_A} u_ℓ ⊗ T_ℓ` with arbitrary `T_ℓ ∈ V_B ⊗ V_C ⊗ V_D`).
1. Route `(ℓ, j, k)` so that `C` and `D` never see `ℓ`, using `B` as the relay—careful with **actual unit-square edge vs. diagonal lengths**!
2. What bound do you get for `P(Z_A)`? Does swapping `B` and `C` (making `A, B` diagonally opposite) make the `d`-exponent beat `2.0`?

:::hint
On the unit square, side length is `1` and diagonal length is `√2 ≈ 1.414`! A relay `B` needs wires `AB` (`r_A`), `BC` (`d`), and `BD` (`d`).
:::

:::solution
1. Expanding `T_ℓ = ∑_{j,k=1}^d t_{ℓ,j,k} ⊗ e_j ⊗ e_k` (`t_{ℓ,j,k} ∈ V_B`) sends `ℓ` along `AB`, `j` along `BC`, and `k` along `BD`—so neither `C` nor `D` sees `ℓ`!
   - With `A, B` adjacent (`dist(A,B) = dist(B,C) = 1`, **`dist(B,D) = √2`**): **`P(Z_A) ≤ log₂ r_A + (1 + √2) log₂ d`**.
   - With `A, B` diagonally opposite (`dist(A,B) = √2`, `dist(B,C) = dist(B,D) = 1`): **`P(Z_A) ≤ √2 log₂ r_A + 2 log₂ d`**.
2. In **both** placements, the `d`-term is at least **`2 log₂ d`**, already matching or exceeding `w(Δ_{ABCD}(d)) = 2 log₂ d`! Comparing against `Δ_{ABCD}(d)` yields only `log₂ r ≥ 0` (trivial `r ≥ 1`).
Unlike `3`-tensors—where expanding a `2`-leg slice costs only `1` wire (`log₂ d`)—expanding a general `3`-leg tensor `T_ℓ` on a unit square costs at least `2 log₂ d`, saturating `W = 2.0` immediately! Yet Tao's exact algebraic Slice Rank Lemma *still* proves `sr(Δ_{ABCD}(d)) = d`, marking cleanly where basis-expansion wiring stops being tight.
:::
:::

:::limit Conceptual Limit & Verification Status
**Derived & Checked ([[C23]], [[C2]]).** Note one subtle caveat if you want zero dependence on **Unverified Wall 2**: applying `ATG Thm 8.1` to a 3-party target `Δ_{ABC}(d)` invokes modular hyperedge flats in prose (though `Grid.lean` formalizes triple targets over synthetic wire supplies).
:::

:::source In `openai/math@25d68c071b48`
- **Basis-expansion wiring & `U_d`:** Built on `atg/main.tex:313-333` & `2037-2060`. Checked in [[C23]] and [[C2]].
- **Outside reading:** T. Tao, *A symmetric formulation of the Croot–Lev–Pach–Ellenberg–Gijswijt capset bound* (2016).
:::
