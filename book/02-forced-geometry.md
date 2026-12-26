# Chapter 2: Forced Geometry — Why Algebra Demands `ℓ²` and `CAT(0)`

In Chapter 1 we placed sites \(s \in \mathcal{S}\) in an arbitrary metric space \((X, d)\) and asked for a price \(\mathcal{P}\) normalizing each wire \(E_{st}(d)\) to \(d(x_s, x_t) \log_2 d\). At first glance, you might expect *any* reasonable metric to work: put points in the Manhattan plane `ℓ¹`, the Chebyshev plane `ℓ^∞`, a hyperbolic disk, or a round sphere!

Here is the first genuine surprise of the entire theory: **almost every metric fails.**

As soon as a finite metric space \((X, d)\) admits an additive, multiplicative, restriction-monotone price on *all* finite wire diagrams (with the asymptotic sum rule), the metric is forced to obey the **CAT(0) nonpositive curvature inequality**—and if the space is a normed vector space, the norm is forced to be **Euclidean (`ℓ²`)**!

:::toy Anchor: One Parallelogram, One Violation
Take the simplest possible two-dimensional test: the **dual parallelogram law**. For any norm \(\|\cdot\|\) on \(\mathbb{R}^2\), let \(\|\cdot\|_*\) be its dual norm (\(\|f\|_* = \sup_{\|v\|\le 1} |f(v)|\)). Ask whether
\[
\|t f + u g\|_*^2 + \|t f - u g\|_*^2 \;\le\; 2(t^2 + u^2)
\]
holds for all unit dual vectors \(\|f\|_* = \|g\|_* = 1\) and all real weights \(t, u\).

- **In `ℓ²`:** The dual norm is `ℓ²`, and by the parallelogram identity it holds with **exact equality** for all \(f, g, t, u\)!
- **In `ℓ^∞` (Chebyshev):** The dual norm is `ℓ¹`. Pick \(f = (1, 0)\), \(g = (0, 1)\), \(t = u = 1\). Both have `ℓ¹` norm `1`, so RHS \(= 2(1+1) = 4\). Meanwhile \(f+g = (1,1)\) and \(f-g = (1,-1)\) each have `ℓ¹` norm `2`, so LHS \(= 2^2 + 2^2 = 8 > 4\)!
- **In any `ℓ^p` with \(p \ne 2\):** Pick a pair at angle `45°` (or aligned to the axes); by Clarkson's inequalities, *every* `p ≠ 2` violates the inequality for some `(f, g, t, u)`.

Explore this interactively in the crossing widget below (checked in [[C5]] and [[C10]]).
:::

[[WIDGET:crossing-rigidity]]

:::principle How a Tensor Crossing Forces the Exponent `2` (The Missing Bridge!)
Students often read three facts—*exterior algebra*, *free-fermion partition count `c√H`*, and *dual parallelogram law*—and wonder **how they actually connect**. Here is the exact 4-step pipeline from `Euclidean` §§3–4:

1. **Goal — trade one crossing for two decoupled sums:** Take two dual directions \(f, g\) and imagine a tensor network representing a grid of wires running along `tf + ug` and `tf − ug`, placed at energy/cost budget \(H\). If we could simulate their **crossing** cheaply over `ℤ`, restriction monotonicity would let us bound the *sum* of squared costs along `(tf + ug, tf − ug)` by the *input* wire costs along `(t, u)`.

2. **Why `ℤ` and exterior algebra (`Prop 3.3`, [[C8]]):** Moving a wire leg past another wire inside a matrix product normally fails unless the two operators commute—or **anticommute**! On the exterior algebra \(\bigwedge \mathbb{Z}^n\), left multiplication \(L_i\) (wedge with \(e_i\)) and contraction \(D_j\) (interior product) satisfy
   \[
   D_j L_i + L_i D_j = \delta_{ij} I, \qquad L_i L_j + L_j L_i = 0
   \]
   **exactly over `ℤ`** (zero fractions, zero denominators!).

3. **Build a subquadratic crossing gadget (free fermions, `Thm 4.1`):** Using those operators as Fourier modes of a free fermion \(\psi_i\), two vertex operators \(Y_I(z), Y_J(w)\) fail to commute only up to an integer pairing block \(C_{IJ}\) times `(z − w)^L` (**mode split `T_+ + T_- = C_{ij} · Id`**).
   - **Crucial count ([[C14]]):** Each Fock basis state is a subset \(I \subset \mathbb{Z}_{\ge 0}\) with energy \(H(I) = \sum_{i\in I}(i + \tfrac{1}{2})\). Because Pauli exclusion forbids repeating a mode, the number of states up to energy \(H\) grows only **subexponentially in `H`**—as `2^{c√H}`!
     \[
     \log_2 D(H) \;\sim\; c\sqrt{H}, \qquad c = \frac{2\sqrt{\pi^2/12}}{\ln 2} = \frac{\pi}{\sqrt{3}\,\ln 2} \approx 2.6168.
     \]
   - **Why `√H` beats `H`:** Take **`N` parallel copies** of the crossing! The *wire cost* scales **linearly** in `N`, while the crossing gadget's overhead \(\log_2 D(H) = O(\sqrt{N})\) **vanishes per copy** (`O(1/√N) → 0`)!

4. **Read off the quadratic inequality (`Lem 4.2` & `Lem 4.4`):**
   - Put the vanishing-overhead crossing gadget on two unit dual vectors `f, g` with weights `t, u`: it converts a cheap box of side `(t, u)` into a pair of boxes along `tf ± ug`, forcing **\(\|tf + ug\|_*^2 + \|tf - ug\|_*^2 \le 2(t^2 + u^2)\)** (`Lemma 4.2`). By the Jordan–von Neumann theorem, any norm obeying this is **Euclidean (`ℓ²`)**!
   - Put the exact same gadget on four points `x, y, z` and the geodesic midpoint `m` of `[y, z]`: it forces the **CAT(0) CN-inequality** (`Theorem 4.3` proves the crossing bound implies `CAT(0)` via `Lemma 4.4`):
     \[
     d(x, m)^2 \;\le\; \tfrac{1}{2}\,d(x, y)^2 + \tfrac{1}{2}\,d(x, z)^2 - \tfrac{1}{4}\,d(y, z)^2.
     \]
:::

Inspect the exact unimodular integer pairing blocks \(C_{IJ}\) (\(\det C = \pm 1\)) and the mode-level split \(T_+ + T_- = C_{ij} \cdot \mathrm{Id}\) directly in Lab 2 below (checked in [[C20]]):

[[WIDGET:lab-fermion]]

:::axisswap What Happens If You Change the Algebra or Curvature?
- **Swap fermions (`D_j L_i + L_i D_j = δ_{ij} I`) for bosons (`[a_i, a_j^†] = δ_{ij}`):** Bosons still have `log D(H) ~ O(√H)`, *but* repeated modes produce factorial factors (`n!`) in the pairing matrices instead of unimodular `det C = ±1` blocks over `ℤ`. When Chapters 4–5 demand **no unexpected denominators**, fermions over `ℤ` win hands down!
- **Allow negative curvature (trees / tripods instead of flat `ℝⁿ`):** The CN-inequality is completely happy with *strict* inequality (`<`). As Case Study 2 (**MM 9/4**) shows, a unit-arm CAT(0) tripod satisfies CN strictly (`9 < 21` in [[C10]]) and breaks Euclidean's perimeter-to-width cap!
- **Switch `2`-sided crossing to `k`-sided:** Higher-dimensional crossings don't restrict `ℝⁿ` further once `ℓ²` is forced—every Hilbert space satisfies the CN-inequality with exact equality.
:::

## Exercises

:::exercise Exercise 2.1 · Instructive: Verify `D₀L₀ + L₀D₀ = I` on `⋀ℤ²` by Hand
The exterior algebra \(\bigwedge \mathbb{Z}^2\) has 4 basis elements: `1`, `e_1`, `e_2`, `e_1 ∧ e_2`.
Let \(L_1(x) = e_1 \wedge x\), and let \(D_1\) strip `e_1` from the front (so `D_1(1) = 0`, `D_1(e_1) = 1`, `D_1(e_2) = 0`, `D_1(e_1 ∧ e_2) = e_2`).

1. Write down the explicit `4 × 4` integer matrices for `L_1` and `D_1`.
2. Compute `D_1 L_1 + L_1 D_1` and `L_1^2` entrywise.
3. Also define `L_2(x) = e_2 ∧ x` (remembering `e_2 ∧ e_1 = − e_1 ∧ e_2`!) and check `D_1 L_2 + L_2 D_1 = 0`.

:::hint
In ordered basis `(1, e_1, e_2, e_1∧e_2)`, `L_1` maps index `0→1` and `2→3`, while `D_1` maps `1→0` and `3→2`.
:::

:::solution
1. `L_1` has `1`s at `(1,0)` and `(3,2)` (`0` elsewhere); `D_1 = L_1ᵀ` has `1`s at `(0,1)` and `(2,3)`.
2. `D_1 L_1 = diag(1, 0, 1, 0)` (projects onto basis elements *without* `e_1`), and `L_1 D_1 = diag(0, 1, 0, 1)` (projects onto basis elements *with* `e_1`). Their sum is **`I_4`**! And `L_1² = 0` because you can't wedge `e_1` twice.
3. `L_2` maps `1 ↦ e_2` and `e_1 ↦ −e_1∧e_2`. Trace `D_1 L_2 + L_2 D_1` on `e_1`: `D_1(−e_1∧e_2) + L_2(1) = −e_2 + e_2 = 0`! On `1, e_2, e_1∧e_2`, both terms vanish individually. So `D_1 L_2 + L_2 D_1 = 0` over `ℤ` (the `n = 4` case is [[C8]]).
:::
:::

:::exercise Exercise 2.2 · Break-This: Test the CN-Inequality on `ℓ¹`, a Tripod, and `S²`
Check \(d(x, m)^2 \le \frac{1}{2}d(x, y)^2 + \frac{1}{2}d(x, z)^2 - \frac{1}{4}d(y, z)^2\) (where `m` is a geodesic midpoint of `[y, z]`) on three spaces:

1. **Manhattan plane (`ℓ¹`):** `y = (1, 0)`, `z = (0, 1)`, `m = (0.5, 0.5)`, `x = (1, 1)`.
2. **Metric tripod (hub `o`, three rays):** `y` at dist `2` on ray 1, `z` at dist `2` on ray 2 (`m = o`), `x` at dist `3` on ray 3.
3. **Unit sphere (`S²`):** `y` and `z` on the equator **`90°` (`π/2`) apart**, `m` their equatorial midpoint, and `x` the north pole.

:::hint
On `S²`, every meridian from the north pole to the equator has length `π/2`, and the equatorial distance between `y` and `z` is `π/2`.
:::

:::solution
1. **`ℓ¹`:** `d₁(x,m) = 1`, `d₁(x,y) = d₁(x,z) = 1`, `d₁(y,z) = 2`. LHS `= 1`, RHS `= ½(1) + ½(1) − ¼(4) = 0`. **`1 ≤ 0` fails!** ([[C10]]).
2. **Tripod:** `d(x,m) = 3`, `d(x,y) = d(x,z) = 5`, `d(y,z) = 4`. LHS `= 9`, RHS `= ½(25) + ½(25) − ¼(16) = 21`. **`9 < 21` holds with `12` units of negative-curvature slack!**
3. **`S²`:** `d(x,m) = d(x,y) = d(x,z) = d(y,z) = π/2`. LHS `= (π/2)²`, RHS `= (π/2)² − ¼(π/2)² = ¾(π/2)²`. **Positive curvature fails (`1 > 3/4`)!**
:::
:::

:::exercise Exercise 2.3 · Creative: Design the Worst Possible Angle for `ℓ⁴`
We checked `ℓ^∞` (`p = ∞`) gives `8 − 4 = +4` excess in the dual parallelogram law. Now pick a *smooth, strictly convex* norm: **`ℓ⁴`** on `ℝ²` (so its dual norm is **`ℓ^{4/3}`**, because `1/4 + 3/4 = 1`).
Find two explicit unit dual vectors `f, g` (`‖f‖_{4/3} = ‖g‖_{4/3} = 1`) with `t = u = 1` that **break** `‖f + g‖_{4/3}² + ‖f − g‖_{4/3}² ≤ 4`!

:::hint
Try the axis vectors `f = (1, 0)` and `g = (0, 1)`—don't forget to compute `‖(1, ±1)‖_{4/3}`!
:::

:::solution
Take `f = (1, 0)` and `g = (0, 1)`. Both have `‖f‖_{4/3} = ‖g‖_{4/3} = 1`.
Now `f ± g = (1, ±1)`, so:
\[
\|(1, \pm 1)\|_{4/3} = (1^{4/3} + 1^{4/3})^{3/4} = 2^{3/4}.
\]
Squaring and adding both diagonals gives:
\[
\|f + g\|_{4/3}^2 + \|f - g\|_{4/3}^2 = 2 \cdot (2^{3/4})^2 = 2 \cdot 2^{3/2} = 2^{5/2} = 4\sqrt{2} \approx 5.657 \;>\; 4!
\]
**In fact, for *every* `p > 2`**, the dual exponent satisfies `q < 2`, so `2 \cdot 2^{2/q} = 2^{1 + 2/q} > 4`—meaning axis vectors break *every* `ℓ^p` (`p > 2`) immediately! (For `p < 2`, swap `f, g` to the `45°` diagonals `(2^{-1/q}, ±2^{-1/q})`, whose sum/difference land on the axes and give `2^{3 - 2/q} > 4`!)
:::
:::

:::limit Conceptual Limit: Rigidity Is Necessary — Existence Hits Wall 1
Chapter 2 rules *out* non-`CAT(0)` and non-`ℓ²` spaces. The converse—proving that *every* finite configuration in `ℝⁿ` actually carries a rich spectral point realizing exact Euclidean distances (`Euclidean` §§7–16, **Theorems 1.1 & 1.2**)—runs through an iterated 6-party motif compression with expander degree refreshes (**Unverified Wall 1**). Note also that `lean/docs/379.md:17` explicitly records that infinite-dimensional Hilbert flats remain unformalized in Lean.
:::

:::source In `openai/math@25d68c071b48`
- **Exterior algebra leg moving:** `euclidean/` §3.2–3.3 (**Proposition 3.3**, Eq. 3.2 `eq:wire-exterior`). Checked in [[C8]].
- **Fermionic crossing & `c = π/(√3 ln 2)`:** `euclidean/` §4.1 (**Theorem 4.1** `thm:crossing` + `crossing-appendix.tex:143-174`). Checked in [[C14]] and [[C20]]. **Attribution:** `euclidean/references.bib` credits **Claude (Anthropic) Hexagon preprint `2610.00577v1` (Oct 27, 2026)** and **Kirill Khoruzhii (Nov 2/4, 2026)** for originating the subquadratic crossing construction.
- **Dual parallelogram & CAT(0):** `euclidean/` §4.2–4.3 (**Lemma 4.2** `lem:norm`, **Lemma 4.4** `lem:catzero`, **Theorem 4.3**). Checked in [[C5]] and [[C10]].
- **Outside reading:** M. Bridson & A. Haefliger, *Metric Spaces of Non-Positive Curvature*; V. Kac, *Vertex Algebras for Beginners*.
:::
