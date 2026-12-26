# Case Study 2: The CAT(0) Tripod & Matrix Multiplication (`9/4`)

In Chapter 2 we proved that any metric space housing all spectral wire diagrams must be **`CAT(0)`**—nonpositively curved. Most readers immediately assume that *Euclidean space* (`ℝⁿ`, curvature `0`) is the best possible setting, and that negative curvature is just a technical generality.

The **Matrix Multiplication `9/4` preprint** (`mm94`, Nov 24, 2026) proves the exact opposite! It shows that in the asymptotic spectrum of tensors, **non-Euclidean negative curvature breaks the Euclidean barrier `2`**—raising the ratio `perimeter / shared-label rate` from `2.000` identically to **`9/4 = 2.250`**!

## The Ch. 7 Encoding Card

| Axis | Answer for MM `9/4` |
| --- | --- |
| **Placement** | Three leaves \(A, B, C\) of a **unit-arm CAT(0) tripod** with center `o` (`d(A,B)=d(B,C)=d(C,A)=2`). |
| **Target vs. Cover** | Matrix multiplication tensor `⟨n, n, n⟩` (`perim = 6`) vs. shared-label rate `W_tripod`. |
| **Error regime** | Exact asymptotic restriction (`G = E = 0`); pure geometric spectrum. |
| **Transfer / Log base** | None (purely algebraic!); **`log₂` (bits)**. |

:::toy Anchor: Every Euclidean Triangle Gets Stuck at Exactly `2`
Pick *any* three points \(A, B, C \in \mathbb{R}^2\)—skinny, right, obtuse, equilateral, doesn't matter!
Compute the ratio of the **perimeter** (the cost of the matrix multiplication tensor `E_{AB} ⊗ E_{BC} ⊗ E_{CA}`) to the **mean width** \(W(\{A, B, C\})\) (the price of a shared label \(\Delta_{ABC}\)):
\[
\frac{\operatorname{perim}(ABC)}{W(ABC)} \;=\; \frac{\operatorname{perim}(ABC)}{\frac{1}{2}\operatorname{perim}(ABC)} \;=\; 2 \quad\text{identically!}
\]
(Verified across 30 random triangles in [[C17]].)

In plain language: **no flat Euclidean triangle can ever prove `ω > 2` via a single shared-label comparison**, because Cauchy's formula pins the perimeter-to-width ratio at **exactly `2`**—matching the trivial lower bound `ω ≥ 2`!
:::

:::principle Why the Metric Tripod Breaks `2` and Reaches `9/4`
Now leave \(\mathbb{R}^2\) and build a **metric tripod**: take a central hub `o` and attach three unit-length arms ending at `A`, `B`, `C`.

- **Pairwise distances:** To walk from `A` to `B`, you must pass through `o`, so \(d(A, B) = d(B, C) = d(C, A) = 2\).
- **Perimeter (cost of 3-wire matrix multiplication):** \(2 + 2 + 2 = 6\).
- **Does the tripod satisfy Ch. 2's CAT(0) CN-inequality?** **YES—strictly!** (As we verified in [[C10]], `9 < 21` across the three arms!) Trees and tripods have curvature \(-\infty\), the *most* nonpositively curved metric spaces possible!
- **What is the shared-label rate \(D = W_{\text{tripod}}(\{A, B, C\})\)?**
  In a tree/tripod, the three arms radiate out separately from `o`. Using Strassen/Behrend-style constraints or the exact asymptotic rate calculated in `mm94/intro.tex:153-155`, the maximum shared-label rate supported by a unit-arm tripod is **\(D = 8/3 \approx 2.6667\)** (strictly *smaller* than Euclidean's `perim/2 = 3`!).
- **Take the ratio:**
  \[
  \frac{\operatorname{perim}(ABC)}{D_{\text{tripod}}} \;=\; \frac{6}{8/3} \;=\; \frac{18}{8} \;=\; \frac{9}{4} \;=\; 2.25!
  \]
:::

:::axisswap What `mm94` Claims — and Why It Is Strictly Graded “Reported”
In the `openai/math@25d68c071b48` snapshot (Nov 24, 2026), `mm94/intro.tex` **Theorem 1.1** (`thm:square`) claims **`ω_F = 9/4` over every field `F`**, combining a claimed `9/4` upper bound (`[nine]`, `[abvz]`) with a matching lower bound (`⌈n^{9/4}/2⌉` nonscalar gates, Corollary `cor:tight`, `1/2 ≤ α_F ≤ 2/3` rectangular exponent).

The exact mechanism linking `mm94` to Part I sits in lines `142–156` of `mm94/intro.tex`:
- A rank-`r` decomposition of the matrix multiplication tensor `T_n = E_{AB}(n) ⊗ E_{BC}(n) ⊗ E_{CA}(n)` writes `T_n ≤ Δ_{ABC}(r)`.
- Applying any spectral price gives `(d(A,B) + d(B,C) + d(C,A)) log₂ n ≤ D log₂ r`, so **`perim(ABC) / D ≤ ω_F`**.
- **Flat Euclidean points** give `perim / W = 2` identically ([[C17]]), capping out at the trivial bound `ω ≥ 2`. Reaching `9/4` requires **non-Euclidean CAT(0) geometry** (such as the unit-arm tripod model with `D = 8/3`, giving `6/(8/3) = 9/4`, alongside the list-distinctness routing reduction in `thm:many` / `thm:shaving`).
- **Epistemic boundary:** While our checks verify the Euclidean cap `2` ([[C17]]), the strict CAT(0) CN-inequality on the tripod ([[C10]]), and the ratio `6/(8/3) = 9/4`, we have **not** independently audited the full `mm94` lower-bound proof or its Lean formalization (`MatrixExponent.lean`). Both remain strictly **Reported**!
:::

:::exercise Break-This: Why Can't You Embed the Unit-Arm Tripod Isometrically in `ℝ²`?
Suppose you tried to embed four points `o, A, B, C` into Euclidean space \(\mathbb{R}^N\) (for *any* dimension \(N\)) with:
\[
\|A - o\| = \|B - o\| = \|C - o\| = 1, \qquad \|A - B\| = \|B - C\| = \|C - A\| = 2.
\]
Prove in two lines that this is **impossible**!

:::hint
Since `\|A - B\| = 2 = \|A - o\| + \|o - B\|`, the triangle inequality in `ℝ^N` is tight—where must `o` lie?
:::

:::solution
In any strictly convex inner-product space \(\mathbb{R}^N\), \(\|A - B\| = \|A - o\| + \|o - B\|\) forces `o` to be the **exact midpoint** of `A` and `B`, so \(A - o = -(B - o)\).
By the same argument on `B, C`, \(C - o = -(B - o) = A - o\), which forces **`A = C`** and \(\|A - C\| = 0 \ne 2\)!
A tripod *cannot* sit inside any Euclidean space—even infinite-dimensional Hilbert space! Yet it **strictly satisfies** the CAT(0) CN-inequality (`9 < 21`, [[C10]]).
:::
:::

:::limit Conceptual Limit & Verification Status
- **Derived & Checked ([[C17]], [[C10]]):** Euclidean triangles saturate `perim / W = 2.000` identically; the unit-arm tripod strictly obeys CAT(0) (`9 < 21`), cannot embed in any Hilbert space, and gives arithmetic ratio `6 / (8/3) = 9/4 = 2.250`.
- **Reported (not re-proved here):** Constructing the full tripod functional itself in `mm94/main.tex` (with Lean entry `MatrixExponent.lean`) is graded **Reported** in our audit ledger. Do not confuse the elementary ratio check `6/(8/3) = 9/4` with an independent audit of the entire `mm94` paper!
:::

:::source In `openai/math@25d68c071b48`
- **Euclidean cap vs. tripod ratio:** `mm94/intro.tex:153-155` (Nov 24, 2026, `log₂` bits) and `mm94/main.tex` (`prop:tripod`). Checked in [[C17]] and [[C10]].
- **Lean file:** `MatrixExponent.lean` (listed in `audit.js`).
- **Outside reading:** V. Strassen, *Relative bilinear complexity* (1987); J. Alman & V. Vassilevska Williams, *A refined laser method and faster matrix multiplication* (for context on the upper bound `ω < 2.371552`, which leaves room for `9/4 = 2.25`).
:::
