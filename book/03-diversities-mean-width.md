# Chapter 3: Diversities & Mean Width — Pricing Hyperedges

Chapter 2 proved a **necessary** condition: any complete geodesic metric space supporting spectral wire diagrams must be `CAT(0)` (and ℓ² if normed). Assuming the **existence** of Euclidean spectral flats (`Euclidean Thm 1.1`, **Unverified Wall 1**), we now return to the question Chapter 1 deliberately left open: given a finite set of points \(S = \{x_1, \dots, x_k\} \subset \mathbb{R}^n\), what is the maximal normalized price of a **`k`-party shared label**
\[
\Delta_S(d) \;=\; \sum_{i=1}^d \bigotimes_{s \in S} e_i^{(s)}?
\]
For any fixed spectral price \(\mathcal{P}\), write \(\delta_{\mathcal{P}}(S) := \mathcal{P}(\Delta_S(d)) / \log_2 d\) (`d ≥ 2`). Combining **Axiom 1** (multiplicativity, \(\Delta_S(d_1 d_2) \cong \Delta_S(d_1) \otimes \Delta_S(d_2)\)) **and Axiom 3** (restriction monotonicity, \(\Delta_S(d) \preceq \Delta_S(d')\) for `d ≤ d'`) makes \(\delta_{\mathcal{P}}(S)\) **strictly independent of `d ≥ 2`**! *(Proof in one line: sandwich \(d_2^k \le d_1^m < d_2^{k+1}\) with `k = ⌊m log_{d_2} d_1⌋`, giving `(k/m) δ(d₂) ≤ δ(d₁) ≤ ((k+1)/m) δ(d₂)` as `m → ∞`!)*

Taking the supremum \(\delta(S) := \sup_{\mathcal{P}} \delta_{\mathcal{P}}(S)\) over all Euclidean spectral points `F ∈ Spec(S)` realizing `dist(s, t) = ‖x_s − x_t‖₂` (now with zero circularity from Chapter 1!), **Theorem 5.3** of `Euclidean` proves **\(\delta(S) = W(S)\)**—the **mean width** of `S`, which in \(\mathbb{R}^2\) equals **half the perimeter of `conv(S)`**!

:::toy Anchor: Compute `W(S)` on a Unit Square — and Why Cut Integrals Overshoot
For the unit square \(S = \{(0,0), (1,0), (1,1), (0,1)\} \subset \mathbb{R}^2\):
- **Diameter** \(\operatorname{diam}(S) = \sqrt{2} \approx 1.4142\).
- **Mean width** \(W(S) = \tfrac{1}{2}\operatorname{perim}(\operatorname{conv} S) = \frac{4}{2} = \mathbf{2.0000}\).
- **Steiner tree length** \(L_{\text{Steiner}}(S) = 1 + \sqrt{3} \approx 2.7321\).

Every finite set in \(\mathbb{R}^2\) obeys \(\operatorname{diam}(S) \le W(S) \le L_{\text{Steiner}}(S)\) (verified on 100 random polygons in [[C13]]!).

In the plot below, we compare three curves on Ch. 1's 3-site collinear tensor \(E_{12}(d)\otimes e_1^{(3)} + e_1^{(1)}\otimes E_{23}(d)\) (wires indexed on `{2, …, d+1}`, `W = 2`, so the `soft₂` upper bound is `log₂ d + 2 = 6.0` bits at `d = 16`): summing the two cut log-ranks gives `2 log₂(d + 1) ≈ 8.175` bits, overshooting by **`+2.175` bits** ([[C4]]!). *(To drag polygon corners and watch `W(S)` move live, hop back to Chapter 1's hero widget.)*
:::

[[WIDGET:cut-integral-plot]]

:::principle Why `δ(S) = W(S)` — Definition, Behrend Upper Bound, and `T + (−T)` Proof (`ew.tex`, Followed!)
Define **mean width** in \(\mathbb{R}^n\) as the normalized average projection length onto a random unit direction \(u \in S^{n-1}\):
\[
W(S) \;:=\; \kappa_n\,\mathbb{E}_{u \sim \mathrm{Unif}(S^{n-1})}\!\Bigl[\max_{x \in S}\langle u, x\rangle - \min_{x \in S}\langle u, x\rangle\Bigr],
\]
with \(\kappa_n = \sqrt{\pi}\,\Gamma\!\bigl(\frac{n+1}{2}\bigr)/\Gamma\!\bigl(\frac{n}{2}\bigr)\) (so \(\kappa_2 = \pi/2\), \(\kappa_3 = 2\); equivalently \(\sqrt{\pi/2}\,\mathbb{E}_{g\sim\mathcal{N}(0,I)}[\max_S \langle g,x\rangle - \min_S \langle g,x\rangle]\)). Since a segment of length \(\ell\) projects to \(\ell|\cos\theta|\) with average \(2\ell/\pi\), multiplying by \(\kappa_2 = \pi/2\) returns exact length \(\ell\); summing over boundary edges of any convex polygon in \(\mathbb{R}^2\) gives **`W(S) = ½ perim(conv S)`** ([[C1]]). *(Convention note: in \(\mathbb{R}^2\), classical convex geometry divides by `π` instead of `2`, so \(W_{\text{here}}(S) = (\pi/2)\,w_{\text{standard}}(S)\); in \(\mathbb{R}^n\), the factor is \(\kappa_n\).)*

1. **Upper bound on every triangle (`δ(T) ≤ ½ perim(T) = W(T)`) via Behrend 3-AP-free sets (`ew.tex:120–138`):**
   Take a subset \(B \subset \{1, \dots, N\}\) with **no nontrivial 3-term arithmetic progression** (`b₁ + b₂ = 2b₃ ⇒ b₁ = b₂ = b₃`).
   - *Who holds which index?* Place **three wires**: `E_{ab}(N)` carrying `i ∈ [N]`, `E_{bz}(2N)` carrying `j ∈ [2N]`, and `E_{za}(3N)` carrying `k ∈ [3N]`. Thus **party `a` sees `(i, k)`**, **party `b` sees `(i, j)`**, and **party `z` sees `(j, k)`**—so all three filters **`j − i ∈ B`**, **`k − j ∈ B`**, and **`k − i ∈ 2B`** are **100% local**!
   - *Concrete 3-element toy (`N = 4, B = {1, 2, 4}`):* Fix `i = 1` and check all `3 × 3 = 9` pairs `(b₁, b₂) ∈ B × B` for `b₁ + b₂ ∈ 2B = {2, 4, 8}`:
     - Only the 3 diagonal pairs `(1,1)↦2`, `(2,2)↦4`, `(4,4)↦8` survive!
     - All 6 off-diagonal pairs (`1+2, 2+1 ↦ 3`; `1+4, 4+1 ↦ 5`; `2+4, 4+2 ↦ 6`) are killed!
   - Thus the 3-wire product restricts cleanly to \(\Delta_{abz}(N|B|)\) ([[C12]]!). By Behrend's sphere-shell trick (integer vectors on a Euclidean sphere contain no 3 collinear points, giving `|B| = N^{1 − o(1)}`), taking logs yields
     \[
     \delta(\{a, b, z\})\,\log_2\bigl(N|B|\bigr) \;\le\; \bigl(\|a-b\| + \|b-z\| + \|z-a\|\bigr)\log_2 N + O(1)
     \;\Longrightarrow\; \delta(T) \;\le\; \tfrac{1}{2}\operatorname{perim}(T) \;=\; W(T),
     \]
     which holds for **every triangle `T ⊂ ℝⁿ`** (in *any* dimension `n`, since 3 points always span a 2D plane!). *(In `ℝ²`, `k`-cycles with sphere-shell sets forbidding nontrivial averages `(b₁ + ⋯ + b_{k-1})/(k−1) ∈ B` also bound convex `k`-gons directly—note that in `ℝ³`, a single Hamiltonian cycle on a regular unit tetrahedron has half-length `2.0 > W ≈ 1.825`, so general `ℝⁿ` polytopes use Step 2 below instead!)*

2. **Exact equality `δ(K) = W(K)` in *all* dimensions `ℝⁿ` (`ew.tex:180–255`):**
   Extend `δ` from finite point sets to **convex polytopes `K`** via their vertex sets (`δ(K) := δ(vert(K))`, noting translation/rotation invariance). First, observe **Minkowski subadditivity**: placing one leg per vertex pair `(x_i, y_j)` of `K` and `L` at `½(x_i + y_j)` gives \(\delta(K + L) \le \delta(K) + \delta(L)\) (where \(K + L := \{x + y : x \in K, y \in L\}\) is the Minkowski sum!), which immediately implies `δ` is **Lipschitz in Hausdorff distance**.
   - **Segments are additive:** Adjoining copies of segment `[0, v]` one step at a time (submodularity of diversities, Bryant–Tupper 2012) gives \(m|v| \le \delta(K + [0, mv]) \le \delta(K) + m(\delta(K + [0, v]) - \delta(K))\); letting `m → ∞` forces **`δ(K + [0, v]) = δ(K) + |v|`**!
   - **Triangles are additive (zero "flat duality" needed!):** For *any* triangle `T` with oriented edge vectors `e₁, e₂, e₃`, the Minkowski sum **`T + (−T)`** equals the sum of the three edge segments `[0, e₁] + [0, e₂] + [0, e₃]`! By segment additivity, subadditivity, and Step 1 (`δ(±T) ≤ W(T)`):
     \[
     \delta(K) + 2W(T) \;=\; \delta(K + T + (-T)) \;\le\; \delta(K + T) + W(T) \;\le\; \delta(K) + 2W(T).
     \]
     Equality throughout forces **`δ(K + T) = δ(K) + W(T)`**!
   - **General polytopes (Schneider's triangle-density theorem):** Any support function \(s_K(u) := \max_{x \in K} \langle u, x \rangle\) can be approximated uniformly on \(S^{n-1}\) by a difference `s_{P_+} − s_{P_-}` of Minkowski sums of scaled triangles (`ew.tex Lem 5.4`, citing Schneider 1996). Using Lipschitz continuity, triangle additivity of both `δ` and `W`, and sending the approximation error `ε → 0` forces **`δ(K) = W(K)`** for every convex body `K ⊂ ℝⁿ`!
:::

:::principle Design Intuition: What Adding a Point Costs in `W(S)`
- **Collinear relay or interior point is FREE:** Adding `p ∈ conv(S)` adds `0` to `W(S)`. (Part II exploits this: pushing an apex slightly off a segment by height `η` buys 2D separation for only `O(η²)` width!)
- **Hyperedge savings:** On an equilateral triangle of side `1`, a shared label costs `W = 1.5`, whereas two wires cost `2.0` and three cost `3.0`.
:::

:::axisswap Comparing Metric Diversities (`diam`, `W`, `L_Steiner`, and Trees)
- **Diameter `diam(S)`:** Always `≤ W(S)`, blind to extra corners.
- **Steiner tree `L_Steiner(S)`:** Always `≥ W(S)` ([[C13]]).
- **CAT(0) tripod:** On a unit-arm `(1, 1, 1)` tripod, Euclidean projection formulas no longer apply, and half-perimeter (`6/2 = 3`) equals Steiner length (`1 + 1 + 1 = 3`)—yet **Case Study 2 (MM 9/4)** shows negative curvature pushes the shared-label rate **`D` strictly below `3` (`D = 8/3`)**, breaking Euclidean's `perim / W = 2` cap!
:::

## Exercises

:::exercise Exercise 3.1 · Instructive: Compute `diam`, `W`, and `L_Steiner` on a `3–4–5` Right Triangle
Take \(S = \{(0, 0), (3, 0), (0, 4)\}\).
1. Compute `diam(S)` and `W(S) = ½ perim(S)`. Check projections onto `u_θ = (cos θ, sin θ)` at `θ = 0°, 90°, 45°, 135°` and multiply their 4-angle average by `π/2`.
2. Using the standard Fermat-point identity \(L_{\text{Steiner}}^2 = (a^2 + b^2 + c^2)/2 + 2\sqrt{3}\cdot\text{Area}\) (valid when all angles `< 120°`), verify `L_Steiner(S) ≈ 6.77` and check the bracket.
3. Add `(1, 1)` to `S`: what happens to `W(S)`?

:::hint
Perimeter is `12`. For `θ = 45°`, the projections of `(0,0), (3,0), (0,4)` are `0, 3/√2, 4/√2` (max − min = `4/√2`).
:::

:::solution
1. `diam = 5`, **`W = 12/2 = 6`**. Widths at `0°`, `90°`, `45°`, `135°`:
   - `0°`: `3`, `90°`: `4`, **`45°`: `4/√2 ≈ 2.83`**, **`135°`: `7/√2 ≈ 4.95`**.
   Average `≈ 3.695`, times `π/2 ≈ 5.80` (already near `6.00` from just 4 angles!).
2. \(L_{\text{Steiner}}^2 = 25 + 12\sqrt{3} \approx 45.785 \implies L_{\text{Steiner}} \approx 6.77\). Bracket: **`5 ≤ 6 ≤ 6.77`** ✓.
3. Since `1 > 0`, `1 > 0`, and `4(1) + 3(1) = 7 < 12`, `(1, 1)` lies strictly inside `conv(S)`, so **`W(S)` stays `6`**!
:::
:::

:::exercise Exercise 3.2 · Break-This: Break the Behrend Restriction with a Single 3-AP
Start with `B = {1, 2, 4, 5, 10, 11, 13, 14} ⊂ {1, …, 15}`.
1. Explain why `B` is 3-AP-free (subtract `1` and think in base `3`).
2. Add **`3`** to `B` (`B' = B ∪ {3}`). Fix `i = 1` and find **ALL** triples `(1, j, k)` with `j − 1 ∈ B'`, `k − j ∈ B'`, and `k − 1 = 2 · 3 = 6`. Explain what breaks in \(\Delta_{abz}\).

:::hint
Find **every** ordered pair `(b₁, b₂) ∈ B' × B'` summing to `6`—don't forget `2` and `4` are in `B`!
:::

:::solution
1. `B − 1 = {0, 1, 3, 4, 9, 10, 12, 13}` consists of integers `< 15` whose base-3 digits lie in `{0, 1}`. Setting `x' = b₁ − 1, y' = b₂ − 1, z' = b₃ − 1`, the equation `x' + z' = 2y'` has no base-3 carry (`0 + 1 = 1` is never `2·0` or `2·1`), forcing `x' = y' = z'` digitwise.
2. With `3 ∈ B'`, `b₁ + b₂ = 6` has **FIVE** ordered solutions:
   - `(1, 5) → (1, 2, 7)`
   - `(2, 4) → (1, 3, 7)`
   - `(3, 3) → (1, 4, 7)`
   - `(4, 2) → (1, 5, 7)`
   - `(5, 1) → (1, 6, 7)`
   All four off-diagonal pairs (`j − 1 ≠ k − j`) contaminate the diagonal and destroy the restriction to \(\Delta_{abz}\)!
:::
:::

:::exercise Exercise 3.3 · Creative: Collinear Equality & the Reuleaux Normalization Trap
1. When does a finite set `S ⊂ ℝ²` (`|S| ≥ 2`) hit `diam(S) = W(S) = L_Steiner(S)`?
2. A **Reuleaux triangle** of diameter `1` has *constant width `1`* in every direction. Why does **our** functional give **`W(Reuleaux) = π/2 ≈ 1.571`** instead of `1`?

:::hint
Recall Barbier's theorem: every curve of constant width `1` has perimeter `π`.
:::

:::solution
1. Precisely when `S` is **collinear** (segment length `L` ⇒ `diam = W = L_Steiner = L`). Any `≥ 3` non-collinear points strictly satisfy `diam < W` by the triangle inequality.
2. Our normalization sets `κ₂ = π/2` so a unit segment has `W = 1`, giving `W(S) = ½ perim(conv S) = (π/2) · w_standard(S)`. For a Reuleaux triangle (`perim = π`), `W = π/2 ≈ 1.571`—a classic convention trap!
:::
:::

:::limit Conceptual Limit: Exact Hyperedges Only
Chapters 1–3 assume exact tensor equality—no rounding, noise, or prime moduli. Chapter 4 adds **two incompatible errors at once**.
:::

:::source In `openai/math@25d68c071b48`
- **Behrend wire-to-triangle restriction:** `euclidean/ew.tex:120-138` (§5.1). Checked in [[C12]].
- **Mean width, `T + (−T)`, & triangle density:** `euclidean/ew.tex:180-255` (**Thm 5.3** `δ(V) = W(V)`). Checked in [[C1]] & [[C13]].
- **Diversities:** D. Bryant & P. Tupper (2012), cited in `atg/main.tex` and `simultaneous/main.tex`.
- **Outside reading:** R. Schneider, *Convex Bodies: The Brunn–Minkowski Theory*; F. Behrend (PNAS 1946).
:::
