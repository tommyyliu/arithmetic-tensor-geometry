# Chapter 1: Prices, Superposition & Why Cuts Lie

Suppose three parties—call them \(A\), \(B\), and \(C\)—share a finite table of numbers \(T_{ijk}\), i.e., a **3-tensor** in \(V_A \otimes V_B \otimes V_C\). Your job is to assign a single real number \(\mathcal{P}(T)\) measuring how much *shared structure* sits inside \(T\), obeying four rules that any reasonable resource price should satisfy:

- **Normalization on single wires:** A Bell pair / identity matrix \(E_{AB}(d) = \sum_{i=1}^d e_i \otimes e_i\) placed between two parties \(A\) and \(B\) costs \(\log_2 d\) bits.
- **Additivity under parallel copies (tensor products):** Running \(T\) and \(T'\) independently adds their costs: \(\mathcal{P}(T \otimes T') = \mathcal{P}(T) + \mathcal{P}(T')\).
- **Monotonicity under local linear maps (restrictions):** If \(T'\) can be obtained from \(T\) by applying separate linear maps \(M_A, M_B, M_C\) to each party's index space, then \(\mathcal{P}(T') \le \mathcal{P}(T)\).
- **Superposition rule (direct sums):** Putting two disjoint systems \(T\) and \(T'\) side by side as an *alternative*—so \(T \oplus T'\) lives in \((V_A \oplus V'_A) \otimes (V_B \oplus V'_B) \otimes (V_C \oplus V'_C)\)—satisfies
\[
\mathcal{P}(T \oplus T') \;=\; \log_2\!\bigl(2^{\mathcal{P}(T)} + 2^{\mathcal{P}(T')}\bigr).
\]

In the multiplicative scale \(F(T) := 2^{\mathcal{P}(T)}\), this is Strassen's **asymptotic spectrum**: \(F(T \otimes T') = F(T)F(T')\), \(F(T \oplus T') = F(T) + F(T')\), \(F(1) = 1\), \(F(0) = 0\), and monotonicity under restriction. Taking \(\log_2\) turns addition into **soft-max (log-sum-exp)**!

Before worrying about theorems, drag the corners in the playground below to build intuition for **wires** (pairwise lines between two parties) versus **shared labels** (a single label shared simultaneously by *all* points in a set \(S\), whose price in Chapter 3 turns out to be **mean width** \(W(S) = \frac{1}{2}\operatorname{perim}(\operatorname{conv} S)\) in \(\mathbb{R}^2\)). Notice the rotating projection strip: averaging the shadow length over all angles recovers \(W(S)\).

[[WIDGET:hero-geometry]]

:::toy Anchor: The Little Coppersmith–Winograd Decoy (`ATG §1.1`)
Why can't we just price a tensor by taking the **rank of its flattening matrices**—splitting the parties into \(A \mid BC\), \(B \mid AC\), and \(C \mid AB\)?

Define two `d × d × d` tensors (for \(d \ge 2\)) using basis vectors \(e_1, \dots, e_d\):
1. The **3-way shared-label diagonal:**
   \[
   \Delta_{ABC}(d) \;=\; \sum_{j=1}^d e_j \otimes e_j \otimes e_j.
   \]
2. The **little Coppersmith–Winograd tensor** (`atg/main.tex:313–321`):
   \[
   U_d \;=\; \sum_{j=2}^d \bigl(e_1 \otimes e_j \otimes e_j \;+\; e_j \otimes e_1 \otimes e_j \;+\; e_j \otimes e_j \otimes e_1\bigr).
   \]
Notice \(U_d\) sums **three** pairwise identity matrices of size **`d − 1`**, each pinned to the dummy coordinate \(e_1\) on its third leg.

- **Exact cut ranks match identically:** Across *every* bipartition (`A|BC`, `B|AC`, or `C|AB`), flatten \(U_d\) into a matrix: row \(1\) holds \(\sum_{j=2}^d e_j \otimes e_j\) (rank `1`), and rows \(2 \dots d\) hold disjoint vectors \(e_j \otimes e_1\) and \(e_1 \otimes e_j\) (rank `d − 1`). Total cut rank = **`1 + (d − 1) = d`**—the **exact same cut rank `d`** as \(\Delta_{ABC}(d)\)!
- **Spectral prices diverge completely:** Place \(A, B, C\) at the corners of an equilateral triangle of side `1`. As Chapter 3 proves, the shared label \(\Delta_{ABC}(d)\) has price
  \[
  \mathcal{P}\bigl(\Delta_{ABC}(d)\bigr) \;=\; W(\triangle)\log_2 d \;=\; \tfrac{3}{2}\log_2 d.
  \]
  Meanwhile, \(U_d\) is obtained by taking the **direct sum** of three size-`(d − 1)` wires (`cost log₂(d − 1)` each) and **locally adding** the three copies together at each party.
  - Under the **soft-max sum rule** directly on the three wires, \(\mathcal{P}(U_d) \le \log_2(3(d-1)) = \log_2(d-1) + \log_2 3\), which beats \(\frac{3}{2}\log_2 d\) already at **`d = 7`** (`log₂ 18 ≈ 4.170 < 1.5 log₂ 7 ≈ 4.211`).
  - In `atg/main.tex:327–333`, the paper writes the slightly looser bound via a 3-way shared label `Δ(3)` (costing `W(△) log₂ 3 = (3/2) log₂ 3` to index which of the 3 wires is active, then adding locally):
    \[
    \mathcal{P}(U_d) \;\le\; \log_2(d - 1) + \tfrac{3}{2}\log_2 3.
    \]
    Using that formula (checked in [[C2]]), at `d = 24` the bound (`6.901` bits) still sits just above \(\Delta_{ABC}(24)\) (`6.877` bits); at **`d = 25`** (`6.962` vs. `6.966` bits), it drops strictly below—and the gap widens as `½ log₂ d` forever!

**Moral:** Every two-way cut thinks \(U_d\) and \(\Delta_{ABC}(d)\) are equally powerful (both rank `d`). A **spectral price** sees through the decoy because it tracks how *all three* legs couple together.
:::

[[WIDGET:cw-decoy]]

:::principle The Spectral Pricing Axioms (Log-Scale Form)
Let \(\mathcal{S}\) be a finite set of **sites** (parties). A **placement** attaches a point \(x_s\) in some metric space \((X, d)\) to each site \(s \in \mathcal{S}\). An **asymptotic spectral point** (in log units, a **price** \(\mathcal{P}\)) on \(\mathcal{S}\)-tensors satisfies:

1. **Product rule:** \(\mathcal{P}(T \otimes T') = \mathcal{P}(T) + \mathcal{P}(T')\).
2. **Sum rule (soft-max):** \(\mathcal{P}(T \oplus T') = \operatorname{soft}(\mathcal{P}(T), \mathcal{P}(T')) := \log_b(b^{\mathcal{P}(T)} + b^{\mathcal{P}(T')})\), with \(\mathcal{P}(0) = -\infty\) and \(\mathcal{P}(1) = 0\).
3. **Restriction monotonicity:** If \(T' \le T\) (i.e., \(T' = (M_s)_{s\in \mathcal{S}} \cdot T\) via local linear maps), then \(\mathcal{P}(T') \le \mathcal{P}(T)\).
4. **Wire normalization:** On a two-party matrix identity \(E_{st}(d)\) connecting sites \(s, t\), \(\mathcal{P}(E_{st}(d)) = d(x_s, x_t) \log_b d\).

In log base \(b = 2\) we measure price in **bits** (used in `Euclidean` and `ATG`). In base \(b = e\) we measure price in **nats** (used in `Adelic`, `Simultaneous`, and *abc*). Always check the base before copying a constant!
:::

Two immediate consequences of Axioms 1–2 trip up newcomers if you don't separate them cleanly:

- **Disjoint copies (`⊕`) vs. shared labels (`Δ`):** Taking a **direct sum** \(T^{\oplus k}\) puts `k` copies of \(T\) in *orthogonal* subspaces, so the sum rule gives \(\mathcal{P}(T^{\oplus k}) = \mathcal{P}(T) + \log_b k\) (only **`1 × log_b k`**—checked in [[C3]]!). By contrast, the **shared-label tensor** \(\Delta_{\mathcal{S}}(k) = \sum_{i=1}^k e_i^{\otimes \mathcal{S}}\) forces all sites to agree on \(i\), costing **`W(S) × log_b k`**!
- **Why single cuts and cut integrals fail:** A single-cut rank \(\log_2 \operatorname{rank}(T_{A|BC})\) satisfies the sum rule, *but* assigns zero cost to wires hidden inside `BC`. Conversely, **summing or averaging** \(\log_2 \operatorname{rank}\) across multiple cuts *sees* all wires—yet **breaks the sum rule**! In [[C4]], on a **4-term** direct sum of unit wires around a square (each costing \(\log_2 d\)), the true soft-max ceiling is \(\log_2(4d) = \log_2 d + 2\) (`6.0` bits at `d = 16`), whereas summing two cut log-ranks gives \(2\log_2(d + 1) \approx 8.175\) bits—an overshoot of **`+2.175` bits**! (Even on just **two** collinear wires `E_{12}(d) ⊕ E_{23}(d)`, the ceiling is `log₂(2d) = 5.0` bits at `d = 16`, so the overshoot is `+3.175` bits!)

:::axisswap What If We Swap Tensors for Quantum States or Classical Variables?
The four pricing axioms are not special to tensors over \(\mathbb{C}\)!

- **Shannon information theory (classical random variables):** Joint distributions play `T`, independent products play `⊗`, mixtures over disjoint alphabets play `⊕`, and local stochastic maps play `≤`. Shannon entropy obeys wire normalization (`1` shared random bit = `1` bit) and exact additivity—except mixtures **average** entropies linearly instead of taking log-sum-exp! That linear vs. soft-max gap explains why classical cut-set bounds are exact on single networks while tensors allow subtle algebraic cancellations.
- **Quantum entanglement (SLOCC):** Pure states \(|\psi\rangle \in \bigotimes_s \mathcal{H}_s\) play `T`, local invertible/linear maps play **SLOCC** operations. Strassen's spectral points are literally **asymptotic SLOCC monotones**! Little CW \(U_d\) is the generalized **`W`-state** family: every single-site marginal looks almost maximally mixed (rank `d`), yet asymptotically `W`-type states carry *less* genuine tripartite GHZ entanglement (\(\Delta_{ABC}\)) than their marginals suggest.
- **Algebraic complexity:** Replacing \(T\) with a matrix multiplication tensor links \(\mathcal{P}\) directly to Strassen's exponent \(\omega\) and the *quantum functionals* of Christandl–Vrana–Zuiddam.
:::

## Exercises

:::exercise Exercise 1.1 · Instructive: Flatten `U_4` by Hand
Write out the `4 × 16` matrix flattening of \(U_4 = \sum_{j=2}^4 (e_1\otimes e_j\otimes e_j + e_j\otimes e_1\otimes e_j + e_j\otimes e_j\otimes e_1)\) across the cut `A | BC` (rows indexed by `i ∈ {1,2,3,4}`, columns by pairs `(b, c)`).

1. List the nonzero entries of each row `i = 1, 2, 3, 4`.
2. Verify visually that the 4 rows are linearly independent, so `rank(A|BC) = 4`.
3. Compare the soft-max sum-rule bound `log₂(3(d − 1))` and `ATG`'s conservative bound `log₂(d − 1) + (3/2) log₂ 3` with `Δ_{ABC}(4)` (`(3/2) log₂ 4 = 3` bits).

:::hint
Row `1` collects every term with `e_1` on leg `A`. For `i ∈ {2, 3, 4}`, which terms have `e_i` on leg `A`?
:::

:::solution
1. - Row `1`: `(2,2) + (3,3) + (4,4)` (three `1`s on the diagonal of `BC`).
   - Row `2`: `(1,2) + (2,1)`.
   - Row `3`: `(1,3) + (3,1)`.
   - Row `4`: `(1,4) + (4,1)`.
2. Every row has **completely disjoint nonzero columns** (no column `(b, c)` appears in two different rows!), and every row is nonzero—so the rank is trivially **`4`**, matching `Δ_{ABC}(4)`.
3. At `d = 4`: `Δ_{ABC}(4) = 3.000` bits. Soft-max gives `log₂(3·3) = log₂ 9 ≈ 3.170` bits (still above `3`), and `ATG`'s formula gives `log₂ 3 + 1.5 log₂ 3 ≈ 3.962` bits. You need `d ≥ 7` (soft-max) or `d ≥ 25` (`ATG` bound) for the decoy to drop below `Δ_{ABC}(d)`!
:::
:::

:::exercise Exercise 1.2 · Break-This: When Does a Cut-Sum Overshoot the Sum Rule?
Take the 3-tensor \(T = E_{12}(d) \otimes e_1^{(3)} \oplus e_1^{(1)} \otimes E_{23}(d)\) (indexing wires on `{2, …, d+1}` so the `e_1` coordinates are orthogonal to the wires) on sites `{1, 2, 3}` at positions `x₁ = 0, x₂ = 1, x₃ = 2`.

1. Compute `rank({1}|{2,3})` and `rank({1,2}|{3})`.
2. Evaluate the naive candidate price \(\tilde{\mathcal{P}}(T) := \log_2 \operatorname{rank}(\{1\}|\{2,3\}) + \log_2 \operatorname{rank}(\{1,2\}|\{3\})\) at `d = 16`.
3. Compare against **both** the 2-wire soft-max ceiling `log₂(2d)` and [[C4]]'s 4-term square ceiling `log₂(4d)`.

:::hint
Both summands are disjoint, so `e_1 ⊗ E_{23}(d)` contributes only `1` row to cut `{1}|{2,3}`!
:::

:::solution
1. In cut `{1}|{2,3}`, rows `2..d+1` hold `e_j ⊗ e_1` (`d` independent rows) and row `1` holds `∑ e_j ⊗ e_j` (`1` row), giving rank `d + 1`. By symmetry, `rank({1,2}|{3}) = d + 1` too.
2. At `d = 16`, \(\tilde{\mathcal{P}}(T) = 2 \log_2(17) \approx 8.1749\) bits.
3. The 2-wire soft-max ceiling is `log₂(32) = 5.0` bits (overshoot **`+3.1749` bits**!); even a **4-term** square sum only allows `log₂(64) = 6.0` bits (overshoot **`+2.1749` bits**, matching [[C4]]!). Adding log-ranks treats *alternative* branches (`⊕`) as if they ran in *parallel* (`⊗`).
:::
:::

:::exercise Exercise 1.3 · Creative: Build a 4-Party Cut-Rank Decoy
Design a **4-party** tensor \(V_d\) on `{A, B, C, D}` (corners of a unit square, `W = 2.0`, so `Δ_{ABCD}(d)` costs `2 log₂ d` bits) that:
1. Has cut rank `d` across **every** single-vertex cut (`A|BCD`, `B|ACD`, `C|ABD`, `D|ABC`),
2. Yet is just a sum of cheap **2-party wires** pinned to dummy coordinate `e_1`, so its spectral price grows only as **`log₂ d + O(1)`**—creating a massive `1.0 · log₂ d` gap!

*Bonus:* What happens to the **balanced `2|2` cut** `AB | CD` on your construction?

:::hint
Place four wires around the cycle `A–B`, `B–C`, `C–D`, `D–A` (each of size `d − 1`, pinned to `e_1` on the other two legs)!
:::

:::solution
Set \(V_d = \sum_{j=2}^d (e_j e_j e_1 e_1 + e_1 e_j e_j e_1 + e_1 e_1 e_j e_j + e_j e_1 e_1 e_j)\).
1. At vertex `A`, row `1` sums the two wires missing `A` (rank `1`), and each row `j ∈ {2, …, d}` holds `e_j e_1 e_1 + e_1 e_1 e_j`—giving `d − 1` nonzero rows with completely disjoint supports! Total rank = `1 + (d − 1) = d` at every single-vertex cut.
2. By the soft-max sum rule on 4 unit-length wires, \(\mathcal{P}(V_d) \le \log_2(4(d-1)) = \log_2(d-1) + 2\) bits—beating `Δ_{ABCD}(d)` (`2 log₂ d` bits) for every `d ≥ 4` (even at `d = 4`, `log₂ 12 ≈ 3.585 < 4.000`!).
3. **Bonus surprise on `AB | CD`:** Wire `AB` puts `(j,j)` on rows and `(1,1)` on columns (`rank 1`), wire `CD` puts `(1,1)` on rows and `(j,j)` on columns (an *orthogonal* `rank 1`!), while `BC` and `DA` contribute `2(d − 1)` disjoint rank-1 terms (`(1, j) ↔ (j, 1)` and `(j, 1) ↔ (1, j)`). So `rank(AB|CD) = 2 + 2(d − 1) = 2d`, **double** `Δ_{ABCD}(d)`'s rank `d`—yet `V_d` is *still* way cheaper spectrally than `Δ_{ABCD}(d)`! Even balanced cuts can be fooled in the opposite direction.
:::
:::

:::limit Conceptual Limit: Axioms Alone Don't Tell You What \(\mathcal{P}\) Equals
The pricing axioms are easy to state—and **Strassen's duality theorem** (1988) guarantees that spectral points exist and characterize asymptotic restriction. Yet *existence* tells you almost nothing about their geometry! To force geometry out of algebra, Chapter 2 asks: **what happens when we require a single metric space to house ALL finite wire diagrams simultaneously?**
:::

:::source In `openai/math@25d68c071b48`
- **Spectral axioms & soft-max sum rule:** `euclidean/prices.tex` (§2.1) and `atg/main.tex` (§1.1), both using \(\log_2\) (bits). Checked in [[C3]].
- **Little Coppersmith–Winograd decoy:** `atg/main.tex:313-333` (§1.1, absent from `euclidean/`). Checked in [[C2]].
- **Cut-integral overshoot:** `euclidean/` and `atg/` Appendix A. Checked in [[C4]].
- **Lean status:** `lean/.../Tensor/Price.lean:69-80` defines a synthetic upper bound `TP` where `TP L 0 0` holds, whereas prose sets \(F(0) = 0\) and \(\mathcal{P}(0) = -\infty\).
- **Outside reading:** V. Strassen, *Relative bilinear complexity and matrix multiplication* (1987); J. Zuiddam, *The asymptotic spectrum of graphs and the Shannon capacity* (2019); M. Christandl, P. Vrana, J. Zuiddam, *Universal points in the asymptotic spectrum of tensors* (JAMS 2023).
:::
