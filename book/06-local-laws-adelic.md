# Chapter 6: Local Laws & the Adelic Product Formula

Chapters 1–5 worked one prime at a time: pick `2^q`, cap `b`, pay a Banaszczyk tax, export to one place. That shines for single-prime problems (Leopoldt, CS 3), and breaks down when an obstruction spreads across **infinitely many primes simultaneously** (*abc* and ERH, CS 4–5).

The December 2026 **Adelic** and **Simultaneous** papers switch paradigms: **replace one-prime perturbations with random local prices `P_v` at every place `v` of a number field `K` at once!**

*Unit change:* Starting here (`Adelic`, `Simultaneous`, *abc*), the papers switch from `log₂` (**bits**) to **`ln` (nats)**. Every homogeneous inequality simply rescales by `ln 2`, leaving dimensionless quantities like `W(S)` and `λ` unchanged!

:::toy Anchor: One Diagonal Matrix & One Missing `λ/2` (`Simultaneous §1`)
Look at a `q × q` nonsingular integer matrix `T` with Smith diagonal factors `d_1, …, d_q ∈ ℤ_{>0}` (for instance `T = diag(1, p^m)` with `m ≥ 1`, so `q = 2`).
At each prime `p` and scale `λ > 0`, define the **`p`-adic depth loss**:
\[
\operatorname{loss}_p(T; \lambda) \;:=\; \ln\!\left(\frac{q}{\sum_{j=1}^q |d_j|_p^\lambda}\right).
\]
On `T = diag(1, p^m)`: at `λ → 0`, `loss_p → 0`; at `λ → ∞`, `loss_p → ln(2 / 1) = ln 2` (tracking `rank_p(T) = 1`!).

Sum across **all primes** `p`:
1. **Product formula** on each `d_j`: `∑_p (−ln |d_j|_p) = ln d_j`.
2. **AM–GM** on the `q` terms `|d_j|_p^λ`: `loss_p ≤ (λ/q) ∑_j (−ln |d_j|_p)`.
3. **Hadamard + AM–GM** on the `q` squared row norms: `∏ d_j² = det(T)² ≤ ∏ ‖row_i‖₂² ≤ (‖T‖_F² / q)^q`.

Result (checked in [[C9]]!):
\[
\sum_p \ln\!\left(\frac{q}{\sum_{j=1}^q |d_j|_p^\lambda}\right)
\;\le\; \frac{\lambda}{2}\ln\!\left(\frac{\|T\|_F^2}{q}\right)
\;\le\; \lambda \ln \|T\|_F.
\]
On `T = I_q` (`‖I_q‖_F = √q`), the middle bound hits **`0` (exact!)**, whereas the naive right-hand bound overshoots by `(λ/2) ln q`! *(In Arakelov geometry, this is the slope-inequality sharpening of Bost–Chen—dropped on p. 80 of `perelmanai/atg`.)*
:::

Drag the slider below (and toggle **Nats ↔ Bits**) to inspect `diag(1, p^m)` and scrambled unimodular matrices:

[[WIDGET:padic-depth]]

:::principle The Exact `loss_p ↔ P_v(T)` Bridge (`adelic/main.tex:447–461`)
Let's line up the matrix toy **with zero sign flips**:
Return to `T = diag(1, p^m)` (`q = 2`, two points at distance `1`, so `W = 1` and global price **`H(T) = ln 2`**):
- **At finite `v | p`:** The direct-sum rule (`soft_1`, since `W = 1`) sets **`P_p(T) = ln(1 + p^{-mλ})`**. Notice **`H(T) − P_p(T) = ln(2 / (1 + p^{-mλ})) = loss_p(T; λ)`**!
- **At infinity `v | ∞`:** The local price includes the archimedean Frobenius norm `F_∞(T)` via **`P_∞(T) = H(T) + (λ/2) ln(‖T‖_F² / q)`**! (Check `T = I_q`: `P_∞(I_q) = ln q + 0 = H(I_q)`! Equivalently, multiplying out `ln(‖T‖_F²/q)` gives **`λ ln F_∞(T) + (1 − λ/2) ln q`**.)
- Rearranging the matrix bound gives **`∑_v n_v (P_v(T) − H(T)) ≥ 0`**—with **exact equality on `k · I_q`**!

For a general **`S`-party tensor `T`** over a **totally imaginary** number field `K` (chosen so every archimedean place is complex, simplifying Gaussian norms—no real-vs-complex split!), **Adelic Thm A.1** replaces deterministic `P_v` with a **probability law over local prices `P_v`** (built by averaging over random binary parity checks / coset masks that thin unwanted norm mass by `2^{-k}`, [[C18]]) satisfying:
\[
\sum_v n_v\,\bigl(\mathbb{E}[P_v(T)] - H(T)\bigr) \;\ge\; 0.
\]
**Why `soft_{W(S) + λ/2}` appears *only* at infinity (`adelic/main.tex:453–461`):**
Test a `q`-dimensional wire `E_{xy}(q)` of length `|x − y|`: its geometric price is `H = |x − y| ln q`, and its archimedean value under `P_∞` is **`|x − y| ln q + (λ/2) ln q`**. Bringing `x → y` cancels `|x − y| ln q`, leaving **`(λ/2) ln q = λ ln √q = λ ln F_∞(Δ_S(q))`**!
In other words, on `Δ_S(q)` (`q` entries equal to `1`, so `F_∞(Δ_S(q)) = √q`), the archimedean `soft_{W(S) + λ/2}` rule adds **`+(λ/2) ln q`** to match **`λ ln F_∞(Δ_S(q)) = λ ln √q`**—canceling identically to **`𝔼[P_∞(Δ_S(q))] = H(Δ_S(q))`**! Drop `+(λ/2)` and you lose `−(λ/2) ln q < 0` ([[C28]]!).
:::

:::axisswap `Adelic Thm A.1` (Dec 11) vs. `Simultaneous Thm 1.3` (Dec 14)

| Feature | **Adelic `Thm A.1` (Dec 11)** | **Simultaneous `Thm 1.3` (Dec 14)** |
| --- | --- | --- |
| **Base field** | Fixed totally imaginary number field `K` | Algebraic closure `ℚ̄` (all `K` at once) |
| **Scope** | Fixed finite list of tensors over `K` | **All** integral tensors simultaneously |
| **Scale `λ`** | Fixed `λ > 0` | **All** `λ > 0` simultaneously |
| **Archimedean side** | Random `P_v` with `soft_{W(S)+λ/2}` at `v | ∞` | Bound written via finite-place laws vs. explicit archimedean Frobenius/height RHS (no `P_∞` random law) |
| **Used by** | *abc* (`prices:input`) & ERH (`ERH Thm 4.2`) | Standalone generalization (dated 3 days later!) |
:::

## Exercises

:::exercise Exercise 6.1 · Instructive: Check `diag(1, 32)` at `λ = 1` and `λ = 4`
Take `T = diag(1, 32)` (`p = 2, m = 5, q = 2`).
1. Compute `‖T‖_F²`, sharper `(λ/2) ln(‖T‖_F² / 2)`, and naive `λ ln ‖T‖_F` at `λ = 1, 4`.
2. Compute `loss_2 = ln(2 / (1 + 32^{-λ}))` at `λ = 1, 4` and verify `loss_2 ≤ sharper < naive`.
3. What is `lim_{λ → ∞} loss_2(T; λ)` (in terms of `rank_2(T)`, the rank mod `2`)?

:::hint
`‖T‖_F² = 1025`, `ln 2 ≈ 0.6931`.
:::

:::solution
1. `‖T‖_F² / 2 = 512.5`:
   - `λ = 1`: sharper `= ½ ln(512.5) ≈ 3.1197`, naive `= ½ ln(1025) ≈ 3.4662`.
   - `λ = 4`: sharper `= 2 ln(512.5) ≈ 12.4786`, naive `= 2 ln(1025) ≈ 13.8649`.
2. `λ = 1`: `ln(64/33) ≈ 0.6624` ✓. `λ = 4`: `ln(2/(1+2^{-20})) ≈ 0.6931` ✓.
3. `ln(q / rank_2(T)) = ln(2 / 1) = ln 2 ≈ 0.6931` nats = `1` bit!
:::
:::

:::exercise Exercise 6.2 · Break-This: Dropping `+λ/2` Breaks `Adelic Thm A.1` on `Δ_S(8)`
On `T = Δ_S(8)` (`q = 8`, `λ = 2`, `K = ℚ(i)`, total archimedean weight `1`):
1. Compute the normalized excess `𝔼[P_∞(Δ_S(8))] − H` **with** `+(λ/2) ln q`.
2. Recompute **without** `+(λ/2) ln q` ([[C28]]).

:::hint
`P_∞` scales `H` by the threshold shift minus `λ ln F_∞(Δ_S(8))`, where `F_∞(Δ_S(8)) = √8`.
:::

:::solution
1. With `+(λ/2)`: `(λ/2) ln 8 − λ ln √8 = ln 8 − ln 8 = 0` nats (exact equality!).
2. Without `+(λ/2)`: `0 − 2 ln √8 = −ln 8 ≈ −2.0794` nats `< 0`, violating `∑ n_v (𝔼[P_v] − H) ≥ 0`!
:::
:::

:::exercise Exercise 6.3 · Creative: Saturate the Bost–Chen Sharper Bound With Zero Slack!
On `T = diag(1, 32)` at `λ = 1`, `loss = 0.6624` sits far below `sharper = 3.1197`. Find an infinite family of `q × q` integer matrices `T` that hits **`∑_p loss_p(T; λ) = (λ/2) ln(‖T‖_F² / q)` with zero slack** for every `q ≥ 1` and every `λ > 0`!

:::hint
Force all `q` Smith factors `d_1, …, d_q` to be equal—and all `q` rows orthogonal of equal length!
:::

:::solution
Take **`T = k · I_q`** for any integer `k ≥ 1`!
- Every Smith factor equals `k`, so `loss_p = ln(q / (q |k|_p^λ)) = −λ ln |k|_p`. Summing over all primes `p` gives **`λ ln k`**!
- `‖k I_q‖_F² = q k²`, so `(λ/2) ln((q k²)/q) =` **`λ ln k`**!
**Zero slack at every `k, q, λ`**, while the naive bound `λ ln(√q · k)` overshoots by `(λ/2) ln q`—proving the `1/√q` sharpening is completely optimal!
:::
:::

:::limit Conceptual Limit: Unverified Walls 3 & 4
Everything on `diag(1, p^m)` ([[C9]]), parity-check norm decay ([[C18]]), and `λ/2` sharpness ([[C28]]) is elementary. Beyond them lie **Unverified Wall 3** (`Adelic §§A7–A8` compactness + Hodge-filtration comparison, unformalized per `lean/docs/382.md:24`) and **Unverified Wall 4** (`Simultaneous §2` weak-convergence compactness of probability measures—*Prokhorov's theorem*—closing uncountably many real scales `λ > 0` over `ℚ̄`).
:::

:::source In `openai/math@25d68c071b48`
- **Matrix adelic bound:** `simultaneous/main.tex:96-103, 257-278` ([[C9]]).
- **Adelic comparison over `K` (`+λ/2`):** `adelic/main.tex:447-461, 1683-1838` (**Thm A.1**, **Lem A.11**, [[C18]]).
- **Simultaneous comparison over `ℚ̄`:** `simultaneous/main.tex` (**Thm 1.3**, `ln` nats).
- **Outside reading:** J.-B. Bost & H. Chen (2013), Arakelov slope inequalities.
:::
