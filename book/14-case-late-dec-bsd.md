# Case Study 7: Late-December Releases — Beal, BSD & Synthetic Cohomology

Between December 14 and December 25, 2026 (`openai/math@0364b3e06d1c`), three major new result families (**385**, **386**, and **387**) landed on top of **Arithmetic Tensor Geometry** (`ATG`), `Adelic`, and `Simultaneous`. This closing case study audits **how each family actually plugs into Part I**, highlights the **new Riemann–Roch determinant identity** inside *Synthetic Arithmetic Cohomology I* (checked in [[C29]]), and flags every Lean-vs-prose mismatch.

:::principle Problem & Citation Spine Audit (`openai/math@0364b3e06d1c`, *Followed* / *Reported*)
| Family & Date | Flagship Claims (*Reported*) | Actual `.tex` Dependency on ATG | Lean Scope Note (`lean/docs/385–387.md`) |
| --- | --- | --- | --- |
| **385 · Dec 14** (*Beal & Powerful Progressions*) | Beal's conjecture (`x^i + y^j = z^k`, `i,j,k ≥ 3` ⇒ common prime divisor; implies FLT), Erdős–Mollin–Walsh, `Simultaneous`, `Absolute Spectral Height` | `Beal` does **not** cite `ATG` directly—it calls `Absolute Spectral Height` (`thm:E`) + `EMW`, which call `Simultaneous` / `Adelic` | `lean/docs/385.md` **explicitly states** Lean's Beal proof *differs from the paper*, and omits the other three papers! |
| **386 · Dec 19** (*BSD Rank & `Sha`*) | BSD rank equality for `E/ℚ`, finiteness of `Sha(A/K)`, elliptic RH + symmetric powers, Tate conjecture for divisors (`char p`) | **Direct callers:** `bsd19`, `erh19`, and `sha19` all cite `ATG` and `Simultaneous` *(Dec 25 patch: 1-sentence fix in `sha19` Prop. 18.3, p. 479)* | `lean/docs/386.md` covers rank for `E/ℚ`, `Sha` finiteness, elliptic RH (not higher symmetric powers), function-field full BSD, and Tate in dim `≤ 2` only |
| **387 · Dec 25** (*Strong BSD & `SAC I–IV`*) | Full BSD leading-term formula for all AVs over number fields, Sato–Tate, prescribed `Sha[p^∞]`, Kato main conjecture, equivariant BSD order | **Direct callers:** `SAC I:9570` (*"arithmetic inputs are arithmetic tensor geometry"*) and `Strong BSD:884` cite `[Tensor, Adelic]` / `Simultaneous` | `lean/docs/387.md` proves full Strong BSD for AVs, Sato–Tate, prescribed `Sha[p^∞]`, equivariant *order* (not twisted leading coeff.), and Kato for *period-characterized* classes (external comparison to Kato's original classes!) |
:::

## The Ch. 7 Encoding Card (`SAC I` & `Strong BSD`)

| Axis | Answer for Families 385–387 |
| --- | --- |
| **Placement** | Multi-axis arithmetic systems (`2`-axis divisors for Artin zeros; forests of positive-energy pairs for several axes) |
| **Target vs. Cover** | Section counts with place bounds + jet conditions (`SAC I`, Pt. II) vs. synthetic Riemann–Roch Euler characteristic |
| **Error regime** | Simultaneous adelic / metric bundle comparisons (`ATG` + `Simultaneous`), plus positive interpolation at Artin zeros |
| **Transfer / Log base** | Direct `ATG` + `Simultaneous` (`386`, `387`) or via `Absolute Spectral Height` (`385`); `Rung 6` stacked cohomology layer |

:::toy Anchor: The `SAC I` Forest Riemann–Roch Determinant (`sac1.tex:529–544`, [[C29]])
How does *Synthetic Arithmetic Cohomology I* detect Artin zeros without knowing them in advance? On **two arithmetic axes** with adjusted pole widths `w_1 = a − P(0)` and `w_2 = b − P(1)` and off-diagonal energy parameter `c = (½ ∑_ρ |P(ρ)|²)^{1/2}` (a sum over Artin zeros `ρ`), the Euler characteristic is a `2 × 2` determinant:
\[
\chi(D) \;=\; \det\begin{pmatrix} a - P(0) & c \\ c & b - P(1) \end{pmatrix}
\;=\; (a - P(0))(b - P(1)) - c^2.
\]
- **When `w_2 = b − P(1) = 0`:** The determinant collapses to **`−c² = −½ ∑_ρ |P(ρ)|²`**. Because only `H¹` can contribute, `length(H¹) = ½ ∑_ρ |P(ρ)|²` directly recovers the zero divisor of every completed irreducible Artin `L`-function!
- **Generalizing to `m` axes (`main:rr`):** Put adjusted widths `w_i` on the diagonal and `c_{ij}` off the diagonal (`M_{ij} = c_{ij}`). **Whenever the edges with `c_{ij} ≠ 0` form a *forest* (acyclic graph)**, varying `w_i` at a leaf `i` with unique neighbor `j` gives the recurrence
  \[
  \det M \;=\; w_i\,\det(M_{\setminus\{i\}}) - c_{ij}^2\,\det(M_{\setminus\{i,j\}}),
  \]
  which expands to the **signed matching polynomial** (depending *only* on the squared energies `c_{ij}²`!):
  \[
  \det M \;=\; \sum_{\mu\text{ matching}} (-1)^{|\mu|} \Bigl(\prod_{e\in\mu} c_e^2\Bigr)\Bigl(\prod_{v\notin V(\mu)} w_v\Bigr).
  \]
  The moment the graph contains a **cycle** (like triangle `K_3`), the determinant picks up a **sign-sensitive cycle term** `+2 c_{12} c_{23} c_{13}` that depends on the *signs* of `c_{ij}`, not just `c_{ij}²`! (All verified in [[C29]]!)
:::

:::principle Two Concrete Snapshots from Dec 14 & Dec 25 (*Reported*)
1. **Family 385 — Scale-free height inequality (`absheight.tex:844–865`):** `Absolute Spectral Height` proves `Theorem E`, a stability-checked inequality `∑_v n_v (G_v − w_v h(α_v)) ≤ ∫ a(u) h(P(u)) dR(u) + ½(C_P(a) + D_P(a))` that is **unchanged under pullback to any larger finite Galois field** `E / ℚ` (zero dependence on the number of conjugates of a mark!). That feeds `Beal` (`x^i + y^j = z^k` with `i, j, k ≥ 3`).
2. **Family 387 — `389A1` and `#Sha = 0` (`strongbsd.tex:218–225, 890–905`):** On the classic rank-2 elliptic curve `389A1` (`y² + y = x³ + x² − 2x`, conductor `389`), quadratic twists by `−2` and `−1` have ranks `0` and `1`. Comparing `L''(E,1)/2` against `L(F_0,1)` and `L'(F_1,1)` in `SAC` yields:
   - If `#Sha(E/ℚ) ≥ 2`, the BSD formula forces **`L''(E,1)/2 > 1.2936`**.
   - On the other hand, just `#E(𝔽_2) = 5` as good-prime data gives **`L''(E,1)/2 < 1.290`**.
   - Contradiction ⇒ **`Sha(E/ℚ) = 0`** (the trivial group, `#Sha = 1`).
:::

:::axisswap Comparing the Early Core (Nov–Dec 11) vs. Late-Dec Wave (Dec 14–25)
- **Nov–Dec 11 (Ch. 1–6, CS 1–6):** `ATG` and `Adelic` act as the **main proof engine** (directly or via `[Est]` / `EffectiveVojta`).
- **Dec 14–25 (CS 7):** `ATG` and `Simultaneous` drop down one layer into **infrastructure**, supplying bounded section counts and adelic height comparisons underneath *Synthetic Arithmetic Cohomology* (`SAC I–IV`) and *Absolute Spectral Height*.
- **Notice the auditing lesson:** Even in the Dec 25 wave, Lean files sometimes prove an *alternative route* (`Beal`, `385.md`) or stop at *external comparison statements* (`Kato`, `387.md`), and the Dec 19 `Sha` paper needed a one-sentence fix on Dec 25! Always read `lean/docs/` and `README.md` before summarizing a release.
:::

## Exercises

:::exercise Exercise 7.1 (CS 7) · Instructive: Expand the `P_3` Path Determinant by Hand!
Take the 3-axis path `1 — 2 — 3` (a forest!) with adjusted widths `w_1 = 3, w_2 = 5, w_3 = 7` and edge couplings `c_{12} = 2, c_{23} = 4, c_{13} = 0` (`M = [[3,2,0],[2,5,4],[0,4,7]]`, checked in [[C29]]).
1. Compute `det M` via the leaf-removal recurrence at leaf `1` (neighbor `2`): \(w_1 \det(M_{\setminus\{1\}}) - c_{12}^2 \det(M_{\setminus\{1,2\}})\).
2. List **all three matchings** of `P_3` (`∅`, `{12}`, `{23}`) and verify the signed matching polynomial matches identically!

:::hint
The empty matching gives `w_1 w_2 w_3 = 105`. Single-edge matchings subtract `c_e²` times the remaining vertex width.
:::

:::solution
1. \(\det(M_{\setminus\{1\}}) = 5\cdot 7 - 4^2 = 35 - 16 = 19\); \(\det(M_{\setminus\{1,2\}}) = 7\). Leaf recurrence: `3·19 − 4·7 = 57 − 28 =` **`29`**.
2. Matchings:
   - `∅`: `+(3·5·7) = +105`
   - `{12}`: `−(2²)·7 = −28`
   - `{23}`: `−(4²)·3 = −48`
   Total: `105 − 28 − 48 =` **`29`** ✓ (matching [[C29]]!).
:::
:::

:::exercise Exercise 7.2 (CS 7) · Break-This: Break the Forest Determinant With One Triangle Edge!
Take the triangle `K_3` (`w_1 = w_2 = w_3 = 2`, edge energies `c_{12}² = c_{23}² = c_{13}² = 1`):
1. Compute the signed matching polynomial (which depends only on `c_{ij}²`).
2. Compute `det M` for **`(c_{12}, c_{23}, c_{13}) = (+1, +1, +1)`** AND for **`(−1, +1, +1)`** (same squared energies!).
3. Why does the gap kill the forest theorem on `K_3`?

:::hint
Triangle `K_3` has `1` empty matching and `3` single-edge matchings (no `2`-edge matching exists on `3` vertices!).
:::

:::solution
1. Matching-only sum: `2³ − 3·(1²·2) = 8 − 6 =` **`2`**.
2. For `(+1, +1, +1)`: `det M = 2 + 2(1)(1)(1) =` **`4`**. For `(−1, +1, +1)`: `det M = 2 + 2(−1)(1)(1) =` **`0`** ([[C29]]!).
3. The cycle term **`+2 c_{12} c_{23} c_{13}`** is **sign-sensitive**, not merely a function of the squared Artin-zero energies `c_{ij}²`! That is why `SAC I` requires pairs with `c_{ij} ≠ 0` to form a forest.
:::
:::

:::exercise Exercise 7.3 (CS 7) · Creative: Count the Disjoint Matchings on `P_4` & Recover Artin Energies!
1. On the `4`-axis path `P_4` (`1 — 2 — 3 — 4`) with `w_i = 2` and `c_{12} = c_{23} = c_{34} = 1`, compute `det M` using the signed matching polynomial—making sure not to miss the **`2`-edge matching** `{12, 34}`! Check it against the leaf recurrence from leaf `1`.
2. On the `2`-axis matrix `[[a − P(0), c], [c, b − P(1)]]`, suppose `b − P(1) = 0` and `χ(D) = −9`. What is `∑_ρ |P(ρ)|²`?

:::hint
`P_4` has `1` empty matching, `3` single-edge matchings, and `1` size-`2` matching (`{12, 34}` contributes `+(c_{12}² c_{34}²)`!).
:::

:::solution
1. Matchings of `P_4`: `∅` (`+2⁴ = +16`), three single edges (`−3·1²·2² = −12`), and `{12, 34}` (`+1²·1² = +1`). Total: **`16 − 12 + 1 = 5`**! Check leaf recurrence: `2·det(P_3) − 1·det(P_2) = 2(8 − 4) − (4 − 1) = 8 − 3 =` **`5`** ✓ ([[C29]]!).
2. At `w_2 = 0`, `χ(D) = −c² = −9`, so `c² = ½ ∑_ρ |P(ρ)|² = 9` ⇒ **`∑_ρ |P(ρ)|² = 18`**!
:::
:::

:::limit Conceptual Limit & Epistemic Bottom Line
- **Derived & Checked ([[C29]]):** Exact `2`-axis, `P_3`, `P_4`, and star `K_{1,3}` forest matching determinants, plus the `K_3` sign-sensitive cycle failure (`4` vs. `0` vs. matching-only `2`).
- **Reported / Unverified Dependencies:** Because Families 386–387 directly cite **`ATG`**, **`Adelic`**, and **`Simultaneous`**, they inherit **Unverified Walls 2–4** (plus the entirely new, unaudited 500+-page `SAC I–IV` proofs). Note also the **Dec 25** `Sha` Prop. 18.3 correction and the **Lean/prose differences** documented in `lean/docs/385.md` and `387.md`.
:::

:::source In `openai/math@0364b3e06d1c`
- **Family 385 (Dec 14):** `Beals-conjecture-and-primes-of-order-three`, `Absolute-spectral-height-inequalities` (`thm:E`, `l.844–865`), `EMW`, `Simultaneous`, and `lean/docs/385.md`.
- **Family 386 (Dec 19 + Dec 25 fix):** `BSD19`, `erh19`, `sha19` (Prop. 18.3 correction), `Tate`, and `lean/docs/386.md`.
- **Family 387 (Dec 25):** `SAC I` (`l.529–544` forest RR, `l.9570` ATG input; checked in [[C29]]), `Strong BSD` (`l.218–225, 884–905`, `389A1`), `Number-Field BSD`, `Equivariant BSD`, `Artin holomorphy`, and `lean/docs/387.md`.
:::
