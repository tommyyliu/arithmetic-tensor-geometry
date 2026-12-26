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
- **Curvature:** The tripod is a tree, so it **strictly** satisfies Ch. 2's CAT(0) CN-inequality (`9 < 21` in [[C10]]!).
- **The critical rate `D = 8/3`:** In `mm94`, a rectangular multiplication decoder + rigidity of polynomial multiplication (`prop:tripod`) forces a homogeneous unit-arm tripod to have shared-label rate **`D = 8/3`** (strictly smaller than Euclidean's `6/2 = 3`!). Thus:
  \[
  \frac{\operatorname{perim}(ABC)}{D_{\text{tripod}}} \;=\; \frac{6}{8/3} \;=\; \frac{9}{4} \;=\; 2.25!
  \]
- **Wait—how does `mm94` actually use it?** Not simply by exhibiting one fixed tripod! Under the **strict-saving hypothesis** (assuming `ω_F < 9/4` for contradiction!), `mm94` says *such a tripod cannot occur*—which locks down how a tensor's preferred site moves under parameter variations, synchronizing an entire family of tensors to feed the list-distinctness routing contradiction (`thm:many` / `thm:shaving`)!
:::

:::axisswap Comparing Flat `ℝ²`, the Tripod (`D = 8/3`), and Rectangular `α_F`
Look at **`cor:rectangular`** in `mm94/intro.tex:67–72`: multiplying `(a × b)` by `(b × c)` gives the lower bound `max{ab, bc, ca, (abc)^{3/4}}`. Notice why the exponent is **`3/4`**: cycling three copies `(a,b,c) ⊗ (b,c,a) ⊗ (c,a,b)` produces square matrix multiplication of side **`n = abc`**, so `(abc)^{3/4}` is literally `(n^{9/4})^{1/3}`! And setting `a = c = n, b = n^β` with `(n^{2+β})^{3/4} ≤ n²` solves to `β ≤ 2/3` (`α_F ≤ 2/3`, matching `mm94`!).
:::

## Exercises

:::exercise Exercise 2.1 (CS 2) · Instructive: Derive `α_F ≤ 2/3` From `ω_F = 9/4`!
Using `cor:rectangular`'s lower bound `R(T_{a,b,c}) ≥ (abc)^{3/4}`:
1. Show why `T_{a,b,c} ⊗ T_{b,c,a} ⊗ T_{c,a,b} ≃ T_{abc}` proves `R(T_{a,b,c}) ≥ (abc)^{ω/3}`.
2. Set `a = c = n` and `b = n^β`. For which values of `β ≥ 0` can `T_{n, n^β, n}` have rank `n^{2 + o(1)}`?

:::hint
Solve `(n · n^β · n)^{3/4} ≤ n^2` for `β`!
:::

:::solution
1. By submultiplicativity of tensor rank, `R(T_{a,b,c})^3 ≥ R(T_{abc}) ≥ (abc)^ω` (since all three cyclic rotations have the same rank!). Taking cube roots gives **`R(T_{a,b,c}) ≥ (abc)^{ω/3}`**. Plugging in `ω = 9/4` yields `(abc)^{3/4}`!
2. `(n^{2+β})^{3/4} = n^{(6 + 3β)/4} ≤ n^2` ⟺ `6 + 3β ≤ 8` ⟺ `3β ≤ 2` ⟺ **`β ≤ 2/3`**! (That matches `mm94/intro.tex:72`: `1/2 ≤ α_F ≤ 2/3` over every field!)
:::
:::

:::exercise Exercise 2.2 (CS 2) · Break-This: Prove the Unit-Arm Tripod Cannot Embed in *Any* Hilbert Space!
Try to find four points `o, A, B, C` in `ℝ^N` (for *any* `N ≥ 1`, even infinite-dimensional Hilbert space) with:
\[
\|A - o\| = \|B - o\| = \|C - o\| = 1, \qquad \|A - B\| = \|B - C\| = \|C - A\| = 2.
\]
Prove in two lines that no such embedding exists—even approximately!

:::hint
Apply the Euclidean parallelogram law (Ch. 2!) to `u = A − o` and `v = B − o`, OR check when `‖u − v‖ = ‖u‖ + ‖v‖`!
:::

:::solution
Compute `‖(A − o) + (B − o)‖² = 2‖A − o‖² + 2‖B − o‖² − ‖A − B‖² = 2(1) + 2(1) − 4 = 0`.
Therefore **`A − o = −(B − o)`**! By the same calculation on `(B, C)`, `C − o = −(B − o) = A − o`, forcing **`A = C`** and `‖A − C‖ = 0 ≠ 2`! A tripod is *genuinely* non-Euclidean—yet strictly satisfies CAT(0) (`9 < 21`, [[C10]]).
:::
:::

:::exercise Exercise 2.3 (CS 2) · Creative: What Ratio Would a *Generalized* Tripod With Rate `D` Need to Reach `ω = 2.37`?
Keep the unit-arm tripod (`d(A,B) = d(B,C) = d(C,A) = 2`, `perim = 6`).
1. What shared-label rate `D` would give `perim / D = 2.37` (near the best classical upper bound)?
2. Why can't `D` drop below `2`? (Check the **diameter lower bound** `diam ≤ D`!)

:::hint
Solve `6 / D = 2.37`. For part 2, remember a shared label `Δ_{ABC}` restricts to the 2-party wire `E_{AB}` by projecting out `C`!
:::

:::solution
1. `D = 6 / 2.37 ≈ 2.5316` (compare `8/3 ≈ 2.6667` for `9/4 = 2.25`, and `3.0` for Euclidean `2.0`).
2. Restricting `Δ_{ABC}(r)` to `{A, B}` (summing/applying `⟨1, ·⟩` on `C`!) yields the single wire `E_{AB}(r)` of price `d(A,B) log₂ r = 2 log₂ r`. By monotonicity, `D ≥ d(A,B) = 2`! Thus on any unit-arm tripod, the ratio `6 / D` is strictly trapped inside **`[2, 3]`**!
:::
:::

:::limit Conceptual Limit & Verification Status
- **Derived & Checked ([[C17]], [[C10]]):** Euclidean triangles saturate `perim / W = 2.000`; the tripod strictly obeys CAT(0) (`9 < 21`), cannot embed in Hilbert space, and gives `6 / (8/3) = 9/4`.
- **Reported (not re-proved here):** Both the full tripod rate `D = 8/3` (`prop:tripod`) and the `mm94` lower-bound proof of `ω_F = 9/4` (including `MatrixExponent.lean`) are **Reported** only—never confuse the ratio check `6/(8/3) = 9/4` with an independent audit of `mm94`.
:::

:::source In `openai/math@25d68c071b48`
- **Primary file:** `mm94/intro.tex` (Nov 24, 2026, `log₂` bits): Theorem 1.1 (`thm:square`), `cor:rectangular`, lines `142–156` (three wires & shared label), and lines **`188–197`** (unit-arm tripod with `D = 8/3` under strict-saving hypothesis). Checked in [[C17]] and [[C10]].
- **Lean file:** `MatrixExponent.lean` (in `audit.js`).
- **Outside reading:** J. Alman & V. Vassilevska Williams, *A refined laser method and faster matrix multiplication* (for classical context on `ω < 2.372`).
:::
