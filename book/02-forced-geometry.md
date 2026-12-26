# Chapter 2: Forced Geometry — Why Algebra Demands `ℓ²` and `CAT(0)`

In Chapter 1 we placed sites \(s \in \mathcal{S}\) inside an arbitrary metric space \((X, \operatorname{dist})\) and asked for a spectral price \(\mathcal{P}\) (with multiplicative scale \(F = 2^{\mathcal{P}/W(\mathcal{S})}\)) normalizing every wire \(E_{st}(d)\) to \(\operatorname{dist}(x_s, x_t)\log_2 d\). At first glance, any metric might work: Manhattan (`ℓ¹`), Chebyshev (`ℓ^∞`), a sphere, or a tree.

Here is the first deep surprise of the theory: **almost every metric fails.**
As soon as a geodesic metric space \((X, \operatorname{dist})\) supports spectral prices on *all* finite wire diagrams (with the `soft_{W}` sum rule), it is forced to obey the **`CAT(0)` nonpositive curvature inequality**—and if it is a normed vector space, its norm is forced to be **isometric to Euclidean space (`ℓ²`)**!

:::toy Anchor: One Parallelogram, One Violation
For any norm \(\|\cdot\|\) on \(\mathbb{R}^2\), let \(\|f\|_* := \sup_{\|v\|\le 1} |f(v)|\) be its **dual norm**. Test the **dual parallelogram inequality**:
\[
\|t f + u g\|_*^2 + \|t f - u g\|_*^2 \;\le\; 2(t^2 + u^2)
\]
for all unit dual vectors \(\|f\|_* = \|g\|_* = 1\) and all real weights \(t, u\).

- **In `ℓ²`:** Dual norm is `ℓ²`, and this holds with **exact equality**!
- **In `ℓ^∞` (Chebyshev):** Dual norm is `ℓ¹`. At `f = (1, 0), g = (0, 1), t = u = 1`, RHS `= 2(1+1) = 4`, while `‖f±g‖₁ = 2`, giving LHS `= 2² + 2² = 8 > 4`!
- **Wait—doesn't Jordan–von Neumann require `=`?** No! Once `≤` holds for all `(f, g, t, u)`, substitute `f' = f + g` and `g' = f − g` (with `t' = ‖f'‖_*, u' = ‖g'‖_*`, scaling to unit vectors) to get `‖2f‖_*² + ‖2g‖_*² ≤ 2(‖f+g‖_*² + ‖f−g‖_*²)`, which *reverses* the inequality to `≥`! Thus `≤` **forces exact equality `=`**—so by Jordan–von Neumann, the dual norm (and hence the finite-dimensional primal norm!) is isometric to `ℓ²`!
:::

Slide the norm exponent `p` and angle in the interactive crossing widget below (checked in [[C5]] and [[C10]]):

[[WIDGET:crossing-rigidity]]

:::principle How a Wire Crossing Forces `²` (Conceptual Sketch, `Euclidean` §§3–4)
Why do *dual norms* and *squares* (`²`) show up at all when Ch. 1's wires cost `length × log₂ d` (linear in length!)?

1. **Where the *linear functionals* `f, g ∈ V*` come from:** Place a finite cloud of sites in a normed space `V`. Any linear functional `f ∈ V*` projects the points onto a 1D line (`x ↦ f(x)`), assigning a **real potential** (number of wire layers / scale weight) to each site! To compare two orthogonal-like projections `tf + ug` and `tf − ug`, you lay out a **4-corner rectangle of wires** carrying `N` layers in each direction, whose total wire budget is weighted by `‖tf‖_*` and `‖ug‖_*`.
2. **Where the *squares* (`²`) come from:** Think of a **free-fermion energy budget**. Packing `k` distinct fermion modes `i ∈ I ⊂ ℤ_{≥0}` (each costing energy `i + ½` by Pauli exclusion!) uses total energy
   \[
   H(I) \;=\; \sum_{i \in I}\bigl(i + \tfrac{1}{2}\bigr) \;\ge\; \frac{k^2}{2}!
   \]
   That **`k²`**—the triangle sum `½ + 3/2 + ⋯ + (k − ½) = k²/2`—is the *exact* origin of the exponent **`2`**! When a tensor crossing trades `k_1` wires in direction `f` and `k_2` wires in direction `g` (total capacity ~ `t k_1 + u k_2`) into modes along `tf ± ug`, maximizing `t k_1 + u k_2` subject to a **quadratic** energy budget `H ~ (k_1² + k_2²)/2` hits **`‖tf + ug‖_*² + ‖tf − ug‖_*² ≤ 2(t² + u²)`** (via Legendre duality / Cauchy–Schwarz)!
3. **Why exterior algebra over `ℤ` (`Prop 3.3`, [[C8]]):** Moving one wire leg past another inside a tensor diagram requires operators that commute—or **anticommute**—without introducing fractions. On the exterior algebra \(\bigwedge \mathbb{Z}^n\), left wedge `L_i` and interior contraction `D_j` satisfy
   \[
   D_j L_i + L_i D_j = \delta_{ij} I, \qquad L_i L_j + L_j L_i = 0 \quad (\text{exact over }\mathbb{Z}!).
   \]
4. **Why the crossing overhead vanishes (`Thm 4.1`, [[C14]], [[C20]]):** Using those anticommuting operators as fermion modes, two crossing operators fail to commute only up to a **unimodular integer pairing block** `C_{IJ}` (`det C = ±1`, tested matrix-by-matrix in Lab 2!). The number of Fock states `D(H)` up to energy `H` satisfies (Euler distinct-odd-parts asymptotics, checked by DP in [[C14]]):
   \[
   \log_2 D(H) \;\sim\; c\sqrt{H}, \qquad c = \frac{2\sqrt{\pi^2/12}}{\ln 2} = \frac{\pi}{\sqrt{3}\,\ln 2} \approx 2.6168.
   \]
   Notice the scaling magic: the **wire cost** of `k` fermions scales as **`H ~ k²`**, whereas the **crossing overhead** `log₂ D(H) ~ c√H = O(k)` is **sublinear in `H`** (i.e., `O(1/√H) → 0` per unit energy)!
5. **From dual parallelogram to `CAT(0)` (`Lem 4.2`, `Lem 4.4`, `Thm 4.3`):**
   - On a normed space, the crossing bound forces `‖tf+ug‖_*² + ‖tf−ug‖_*² ≤ 2(t²+u²)` (`Lem 4.2`) ⇒ Euclidean (`ℓ²`).
   - On a general geodesic metric space (take four points `x, y, z` and midpoint `m` of geodesic `[y, z]`), the same crossing bound forces the **`CAT(0)` CN-inequality** (triangles no fatter than Euclidean comparison triangles!):
     \[
     \operatorname{dist}(x, m)^2 \;\le\; \tfrac{1}{2}\operatorname{dist}(x, y)^2 + \tfrac{1}{2}\operatorname{dist}(x, z)^2 - \tfrac{1}{4}\operatorname{dist}(y, z)^2.
     \]
   Multiply both sides by `4`: `4 dist(x, m)² + dist(y, z)² ≤ 2 dist(x, y)² + 2 dist(x, z)²`—literally the **parallelogram inequality** for `v = y − x, w = z − x` (`v+w = 2(m−x), v−w = y−z`)!
:::

Test the exact integer pairing blocks `C_{IJ}` (`det C = ±1`, mode-level crossing split `T_+ + T_- = C_{ij} · Id`) right here in Lab 2 ([[C20]]):

[[WIDGET:lab-fermion]]

*(Note: inside `crossing-appendix.tex`, `Y_I(z), Y_J(w)` are formal Laurent generating series of the fermion modes, `L` is the pole-canceling power of `(z − w)`, and `T_+, T_-` are the two orderings of the modes across the cut—Lab 2 lets you inspect those integer matrices directly for small indices!)*

:::axisswap Swapping Fermions for Bosons, or Flat `ℝⁿ` for Negative Curvature
- **Bosons (`[a_i, a_j^†] = δ_{ij}`) instead of fermions:** Bosons still have `log D(H) = O(√H)`, *but* repeated modes produce factorial factors (`n!`) inside the pairing blocks `C_{IJ}`—so *inverting* `C` introduces `1/n!` denominators! Fermions keep `det C = ±1` cleanly over `ℤ` (crucial for Chapters 4–5).
- **Allowing negative curvature (metric trees / tripods):** The CN-inequality allows **strict** inequality (`<`). A unit-arm `(1, 1, 1)` tripod satisfies `1 < 3` (and a `(2, 2, 3)` tripod satisfies `9 < 21`, [[C10]])—a geometric freedom exploited in Part II, Case Study 2 (**MM 9/4**).
:::

## Exercises

:::exercise Exercise 2.1 · Instructive: Verify `D₁L₁ + L₁D₁ = I` on `⋀ℤ²` by Hand
The exterior algebra \(\bigwedge \mathbb{Z}^2\) has 4 basis elements: `1`, `e_1`, `e_2`, `e_1 ∧ e_2` (rows/cols `0, 1, 2, 3`).
Let \(L_1(x) = e_1 \wedge x\) and \(D_1\) strip `e_1` from the front (`D_1(1) = D_1(e_2) = 0`, `D_1(e_1) = 1`, `D_1(e_1 ∧ e_2) = e_2`).

1. Write down the `4 × 4` integer matrices for `L_1` and `D_1`.
2. Multiply out `D_1 L_1 + L_1 D_1` and `L_1²` entrywise.
3. With `L_2(x) = e_2 ∧ x` (`e_2 ∧ e_1 = −e_1 ∧ e_2`), check `D_1 L_2 + L_2 D_1 = 0`.

:::hint
`L_1` maps basis index `0→1` and `2→3`; `D_1` maps `1→0` and `3→2`.
:::

:::solution
1. `L_1` has `1`s at `(1,0)` and `(3,2)` (`0` elsewhere); `D_1 = L_1ᵀ` has `1`s at `(0,1)` and `(2,3)`.
2. `D_1 L_1 = diag(1, 0, 1, 0)` (keeps elements *without* `e_1`), `L_1 D_1 = diag(0, 1, 0, 1)` (keeps elements *with* `e_1`). Sum = **`I_4`**! Checking `L_1²`: columns `0, 2` map to `e_1, e_1∧e_2`, on which `L_1` is zero (`0`s in columns `1, 3`), so `L_1² = 0` entrywise!
3. `L_2` maps `1 ↦ e_2`, `e_1 ↦ −e_1∧e_2`, `e_2 ↦ 0`, `e_1∧e_2 ↦ 0`. On `e_1`, `D_1(−e_1∧e_2) + L_2(1) = −e_2 + e_2 = 0`; on the other 3 basis elements, both terms vanish individually. (The `⋀ℤ⁴`, `16 × 16` version is [[C8]].)
:::
:::

:::exercise Exercise 2.2 · Break-This: Test the CN-Inequality on `ℓ¹`, a Tripod, and `S²`
Check `dist(x, m)² ≤ ½ dist(x, y)² + ½ dist(x, z)² − ¼ dist(y, z)²` (with `m` a geodesic midpoint of `[y, z]`) on:
1. **Manhattan plane (`ℓ¹`):** `y=(1,0), z=(0,1), m=(0.5, 0.5), x=(1,1)`.
2. **Tripod `(2, 2, 3)`:** hub `o`, `y` at dist `2` on ray 1, `z` at dist `2` on ray 2 (`m = o`), `x` at dist `3` on ray 3.
3. **Unit sphere (`S²`):** `y, z` on the equator `90°` (`π/2`) apart, `m` their equatorial midpoint, `x` the north pole.

:::hint
On `S²`, every meridian from the north pole to the equator has length `π/2`, and `d(y, z) = π/2`.
:::

:::solution
1. **`ℓ¹`:** `d₁(x,m) = d₁(x,y) = d₁(x,z) = 1`, `d₁(y,z) = 2`. LHS `= 1`, RHS `= ½ + ½ − 1 = 0`. **`1 ≤ 0` fails!** ([[C10]]).
2. **Tripod `(2,2,3)`:** `d(x,m) = 3`, `d(x,y) = d(x,z) = 5`, `d(y,z) = 4`. LHS `= 9`, RHS `= 12.5 + 12.5 − 4 = 21`. **`9 < 21` holds with `12` units of slack!** (Unit-arm `(1,1,1)` gives `1 < 3`.)
3. **`S²`:** All four distances equal `π/2`. LHS `= (π/2)²`, RHS `= ¾(π/2)²`. **Positive curvature fails (`1 > ¾`)!**
:::
:::

:::exercise Exercise 2.3 · Creative: Break Smooth `ℓ⁴` (Dual Norm `ℓ^{4/3}`)
Find explicit unit dual vectors `f, g` (`‖f‖_{4/3} = ‖g‖_{4/3} = 1`) with `t = u = 1` that break `‖f + g‖_{4/3}² + ‖f − g‖_{4/3}² ≤ 4`, and derive the formula for **every `p > 2`** (conjugate exponent `q = p/(p−1) < 2`)!

:::hint
Try the axis vectors `f = (1, 0)` and `g = (0, 1)`.
:::

:::solution
Both `f = (1, 0)` and `g = (0, 1)` have `‖·‖_q = 1`. Their sum/difference `f ± g = (1, ±1)` have `‖(1, ±1)‖_q = 2^{1/q}`. Squaring and adding gives:
\[
\|f + g\|_q^2 + \|f - g\|_q^2 \;=\; 2 \cdot 2^{2/q} \;=\; 2^{1 + 2/q} \;>\; 4 \qquad (\text{since } q < 2).
\]
For **`p = 4`** (`q = 4/3`): `2^{5/2} = 4√2 ≈ 5.657 > 4`! (For `1 ≤ p < 2`, `q > 2`, rotate to the `45°` pair `(2^{-1/q}, ±2^{-1/q})` to get `2^{3 − 2/q} > 4`!)
:::
:::

:::limit Conceptual Limit: Necessity vs. Existence (Wall 1)
Chapter 2 proves only a **necessary** condition (`spectral space ⇒ CAT(0) / ℓ²`). Proving the converse—that *every* finite set in `ℝⁿ` actually carries a rich spectral point realizing exact Euclidean distances (`Euclidean` §§7–16, **Theorems 1.1 & 1.2**)—requires an iterated 6-party motif compression with expander refreshes (**Unverified Wall 1**; infinite-dim Hilbert flats are unformalized per `lean/docs/379.md:17`).
:::

:::source In `openai/math@25d68c071b48`
- **Exterior algebra:** `euclidean/` §3.2–3.3 (**Prop 3.3**, Eq. 3.2). Checked in [[C8]].
- **Fermionic crossing:** `euclidean/` §4.1 (**Thm 4.1** + `crossing-appendix.tex:143-174`). Checked in [[C14]] & [[C20]]. **Attribution:** `euclidean/references.bib` credits **Claude (Anthropic) `2610.00577v1`** and **Kirill Khoruzhii** for originating the subquadratic crossing construction.
- **Dual parallelogram & CAT(0):** `euclidean/` §4.2–4.3 (**Lem 4.2**, **Lem 4.4**, **Thm 4.3**). Checked in [[C5]] & [[C10]].
- **Outside reading:** M. Bridson & A. Haefliger, *Metric Spaces of Non-Positive Curvature*; V. Kac, *Vertex Algebras for Beginners*.
:::
