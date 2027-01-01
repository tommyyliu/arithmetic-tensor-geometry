# Chapter 6: Local Laws & the Adelic Product Formula

Chapters 1–5 worked one prime at a time: pick `2^q`, cap `b`, pay a Banaszczyk tax, export to one place. That shines for single-prime problems (Leopoldt, CS 3), and breaks down when an obstruction spreads across **arbitrarily many primes simultaneously** (*abc* and ERH, CS 4–5).

The December 2026 **Adelic** and **Simultaneous** papers switch paradigms: **replace one-prime perturbations with random local prices `P_v` at every place `v` of a number field `K` at once!**

*Unit change:* Starting here (`Adelic`, `Simultaneous`, *abc*, *ERH*), the preprints switch from `log₂` (**bits**) to **`ln` (nats)** (`1 bit = ln 2 ≈ 0.6931 nats`). Every homogeneous inequality simply rescales by `ln 2`, leaving dimensionless quantities like `W(S)` and `λ` unchanged!

:::toy Anchor: One Diagonal Matrix & One Missing `λ/2` (`Simultaneous §1`)
Look at a `q × q` nonsingular integer matrix `T` with Smith diagonal factors `d_1, …, d_q ∈ ℤ_{>0}` (for instance `T = diag(1, p^m)` with `m ≥ 1`, so `q = 2`).
At each prime `p` and scale `λ > 0`, define the **`p`-adic depth loss**:
\[
\operatorname{loss}_p(T; \lambda) \;:=\; \ln\!\left(\frac{q}{\sum_{j=1}^q |d_j|_p^\lambda}\right).
\]
On `T = diag(1, p^m)`: as `λ → 0`, `loss_p → 0`; as `λ → ∞`, `loss_p → ln(2 / 1) = ln 2` (tracking `rank_p(T) = 1`!).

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

:::principle The Exact `Adelic Thm A.1` Statement & Bridge (`adelic/main.tex:386–461`)
For a finite set of sites `S ⊂ ℝ²` and a **totally imaginary** number field `K` (chosen so every archimedean place is complex, avoiding any real-vs-complex norm split), **`Adelic Thm A.1`** pairs a single geometric price `H` (`soft_{W(S)}`, invariant under nonzero scalars) with, for each `λ > 0` and each place `v`, a **random local price `P_v`** over `K_v` satisfying:
- **Scalars & norm-1 maps:** `P_v(c) = λ ln |c|_v`, and local linear maps of operator norm `≤ 1` cannot increase `P_v`.
- **Two exact inequalities (`Thm A.1 (3)`):** Letting `F_v(T)` be the local norm (Euclidean/Frobenius at `v | ∞`, max entry norm at finite `v`),
  \[
  P_v(T) \;\le\; H(T) + \lambda\ln F_v(T),
  \qquad
  \sum_v n_v\,\bigl(\mathbb{E}[P_v(T)] - H(T)\bigr) \;\ge\; 0.
  \]
  *(Check a scalar `T = c ∈ K^×`: `H(c) = 0`, `F_v(c) = |c|_v`, `P_v(c) = λ ln |c|_v`, so the first inequality is tight everywhere and the second reduces straight to the **product formula** `∑_v n_v ln |c|_v = 0`!)*

**Check the matrix toy with zero sign flips (`T = diag(1, p^m)`, `q = 2`, `W = 1`, `H(T) = ln 2`):**
- **At finite `v | p`:** `F_p(T) = 1`, and `soft_1` gives `P_p(T) = ln(1 + p^{-mλ}) ≤ H(T)`, so **`P_p(T) − H(T) = −loss_p(T; λ)`** (`≤ 0`). All other finite places give `P_v − H = 0`.
- **At infinity `v | ∞`:** `F_∞(T) = ‖T‖_F`, and `P_∞(T) = H(T) + (λ/2) ln(‖T‖_F² / q)` (so for `H(T) = ln q`, this expands to `λ ln F_∞(T) + (1 − λ/2) ln q`, satisfying `P_∞ ≤ H + λ ln F_∞` with slack `(λ/2) ln q`!).
- **Product inequality `∑_v n_v (P_v − H) ≥ 0`:** reads **`−loss_p(T; λ) + (λ/2) ln(‖T‖_F² / 2) ≥ 0`** — reproducing the Anchor identically, with **zero slack** on `k · I_q`!

**Why `soft_{W(S) + λ/2}` appears *only* at infinity (`adelic/main.tex:400–405, 453–461`):**
At `v | ∞`, the direct-sum rule switches from `soft_{W(S)}` to **`soft_{W(S) + λ/2}`**, so `Δ_S(q)` has value `P_∞(Δ_S(q)) = (W(S) + λ/2) ln q = H(Δ_S(q)) + λ ln F_∞(Δ_S(q))` (since `F_∞(Δ_S(q)) = √q`).
*Why can't we drop `+(λ/2)`?* Contract `Δ_S(q)` by the operator-norm-`1` map `v ↦ ⟨u/√q, v⟩` (`u = (1, …, 1)`), sending it to the **scalar `√q`**. By operator-norm-`1` monotonicity (`Thm A.1 (2)`), `P_∞(Δ_S(q)) ≥ P_∞(√q) = λ ln √q = (λ/2) ln q` **even as `W(S) → 0`!** Without `+(λ/2)`, `P_∞(Δ_S(q))` would drop to `W(S) ln q < (λ/2) ln q` whenever `W(S) < λ/2` (falling short by `−(λ/2) ln q < 0` at `W → 0`, [[C28]]!).

*(Where the randomness comes from: in `adelic`, `P_v` averages over random linear parity checks / coset masks over `𝔽_2` that thin unwanted norm mass by `2^{-k}`, [[C18]].)*
:::

:::axisswap `Adelic Thm A.1` (Dec 11) vs. `Simultaneous Thm 1.3` (Dec 14)

| Feature | **Adelic `Thm A.1` (Dec 11)** | **Simultaneous `Thm 1.3` (Dec 14)** |
| --- | --- | --- |
| **Base field** | Fixed totally imaginary number field `K` | Algebraic closure `ℚ̄` (all `K` at once) |
| **Scope** | Fixed finite list of tensors over `K` | **All** integral tensors simultaneously |
| **Scale `λ`** | Fixed `λ > 0` | **All** `λ > 0` simultaneously (via Prokhorov compactness) |
| **Archimedean side** | Random `P_v` with `soft_{W(S)+λ/2}` at `v | ∞` | Bound written via finite-place laws vs. explicit archimedean Frobenius/height RHS (no `P_∞` random law) |
| **Used by** | *abc* (`prices:input`) & ERH (`ERH Thm 4.2`) | Standalone generalization (dated 3 days later!) |
:::

:::axisswap Two Cleaner Formulations from `constantterm/gln-A` (Eliminating Clutter!)
Reading `constantterm/gln`'s `Model/` and `Lift/Height/` packages (*Followed* directly in Lean) surfaces two remarkably crisp ways to think about **why** local-global bounds hold—stripping away much of `adelic/main.tex`'s notation:

1. **Minimality + homogeneity kills adelic constants in 3 lines (`Geodesic/Liouville.lean`, `IsMinimal.obeysLiouville`):**
   Suppose `F` is minimal among spectral functionals sharing distance `d_F`, and scaling-homogeneous (`F(t·y, a) = F(y, a)^t`). Given any adelic Liouville constraint with additive log-mass error `M·h`, pick `H ≤ F` obeying it with `H.dist = F.dist`, and apply the **tensor-power trick** by rescaling the plane by `t ≥ 1`:
   \[
   H(a)^t \;\le\; H(t \cdot \mathrm{id},\, a) \;\le\; \exp(x t + M h) \;\implies\; H(a) \;\le\; \exp\!\bigl(x + M h / t\bigr) \xrightarrow{t \to \infty} \exp(x)!
   \]
   That single scaling limit explains *why* a minimal curved geodesic functional automatically absorbs local-global Liouville bounds with **zero** leftover constant. (And in `Model/Gaussian/ProductFormula/LocalDegree.lean`, the finite-place `loss_p` reappears verbatim as **`defect_𝔭(v, p) = J(v, p) − Δ_𝔭(v, p)`**, obeying the Hadamard product formula `∑ ν_𝔭 defect_𝔭 ≤ ∑ log rowNorm_j(v)`!)

2. **Local-global height as Moreau–Yosida inf-convolution (`Lift/Height/Lipschitz.lean` — checked in [[C30]]):**
   For a finite weighted sum of **local Busemann pairings** `T(ξ) = ∑_{𝔭 ∈ S} ν_𝔭 β_𝔭(ξ, u_𝔭)` with total Lipschitz constant `G = ∑ ν_𝔭 ‖u_𝔭‖`, `gln-A` regularizes the Arakelov height epigraph `ℋ_A` into
   \[
   \operatorname{lipschitzHeight}(\Lambda, T, x) \;:=\; \inf_{(\xi, c) \in \mathcal{H}_A} \bigl(c - T(\xi) + \Lambda\,\operatorname{dist}(\xi, x)\bigr).
   \]
   - **Why `Λ ≥ G` is exact dual feasibility:** If `Λ < G` and a cone ray satisfies `T(ξ) > c + Λ‖ξ‖`, scaling `ξ` sends the infimum straight to **`−∞`**!
   - **Two-line shift bounds (`eq. (1a)`):** For every `Λ₀ ≥ 0`, the triangle inequality gives
     \[
     H(\Lambda_0, 0, x) - T(x) \;\le\; H(\Lambda_0 + G, T, x) \;\le\; H(\Lambda_0 + 2G, 0, x) - T(x),
     \]
     turning local prime tilts `T` into clean upper/lower envelopes of the pure height `H(·, 0, x)`! (Tested on `ℝ_{≥0}²` in [[C30]]: `−0.5 ≤ 1.0 ≤ 1.0`!)
:::

:::axisswap One Axiom Unifying Ch. 4 & Ch. 6 (`Family 389`, Paper I `Def. 2.1` & `Thm 2.2`)
In the Dec 30 **Arithmetic Tensor Curve** series (`I/paper.tex:1148–1192`, *Followed*; citing J. Rodgers, Dec 15, 2026), Ch. 4's dyadic truncation and Ch. 6's multi-place product formula collapse into a **single test at `p = 2`**: letting `R_a D` be the centered residue array of an integer tensor `D` modulo `2^a` and `φ = exp(τ / w)`, call a rational Euclidean price **admissible** if
\[
a \ge 2,\quad 0 < \|R_a D\|_2 < 2^{a-1} \;\Longrightarrow\; \varphi(R_a D) \le 4a\,\varphi(D).
\]
- **Why `4a` cannot be dropped ([[C31]]):** Even for `φ = rank` on `D = [[1, 2^{a−1}−1], [2, 2^a−2]]` (`a ≥ 4`), `det(D) = 0` (`rank = 1`), yet `R_a D = [[1, 2^{a−1}−1], [2, −2]]` lies inside `‖R_a D‖₂ < 2^{a−1}` (`√58 ≈ 7.62 < 8` at `a = 4`) while jumping to `det = −2^a ≠ 0` (**`rank = 2 > 1`**)!
- **Theorem 2.2 (*Reported*):** This single `V = {2}` condition is **equivalent** to the multi-place projective height bound over **every** number field `F` and finite set of places `V`: if tensors `D_{v,k}` save `kδ` in price while approximating `T^{⊗k}` within `e^{−ka_v}` at every `v ∈ V` (`δ, a_v > 0`), then `∑_{v∈V} n_v a_v ≤ h(T)`! *(Sanity check on `T = diag(1, 2)` at `k = 8`, keeping `j ≤ 2` factors of `2`: `rank = 37 < 256`, `δ ≈ 0.2418`, `a_2 = (3/8) ln 2 ≈ 0.2599 ≤ ½ ln 5 ≈ 0.8047 = h(T)`, [[C31]].)*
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
3. For an integer matrix whose non-unit Smith factors are all divisible by `p`, `∑ |d_j|_p^λ → rank_p(T)`, so `lim_{λ → ∞} loss_p(T; λ) = ln(q / rank_p(T))` = `ln(2 / 1) = ln 2 ≈ 0.6931` nats = `1` bit!
:::
:::

:::exercise Exercise 6.2 · Break-This: Dropping `+λ/2` Violates `Adelic Thm A.1 (2)` on `Δ_S(8)`
On `T = Δ_S(8)` (`q = 8`, `λ = 2`, `K = ℚ(i)`, total archimedean weight `1`), take the limit `W(S) → 0` (bringing all sites together, so `H(Δ_S(8)) = W(S) ln 8 → 0`) and recall the norm-`1` contraction to the scalar `√8` gives `P_∞(Δ_S(8)) ≥ λ ln √8 = (λ/2) ln 8`:
1. Compute `P_∞(Δ_S(8)) − λ ln √8` **with** `+(λ/2) ln q` (at `W(S) → 0`).
2. Recompute **without** `+(λ/2) ln q` ([[C28]]).

:::hint
With `soft_{W(S)+λ/2}`, `P_∞(Δ_S(8)) = (W(S) + λ/2) ln 8`; without `+(λ/2)`, it is just `W(S) ln 8`.
:::

:::solution
1. With `+(λ/2)`: `(0 + λ/2) ln 8 − λ ln √8 = ln 8 − ln 8 = 0` nats (exact equality—operator-norm-`1` monotonicity holds!).
2. Without `+(λ/2)`: `0 − 2 ln √8 = −ln 8 ≈ −2.0794` nats `< 0`, violating **`Thm A.1 (2)`** (`P_∞(Δ_S(8)) ≥ P_∞(√8)`) for every `W(S) < λ/2 = 1`!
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
- **Adelic comparison over `K` (`+λ/2`):** `adelic/main.tex:386-461, 1683-1838` (**Thm A.1**, **Lem A.11**, [[C18]]).
- **Simultaneous comparison over `ℚ̄`:** `simultaneous/main.tex` (**Thm 1.3**, `ln` nats).
- **Outside reading:** J.-B. Bost & H. Chen (2013), Arakelov slope inequalities.
:::
