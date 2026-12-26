# Chapter 2: Forced Geometry — Why Algebra Demands `ℓ²` and `CAT(0)`

In Chapter 1 we placed sites \(s \in \mathcal{S}\) in an arbitrary metric space \((X, d)\) and asked for a price \(\mathcal{P}\) normalizing each wire \(E_{st}(d)\) to \(d(x_s, x_t) \log_2 d\). At first glance, you might expect every norm to work equally well: put points in the Manhattan plane `ℓ¹`, the Chebyshev plane `ℓ^∞`, a hyperbolic disk, or a round sphere!

Here is the first genuine surprise of the entire theory: **almost every metric fails.**

As soon as a finite metric space \((X, d)\) admits an additive, multiplicative, restriction-monotone price on *all* finite wire diagrams (plus the asymptotic behavior of sums), the metric is forced to obey the **CAT(0) nonpositive curvature inequality**—and if the space is a normed vector space, the norm is forced to be **Euclidean (`ℓ²`)**!

:::toy Anchor: One Parallelogram, One Violation
Take the simplest possible two-dimensional test: the **dual parallelogram law**. For any norm \(\|\cdot\|\) on \(\mathbb{R}^2\), let \(\|\cdot\|_*\) be its dual norm. Ask whether the inequality
\[
\|t f + u g\|_*^2 + \|t f - u g\|_*^2 \;\le\; 2(t^2 + u^2)
\]
holds for all unit dual vectors \(\|f\|_* = \|g\|_* = 1\) and all real weights \(t, u\).

- **In `ℓ²`:** The dual norm is `ℓ²`, and by the parallelogram identity it holds with **exact equality** for all \(f, g, t, u\)!
- **In `ℓ^∞`:** The dual norm is `ℓ¹`. Pick \(f = (1, 0)\), \(g = (0, 1)\), \(t = u = 1\). Both \(f\) and \(g\) have `ℓ¹` norm `1`, so the right-hand side is \(2(1+1) = 4\). Meanwhile \(f + g = (1, 1)\) and \(f - g = (1, -1)\) each have `ℓ¹` norm `2`, so the left-hand side is \(2^2 + 2^2 = 8 > 4\)!
- **In any `ℓ^p` with \(p \ne 2\):** Either \(p < 2\) or \(p > 2\) breaks the inequality (remember Clarkson's inequalities—only \(p=2\) hits the exact quadratic exponent on both sides!).

Explore this interactively in the crossing widget below and check [[C5]] and [[C10]].
:::

[[WIDGET:crossing-rigidity]]

:::principle Two Halves of Geometric Rigidity
Why does a *tensor* price care about a *dual parallelogram inequality*? Because crossing two wires in a tensor diagram forces a quadratic trade-off between **energy** and **state count**! The proof in `Euclidean` §4 splits cleanly into two steps:

1. **Exact crossing bound (free fermions over `ℤ`):** To show that a pair of dual directions \((f, g)\) cannot have price growing faster than a Gaussian/Euclidean envelope, you build an explicit **vertex-operator crossing identity** over the integers `ℤ`.
   - Take the exterior algebra \(\bigwedge \mathbb{Z}^n\) with left multiplication \(L_i\) (wedge with \(e_i\)) and contraction \(D_j\) (interior product). These satisfy the canonical anticommutation relations over `ℤ` (**Proposition 3.3**, checked in [[C8]]):
     \[
     D_j L_i + L_i D_j = \delta_{ij} I, \qquad L_i L_j + L_j L_i = 0.
     \]
   - Why do anticommutators help? Because moving a wire leg from site \(i\) to site \(j\) costs a sign flip rather than collapsing the algebra, letting you encode an exponential family of crossing diagrams inside a **subquadratic** Fock space!
   - Specifically, a free-fermion Fock state indexed by a subset \(I \subset \mathbb{Z}_{\ge 0}\) has energy \(H(I) = \sum_{i \in I} (i + \tfrac{1}{2})\). By the Hardy–Ramanujan / Euler distinct-odd-part asymptotics (checked via exact dynamic programming in [[C14]]), the number of states up to energy \(H\) grows only as
     \[
     \log_2 D(H) \;\sim\; c\sqrt{H}, \qquad c = \frac{2\sqrt{\pi^2/12}}{\ln 2} = \frac{\pi}{\sqrt{3}\,\ln 2} \approx 2.6168.
     \]
   - Look at that **square root** \(\sqrt{H}\)! Because \(\sqrt{S + \delta} + \sqrt{S - \delta} < 2\sqrt{S}\) is strictly concave, splitting a crossing across energy levels forces the **exponent `2`** in the dual norm inequality!

2. **From crossing bound to `ℓ²` and `CAT(0)`:**
   - **Normed case (Lemma 4.2):** Feeding the free-fermion crossing bound into two unit dual functionals \(f, g\) yields \(\|tf + ug\|_*^2 + \|tf - ug\|_*^2 \le 2(t^2 + u^2)\). That single inequality forces uniform smoothness of modulus `2` with constant `1`—hence by the Jordan–von Neumann parallelogram law, the norm **must** be Euclidean (`ℓ²`)!
   - **General metric case (Lemma 4.4 / Theorem 4.3):** Applying the exact same crossing bound to four points \(x, y, z\) and the midpoint \(m\) of the geodesic \([y, z]\) yields the **Bruhat–Tits / CAT(0) CN-inequality**:
     \[
     d(x, m)^2 \;\le\; \tfrac{1}{2}\,d(x, y)^2 + \tfrac{1}{2}\,d(x, z)^2 - \tfrac{1}{4}\,d(y, z)^2.
     \]
   - Notice: flat Euclidean space \(\mathbb{R}^n\) satisfies this with **equality**. Negatively curved spaces—like a **metric tripod** (Case Study 2)—satisfy it with **strict inequality**! Positively curved spheres and non-Euclidean norms like `ℓ¹` **violate** it!
:::

Don't take the fermionic crossing identity on faith! The pairing matrix \(C_{IJ}\) between Fock states at level \(m\) is actually a tiny integer determinant of binomial coefficients that is **unimodular** (\(\det C = \pm 1\)), and the mode-level crossing decomposes cleanly over `ℤ` as \(T_+ + T_- = C_{ij} \cdot \mathrm{Id}\). Test it matrix-by-matrix right here:

[[WIDGET:lab-fermion]]

:::axisswap What Happens If You Change the Algebra or Curvature?
- **Swap fermions (`D_j L_i + L_i D_j = δ_{ij} I`) for bosons (`[a_i, a_j^†] = δ_{ij}`):** Bosons allow repeated modes, so the partition count grows as \(\exp(\pi\sqrt{2H/3})\) (still \(\sqrt{H}\)!), *but* you lose the alternating sign cancellation and finite-energy Pauli exclusion that keeps the pairing blocks \(C_{IJ}\) unimodular over `ℤ` without denominators. Remember: in Part I Chapters 4–5 we will need **zero unexpected denominators** to run arithmetic bounds!
- **Allow negative curvature (CAT(0) trees / tripods instead of flat `ℝⁿ`):** The crossing axiom is completely happy! In fact, as Case Study 2 (**MM 9/4**) demonstrates, a unit-arm CAT(0) tripod *strictly satisfies* the CN-inequality (`9 < 21` in [[C10]]) and supports a higher shared-label rate relative to perimeter than any Euclidean triangle (`9/4 = 2.25` vs. `2.00`).
- **Require flat additivity on infinite products / spectral flats (`Thm 1.2`):** Pushing further to prove that *real* flat Euclidean spaces actually realize spectral points (not just rule out bad norms!) requires the deep compression/expander construction behind Unverified Wall 1.
:::

:::exercise Break-This: Test the CAT(0) CN-Inequality on `ℓ¹` and on a Tripod
Consider two tiny metric spaces:
1. The Manhattan plane \((\mathbb{R}^2, d_1)\) with \(y = (1, 0)\), \(z = (0, 1)\), midpoint \(m = (0.5, 0.5)\), and test point \(x = (1, 1)\).
2. A **metric tripod** with center \(o\) and three rays of length \(\infty\): put \(y\) at distance `2` on ray 1, \(z\) at distance `2` on ray 2 (so \(m = o\)), and \(x\) at distance `3` on ray 3.

Check the CN-inequality \(d(x, m)^2 \le \frac{1}{2}d(x, y)^2 + \frac{1}{2}d(x, z)^2 - \frac{1}{4}d(y, z)^2\) on both. Then ask: **what happens to a round sphere \(S^2\)?**

:::hint
Compute all four pairwise distances first. On the tripod, shortest paths between different rays must pass through \(o\). On \(S^2\), take \(y\) and \(z\) opposite points on the equator (wait: pick \(y, z\) on the equator `120°` apart, \(m\) the midpoint between them on the equator, and \(x\) the north pole!).
:::

:::solution
1. **In `ℓ¹`:** \(d_1(x, m) = 1\), \(d_1(x, y) = 1\), \(d_1(x, z) = 1\), \(d_1(y, z) = 2\). So:
   \[\text{LHS} = 1^2 = 1, \qquad \text{RHS} = \tfrac{1}{2}(1) + \tfrac{1}{2}(1) - \tfrac{1}{4}(4) = 0.\]
   `1 ≤ 0` **fails**! (Confirmed in [[C10]].) Notice this is *not* just because midpoints aren't unique in `ℓ¹`: even checking the *best* midpoint `(0.5, 0.5)` fails catastrophically.
2. **On the tripod:** \(d(x, m) = 3\), \(d(x, y) = 5\), \(d(x, z) = 5\), \(d(y, z) = 4\). So:
   \[\text{LHS} = 3^2 = 9, \qquad \text{RHS} = \tfrac{1}{2}(25) + \tfrac{1}{2}(25) - \tfrac{1}{4}(16) = 21.\]
   `9 < 21` holds with **massive negative-curvature slack** (`12` units!).
3. **On the unit sphere \(S^2\):** Take \(y, z\) on the equator at angle \(\pi/2\), \(m\) their equatorial midpoint, and \(x\) the north pole. Every distance from \(x\) is \(\pi/2\), and \(d(y, z) = \pi/2\). Then \(\text{LHS} = (\pi/2)^2\), while \(\text{RHS} = (\pi/2)^2 - \frac{1}{4}(\pi/2)^2 = \frac{3}{4}(\pi/2)^2 < \text{LHS}\). Positive curvature **always** breaks the CN-inequality.
:::
:::

:::limit Conceptual Limit: Rigidity Cuts Both Ways—and Leaves Wall 1 Open
Showing that *any* spectral space must be `CAT(0)` (and `ℓ²` if normed) is a **necessary** condition. The converse—proving that **every** finite configuration in `ℝⁿ` actually carries a rich spectral point realizing the exact Euclidean distance—is far harder (`Euclidean` §§7–16, **Theorems 1.1 & 1.2**). It runs through an iterated 6-party motif compression with expander degree refreshes (**Unverified Wall 1**), and note that `lean/docs/379.md:17` explicitly records that infinite-dimensional Hilbert flats remain unformalized in Lean.
:::

:::source In `openai/math@25d68c071b48`
- **Exterior algebra leg moving:** `euclidean/` §3.2–3.3 (**Proposition 3.3**, Eq. 3.2 `eq:wire-exterior`). Checked in [[C8]].
- **Fermionic crossing & `c = π/(√3 ln 2)`:** `euclidean/` §4.1 (**Theorem 4.1** `thm:crossing` + `crossing-appendix.tex:143-174`). Reconstructed & checked in [[C14]] and [[C20]]. **Attribution:** `euclidean/references.bib` explicitly credits **Claude (Anthropic) Hexagon preprint `2610.00577v1` (Oct 27, 2026)** and **Kirill Khoruzhii (Nov 2/4, 2026)** for originating the subquadratic noncommutative crossing construction.
- **Dual parallelogram & CAT(0):** `euclidean/` §4.2–4.3 (**Lemma 4.2** `lem:norm`, **Theorem 4.3**, **Lemma 4.4** `lem:catzero`). Checked in [[C5]] and [[C10]].
- **Outside reading:** M. Bridson & A. Haefliger, *Metric Spaces of Non-Positive Curvature* (for CAT(0) CN-inequality); V. Kac, *Vertex Algebras for Beginners* (for free-fermion vertex operator normal ordering).
:::
