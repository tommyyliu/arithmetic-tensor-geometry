# Chapter 1: Prices, Superposition & Why Cuts Lie

Suppose three parties—call them \(A\), \(B\), and \(C\)—share a finite table of numbers \(T_{ijk}\), i.e., a **3-tensor** in \(V_A \otimes V_B \otimes V_C\). Your job is to assign a single nonnegative number \(\mathcal{P}(T)\) measuring how much *shared structure* sits inside \(T\), obeying three rules that any reasonable resource price should satisfy:

- **Normalization on single wires:** A Bell pair / identity matrix \(E_{AB}(d) = \sum_{i=1}^d e_i \otimes e_i\) placed between two parties \(A\) and \(B\) costs \(\log_2 d\) bits.
- **Additivity under parallel copies (tensor products):** Running \(T\) and \(T'\) independently adds their costs: \(\mathcal{P}(T \otimes T') = \mathcal{P}(T) + \mathcal{P}(T')\).
- **Monotonicity under local linear maps (restrictions):** If \(T\) can be transformed into \(T'\) by applying separate linear maps \(M_A, M_B, M_C\) to each party's index space, then \(\mathcal{P}(T') \le \mathcal{P}(T)\).

And one crucial **superposition rule** for direct sums (putting two disjoint systems \(T\) and \(T'\) side by side as a choice—\(T \oplus T'\) lives in \((V_A \oplus V'_A) \otimes (V_B \oplus V'_B) \otimes (V_C \oplus V'_C)\)):

\[
\mathcal{P}(T \oplus T') \;\le\; \log_2\!\bigl(2^{\mathcal{P}(T)} + 2^{\mathcal{P}(T')}\bigr).
\]

In the multiplicative scale \(F(T) := 2^{\mathcal{P}(T)}\), this is Strassen's familiar subadditivity \(F(T \oplus T') \le F(T) + F(T')\), and when equality holds on every block, Strassen's **asymptotic spectrum** requires \(F(T \oplus T') = F(T) + F(T')\), so \(\mathcal{P}\) is a **log-sum-exp (soft-max)** functional!

[[WIDGET:hero-geometry]]

:::toy Anchor: The Little Coppersmith–Winograd Decoy
Why can't we just price a tensor by taking the **rank of its flattening matrices**—splitting the parties into \(A \mid BC\), \(B \mid AC\), and \(C \mid AB\)?

Consider the **little Coppersmith–Winograd tensor** of parameter \(d\):
\[
U_d \;=\; \sum_{j=1}^d \bigl(e_0 \otimes e_j \otimes e_j \;+\; e_j \otimes e_0 \otimes e_j \;+\; e_j \otimes e_j \otimes e_0\bigr).
\]
Notice it is a sum of *three* pairwise identity matrices, each pinned to a dummy coordinate \(e_0\) on the third leg.

- **Exact cut ranks:** Across *every* bipartition (`A|BC`, `B|AC`, or `C|AB`), \(U_d\) has matrix rank \(d + 1\)—just barely bigger than a single wire of size \(d\)!
- **Multiplicative upper bound via the sum rule:** On an equilateral triangle of side `1`, the shared-label diagonal \(\Delta_{ABC}(d) = \sum_{i=1}^d e_i \otimes e_i \otimes e_i\) has spectral price \(\frac{3}{2}\log_2 d\) bits (Chapter 3 shows \(W(\triangle) = \frac{1+1+1}{2} = \frac{3}{2}\)). By contrast, each of the three pairwise wires in \(U_d\) has size `d − 1` (indexing `1..d−1` with `0` pinned), giving the upper bound `log₂(d − 1) + (3/2) log₂ 3` bits in [[C2]] (and even the tighter `log₂(3(d − 1))` from the soft-max sum rule!).
- **Exact crossover at `d = 25` ([[C2]]):** Using the conservative `3^{3/2}` bound from `cwDecoyBounds`, at `d = 24` the upper bound (`6.901` bits) still sits slightly above \(\Delta_{ABC}(24)\) (`6.877` bits); at **`d = 25`**, the upper bound (`6.962` bits) drops strictly below \(\Delta_{ABC}(25)\) (`6.966` bits)—and the gap widens as `½ log₂ d` forever after!

**Moral:** Across every single two-way cut, \(U_d\) looks almost as big as a full `3`-way shared label of size \(d\) (rank \(d+1\) vs. \(d\))—yet its *asymptotic* spectral cost is strictly dominated by a sum of cheap pairwise wires! Check the exact crossover in [[C2]] and play with the slider below.
:::

[[WIDGET:cw-decoy]]

:::principle The Spectral Pricing Axioms (Log-Scale Form)
Let \(\mathcal{S}\) be a finite set of **sites** (parties). A **placement** attaches a point \(x_s\) in some metric space \((X, d)\) to each site \(s \in \mathcal{S}\). An **asymptotic spectral point** (or in logarithmic units, a **price** \(\mathcal{P}\)) on \(\mathcal{S}\)-tensors satisfies:

1. **Product rule:** \(\mathcal{P}(T \otimes T') = \mathcal{P}(T) + \mathcal{P}(T')\).
2. **Sum rule (soft-max):** \(\mathcal{P}(T \oplus T') = \operatorname{soft}(\mathcal{P}(T), \mathcal{P}(T')) := \log_b(b^{\mathcal{P}(T)} + b^{\mathcal{P}(T')})\), with \(\mathcal{P}(0) = -\infty\) and \(\mathcal{P}(1) = 0\).
3. **Restriction monotonicity:** If \(T' \le T\) (i.e., \(T' = (M_s)_{s\in \mathcal{S}} \cdot T\) via local linear maps), then \(\mathcal{P}(T') \le \mathcal{P}(T)\).
4. **Wire normalization:** On a two-party matrix identity \(E_{st}(d)\) connecting sites \(s, t\), \(\mathcal{P}(E_{st}(d)) = d(x_s, x_t) \log_b d\).

In log base \(b = 2\) we measure price in **bits** (used in `Euclidean` and `ATG`). In base \(b = e\) we measure price in **nats** (used in `Adelic`, `Simultaneous`, and *abc*). Always check the base before copying a constant!
:::

Notice the astonishing consequence of Axiom 2 (the soft-max sum rule) when combined with Axiom 1 (multiplicativity of \(F = b^{\mathcal{P}}\)):

- **Direct-sum ceiling** ([[C3]]): Taking \(k\) copies of a tensor \(T\) gives \(T^{\oplus k} = \Delta(k) \otimes T\)? Wait: \(T^{\oplus k}\) has *disjoint* index spaces, so \(\mathcal{P}(T^{\oplus k}) = \mathcal{P}(T) + \log_b k\), whereas a *shared* label \(\Delta_{\mathcal{S}}(k) = \sum_{i=1}^k e_i^{\otimes \mathcal{S}}\) places \(i\) simultaneously on *all* sites, costing \(W(\mathcal{S}) \log_b k\)!
- **Why flattenings fail on sums:** A single-cut rank \(\log_2 \operatorname{rank}(T_{A|BC})\) satisfies the sum rule *too loosely*—it equals \(\log_2(r_1 + r_2)\) on direct sums, which matches soft-max! Why isn't \(\log_2 \operatorname{rank}\) enough? Because \(F_{\text{cut}}(T) = \operatorname{rank}(T_{A|BC})\) assigns **zero** cost to wires inside \(BC\), so it *cannot* see whether \(B\) and \(C\) are connected. And if you try to **integrate** or **average** cut ranks over all cuts \(A \mid \bar{A}\) (Chapter 3 shows this produces a genuine geometric expression on a *single* diagonal \(\Delta_{\mathcal{S}}(d)\)), the integral breaks the sum rule! You can see that failure immediately in [[C4]]: on two collinear wires \(E_{12}(d) \oplus E_{23}(d)\), the averaged cut integral overshoots the soft-max ceiling \(\log_2(2d)\) by a growing gap (`+2.17` bits already at \(d = 16\)).

:::axisswap What If We Swap Tensors for Quantum States or Classical Variables?
The four pricing axioms are not special to tensors over \(\mathbb{C}\)!

- **Shannon information theory (classical random variables):** Let a joint distribution \(P_{X_1,\dots,X_k}\) play the role of \(T\), independent products play \(\otimes\), mixtures over disjoint alphabets play \(\oplus\), and local stochastic maps play \(\le\). Then **Shannon entropy** satisfies the wire normalization (a shared random bit costs `1` bit) and exact chain rule—except mixtures average entropies linearly rather than by log-sum-exp! That linear vs. soft-max switch explains why classical cut-set bounds behave cleanly on *single* networks while tensor rank allows delicate cancellations (*subrank* vs. *border rank*).
- **Quantum entanglement (LOCC / SLOCC):** Replace \(T\) by an unnormalized pure state \(|\psi\rangle \in \bigotimes_s \mathcal{H}_s\). Local maps \(M_s\) are precisely **SLOCC** operations. Strassen's asymptotic spectrum points are literally **monotones for asymptotic SLOCC convertibility**! The little CW tensor \(U_d\) is just the famous **\(W\)-state family** generalized to dimension \(d\): every single-site reduced density matrix looks nearly maximally mixed (rank \(d+1\)), yet asymptotically \(W\)-type states carry *less* genuine tripartite GHZ entanglement (\(\Delta_{ABC}\)) than their marginals suggest.
- **Polynomial complexity:** Replacing \(T\) by a degree-\(k\) homogeneous polynomial turns \(\mathcal{P}\) into a multiplicative-additive complexity measure (closely linked to Strassen's tensor rank \(\omega\) and *quantum functionals* of Christandl–Vrana–Zuiddam).
:::

:::exercise Break-This: When Does a Sum-Rule Functional Miss Shared Structure?
Take the 3-tensor \(T = E_{12}(d) \otimes e_0^{(3)} + e_0^{(1)} \otimes E_{23}(d)\) on sites \(\{1, 2, 3\}\) arranged along a line \(x_1 = 0, x_2 = 1, x_3 = 2\) (so pairwise distances are \(d_{12}=d_{23}=1, d_{13}=2\)).

1. Compute the exact flattening ranks across the two cuts \(\{1\} \mid \{2,3\}\) and \(\{1,2\} \mid \{3\}\).
2. Compare \(\log_2 \operatorname{rank}_1 + \log_2 \operatorname{rank}_2\) with the true soft-max ceiling \(\log_2(2^{\mathcal{P}(E_{12}(d))} + 2^{\mathcal{P}(E_{23}(d))})\) when \(\mathcal{P}(E_{12}(d)) = \mathcal{P}(E_{23}(d)) = \log_2 d\).
3. What goes wrong if you define a candidate "price" \(\tilde{\mathcal{P}}(T) := \log_2 \operatorname{rank}(\{1\}|\{2,3\}) + \log_2 \operatorname{rank}(\{1,2\}|\{3\})\)?

:::hint
Check whether \(T\) is a **direct sum** in each flattening—remember that the \(e_0\) coordinates are orthogonal to \(e_1, \dots, e_d\)! Then evaluate \(\tilde{\mathcal{P}}\) at \(d = 16\).
:::

:::solution
1. In cut \(\{1\} \mid \{2,3\}\), watch the rows carefully: row \(0\) holds \(\sum_{i=1}^d e_i \otimes e_i\) (a single nonzero vector → rank `1`), while rows \(1\dots d\) hold \(e_i \otimes e_0\) (`d` independent vectors → rank `d`). Thus \(\operatorname{rank}(\{1\}|\{2,3\}) = d + 1\), and symmetrically \(\operatorname{rank}(\{1,2\}|\{3\}) = d + 1\).
2. Adding the two log-ranks gives \(2\log_2(d+1)\). At \(d = 16\), \(2\log_2(17) \approx 8.175\) bits—far above even a **4-term** direct sum of unit wires (whose soft-max ceiling in [[C4]] is \(\log_2(16) + 2 = 6.0\) bits, an excess of `+2.1749` bits!).
3. Thus \(\tilde{\mathcal{P}}(T)\) **wildly violates the sum rule**! Because `log` of a sum is subadditive rather than a sum of two independent `log`s, adding cut ranks double-counts the *alternative* branches of a direct sum as if they ran in parallel!
:::
:::

:::limit Conceptual Limit: Axioms Alone Don't Tell You What \(\mathcal{P}\) Equals
The pricing axioms are easy to write down—and **Strassen's duality theorem** (1988) guarantees that points satisfying Axioms 1–3 exist and determine asymptotic tensor restriction. Yet *existence* tells you almost nothing about their geometry! For a general tensor \(T\) over \(\mathbb{C}\), the asymptotic spectrum is a wild, high-dimensional compact space. We haven't yet proved a single non-obvious lower bound on \(\Delta_{ABC}(d)\). To get geometry out of algebra, we need to ask: **what happens when we force a single metric space to house ALL finite wire diagrams simultaneously?** That is Chapter 2.
:::

:::source In `openai/math@25d68c071b48`
- **Spectral axioms & soft-max sum rule:** `euclidean/prices.tex` (§2.1) and `atg/main.tex` (§1.1), both using \(\log_2\) (bits). Checked in [[C3]].
- **Little Coppersmith–Winograd decoy:** `atg/main.tex` §1.1 (not present in `euclidean/`). Checked in [[C2]].
- **Cut-integral overshoot:** `euclidean/` and `atg/` Appendix A. Checked in [[C4]].
- **Lean status:** `lean/.../Tensor/Price.lean:69-80` defines a *synthetic* wire-supply upper bound `TP` where `TP L 0 0` holds (nonnegative wire costs allow zero cost on the zero tensor), whereas prose sets \(F(0) = 0\) and \(\mathcal{P}(0) = -\infty\).
- **Outside reading:** V. Strassen, *Relative bilinear complexity and matrix multiplication* (1987); J. Zuiddam, *The asymptotic spectrum of graphs and the Shannon capacity* (2019); M. Christandl, P. Vrana, J. Zuiddam, *Universal points in the asymptotic spectrum of tensors* (JAMS 2023).
:::
