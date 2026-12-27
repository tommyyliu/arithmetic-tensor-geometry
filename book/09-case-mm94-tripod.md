# Case Study 2: The CAT(0) Tripod & Matrix Multiplication (`9/4`)

In Chapter 2 we proved that any metric space housing all spectral wire diagrams must be **`CAT(0)`**—nonpositively curved. Most readers assume flat Euclidean space (`ℝⁿ`) is the end of the story.

The **Matrix Multiplication `9/4` preprint** (`mm94`, Nov 24, 2026) demonstrates why *strictly negative curvature* changes everything: while every flat Euclidean triangle caps the ratio `perim / W` at **`2`**, a **unit-arm CAT(0) tripod** with shared-label rate `8/3` hits **`6 / (8/3) = 9/4 = 2.25`**!

:::principle Problem & Symbol Decoder (`mm94/intro.tex`)
- **Matrix multiplication tensor `T_n`:** `T_n = ∑_{i,j,k=1}^n e_{ij} ⊗ e_{jk} ⊗ e_{ki}` — three pairwise wires `E_{AB}(n) ⊗ E_{BC}(n) ⊗ E_{CA}(n)`.
- **Exponent `ω_F`:** Infimum of `s` such that two `n × n` matrices multiply in `O_{F,s}(n^s)` scalar operations over field `F` (note `2 ≤ ω_F < 2.372` classically).
- **`mm94` Theorem 1.1 claim (graded *Reported*):** Over every field `F`, **`ω_F = 9/4`**, pairing a `9/4` upper bound (`[nine]`, `[abvz]`) with a matching lower bound (`⌈n^{9/4}/2⌉` nonscalar gates).
:::

## The Ch. 7 Encoding Card

| Axis | Answer for MM `9/4` |
| --- | --- |
| **Placement** | Three tips `A, B, C` of a **unit-arm CAT(0) tripod** with center `o` (`d(A,B) = d(B,C) = d(C,A) = 2`). |
| **Target vs. Cover** | Matrix multiplication `T_n` (`perim = 6`) vs. rank-`r` shared label `Δ_{ABC}(r)` (`rate D`). |
| **Error regime** | Exact algebraic restriction (`G = E = 0`); pure CAT(0) spectral space. |
| **Transfer / Log base** | None (purely algebraic!); **`log₂` (bits)**. |

:::toy Anchor: Why Every Euclidean Triangle Gets Stuck at `2`
Take *any* three points `A, B, C ∈ ℝ²`—equilateral, right, skinny, obtuse.
If `T_n ≤ Δ_{ABC}(r)`, any spectral price gives `(d(A,B) + d(B,C) + d(C,A)) log₂ n ≤ D log₂ r`, so **`ω_F ≥ perim(ABC) / D`**.
In flat Euclidean space, `D = W(ABC) = ½ perim(ABC)` (Ch. 3), giving:
\[
\frac{\operatorname{perim}(ABC)}{W(ABC)} \;=\; \frac{\operatorname{perim}(ABC)}{\frac{1}{2}\operatorname{perim}(ABC)} \;=\; 2 \quad\text{identically!}
\]
(Checked on 30 random triangles in [[C17]].) No flat Euclidean configuration can *ever* prove `ω_F > 2` via this single comparison!
:::

:::principle How the Tripod Enters `mm94/intro.tex:188–197` (Proof by Contradiction!)
Careful reading of `mm94/intro.tex:188–197` reveals a **surprisingly subtle role** for the tripod:
- **Geometry:** Put a hub `o` with three unit-length arms ending at `A`, `B`, `C`. Every tip-to-tip path passes through `o`, so `d(A,B) = d(B,C) = d(C,A) = 2` and **`perim = 6`**.
- **Curvature:** The tripod is a tree, so it **strictly** satisfies Ch. 2's CAT(0) CN-inequality: for unit arms `(1, 1, 1)`, `4·d(o, m)² = 0` vs. `2·1² + 2·1² − 2² = 0` on a single pair, while with hub `o` as the comparison vertex to the geodesic midpoint `m` of `BC`, **`d(A, m)² = 1² < 2·1² + 2·2² − 2²/2` → `1 < 3`** (`4 ≤ 12` after clearing denominators; compare the non-unit `(2, 2, 3)` tripod in [[C10]], which gives **`9 < 21`**!).
- **Where `D = 8/3` comes from (graded *Reported*):** Notice the trivial hub-relay upper bound is `D ≤ 3` (send the label from hub `o` along all three unit arms: `E_{oA}(r) ⊗ E_{oB}(r) ⊗ E_{oC}(r)`). In `mm94` (`prop:tripod`), a rectangular multiplication decoder first nails down the limiting shared-label rate when one arm is long; rigidity of polynomial multiplication then carries that equality back to the symmetric unit-arm tripod, forcing **`D = 8/3`** (strictly below `3`!). Thus:
  \[
  \frac{\operatorname{perim}(ABC)}{D_{\text{tripod}}} \;=\; \frac{6}{8/3} \;=\; \frac{9}{4} \;=\; 2.25!
  \]
- **Why `ω_F < 9/4` *excludes* this tripod instead of contradicting `D = 8/3`:** In `mm94`, `ω_F = lim_{n→∞} log_n R(T_n)` bounds the shared-label ratio *across the spectral space* (`perim / D ≤ ω_F`). Under the **strict-saving hypothesis** (assuming `ω_F < 9/4` for contradiction!), no point of the spectral space can carry a unit-arm tripod with `D = 8/3` (since `6/(8/3) = 9/4 > ω_F`). That **rules out** preferred-site motions that would otherwise spawn such a tripod—locking down an entire family of tensors in one extension of sites to feed the list-distinctness routing contradiction (`thm:many` / `thm:shaving`)!
:::

:::axisswap Tripod Inequality, AM–HM, and Goemans–Williamson on `K_3`
Writing any 3-point metric's pairwise distances as `d(A,B) = a + b`, `d(B,C) = b + c`, `d(C,A) = c + a` (a tripod with legs `a, b, c ≥ 0` and perimeter `2(a+b+c)`), M. Maaz's exposition (*An optimization view on tensor geometry*, Dec 25, 2026) highlights the key `mm94` inequality (graded ***Reported***):
\[
H_\phi(\Delta_{ABC}(2)) \;\ge\; a + b + c - \left(\frac{1}{a} + \frac{1}{b} + \frac{1}{c}\right)^{-1}.
\]
- **Check at `a = b = c = 1`:** `3 − 1/3 = 8/3`, giving **`perim / D = 6 / (8/3) = 9/4`**!
- **One-line AM–HM bound (`ω_F ≤ 9/4`):** Normalizing `H_φ(Δ_{ABC}(2)) = 1`, AM–HM says `(1/a + 1/b + 1/c)^{-1} ≤ (a+b+c)/9`, so `(8/9)(a+b+c) ≤ 1` ⇒ **`a + b + c ≤ 9/8`** ⇒ **`2(a+b+c) ≤ 9/4`**, uniquely maximized at **`a = b = c = 3/8`** (`d = 3/4` per edge)!
- **Why `9/4` shows up in Goemans–Williamson (analogy, not a proof):** On `K_3`, maximizing `¼ ∑ ‖u_i − u_j‖²` over unit vectors puts them `120°` apart (`‖u_i − u_j‖² = 3`), giving `3/4` per edge and **`3 × 3/4 = 9/4`** total! (Bubeck; explored via copositive bounds in H. Zhou, `arXiv:2610.34273`.)
- **Rectangular `α_F`:** Look also at **`cor:rectangular`** (`mm94/intro.tex:67–72`): multiplying `(a × b)` by `(b × c)` gives `max{ab, bc, ca, (abc)^{3/4}}`. Cycling three copies `(a,b,c) ⊗ (b,c,a) ⊗ (c,a,b)` produces square matrix multiplication of side **`n = abc`**, so `(abc)^{3/4} = (n^{9/4})^{1/3}`, and `a = c = n, b = n^β` with `(n^{2+β})^{3/4} ≤ n²` gives the **necessary** condition `β ≤ 2/3` (`α_F ≤ 2/3`)!
:::

## Exercises

:::exercise Exercise 2.1 (CS 2) · Instructive: Derive `α_F ≤ 2/3` From `ω_F = 9/4`!
Using `cor:rectangular`'s lower bound `R(T_{a,b,c}) ≥ (abc)^{3/4}`:
1. Show why `T_{a,b,c} ⊗ T_{b,c,a} ⊗ T_{c,a,b} ≃ T_{abc}` proves `R(T_{a,b,c}) ≥ (abc)^{ω/3}` (recall `ω = inf { s : R(T_n) = O(n^s) }` implies `R(T_n) ≥ n^ω` for every `n ≥ 1`!).
2. Set `a = c = n` and `b = n^β`. What **necessary** bound on `β ≥ 0` follows if `T_{n, n^β, n}` has rank `n^{2 + o(1)}`? (And why doesn't this alone prove `β = 2/3` is *sufficient*?)

:::hint
Justify `R(T_n) ≥ n^ω` by taking Kronecker powers `T_n^{⊗k} ≃ T_{n^k}`! Then solve `(n · n^β · n)^{3/4} ≤ n^2` for `β`.
:::

:::solution
1. First, for any fixed `n`, Kronecker powers satisfy `R(T_{n^k}) ≤ R(T_n)^k`, so `ω ≤ log_n R(T_n)`, i.e. **`R(T_n) ≥ n^ω`** (no hidden constant!). Next, by submultiplicativity of tensor rank and cyclic symmetry, `R(T_{a,b,c})^3 ≥ R(T_{abc}) ≥ (abc)^ω`. Taking cube roots gives **`R(T_{a,b,c}) ≥ (abc)^{ω/3}`**; plugging in `ω = 9/4` yields `(abc)^{3/4}`!
2. `(n^{2+β})^{3/4} = n^{(6 + 3β)/4} ≤ n^2` ⟺ `6 + 3β ≤ 8` ⟺ **`β ≤ 2/3`**! That is a **necessary** lower-bound constraint giving `α_F ≤ 2/3` (matching `mm94/intro.tex:72`, `1/2 ≤ α_F ≤ 2/3`); proving sufficiency (`α_F ≥ 2/3`) requires an explicit algorithm/upper bound.
:::
:::

:::exercise Exercise 2.2 (CS 2) · Break-This: Prove the Unit-Arm Tripod Cannot Embed in *Any* Hilbert Space!
Try to find four points `o, A, B, C` in `ℝ^N` (for *any* `N ≥ 1`, even infinite-dimensional Hilbert space) with:
\[
\|A - o\| = \|B - o\| = \|C - o\| = 1, \qquad \|A - B\| = \|B - C\| = \|C - A\| = 2.
\]
Prove in two lines that no such embedding exists—not even up to distortion `δ`!

:::hint
Apply the Euclidean parallelogram law (Ch. 2!) to `u = A − o` and `v = B − o`, then quantify what happens if every distance is only within `±δ`!
:::

:::solution
Compute `‖(A − o) + (B − o)‖² = 2‖A − o‖² + 2‖B − o‖² − ‖A − B‖² = 2(1) + 2(1) − 4 = 0`.
Therefore **`A − o = −(B − o)`**! By the same calculation on `(B, C)`, `C − o = −(B − o) = A − o`, forcing **`A = C`** and `‖A − C‖ = 0 ≠ 2`!
For an **approximate** embedding (`1 − δ ≤ ‖A−o‖, ‖B−o‖, ‖C−o‖ ≤ 1 + δ` and `2 − δ ≤ ‖A−B‖, ‖B−C‖, ‖C−A‖ ≤ 2 + δ`), the same parallelogram law gives `‖(A−o)+(B−o)‖² ≤ 4(1+δ)² − (2−δ)² = 12δ + 3δ² = O(δ)`, hence `‖A − C‖ = ‖[(A−o)+(B−o)] − [(C−o)+(B−o)]‖ = O(√δ) → 0`, still contradicting `‖A − C‖ ≥ 2 − δ` for all small `δ`!
:::
:::

:::exercise Exercise 2.3 (CS 2) · Creative: Trap the Shared-Label Rate `D` of a Unit-Arm Tripod Inside `[2, 3]`!
Keep the unit-arm tripod (`d(A,B) = d(B,C) = d(C,A) = 2`, `perim = 6`).
1. What shared-label rate `D` would give `perim / D = 2.37` (near the best classical upper bound)?
2. Prove **`2 ≤ D ≤ 3`** directly using restriction (lower bound) and routing through the hub `o` (upper bound)!

:::hint
For `D ≥ 2`, project out `C` to get `E_{AB}`. For `D ≤ 3`, place a copy of `o` relaying `(ℓ, ℓ, ℓ)` along three unit-length wires `E_{oA}(r) ⊗ E_{oB}(r) ⊗ E_{oC}(r)`!
:::

:::solution
1. `D = 6 / 2.37 ≈ 2.5316` (compare `8/3 ≈ 2.6667` for `9/4 = 2.25`, and `3.0` for Euclidean `2.0`).
2. **Lower bound (`D ≥ 2`):** Restricting `Δ_{ABC}(r)` to `{A, B}` (applying `⟨1, ·⟩` on `C`) yields the single wire `E_{AB}(r)` of price `d(A,B) log₂ r = 2 log₂ r`, so `D ≥ 2`.
   **Upper bound (`D ≤ 3`):** Summing over `o` inside `E_{oA}(r) ⊗ E_{oB}(r) ⊗ E_{oC}(r)` (three unit wires of length `1`, restricting `o` via `∑_ℓ e_ℓ^* ⊗ e_ℓ^* ⊗ e_ℓ^*`) produces `Δ_{ABC}(r)` at cost `(1 + 1 + 1) log₂ r = 3 log₂ r`, so `D ≤ 3`!
   Thus on any unit-arm tripod, the ratio `6 / D` is trapped inside the closed interval **`[2, 3]`**!
:::
:::

:::limit Conceptual Limit & Verification Status
- **Derived & Checked ([[C17]], [[C10]]):** Euclidean triangles saturate `perim / W = 2.000`; the unit-arm tripod obeys CAT(0) (`1 < 3`; non-unit `(2,2,3)` gives `9 < 21`), cannot embed in Hilbert space even approximately, and yields `6 / (8/3) = 9/4`.
- **Reported (not re-proved here):** Both the full tripod rate `D = 8/3` (`prop:tripod`) and the `mm94` lower-bound proof of `ω_F = 9/4` (including `MatrixExponent.lean`) are **Reported** only—never confuse the ratio check `6/(8/3) = 9/4` with an independent audit of `mm94`.
:::

:::source In `openai/math@25d68c071b48`
- **Primary file:** `mm94/intro.tex` (Nov 24, 2026, `log₂` bits): Theorem 1.1 (`thm:square`), `cor:rectangular`, lines `142–156` (three wires & shared label), and lines **`188–197`** (unit-arm tripod with `D = 8/3` under strict-saving hypothesis). Checked in [[C17]] and [[C10]].
- **Lean file:** `MatrixExponent.lean` (in `audit.js`).
- **Outside reading:** J. Alman & V. Vassilevska Williams, *A refined laser method and faster matrix multiplication* (for classical context on `ω < 2.372`).
:::
