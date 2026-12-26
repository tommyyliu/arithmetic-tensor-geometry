# Chapter 3: Diversities & Mean Width — Pricing Hyperedges

Chapter 2 fixed where our points live: inside a Euclidean space \(\mathbb{R}^n\) (or more generally a `CAT(0)` space). That tells us the price of every **2-point wire** \(E_{st}(d)\): it is simply the Euclidean distance \(\|x_s - x_t\|_2 \log_2 d\).

Now suppose **three, four, or \(k\) parties** share a single label:
\[
\Delta_S(d) \;=\; \sum_{i=1}^d \bigotimes_{s \in S} e_i^{(s)},
\]
where \(S = \{x_1, \dots, x_k\} \subset \mathbb{R}^n\). What is the normalized spectral price \(\delta(S) := \mathcal{P}(\Delta_S(d)) / \log_2 d\)?
On `2` points `{a, b}`, it must be `‖a − b‖₂`. On `3` points `{a, b, c}`, could it be the diameter, the minimum spanning tree, the Steiner tree, or half the perimeter?

**Theorem 5.3** of `Euclidean` answers cleanly: **it is the mean width \(W(S)\)**! And in the plane \(\mathbb{R}^2\), Cauchy's formula says the mean width of *any* finite point set is simply **half the perimeter of its convex hull**!

:::toy Anchor: Compute `W(S)` on a Unit Square — and Why Cut Integrals Fail
Let \(S = \{(0,0), (1,0), (1,1), (0,1)\} \subset \mathbb{R}^2\) be the four corners of a unit square. Compare the three classic geometric sizes of \(S\):

- **Diameter** \(\operatorname{diam}(S)\): the diagonal \(\sqrt{2} \approx 1.4142\).
- **Mean width** \(W(S) = \tfrac{1}{2}\operatorname{perim}(\operatorname{conv} S)\): perimeter is `4`, so **`W(S) = 2.0000`**!
- **Steiner tree length** \(L_{\text{Steiner}}(S)\): adding two `120°` Fermat junctions gives \(1 + \sqrt{3} \approx 2.7321\).

Every finite set in \(\mathbb{R}^2\) obeys the bracket \(\operatorname{diam}(S) \le W(S) \le L_{\text{Steiner}}(S)\) (verified across 100 random polygons in [[C13]]!).

Notice why the **plot below** (`cut-integral-plot`) matters right here: on a *single* diagonal \(\Delta_S(d)\), integrating cut capacities across random half-planes recovers \(W(S)\log_2 d\)—yet the moment you apply that same cut integral to a **4-term direct sum** of unit wires on a square, it overshoots the soft-max ceiling `log₂(4d)` by `+2.175` bits at `d = 16`! (To drag vertices around and watch \(W(S)\) move, hop back to Chapter 1's hero polygon.)
:::

[[WIDGET:cut-integral-plot]]

:::principle Why `δ(S) = W(S)` — Definition, Upper Bound, and Uniqueness
First, define **mean width** in any dimension \(\mathbb{R}^n\) as the average projection length of \(S\) onto a uniformly random unit direction \(u \in S^{n-1}\), normalized so a unit segment has width `1`:
\[
W(S) \;:=\; \kappa_n\,\mathbb{E}_{u \sim \mathrm{Unif}(S^{n-1})}\!\Bigl[\max_{x \in S}\langle u, x\rangle - \min_{x \in S}\langle u, x\rangle\Bigr],
\]
where \(\kappa_2 = \pi/2\) in \(\mathbb{R}^2\) (equivalently \(\sqrt{\pi/2}\,\mathbb{E}_{g \sim \mathcal{N}(0,I)}[\max_S \langle g,x\rangle - \min_S \langle g,x\rangle]\)). Since a segment of length \(\ell\) projects to \(\ell|\cos\theta|\) with average \(2\ell/\pi\), multiplying by \(\pi/2\) gives **exact length \(\ell\)**. Summing over the boundary edges of any convex polygon—every projection direction crosses the boundary twice—yields **\(W(S) = \frac{1}{2}\operatorname{perim}(\operatorname{conv} S)\)** ([[C1]]). *(Watch out for conventions: standard convex geometry divides by `π` instead of `2`, so `W_here(S) = (π/2) · w_standard(S)`!)*

Now why must the spectral price \(\delta(S)\) equal \(W(S)\) identically?

1. **Upper bound via Behrend 3-AP-free sets (`δ(S) ≤ W(S)`):**
   To upper-bound a **triangle** \(\Delta_{a,b,z}\) by three pairwise wires \(E_{ab} \otimes E_{bz} \otimes E_{za}\), take a subset \(B \subset \{1, \dots, N\}\) with **no nontrivial 3-term arithmetic progression** (`x + z = 2y` forces `x = y = z`).
   - **Concrete 3-element toy (`N = 4, B = {1, 2, 4}`):** Build a 3-wire product with `a` holding `i ∈ [N]`, `b` holding `j ∈ [2N]`, and `z` holding `k ∈ [3N]`. Locally filter the three wires so **`j − i ∈ B`**, **`k − j ∈ B`**, and **`k − i ∈ 2B`**.
   - Fix `i = 1`. Allowed `b_1 = j − 1 ∈ {1, 2, 4}` gives `j ∈ {2, 3, 5}`; allowed `b_2 = k − j ∈ {1, 2, 4}` gives pairs `(j, k)` such that `k − 1 = b_1 + b_2 ∈ 2B = {2, 4, 8}`. Check *all* `3 × 3 = 9` sums of `b_1 + b_2`:
     - `1+1 = 2 ∈ 2B` ✓ (`b_1=b_2=1`)
     - `2+2 = 4 ∈ 2B` ✓ (`b_1=b_2=2`)
     - `4+4 = 8 ∈ 2B` ✓ (`b_1=b_2=4`)
     - Cross-terms `1+2=3, 1+4=5, 2+4=6` are **all NOT in `{2, 4, 8}`** ✗!
   - Thus every surviving triple satisfies `j = i + b`, `k = i + 2b`—extracting an exact diagonal \(\Delta_{a,b,z}(N|B|)\) (verified in [[C12]])! Since Behrend's sphere-shell trick produces `|B| = N^{1 - o(1)}`, taking logs gives the **triangle perimeter law**:
     \[
     2\,\delta(\{a, b, z\}) \;\le\; \|a - b\| + \|b - z\| + \|z - a\| \;=\; 2\,W(\{a, b, z\}).
     \]
   Convex-hull monotonicity extends \(\delta(S) \le W(S)\) to every finite set \(S\).

2. **Lower bound & uniqueness (`δ(S) = W(S)` via Bryant–Tupper & Schneider):**
   Any nonnegative function on finite subsets that is monotone under inclusion, subadditive on overlapping unions (\(\delta(A \cup B) \le \delta(A) + \delta(B)\) when \(A \cap B \ne \emptyset\)), and satisfies \(\delta(\{a,b\}) = \|a - b\|\) is a **metric diversity** (Bryant–Tupper, 2012).
   In `Euclidean` §5.2, the spectral existence theorem on Euclidean flats (`Thm 1.1`, **Unverified Wall 1**) supplies the matching lower bound `δ(S) ≥ W(S)` via **R. Schneider's theorem on additive convex functionals**: approximating convex bodies by Minkowski sums of segments (zonoids) forces `W(S)` to be the unique continuous extension matching segment lengths and triangle half-perimeters.
:::

:::principle Design Intuition: What Adding a Point Costs in `W(S)`
This single rule drives *every* placement in Part II:
- **Collinear relay is FREE:** Adding `p` on segment `[a, b]` adds `0` to `W`.
- **Interior point is FREE:** Adding any point inside `conv(S)` keeps `W(S)` unchanged. (That is why *Leopoldt* puts its bent apex at height `η = U^{-20}` above `[0, 1]`, and *abc* uses a thin trapezoid—buying independence for `O(η²)` width!)
- **Hyperedge savings:** On an equilateral triangle of side `1`, a shared label costs `W = 1.5`, whereas two wires cost `2.0` and three wires cost `3.0`.
:::

:::axisswap What Happens If You Change the Metric Space?
**Metric diversities** exist on *every* metric space:
- **Diameter diversity** \(\operatorname{diam}(S)\): Always `≤ W(S)`, ignores extra corners (a triangle looks identical to its longest edge).
- **Steiner diversity** \(L_{\text{Steiner}}(S)\): Always `≥ W(S)` ([[C13]]). On a unit square, `2.732` vs. `2.000`.
- **Tree / tripod metrics:** On a 3-leaf CAT(0) tripod with unit arms, half the perimeter (`6/2 = 3`) *equals* the Steiner tree length (`3`)—so mean width's flat-space symmetry splits open, setting up Case Study 2 (**MM 9/4**)!
:::

## Exercises

:::exercise Exercise 3.1 · Instructive: Compute `diam`, `W`, and `L_Steiner` on a `3–4–5` Right Triangle
Take \(S = \{(0, 0), (3, 0), (0, 4)\}\).
1. Compute \(\operatorname{diam}(S)\), \(W(S) = \frac{1}{2}\operatorname{perim}(S)\), and verify \(W(S)\) matches the average projection by checking 4 angles (`0°, 90°, 45°, 135°` — note the `4`-angle average is just an approximation!).
2. Recall the Fermat point of any triangle with all angles `< 120°` sees every side at `120°`; check that for a `3–4–5` right triangle, \(L_{\text{Steiner}}(S) \approx 6.77\), confirming `diam ≤ W ≤ L_Steiner`.
3. Add the point `(1, 1)` inside the triangle: what happens to `W(S)`?

:::hint
The perimeter of `3–4–5` is `12`. Is `(1, 1)` strictly inside `x ≥ 0, y ≥ 0, 4x + 3y ≤ 12`?
:::

:::solution
1. `diam = 5`, **`W = 12/2 = 6`**. Projections onto `0°`, `90°`, `45°`, `135°` give widths `3`, `4`, `7/√2 ≈ 4.95`, `4/√2 ≈ 2.83`; average `≈ 3.695`, times `π/2 ≈ 5.80` (already close to `6.00` from just 4 angles!).
2. Using `L_Steiner² = (a²+b²+c²)/2 + 2√3 · Area` (`= 25 + 2√3 · 6 = 25 + 20.785 = 45.785`), we get `L_Steiner ≈ 6.766`! Check bracket: `5 ≤ 6 ≤ 6.766` ✓.
3. Since `4(1) + 3(1) = 7 < 12`, `(1, 1)` is strictly inside `conv(S)`—so **`W(S)` stays exactly `6`**!
:::
:::

:::exercise Exercise 3.2 · Break-This: Break the Behrend Restriction with a Single 3-AP
Start with the 3-AP-free set `B = {1, 2, 4, 5, 10, 11, 13, 14} ⊂ {1, …, 15}`.
1. Verify why `B` is 3-AP-free (think in base `3`!).
2. Now add **`3`** to `B` (`B' = B ∪ {3}`). Fix `i = 1` and find **all** triples `(1, j, k)` satisfying `j − 1 ∈ B'`, `k − j ∈ B'`, and `k − 1 = 2 · 3 = 6`. Explain what breaks in `Δ_{abz}`.

:::hint
Subtract `1` from every element of `B`! And in part 2, check `b_1 + b_2 = 6` with `b_1, b_2 ∈ B'`.
:::

:::solution
1. `B − 1 = {0, 1, 3, 4, 9, 10, 12, 13}`—literally all numbers `< 15` whose base-3 digits lie in `{0, 1}`! If `x + z = 2y` with base-3 digits in `{0, 1}`, there are no carries in base 3 (`0+1 = 1` never equals `2·0` or `2·1`), forcing `x = y = z` digit by digit!
2. With `3 ∈ B'`, `b_1 + b_2 = 6` has **three** solutions: `(1, 5)`, `(3, 3)`, and `(5, 1)`, yielding `(1, 2, 7)`, `(1, 4, 7)`, and `(1, 6, 7)`! The output tensor gains **off-diagonal cross-terms** where `j − i ≠ k − j` and fails to restrict cleanly to `Δ_{abz}`.
:::
:::

:::exercise Exercise 3.3 · Creative: Where Is the Reuleaux Normalization Trap, and When Does `diam = W = L_Steiner`?
1. A finite set `S ⊂ ℝ²` with `≥ 2` points achieves `diam(S) = W(S) = L_Steiner(S)` in one simple geometric configuration—what is it?
2. A **Reuleaux triangle** of diameter `1` famously has *constant width `1`* in every direction. So why does **our** mean width functional give **`W(Reuleaux) = π/2 ≈ 1.571`** instead of `1`?

:::hint
Recall Cauchy's formula for the perimeter of *any* curve of constant width `1` (Barbier's theorem: `perim = π · 1`)!
:::

:::solution
1. Whenever `S` is **collinear** (all points lie on a single segment of length `L`), `diam = L`, `W = (2L)/2 = L`, and `L_Steiner = L`. For any `≥ 3` non-collinear points in `ℝ²`, `diam(S) < W(S)` strictly!
2. By Barbier's theorem, a curve of constant width `1` has perimeter `π`. Our normalization sets `κ₂ = π/2` so that a **unit segment** has `W = 1`, which gives `W(S) = ½ perim(conv S) = (π/2) · w_standard(S)`! So for a Reuleaux triangle of diameter `1`, `W = π/2 ≈ 1.571`, strictly beating `diam = 1`. (A classic trap when comparing `openai/math` papers with standard convex geometry textbooks!)
:::
:::

:::limit Conceptual Limit: Mean Width Prices *Clean* Hyperedges, Not Noisy Ones
Everything in Chapters 1–3 assumes exact tensor equality—no rounding, no noise, no primes. The moment you step into number theory (where a matrix only *almost* has low rank, or hides a power of `2`), exact spectral prices vanish. Chapter 4 confronts both errors at once.
:::

:::source In `openai/math@25d68c071b48`
- **Behrend wire-to-triangle restriction:** `euclidean/ew.tex:120-138` (§5.1). Checked in [[C12]].
- **Mean width & metric bracket:** `euclidean/prices.tex`, `ew.tex` (§5.2, **Theorem 5.3** `δ(V) = W(V)`). Checked in [[C1]] and [[C13]].
- **Diversities credit:** D. Bryant & P. Tupper (*Diversities and the geometry of hypergraphs*, 2012), cited in `atg/main.tex` and `simultaneous/main.tex` (absent from `euclidean/`).
- **Outside reading:** R. Schneider, *Convex Bodies: The Brunn–Minkowski Theory*; F. Behrend (PNAS 1946).
:::
