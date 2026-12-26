# Chapter 3: Diversities & Mean Width — Pricing Hyperedges

Chapter 2 fixed where our points live: inside a Euclidean space \(\mathbb{R}^n\) (or more generally a `CAT(0)` space). That tells us the price of every **2-point wire** \(E_{st}(d)\): it is simply the Euclidean distance \(\|x_s - x_t\|_2 \log_2 d\).

Now suppose **three, four, or \(k\) parties** share a single label:
\[
\Delta_S(d) \;=\; \sum_{i=1}^d \bigotimes_{s \in S} e_i^{(s)},
\]
where \(S = \{x_1, \dots, x_k\} \subset \mathbb{R}^n\). What is the spectral price \(\delta(S)\) of \(\Delta_S(d)\) (normalized per \(\log_2 d\))?

- On `2` points \(\{a, b\}\), it has to be the length \(\|a - b\|_2\).
- On `3` points \(\{a, b, c\}\), wait—is it the *minimum spanning tree*, the *Steiner tree*, the *diameter*, or the *half-perimeter*?

Here is the breathtaking answer (**Theorem 5.3** of `Euclidean`): **it is the Gaussian / convex mean width \(W(S)\)**! And in the plane \(\mathbb{R}^2\), Cauchy's formula says that the mean width of *any* finite point set is simply **half the perimeter of its convex hull**!

:::toy Anchor: Compute `W(S)` on a Unit Square
Let \(S = \{(0,0), (1,0), (1,1), (0,1)\} \subset \mathbb{R}^2\) be the four corners of a unit square. Let's compare the three classic geometric sizes of \(S\):

- **Diameter** \(\operatorname{diam}(S)\): the diagonal \(\sqrt{2} \approx 1.4142\).
- **Mean width** \(W(S) = \tfrac{1}{2}\operatorname{perim}(\operatorname{conv} S)\): the perimeter is `4`, so \(W(S) = 2.0000\)!
- **Steiner tree length** \(L_{\text{Steiner}}(S)\): inserting two `120°` Fermat junctions gives \(1 + \sqrt{3} \approx 2.7321\).

Notice the clean sandwich:
\[
\operatorname{diam}(S) \;\le\; W(S) \;\le\; L_{\text{Steiner}}(S).
\]
Try dragging vertices in the figure below—wait: `cut-integral-plot` shows the cut-integral overshoot on collinear wires, and [[C1]] + [[C13]] verify Cauchy's formula and the bracket across 100 random polygons!
:::

[[WIDGET:cut-integral-plot]]

:::principle Why `δ(S) = W(S)` — Two One-Line Bridges
First, define **mean width** in any dimension \(\mathbb{R}^n\) as the average projection length of \(S\) onto a uniformly random unit direction \(u \in S^{n-1}\), scaled so a unit segment has width `1`:
\[
W(S) \;:=\; \kappa_n\,\mathbb{E}_{u \sim \mathrm{Unif}(S^{n-1})}\!\Bigl[\max_{x \in S}\langle u, x\rangle - \min_{x \in S}\langle u, x\rangle\Bigr],
\]
where in \(\mathbb{R}^2\) the normalization is \(\kappa_2 = \pi/2\) (equivalently \(\sqrt{\pi/2}\,\mathbb{E}_{g \sim \mathcal{N}(0, I)}[\max_S \langle g, x\rangle - \min_S \langle g, x\rangle]\)). A line segment of length \(\ell\) projects to \(\ell |\cos \theta|\), whose average over \([0, 2\pi)\) is \(2\ell/\pi\), so multiplying by \(\pi/2\) returns **exact length \(\ell\)**! (By linearity, summing over the boundary edges of any convex polygon gives **\(\frac{1}{2}\operatorname{perim}(\operatorname{conv} S)\)**, since every direction hits two edges of the boundary—checked in [[C1]].)

Now why must the spectral functional \(\delta(S)\) equal \(W(S)\) identically?

1. **Upper bound via Behrend 3-AP-free sets (`δ(S) ≤ W(S)`):**
   How do you bound a **triangle** \(\Delta_{a,b,z}\) from *above* by three pairwise wires \(E_{ab} \otimes E_{bz} \otimes E_{za}\)?
   Use a **3-term arithmetic-progression-free set** \(B \subset \{1,\dots,N\}\) (Behrend's sphere-shell trick, where \(|B| = N^{1 - o(1)}\)!). Place indices \(i \in [N]\) at \(a\), \(j = i + b_1\) at \(b\), and \(k = j + b_2\) at \(z\), and restrict the wire \(E_{za}\) so \(k - i = 2b_3\) with \(b_3 \in B\). Because \(b_1 + b_2 = 2b_3\) and \(B\) has no nontrivial 3-APs, this forces \(b_1 = b_2 = b_3\)—extracting an exact diagonal \(\Delta_{a,b,z}(N|B|)\) (verified in [[C12]])! Taking logs gives the **triangle perimeter law**:
   \[
   2\,\delta(\{a, b, z\}) \;\le\; \|a-b\| + \|b-z\| + \|z-a\|.
   \]
   Wait: for *any* triangle in \(\mathbb{R}^2\), half its perimeter IS \(W(\{a, b, z\})\)! So \(\delta(S) \le W(S)\) holds on every triangle, and extending by **Steiner/convex-hull monotonicity** (adding a point inside \(\operatorname{conv}(S)\) doesn't raise \(W\), and projecting out cuts drops excess) gives \(\delta(S) \le W(S)\) for *every* finite set \(S\)!

2. **Lower bound via Schneider's density theorem (equating `δ` and `W`):**
   Every function \(\delta\) on finite subsets of \(\mathbb{R}^n\) that is nonnegative, monotone under inclusion, subadditive on overlapping unions (\(\delta(A \cup B) \le \delta(A) + \delta(B)\) when \(A \cap B \ne \emptyset\)), and satisfies \(\delta(\{a,b\}) = \|a - b\|\) is called a **metric diversity** (Bryant–Tupper, 2012).
   In `Euclidean` §5.2, the function \(\delta\) inherits even more: invariance under isometries, exact compatibility with convex combinations, and **equality** \(2\,\delta(\{a,b,z\}) = \|a-b\| + \|b-z\| + \|z-a\|\) on every triangle (from the crossing/lower bound on flat Euclidean spaces). By **R. Schneider's theorem on additive convex functionals** (specifically approximating any convex body by Minkowski sums of segments—zonoids—and extending via Hahn–Banach / boundary density), the *only* continuous extension matching half-perimeter on all segments and triangles is **mean width \(W(S)\)**!
:::

:::principle A Crucial Bonus Property: What Happens When You Drop a Point?
Think geometrically about \(W(S)\) as a **budget** for multi-party design (this drives *every* case study in Part II):

- **Collinear point is FREE:** Adding a point \(p\) on the segment \([a, b]\) does *not* increase \(W\). In tensor language, routing a shared label through a relay point between \(a\) and \(b\) costs zero extra width!
- **Interior point is FREE:** Adding any point inside \(\operatorname{conv}(S)\) keeps \(W(S)\) constant! (That is why *abc* puts its 4th point and *Leopoldt* puts its bent apex at height \(\eta = U^{-20}\) above the segment \([0,1]\)—making the added cost tiny while breaking collinearity!)
- **Splitting a hyperedge into two wires costs extra:** For an equilateral triangle of side `1`, the shared label costs \(W = 1.5\), while two wires cost \(1 + 1 = 2.0\), and three wires cost \(3.0\). The gap `2.0 − 1.5 = 0.5` is the **pure savings of using a tensor instead of matrices**!
:::

:::axisswap What Happens If You Change the Metric Space?
**Metric diversities** exist on *every* metric space, not just Euclidean space! Bryant and Tupper explicitly defined three classic families:
- **Diameter diversity:** \(\delta_{\text{diam}}(S) = \operatorname{diam}(S)\). Always a lower bound on \(W(S)\), fails on triangles because it doesn't distinguish an equilateral triangle from a single edge.
- **Steiner diversity:** \(\delta_{\text{Steiner}}(S) = L_{\text{Steiner}}(S)\). Always an upper bound on \(W(S)\) (check [[C13]]!). On a square, it gives `2.732` vs. `2.000`.
- **Mean-width diversity** \(W(S)\): Sits strictly inside the bracket \([\operatorname{diam}, L_{\text{Steiner}}]\), and **only** works cleanly with Euclidean projections (or generalized *zonoid* measures in `L¹` spaces). Notice that in a **tree / CAT(0) tripod**, half the perimeter of the three leaves *is* the sum of the three arm lengths—which equals the Steiner tree! That's why non-Euclidean negative curvature changes the exact ratio `perim / W` in Case Study 2 (**MM 9/4**)!
:::

:::exercise Break-This: Can You Beat Behrend, or Find a Point Set Where `W(S) = diam(S)`?
1. Let \(B = \{1, 2, 4, 5, 10, 11, 13, 14\} \subset \{1, \dots, 15\}\). Check whether \(B\) contains a nontrivial 3-term arithmetic progression \(x + z = 2y\) (\(x \ne z\)). If you add `3` to \(B\), what breaks in the wire-to-triangle restriction \(E_{ab} \otimes E_{bz} \otimes E_{za} \ge \Delta_{abz}\)?
2. For a finite set \(S \subset \mathbb{R}^2\), when does equality hold in \(\operatorname{diam}(S) \le W(S)\)? When does equality hold in \(W(S) \le L_{\text{Steiner}}(S)\)?

:::hint
In part 1, adding `3` creates `(1, 3, 5)`—trace what `(i, j, k)` triples survive the constraints \(j-i \in B\), \(k-j \in B\), \(k-i \in 2B\). In part 2, think of a **1-dimensional** configuration!
:::

:::solution
1. The set `B = {1,2,4,5,10,11,13,14}` is the classic base-3 ternary-digit `{0,1}` set shifted by `+1`—completely 3-AP-free! (Check: in base 3, `x+z=2y` with digits in `{0,1}` forces digitwise equality because `0+1=1` is odd and never equals `2·digit`!) If you add `3`, then `1 + 5 = 2·3`, so for any base index \(i\), *both* \((i, i+1, i+6)\) and \((i, i+3, i+6)\) and \((i, i+5, i+6)\) satisfy \(j-i, k-j \in B\) and \(k-i = 6 = 2\cdot 3 \in 2B\)! The output is **no longer diagonal**—it acquires off-diagonal cross-terms and fails to restrict to \(\Delta_{abz}\). (Compare [[C12]], which uses a carry-free base-4 sphere shell!)
2. **Both** inequalities become equalities whenever \(S\) is **collinear** (all points lie on a single line segment of length \(L\)): \(\operatorname{diam}(S) = L\), \(W(S) = \frac{1}{2}(2L) = L\), and \(L_{\text{Steiner}}(S) = L\)! (Bonus: in \(\mathbb{R}^2\), a Reuleaux triangle of constant width `1` also has \(\operatorname{diam} = W = 1\), wait—no! A Reuleaux triangle has perimeter \(\pi\), so its mean width is \(\pi/2 \approx 1.571\)! Because Cauchy's formula divides by `2`, *not* \(\pi\), \(W_{\text{here}}(S) = \frac{\pi}{2} \cdot w_{\text{standard}}(S)\)—a classic normalization trap! So for *finite* sets with ≥3 non-collinear points, \(\operatorname{diam}(S) < W(S)\) strictly: e.g., equilateral triangle of side `1` has \(\operatorname{diam} = 1 < W = 1.5\).)
:::
:::

:::limit Conceptual Limit: Mean Width Measures *Clean* Hyperedges, Not Noisy Ones
Everything in Chapters 1–3 assumes **exact** tensor equality or exact algebraic restriction—no rounding errors, no approximations, no prime moduli. The moment you step into number theory (where an integer matrix only *almost* has low rank, or holds a huge power of `2` in secret), exact spectral prices vanish overnight. Chapter 4 confronts that head-on.
:::

:::source In `openai/math@25d68c071b48`
- **Behrend wire-to-triangle restriction:** `euclidean/ew.tex:120-138` (§5.1). Checked in [[C12]].
- **Mean width & metric bracket:** `euclidean/prices.tex`, `ew.tex` (§5.2, **Theorem 5.3** `δ(V) = W(V)`). Checked in [[C1]] and [[C13]].
- **Diversities credit:** D. Bryant & P. Tupper (*Diversities and the geometry of hypergraphs*, 2012) are cited in `atg/main.tex` and `simultaneous/main.tex` (absent from `euclidean/`).
- **Outside reading:** R. Schneider, *Convex Bodies: The Brunn–Minkowski Theory* (Cauchy's projection formula & Minkowski sums); F. Behrend, *On sets of integers which contain no three terms in arithmetical progression* (PNAS 1946).
:::
