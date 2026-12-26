# Chapter 1: Prices, Superposition & Why Cuts Lie

Suppose three parties—call them \(A\), \(B\), and \(C\)—live at three points \(x_A, x_B, x_C\) in a metric space \((X, \operatorname{dist})\) and share a 3-dimensional table of numbers \(T_{ijk}\), i.e., a **3-tensor** in \(V_A \otimes V_B \otimes V_C\) (say over \(\mathbb{R}\) or \(\mathbb{C}\); standard basis vectors are \(e_1, \dots, e_d\)).

Our goal is to assign a real number \(\mathcal{P}(T)\)—the **price** of \(T\) in bits—obeying four clean resource axioms, parameterized by a positive scale constant \(\alpha > 0\) (which equals the **mean width** \(W(\mathcal{S})\) of the vertex set \(\mathcal{S} = \{x_A, x_B, x_C\}\), computed in Chapter 3):

:::principle The Spectral Pricing Axioms (Log-Scale Form, With Temperature `α = W(S)`)
Fix a finite set of **sites** \(\mathcal{S}\) placed at points \(\{x_s\}_{s \in \mathcal{S}}\) in a metric space \((X, \operatorname{dist})\). Write \(\alpha := W(\mathcal{S}) > 0\) (for two points `{s, t}`, `α = dist(x_s, x_t)`; for an equilateral triangle of side `1` in `ℝ²`, `α = 3/2`). A **spectral price** \(\mathcal{P}\) (in base-`b` logs: `b = 2` for **bits**, `b = e` for **nats**) obeys:

1. **Product rule:** \(\mathcal{P}(T \otimes T') = \mathcal{P}(T) + \mathcal{P}(T')\), where \(T \otimes T'\) groups each party's spaces together as \((V_A \otimes V'_A) \otimes (V_B \otimes V'_B) \otimes (V_C \otimes V'_C)\).
2. **Sum rule (`soft_α`):** Putting two disjoint tensors side by side in \((V_A \oplus V'_A) \otimes (V_B \oplus V'_B) \otimes (V_C \oplus V'_C)\) satisfies
   \[
   \mathcal{P}(T \oplus T') \;=\; \operatorname{soft}_\alpha\bigl(\mathcal{P}(T), \mathcal{P}(T')\bigr)
   \;:=\; \alpha\,\log_b\!\bigl(b^{\mathcal{P}(T)/\alpha} + b^{\mathcal{P}(T')/\alpha}\bigr),
   \]
   with \(\mathcal{P}(0) = -\infty\) (the zero tensor) and \(\mathcal{P}(\mathbf{1}) = 0\) (the unit rank-1 tensor \(\mathbf{1} := e_1 \otimes e_1 \otimes e_1\)).
3. **Restriction monotonicity:** If \(T' = (M_s)_{s\in\mathcal{S}} \cdot T\) for *arbitrary* (not necessarily square or invertible) local linear maps \(M_s\), write \(T' \le T\); then \(\mathcal{P}(T') \le \mathcal{P}(T)\).
4. **Wire normalization:** A two-party identity matrix \(E_{st}(d) := \sum_{j=1}^d e_j^{(s)} \otimes e_j^{(t)}\) (padded with \(e_1\) on every other party!) costs \(\mathcal{P}(E_{st}(d)) = \operatorname{dist}(x_s, x_t)\,\log_b d\).
:::

**Check Axiom 2 and Axiom 4 together right now!** This eliminates a classic confusion:
- Set \(F(T) := b^{\mathcal{P}(T)/\alpha}\). Axioms 1–2 say \(F(T \otimes T') = F(T)F(T')\), \(F(T \oplus T') = F(T) + F(T')\), \(F(\mathbf{1}) = 1\), \(F(0) = 0\)—precisely a point in **Strassen's asymptotic spectrum** (a multiplicative-additive monotone invariant)!
- Now build the **`k`-way shared-label diagonal** \(\Delta_{\mathcal{S}}(k) := \sum_{j=1}^k \bigotimes_{s \in \mathcal{S}} e_j^{(s)}\). It is literally the `k`-fold direct sum \(\mathbf{1}^{\oplus k}\), so \(F(\Delta_{\mathcal{S}}(k)) = k\) and **\(\mathcal{P}(\Delta_{\mathcal{S}}(k)) = \alpha \log_b k = W(\mathcal{S})\log_b k\)**!
- On a `2`-point subset `S = {s, t}`, `W({s, t}) = dist(x_s, x_t)`, so Axiom 2 gives **`dist(x_s, x_t) log_b d`**—matching Axiom 4 *with zero contradiction*!
- By contrast, a direct sum \(T^{\oplus k}\) of `k` disjoint copies of `T` adds `α log_b k` (checked for `α = 1` in [[C3]]): \(\mathcal{P}(T^{\oplus k}) = \mathcal{P}(T) + \alpha \log_b k\).

*Interactive geometry preview:* In the playground below, three parties sit at draggable vertices in `ℝ²` (`dist(x_s, x_t)` = segment length; a unit wire's cost is its length times `log₂ d`). Try dragging one corner onto the opposite edge and watch the **scaled mean width** `W(S) = (π/2) × avg_θ (shadow length) = ½ perim(conv S)` track the convex hull!

[[WIDGET:hero-geometry]]

:::toy Anchor: The Little Coppersmith–Winograd Decoy (`ATG §1.1`)
Why can't we just price a tensor by **matrix flattening**—grouping party `A` as rows `i` and pairs `(b, c)` as columns, giving a matrix \(T_{i,(b,c)}\), and taking its ordinary matrix rank?

Define two `d × d × d` tensors (for `d ≥ 2`) on an equilateral triangle of side `1` (so **`α = W(△) = 3/2`**):
1. The **3-way shared-label diagonal:** \(\Delta_{ABC}(d) = \sum_{j=1}^d e_j \otimes e_j \otimes e_j\).
2. The **little Coppersmith–Winograd tensor** (`atg/main.tex:313–321`):
   \[
   U_d \;=\; \sum_{j=2}^d \bigl(e_1 \otimes e_j \otimes e_j \;+\; e_j \otimes e_1 \otimes e_j \;+\; e_j \otimes e_j \otimes e_1\bigr).
   \]

- **Exact cut ranks are identical (`d`):** In the `A | BC` flattening of \(U_d\), **row `1`** holds the single vector \(\sum_{j=2}^d e_j \otimes e_j\) (contributing `1` nonzero row to the matrix rank!), and each **row `j ∈ {2, …, d}`** holds `e_j ⊗ e_1 + e_1 ⊗ e_j`. All `d` rows have *completely disjoint nonzero columns*, so **`rank(A|BC) = 1 + (d − 1) = d`** (and symmetrically across `B|AC` and `C|AB`)—the exact same cut rank `d` as \(\Delta_{ABC}(d)\)!
- **Spectral prices split wide apart:**
  - By Axiom 2 (`α = 3/2`), \(\mathcal{P}(\Delta_{ABC}(d)) = \frac{3}{2}\log_2 d\) bits.
  - Meanwhile, \(U_d\) is a **restriction** of the direct sum of **three** size-`(d − 1)` wires: \(E_{BC}(d-1) \oplus E_{AC}(d-1) \oplus E_{AB}(d-1)\) (the local map `M_A` sends the three disjoint basis vectors `e_1^{(1)}, e_1^{(2)}, e_1^{(3)} ↦ e_1` and merges `e_j^{(2)}, e_j^{(3)} ↦ e_j`, and cyclically for `M_B, M_C`).
  - Each wire has distance `1`, so price `log₂(d − 1)` → **`F(U_d) ≤ 3 (d − 1)^{2/3}`**. Applying `soft_{3/2}` gives the exact bound from `atg/main.tex:327–333` (checked in [[C2]]):
    \[
    \mathcal{P}(U_d) \;\le\; \tfrac{3}{2}\log_2\!\bigl(3(d - 1)^{2/3}\bigr) \;=\; \log_2(d - 1) + \tfrac{3}{2}\log_2 3!
    \]
  - At `d = 24`, the upper bound (`6.901` bits) still sits slightly above \(\Delta_{ABC}(24)\) (`6.877` bits); at **`d = 25`**, it drops strictly below (`6.962 < 6.966` bits)—and trails by **`½ log₂ d`** forever!

**Moral:** Every two-way cut thinks \(U_d\) and \(\Delta_{ABC}(d)\) tie (both rank `d`). Using **`soft_{3/2}`** exposes \(U_d\) as a cheap decoy!
:::

Slide **`d`** in the chart below to watch the three curves separate—flat cut rank (`log₂ d`), the 3-way target `Δ_{ABC}(d)` (`(3/2) log₂ d`), and `U_d`'s `soft_{3/2}` upper bound—crossing right at **`d = 25`**:

[[WIDGET:cw-decoy]]

**Why not just sum or average cut log-ranks?**
A single cut `log₂ rank(T_{A|BC})` misses wires hidden inside `BC`. Conversely, *summing* log-ranks across two cuts breaks the `soft_α` sum rule! Check the collinear 3-site tensor `T = E_{12}(d) ⊗ e_1^{(3)} + e_1^{(1)} ⊗ E_{23}(d)` on `x = (0, 1, 2)` (`W = 2`, so `α = 2`):
- Cuts `{1}|{2,3}` and `{1,2}|{3}` each have rank `d + 1`, so summing gives **`2 log₂(d + 1) ≈ 8.175` bits** at `d = 16`.
- Under `soft_2` on two unit wires (`F = d^{1/2}` each), the true ceiling is `2 log₂(2 · d^{1/2}) = log₂ d + 2 =` **`6.0` bits** at `d = 16`! That is an overshoot of **`+2.175` bits**—precisely [[C4]]! *(This is why "cut integrals"—averaging cut capacities over random half-planes—cannot satisfy the spectral sum rule.)*

:::axisswap Swapping Tensors for Classical Probability or Quantum Entanglement
- **Shannon information theory:** Distributions play `T`, independent products play `⊗`, disjoint mixtures `p P_1 + (1−p) P_2` play `⊕`, and local stochastic maps play `≤`. One shared random bit costs `1` bit. On mixtures, entropy equals **`p H(P_1) + (1−p) H(P_2) + h_2(p)`** (where `h_2(p) = −p log₂ p − (1−p) log₂(1−p)` is binary entropy)—and **maximizing over `p` recovers `log₂(2^{H(P_1)} + 2^{H(P_2)})` (`soft_1`) identically!**
- **Quantum entanglement (SLOCC):** Pure states `|ψ⟩` play `T`, and local linear maps represent stochastic local operations and classical communication (**SLOCC**). `U_d` generalizes the tripartite **`W`-state** (`|100⟩+|010⟩+|001⟩`), while `Δ_{ABC}(d)` is the **`GHZ_d`** state—every single-site reduced density matrix of `U_d` has full rank `d`, yet asymptotically `U_d` carries strictly less tripartite `GHZ` entanglement per copy!
- **Algebraic complexity:** Strassen (1987, 1988) introduced asymptotic spectra to lower-bound tensor rank and matrix multiplication exponent `ω` (Part II, CS 2).
:::

## Exercises

:::exercise Exercise 1.1 · Instructive: Flatten `U_4` by Hand
Write out the `4 × 16` matrix flattening of \(U_4 = \sum_{j=2}^4 (e_1\otimes e_j\otimes e_j + e_j\otimes e_1\otimes e_j + e_j\otimes e_j\otimes e_1)\) across `A | BC` (rows `i ∈ {1,2,3,4}`, columns `(b, c)`).

1. List the nonzero column pairs in each row `i = 1, 2, 3, 4` and verify `rank(A|BC) = 4`.
2. Compute `P(Δ_{ABC}(4)) = (3/2) log₂ 4` and `U_4`'s `soft_{3/2}` bound `log₂(4 − 1) + (3/2) log₂ 3`. Does `U_4` drop below `Δ_{ABC}(4)` yet?

:::hint
Row `1` collects every term with `e_1` on leg `A`. For `i ∈ {2, 3, 4}`, find every term with `e_i` on leg `A`.
:::

:::solution
1. - Row `1`: `(2,2), (3,3), (4,4)` (one row!).
   - Row `2`: `(1,2), (2,1)`.
   - Row `3`: `(1,3), (3,1)`.
   - Row `4`: `(1,4), (4,1)`.
   Every row is nonzero and uses **disjoint column pairs**, so the 4 rows are trivially independent ⇒ **`rank(A|BC) = 4`**.
2. `P(Δ_{ABC}(4)) = 3.000` bits, while `log₂ 3 + (3/2) log₂ 3 = (5/2) log₂ 3 ≈ 3.962` bits. Not yet! You need **`d ≥ 25`** (`27(d−1)² < d³`) for the `soft_{3/2}` bound to beat `(3/2) log₂ d`.
:::
:::

:::exercise Exercise 1.2 · Break-This: Sum of Cut Log-Ranks Breaks `soft_2`
Consider the 3-site collinear tensor `T = E_{12}(d) ⊗ e_1^{(3)} + e_1^{(1)} ⊗ E_{23}(d)` (wires indexed on `{2, …, d+1}`) on `x_1 = 0, x_2 = 1, x_3 = 2` (so `α = W({0,1,2}) = 2`).
1. Compute `rank({1}|{2,3})` and `rank({1,2}|{3})` (note `T` is a *restriction* of the formal direct sum `E_{12}(d) ⊕ E_{23}(d)` by identifying site `2`'s `{2..d+1}` basis).
2. Evaluate `\tilde{P}(T) := log₂ rank({1}|{2,3}) + log₂ rank({1,2}|{3})` at `d = 16`, and verify it overshoots the **`soft_2`** ceiling `2 log₂(2 · 16^{1/2}) = 6.0` bits ([[C4]])!
3. Sanity check: does `\tilde{P}` get each *individual* wire `E_{12}(d)` (`x = 0, 1`) and `E_{13}(d)` (`x = 0, 2`) right?

:::hint
On a single wire `E_{12}(d)`, cut `{1}|{2,3}` sees rank `d` and cut `{1,2}|{3}` sees rank `1` (`log₂ 1 = 0`)!
:::

:::solution
1. In cut `{1}|{2,3}`, row `1` holds `∑_{j=2}^{d+1} e_j ⊗ e_j` (`1` row) and rows `2..d+1` hold `e_j ⊗ e_1` (`d` rows), giving rank `d + 1`. By symmetry, `rank({1,2}|{3}) = d + 1`.
2. At `d = 16`: `\tilde{P}(T) = 2 log₂(17) ≈ 8.175` bits > **`6.0` bits**—overshooting `soft_2` by **`+2.175` bits** (matching [[C4]]!).
3. **Yes!** On `E_{12}(d)`: `log₂ d + log₂ 1 = log₂ d` (distance `1`). On `E_{23}(d)`: `log₂ 1 + log₂ d = log₂ d` (distance `1`). On `E_{13}(d)`: `log₂ d + log₂ d = 2 log₂ d` (distance `2`)! That is why the failure is *so sneaky*—it matches every single wire and only blows up on sums!
:::
:::

:::exercise Exercise 1.3 · Creative: Build a 4-Party Cut-Rank Decoy on the Unit Square
Place `A, B, C, D` at the corners of a unit square (`α = W(□) = 2.0`, so `Δ_{ABCD}(d)` costs `2 log₂ d` bits). Build a tensor `V_d` that:
1. Has cut rank `d` across **every** single-vertex cut (`A|BCD`, `B|ACD`, `C|ABD`, `D|ABC`),
2. Is a restriction of `4` unit-length wires around the cycle `AB, BC, CD, DA` (each of size `d − 1`, pinned to `e_1` on the other two legs). Using `soft_2` (`F(V_d) ≤ 4(d − 1)^{1/2}`), compute the exact threshold `d` where `V_d` drops strictly below `Δ_{ABCD}(d)`!

*Bonus:* What is the balanced `2|2` cut rank **`rank(AB | CD)`**?

:::hint
Set `V_d = ∑_{j=2}^d (e_j e_j e_1 e_1 + e_1 e_j e_j e_1 + e_1 e_1 e_j e_j + e_j e_1 e_1 e_j)`. Under `soft_2`, `P(V_d) ≤ 2 log₂(4(d−1)^{1/2}) = log₂(d−1) + 4`.
:::

:::solution
1. At `A`, row `1` collects the two wires missing `A` (`BC` and `CD`, one nonzero row), while each row `j ∈ {2, …, d}` holds `e_j e_1 e_1 + e_1 e_1 e_j` from `AB` and `DA` (`d − 1` disjoint rows). Total rank = `1 + (d − 1) = d` on all four single-vertex cuts!
2. Under `soft_2`, each unit wire costs `log₂(d − 1)` so `F = (d − 1)^{1/2}`, giving `P(V_d) ≤ 2 log₂(4(d−1)^{1/2}) = log₂(d − 1) + 4`. Compare with `2 log₂ d`: `16(d − 1) < d² ⇔ (d − 8)² > 48`, which fails at `d = 14` (`208 > 196`) and holds for all **`d ≥ 15`** (`d = 15`: `16·14 = 224 < 225`, `log₂ 14 + 4 ≈ 7.807 < 2 log₂ 15 ≈ 7.814`).
3. **Bonus `AB | CD`:** Wire `AB` gives `(∑ e_j e_j) ⊗ (e_1 e_1)` (`rank 1`), wire `CD` gives `(e_1 e_1) ⊗ (∑ e_j e_j)` (orthogonal `rank 1`), `BC` gives `d − 1` disjoint entries `(1,j)↔(j,1)`, and `DA` gives `d − 1` disjoint entries `(j,1)↔(1,j)`. Total **`rank(AB|CD) = 2d`**—double `Δ_{ABCD}(d)`'s rank `d`, yet asymptotically far cheaper!
:::
:::

:::limit Conceptual Limit: Axioms Alone Don't Tell You What `P` Equals
Strassen's duality theorem (1988) guarantees that spectral points exist and characterize *asymptotic* restriction (`T^{⊗n} → T'^{⊗(n+o(n))}`). Yet existence tells you almost nothing about their geometry! Chapter 2 asks: **what happens when we demand a single metric space house ALL finite wire diagrams simultaneously?**
:::

:::source In `openai/math@25d68c071b48`
- **Spectral axioms & `soft_{W(S)}` sum rule:** `euclidean/prices.tex` (§2.1) and `atg/main.tex` (§1.1), `log₂` bits. Checked in [[C3]] (`α = 1`).
- **Little CW decoy:** `atg/main.tex:313-333`. Checked in [[C2]].
- **Cut-integral overshoot:** `euclidean/` and `atg/` App. A. Checked in [[C4]].
- **Lean status:** `lean/.../Tensor/Price.lean:69-80` defines a synthetic upper-bound predicate `TP` (where `TP L 0 0` holds, unlike prose `P(0) = −∞`).
- **Outside reading:** V. Strassen (1987, 1988); J. Zuiddam (2019); M. Christandl, P. Vrana, J. Zuiddam (JAMS 2023).
:::
