# Chapter 2: Forced Geometry — Why Algebra Demands `ℓ²` and `CAT(0)`

In Chapter 1 we turned Strassen's dual certificates \(F \in \operatorname{Spec}(\mathcal{S})\) into logarithmic spectral prices \(\mathcal{P}(T) = \alpha \log_2 F(T)\) and wire distances \(\operatorname{dist}(s, t) = \mathcal{P}(E_{st}(2))\) on abstract sites. At first glance, almost any metric space \((X, \operatorname{dist})\) might arise: Manhattan (ℓ¹), Chebyshev (ℓ^∞), a sphere, or a tree.

Here is the first deep surprise of the theory: **almost every metric fails.**
As soon as a complete geodesic metric space \((X, \operatorname{dist})\) realizes spectral wire metrics on all finite subsets, it is forced to obey the **`CAT(0)` nonpositive curvature inequality**—and if it is a normed vector space, its norm is forced to be **isometric to Euclidean space (ℓ²)**!

:::toy Anchor: One Parallelogram, One Violation
For any norm \(\|\cdot\|\) on \(\mathbb{R}^2\), let \(\|f\|_* := \sup_{\|v\|\le 1} |f(v)|\) be its **dual norm**. Test the **dual parallelogram inequality**:
\[
\|t f + u g\|_*^2 + \|t f - u g\|_*^2 \;\le\; 2(t^2 + u^2)
\]
for all unit dual vectors \(\|f\|_* = \|g\|_* = 1\) and all real weights \(t, u > 0\).

- **In ℓ²:** The dual norm is ℓ², and this holds with **exact equality**!
- **In ℓ^∞ (Chebyshev):** The dual norm is ℓ¹. At `f = (1, 0), g = (0, 1), t = u = 1`, RHS `= 2(1 + 1) = 4`, while `‖f ± g‖₁ = 2`, giving LHS `= 2² + 2² = 8 > 4`!
- **From `≤` to exact equality `=` (Jordan–von Neumann):** Once the inequality holds for all unit `f, g` and all `t, u > 0`, apply it to arbitrary `a, b ∈ V*` by setting `t = ‖a‖_*, u = ‖b‖_*` (trivial if `a = 0` or `b = 0`), yielding \(\|a+b\|_*^2 + \|a-b\|_*^2 \le 2(\|a\|_*^2 + \|b\|_*^2)\). Then substitute `a' = a + b` and `b' = a − b` (trivial if `a = ±b`, where equality already holds!) to get `‖2a‖_*² + ‖2b‖_*² ≤ 2(‖a+b‖_*² + ‖a−b‖_*²)`, which *reverses* the inequality to `≥`! Thus `≤` **forces exact equality `=`**—so by Jordan–von Neumann, the dual norm (and hence the finite-dimensional primal norm!) is isometric to ℓ²!
:::

Slide the norm exponent `p` and angle in the interactive crossing widget below (checked in [[C5]] and [[C10]]):

[[WIDGET:crossing-rigidity]]

:::principle How a Wire Crossing Forces `ℓ²` and `CAT(0)` (`Euclidean` §4, Followed!)
Why do *dual norms*, *squares* (`²`), and *`CAT(0)`* show up when wires cost `distance × log₂ d`? Here is the actual mechanism from `euclidean/curvature.tex` (with zero hidden `H ~ k²` contradiction!):

1. **Graded exterior algebra over `ℤ` (no fractions allowed!):** In Chapters 4–5 we need spectral proofs over `ℤ` and finite fields (where `1/n!` denominators break!). On the exterior algebra \(\bigwedge \mathbb{Z}^{\ge 0}\) (whose basis consists of finite subsets \(I \subset \mathbb{Z}_{\ge 0}\)), left wedge `c_i` and signed deletion `a_j` satisfy
   \[
   a_j c_i + c_i a_j = \delta_{ij}\,I, \qquad c_i c_j + c_j c_i = 0 \qquad (\text{exact over }\mathbb{Z}!).
   \]
   Assign each basis subset `I` weight \(h(I) := \sum_{i \in I}(i + \tfrac{1}{2})\), and let \(D(H)\) be the **number of basis subsets with `h(I) ≤ H`**. *(No physics is required here; in physics language, this is a free-fermion Fock space, subsets are occupation states, and `h` is energy.)* By distinct-odd-parts asymptotics (Euler's generating function + Hardy–Ramanujan saddle point; checked by DP in [[C14]]),
   \[
   \log_2 D(H) \;\sim\; c\sqrt{H}, \qquad c = \frac{2\sqrt{\pi^2/12}}{\ln 2} = \frac{\pi}{\sqrt{3}\,\ln 2} \approx 2.6168!
   \]
2. **The integral crossing identity (`Thm 4.1`, [[C20]]):** Using formal Laurent series \(Y_I(z), Y_J(w)\) built from `c_i, a_i` (`|I| = |J|`), their two orderings `T_+` and `T_-` satisfy
   \[
   (z - w)^L\bigl(Y_I(z) Y_J(w) - (-1)^{|I|^2} Y_J(w) Y_I(z)\bigr) \;=\; C_{IJ}\!\sum_{s\in\mathbb{Z}} z^{-s-1} w^s\,\mathrm{Id},
   \]
   where `C_{IJ}` is a **unimodular integer determinant block** (`det C = ±1`, tested matrix-by-matrix in Lab 2!). Why does weight scale as `n²`? Packing `k` *distinct* indices into `I` requires weight at least \(\tfrac{1}{2} + \tfrac{3}{2} + \dots + (k - \tfrac{1}{2}) = k^2 / 2\)! So at scale `n` with `~ t n` modes in direction `f` and `~ u n` modes in direction `g`, setting `S := t² + u²` and picking any weight split `−S < δ < S` routes `T_+` and `T_-` through basis subsets of weight **`H_± ≈ (S ± δ) n²`**, whose log basis counts are **`log₂ D(H_±) ≈ c n √(S ± δ)`**—at the **exact same linear-in-`n` scale** as the terminal wires!
3. **Why `‖tf + ug‖_*² + ‖tf − ug‖_*² ≤ 2(t² + u²)` (`Lem 4.2`):** Take smooth unit vectors `x, y` in a normed plane with norm derivatives (unit dual vectors) `f, g ∈ V*`. Place four terminals at `x, −x, y, −y`.
   - On `T_+`, pair `{x, y}` against `{−x, −y}` by inserting two auxiliary relay centers at **`±ε z_+`** (where `‖z_+‖ = 1` attains `A_+ := ‖tf + ug‖_*`). Moving the centers out by `ε` **shortens** the terminal wires linearly to `t‖x − ε z_+‖ + u‖y − ε z_+‖ = t + u − ε A_+ + o(ε)`, while adding a bridge wire between the two centers (distance `2ε`) carrying the `D(H_+)` basis subsets, costing **`+ε √(S + δ) + o(1)`** (after absorbing `c` into the distance scaling)!
   - On `T_-`, pair `{x, −y}` against `{−x, y}` using centers `±ε z_-` (`A_- := ‖tf − ug‖_*`, derivative at `−y` is `−g`), giving **`t + u − ε(A_- − √(S − δ)) + o(ε)`**!
   - If `A_+² + A_-² > 2S`, pick `S − A_-² < δ < A_+² − S`: **both** linear savings `A_± − √(S ± δ)` are strictly positive! By subadditivity under `T_+ + T_-`, for small fixed `ε` and large `n`, this beats the target's `t + u`—contradiction!
   (Convex hull + continuity extends `≤` from smooth unit derivatives to all unit dual vectors `f, g`, and Jordan–von Neumann finishes `ℓ²`!)
4. **How `ℓ²` upgrades to `CAT(0)` on a general metric space (`Lem 4.4`, `Thm 4.3`):** No vector-space shortcut is assumed! Instead, inside a complete geodesic spectral space `X`:
   - First, the wire metric makes distances between corresponding points of two geodesics **convex** (Busemann convexity).
   - Second, take three points `x, y, z ∈ X` and midpoint `m` of geodesic `[x, y]`. Rescale distances around `m` by `j → ∞` (**pointed ultralimit / tangent cone**): convexity turns the three segments from `m` into linearly-separating rays spanning 2D **sectors** whose pullback distances form a seminorm. By **Step 3 (`Lem 4.2`)**, every nondegenerate sector is forced to be **Euclidean**!
   - Finally, the rays to `x` and `y` point opposite (`180°`), so their Euclidean angle cosines `u, v` with the ray to `z` obey `u + v ≤ 0` by the triangle inequality. Pulling back via monotonicity gives the **`CAT(0)` CN-inequality**:
     \[
     \operatorname{dist}(z, m)^2 \;\le\; \tfrac{1}{2}\operatorname{dist}(z, x)^2 + \tfrac{1}{2}\operatorname{dist}(z, y)^2 - \tfrac{1}{4}\operatorname{dist}(x, y)^2!
     \]
   Multiplying both sides by `4` yields `4 dist(z, m)² + dist(x, y)² ≤ 2 dist(z, x)² + 2 dist(z, y)²`—the parallelogram inequality for `v = x − z, w = y − z`!
:::

Test the exact integer pairing blocks `C_{IJ}` (`det C = ±1`, mode-level crossing split `T_+ + T_- = C_{ij} · Id`) right here in Lab 2 ([[C20]]):

[[WIDGET:lab-fermion]]

*(Here `L = h(I) + h(J) − 1` is the pole-canceling power of `(z − w)`, and `T_+, T_-` are the two orderings of the fields `Y_I(z), Y_J(w)` across the cut—Lab 2 lets you inspect those integer matrices directly for small indices!)*

:::axisswap Swapping Fermions for Bosons, or Flat `ℝⁿ` for Negative Curvature
- **Bosons (`[a_i, a_j†] = δ_{ij}`) instead of fermions:** Bosons still have `log D(H) = O(√H)`, *but* repeated modes produce factorial factors (`n!`) inside the pairing blocks `C_{IJ}`—so *inverting* `C` introduces `1/n!` denominators, which break integer/characteristic-`p` constructions! Fermions keep `det C = ±1` cleanly over `ℤ` (crucial for Chapters 4–5).
- **Allowing negative curvature (metric trees / tripods):** The CN-inequality allows **strict** inequality (`<`). A unit-arm `(1, 1, 1)` tripod satisfies `1 < 3` (and a `(2, 2, 3)` tripod satisfies `9 < 21`, [[C10]])—a geometric freedom exploited in Part II, Case Study 2 (**MM 9/4**).
:::

:::axisswap Same Core, Different Seed: Exterior Algebra vs. Buneman's 4-Point Condition (`constantterm/gln`)
Comparing `openai/math` with the independent Anthropic-lineage formalization **`constantterm/gln`** (Dec 29, 2026) exposes what is *fundamental* here versus what is an *implementation choice*. **The graded exterior algebra `⋀ℤ^{≥0}` and `C_{IJ}` blocks are one way to force non-planarity—not the only way.**

1. **`gln-A` (`NonTreeFunctional/` — *Followed* in Lean, *Derived & Checked* in [[C30]]):** Instead of constructing an explicit crossing identity, **`PlaneNet.hasNonTreeFunctional`** proves by contradiction that there exists a Strassen functional `F` on `Fin 4` whose GHZ distance `d_F(p, q)` **strictly violates Buneman's planar 4-point tree condition**:
   \[
   \max\bigl(d_F(0, 1) + d_F(2, 3),\; d_F(0, 3) + d_F(1, 2)\bigr) \;<\; d_F(0, 2) + d_F(1, 3).
   \]
   - *Why this is crystal clear for humans:* Label 4 leaves `0, 1, 2, 3` in cyclic order on a disc. On any **non-crossing planar tree** (`(0,1)|(2,3)` or `(0,3)|(1,2)` with internal edge weight `w ≥ 0`), the crossing pairing ties the larger side pairing identically (`L + 2w = L + 2w`, gap `= 0`). On an **`ℓ^∞` unit square** (`1, 1, 1, 1` sides, `1, 1` diagonals), the gap is still `0` (flat!). On an **`ℓ²` unit square**, `2 < 2√2` (gap `≈ 0.8284 > 0`); on **`ℓ¹`**, `2 < 4` (gap `= 2 > 0`, kinked—smoothed to `κ t²` via `exists_isCurved_isMinimal`)!
   - *How it is proved unconditionally:* If *no* non-tree functional existed, `Uncrossing/Tree.lean` and `PatchLemma.lean` would replace crossings by non-crossing side cycles (strictly dropping an integer `potential` by `n`), yielding uniform planar vertex compression `ReducesVertices`. `DiagonalArgument.lean` kills that in 15 lines via a **`+1/4 (mod 1)` self-referential diagonalization** (two `1/8`-error compressions cannot both approximate adding `1/4` to each other on `ℝ/ℤ` since `1/8 + 1/8 < 1/2`!).
2. **`gln-B` (`PlanarCrossing/Defs.lean` — *Followed* in Lean, *Derived & Checked* in [[C30]]):** An entirely disjoint cone in `constantterm/gln` drops Strassen functionals at the seed stage altogether and proves **`Seed.claim`**: for some `δ > 0, C` and infinitely many `k`, the 4-party crossing indicator **`crossing(2^k)(x) = [x₀ = x₂ ∧ x₁ = x₃]`** lies outside `nearSpan_ℚ(2^{-Ck}, ℱ)` for every family `ℱ` of `≤ 2^{δk}` **thin 4-tensor squares** (`ab, cd ≤ 2^{(θ+δ)k}`, `bc, da ≤ 2^{(1-θ+δ)k}`, diagonals `ac, bd ≤ 2^{δk}`).
   - *Why naive matrix cuts fail even here:* Take `N = 2` (`k = 1`). The vertical non-crossing square `F_vert = [x₀ = x₃ ∧ x₁ = x₂]` (`θ = 0`) and horizontal square `F_horiz = [x₀ = x₁ ∧ x₂ = x₃]` (`θ = 1`) are both valid `IsThin` tensors with 3-cut ranks **`(4, 1, 4)`** and **`(1, 4, 4)`**. Their sum `F_vert + F_horiz` has ranks **`(4, 4, 3)`**—matching or beating `crossing(2)`'s **`(4, 4, 1)`** on every single cut—yet vanishes at `(0, 1, 0, 1)` where `crossing(2) = 1`!

**Core concept distilled:** Across all three lineages (`openai/math`, `gln-A`, `gln-B`), the engine is identical: **planar / tree-like tensor networks cannot simulate a 4-party crossing**, and forcing that non-planarity breaks flat `ℓ^∞` degeneracy into curved 2D geometry.
:::

## Exercises

:::exercise Exercise 2.1 · Instructive: Verify `D₁L₁ + L₁D₁ = I` on `⋀ℤ²` by Hand
The exterior algebra \(\bigwedge \mathbb{Z}^2\) has 4 basis elements: `1`, `e₁`, `e₂`, `e₁ ∧ e₂` (rows/cols `0, 1, 2, 3`).
Let \(L_1(x) = e_1 \wedge x\) and \(D_1\) strip `e₁` from the front (`D₁(1) = D₁(e₂) = 0`, `D₁(e₁) = 1`, `D₁(e₁ ∧ e₂) = e₂`).

1. Write down the `4 × 4` integer matrices for `L₁` and `D₁`.
2. Multiply out `D₁ L₁ + L₁ D₁` and `L₁²` entrywise.
3. With `L₂(x) = e₂ ∧ x` (`e₂ ∧ e₁ = −e₁ ∧ e₂`), check `D₁ L₂ + L₂ D₁ = 0`.

:::hint
`L₁` maps basis index `0→1` and `2→3`; `D₁` maps `1→0` and `3→2`.
:::

:::solution
1. `L₁` has `1`s at `(1,0)` and `(3,2)` (`0` elsewhere); `D₁ = L₁ᵀ` has `1`s at `(0,1)` and `(2,3)`.
2. `D₁ L₁ = diag(1, 0, 1, 0)` (keeps elements *without* `e₁`), `L₁ D₁ = diag(0, 1, 0, 1)` (keeps elements *with* `e₁`). Sum = **`I₄`**! Checking `L₁²`: columns `0, 2` map to `e₁, e₁∧e₂`, on which `L₁` is zero (`0`s in columns `1, 3`), so `L₁² = 0` entrywise!
3. `L₂` maps `1 ↦ e₂`, `e₁ ↦ −e₁∧e₂`, `e₂ ↦ 0`, `e₁∧e₂ ↦ 0`. On `e₁`, `D₁(−e₁∧e₂) + L₂(1) = −e₂ + e₂ = 0`; on the other 3 basis elements, both terms vanish individually. (The `⋀ℤ⁴`, `16 × 16` version is [[C8]].)
:::
:::

:::exercise Exercise 2.2 · Break-This: Test the CN-Inequality on ℓ¹, a Tripod, and `S²`
Check `dist(x, m)² ≤ ½ dist(x, y)² + ½ dist(x, z)² − ¼ dist(y, z)²` (with `m` a geodesic midpoint of `[y, z]`) on:
1. **Manhattan plane (ℓ¹):** `y=(1,0), z=(0,1), m=(0.5, 0.5), x=(1,1)`.
2. **Tripod `(2, 2, 3)`:** hub `o`, `y` at dist `2` on ray 1, `z` at dist `2` on ray 2 (`m = o`), `x` at dist `3` on ray 3.
3. **Unit sphere (`S²`):** `y, z` on the equator `90°` (`π/2`) apart, `m` their equatorial midpoint, `x` the north pole.

:::hint
On `S²`, every meridian from the north pole to the equator has length `π/2`, and `d(y, z) = π/2`.
:::

:::solution
1. **ℓ¹:** `d₁(x,m) = d₁(x,y) = d₁(x,z) = 1`, `d₁(y,z) = 2`. LHS `= 1`, RHS `= ½ + ½ − 1 = 0`. **`1 ≤ 0` fails!** ([[C10]]).
2. **Tripod `(2,2,3)`:** `d(x,m) = 3`, `d(x,y) = d(x,z) = 5`, `d(y,z) = 4`. LHS `= 9`, RHS `= 12.5 + 12.5 − 4 = 21`. **`9 < 21` holds with `12` units of slack!** (Unit-arm `(1,1,1)` gives `1 < 3`.)
3. **`S²`:** All four distances equal `π/2`. LHS `= (π/2)²`, RHS `= ¾(π/2)²`. **Positive curvature fails (`1 > ¾`)!**
:::
:::

:::exercise Exercise 2.3 · Creative: Break Smooth ℓ⁴ (Dual Norm ℓ^(4/3))
Find explicit unit dual vectors `f, g` (`‖f‖_{4/3} = ‖g‖_{4/3} = 1`) with `t = u = 1` that break `‖f + g‖_{4/3}² + ‖f − g‖_{4/3}² ≤ 4`, and derive the formula for **every `p > 2`** (conjugate exponent `q = p/(p−1) < 2`)!

:::hint
Try the axis vectors `f = (1, 0)` and `g = (0, 1)`.
:::

:::solution
Both `f = (1, 0)` and `g = (0, 1)` have `‖·‖_q = 1`. Their sum/difference `f ± g = (1, ±1)` satisfy `‖(1, ±1)‖_q = 2^{1/q}`. Squaring and adding gives:
\[
\|f + g\|_q^2 + \|f - g\|_q^2 \;=\; 2 \cdot 2^{2/q} \;=\; 2^{1 + 2/q} \;>\; 4 \qquad (\text{since } q < 2).
\]
For **`p = 4`** (`q = 4/3`): \(2^{5/2} = 4\sqrt{2} \approx 5.657 > 4\)! (For `1 ≤ p < 2`, `q > 2`, rotate to the `45°` pair \((2^{-1/q}, \pm 2^{-1/q})\) to get \(2^{3 - 2/q} > 4\)!)
:::
:::

:::limit Conceptual Limit: Necessity vs. Existence (Wall 1)
Chapter 2 proves only a **necessary** condition (`spectral space ⇒ CAT(0) / ℓ²`). Proving the converse—that *every* finite set in `ℝⁿ` actually carries a rich spectral point realizing exact Euclidean distances (`Euclidean` §§7–16, **Theorems 1.1 & 1.2**)—requires an iterated 6-party motif compression with expander refreshes (**Unverified Wall 1**; infinite-dimensional Hilbert flats also remain unformalized in the Lean snapshot).
:::

:::source In `openai/math@25d68c071b48`
- **Exterior algebra:** `euclidean/` §3.2–3.3 (**Prop 3.3**, Eq. 3.2). Checked in [[C8]].
- **Fermionic crossing:** `euclidean/` §4.1 (**Thm 4.1**, crossing appendix `l.1–45`). Checked in [[C14]] & [[C20]]. **Attribution:** `euclidean/references.bib` credits **Claude (Anthropic) `2610.00577v1`** and **Kirill Khoruzhii** for originating the crossing construction.
- **Dual parallelogram & CAT(0):** `euclidean/curvature.tex` (**Lem 4.2**, **Thm 4.3**, **Lem 4.4**). Checked in [[C5]] & [[C10]].
- **Outside reading:** M. Bridson & A. Haefliger, *Metric Spaces of Non-Positive Curvature*; V. Kac, *Vertex Algebras for Beginners*.
:::
