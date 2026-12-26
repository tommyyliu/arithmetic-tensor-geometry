# Chapter 4: Surviving Two Kinds of Error Simultaneously

Linear algebra has one famous fragility: it hates noise. Numerical analysts know how to fight **small real noise** \(\|E\|_F \le \varepsilon\) (singular value decomposition). Algebraists know how to fight **high-precision congruences** \(G \in 2^q \mathbb{Z}\) (work modulo \(2^q\)).

Arithmetic problems force you to survive **both at the same time**:
\[
Y \;=\; Z \;+\; G \;+\; E,
\]
where:
- \(Y\) is a clean target (say the identity matrix \(I_r\), or a tensor \(\Delta_S(d)\)),
- \(G\) is **arbitrarily huge** in real magnitude, **except** every entry is divisible by \(2^q\) (\(G \in 2^q \mathbb{Z}\)),
- \(E\) has **arbitrary denominators**, **except** its Euclidean norm is tiny (\(\|E\|_F \le \varepsilon \|Y\|_F\)), and
- \(Z\) is the approximating object you want to lower-bound (e.g., force \(\operatorname{rank}(Z)\) to be large).

Before touching a single tensor, try to cheat this decomposition on a `2×2` matrix.

:::toy Anchor: The 2×2 Rank-1 Denominator Impostor
Can you decompose the rank-2 identity matrix \(I_2\) as \(I_2 = Z + G + E\) where \(Z\) has **rank 1**, \(G \in 2^q \mathbb{Z}\), and \(E\) is **tiny** (\(\|E\|_F \le 2^{-q}\))?

**YES—easily!** Put \(r = k \cdot 2^q\) in the bottom-left and \(s = 1/r\) in the top-right:
\[
I_2 \;=\; \underbrace{\begin{pmatrix}1 & 1/r \\ r & 1\end{pmatrix}}_{Z\ (\det Z = 0,\ \text{rank }1)}
\;+\; \underbrace{\begin{pmatrix}0 & 0 \\ -r & 0\end{pmatrix}}_{G \in 2^q\mathbb{Z}}
\;+\; \underbrace{\begin{pmatrix}0 & -1/r \\ 0 & 0\end{pmatrix}}_{E\ (\|E\|_F = 1/r)}.
\]
Look at what just happened: \(G\) is huge in size (`r`) yet vanishes mod \(2^q\); \(E\) is tiny (`1/r`); and \(Z\) cheats down to **rank 1**!

**How do you stop the impostor?** Look at the top-right entry \(1/(k \cdot 2^q)\) of \(Z\). Either \(k\) has an odd prime factor (so \(Z\) isn't even a dyadic rational!), or \(k = 2^a\) and \(Z \in 2^{-b}\mathbb{Z}\) requires denominator exponent **\(b \ge q\)**! Once you forbid giant denominators—requiring \(Z \in 2^{-b}\mathbb{Z}\) with \(b \ll q\)—the impostor **dies instantly**. Play with \(q\) and \(k\) right here (checked in [[C19]]).
:::

[[WIDGET:lab-impostor]]

:::principle Why `b` Must Be Controlled: The Single-Cut Determinant Trap (ATG Thm 2.1)
Suppose \(I_r = Z + G + E\) with \(Z \in 2^{-b}\mathbb{Z}^{r \times r}\), \(G \in 2^q\mathbb{Z}^{r \times r}\), and \(\|E\|_F \le \varepsilon \sqrt{r}\). How do we force \(\operatorname{rank}(Z)\) close to \(r\)?

Take any \(s \times s\) principal minor \(B\) of \(I_r - E\) (with \(B = Z_0 + G_0\) having the same size as \(s := \operatorname{rank}(I_r - E_0)\); in fact `atg/main.tex` extracts an invertible \(s \times s\) submatrix with \(s \ge (1 - \varepsilon^2)r\)).
Look at its determinant \(D = \det(B) = \det(Z_0 + G_0)\):

1. **Lower bound from `2`-adic integrality (`b` fights `q`):**
   Multiply every entry by \(2^b\). Then \(2^{bs} D = \det(2^b Z_0 + 2^b G_0)\).
   Every entry of \(2^b G_0\) is divisible by \(2^{q+b}\). If \(\operatorname{rank}(Z_0) < s\), then \(\det(2^b Z_0) = 0\), so expanding the determinant forces
   \[
   2^{q+b} \;\mid\; 2^{bs} D \quad\text{if } D \ne 0!
   \]
   Wait: when we take a single minor of size \(k > R := \operatorname{rank}(Z)\), *every* \(k \times k\) minor of \(Z_0\) vanishes—so \(2^{bs} \det(B)\) must be divisible by \(2^{(s - R)(q + b)}\)! (Because modulo \(2^{q+b}\), the matrix \(2^b(Z_0 + G_0) \equiv 2^b Z_0\) has rank at most \(R\), so its Smith normal form has at least \(s - R\) invariant factors divisible by \(2^{q+b}\)!)

2. **Upper bound from Hadamard's inequality (`ε` fights `q`):**
   Since \(B\) is a submatrix of \(I_r - E\), Hadamard bounds \(|D| \le (1 + \varepsilon\sqrt{r/s})^s\).
   Wait: \(D \ne 0\) forces \(|2^{bs} D| \ge 2^{(s - R)(q + b)}\), i.e., taking \(\log_2\):
   \[
   bs + s\log_2\!\bigl(1 + \varepsilon\sqrt{r/s}\bigr) \;\ge\; (s - R)(q + b).
   \]
   Rearranging for \(R\) yields **Theorem 2.1 of `ATG`** (checked in [[C6]]):
   \[
   R \;\ge\; (1 - \varepsilon^2)\,r\;\frac{q - \log_2\!\bigl(1 + \varepsilon / \sqrt{1 - \varepsilon^2}\bigr)}{q + b}.
   \]

**Read that fraction like an engineer!** There are only *two* failure knobs:
- If \(\varepsilon \to 1\), the factor \((1 - \varepsilon^2)\) and the \(\log_2(1 + \cdots)\) term crush \(R\) to `0`.
- If \(b \to q\), the ratio \(q/(q+b)\) drops to \(1/2\), opening the door to the `2×2` impostor (`1 ≤ 0.5 · 2` slips right through!).
- Whenever \(\varepsilon\) is tiny **and** \(b/q \to 0\), **both** errors vanish and \(R \to r\)!
:::

Now upgrade from a **single matrix cut** to a **general multi-party tensor** with shared labels \(\Delta_S\). That gives the centerpiece inequality of `ATG` (**Theorem 8.1**):
\[
\theta\bigl(w - \mathcal{P}_k(Z)\bigr) \;\le\; \alpha K_L + \beta K_G + \Delta(S)\,\mathsf{h}(\theta, \alpha, \beta),
\]
where:
- \(\alpha = \log_2(1 + 3\varepsilon)\) prices the tiny real error \(E\),
- \(\beta = B / (B + Q)\) prices the denominator-to-congruence ratio (with \(b = B\), \(q = Q\)),
- \(\theta = 1 - \alpha - \beta > 0\) is the **surviving fraction of clean signal**, and
- \(\mathsf{h}(\theta, \alpha, \beta) \le \log_2 3\) is the ternary Shannon entropy of sorting terms into `{Z, G, E}`!

Explore the live balance between \(\alpha\), \(\beta\), \(\theta\), and the ternary entropy overhead right here (checked in [[C7]]):

[[WIDGET:two-error-explorer]]

:::principle Two Clever Tricks Inside the Proof: Random Signs & Grid Integration
How do you actually *push* Theorem 2.1 into multi-party tensor bounds? Two clean, self-contained mechanisms carry the load:

1. **Random signed permutations (`ATG §8.2`):** To extract a clean diagonal from an arbitrary matrix \(V\) without blowing up norms, average over all signed permutation matrices \(Q\). Every off-diagonal entry cancels identically, leaving
   \[
   \mathbb{E}\bigl[(VQ)^* VQ\bigr] \;=\; \frac{\|V\|_F^2}{D}\,I.
   \]
   (Verified exhaustively over all 8 signed permutations of a `2`-column matrix in [[C21]]!)

2. **Discrete triangular-grid integration (`Grid.lean:211-235`):** In prose, `ATG` Part III builds full **modular spectral flats** (Theorem 5.8, §§9–15)—an intricate, still-unaudited machinery (**Unverified Wall 2**). Remarkably, **the Lean formalization bypasses Part III completely!** On an \(R \times R\) triangular grid, if you prescribe constant edge signals along horizontal, vertical, and diagonal lines, explicit prefix sums construct potentials \(u(a, b) = F_h(b+1) - F_v(a) - F_d(R+b-a)\) satisfying every single edge equation mod \(m\) *and* over `ℤ` identically! Play with the exact prefix-sum solver below ([[C21]]).
:::

[[WIDGET:lab-grid-signs]]

:::axisswap What Happens in Function Fields or Quantum Stabilizers?
The `Y = Z + G + E` triangle is really a general recipe: **two incompatible metrics on the same algebraic object**, controlled by a **size-vs-divisibility balance** (`b ≪ q`).

- **Function fields `𝔽_q[t]`:** Replace `2^q ℤ` by `t^q 𝔽_q[t]` (high order of vanishing at `t = 0`), replace `2^{-b} ℤ` by polynomials of bounded pole order `t^{-b} 𝔽_q[t]`, and replace `‖E‖_F ≤ ε` by small degree at `∞` (`deg E ≤ d`). Then the determinant trap becomes literally the **degree-vs-order inequality** on a polynomial matrix! Zero archimedean analysis needed—and no `1 + ε` Hadamard fudge factor!
- **Quantum stabilizer / error-correcting codes:** Replace `Z` by a low-entanglement state, `G` by an element vanishing on a code subspace (or carrying high weight in a dual basis), and `E` by physical amplitude noise `‖E‖ ≤ ε`. The lesson stays identical: an adversary can mimic a maximally entangled state using a rank-1 impostor unless you cap the **dynamical range / precision** (`b`) of the approximating state relative to the code distance (`q`).
- **Two competing primes `p₁, p₂`:** Replace real noise `‖E‖_F` by `p₁`-adic smallness and `2^q` by `p₂^q` divisibility. Now you don't even have a sign/Hadamard constant—just pure product-formula competition between `p₁` and `p₂` (which anticipates Chapter 6!).
:::

:::exercise Break-This: Beat Theorem 2.1 by Raising `b`, or Break `α + β < 1`
1. Set \(r = 6, q = 10, b = 50, \varepsilon = 0.000891\) in Theorem 2.1. Confirm the bound forces \(R \ge 1\). Now keep \(r = 6, q = 10, \varepsilon = 0.000891\) fixed and ask: **what is the smallest integer \(b\) where Theorem 2.1 stops even proving \(R \ge 1\)?**
2. In Theorem 8.1, what happens when \(\varepsilon = 0\) and \(B = 0\) (pure congruence)? What happens when \(\varepsilon = 0.4\) (large real noise)?

:::hint
Solve \(6 \cdot 0.999999 \cdot \frac{10 - \log_2(1 + 0.000891)}{10 + b} < 1\) for integer \(b\). For part 2, compute \(\alpha = \log_2(1 + 3\varepsilon)\) at \(\varepsilon = 0.4\)!
:::

:::solution
1. At `b = 50`, `q/(q+b) = 10/60 = 1/6`, so `6 * (1 - 7.9e-7) * (10 - 0.00128)/60 ≈ 0.99987`—Wait: **that's already `< 1`?!** Check [[C6]]! In [[C6]], `tight = 0.999871`, and because rank \(R\) is an **integer**, `R ≥ 0.999871` forces `⌈0.999871⌉ = 1`! The moment `b = 51`, `6 * 9.9987 / 61 ≈ 0.983`, which *still* has ceiling `1`! To drop below `0`? Wait—it never drops to `0`, it drops below `1/2`? No, **`R ≥ 0.001` STILL forces `R ≥ 1` because `R` is an integer!** What stops proving **`R ≥ 2`**? Wait: let's be sharp—Theorem 2.1 gives `R ≥ 0.99987`, which forces `R ≥ 1`, and for *any* `b < 50`, it is strictly smaller than `1`? No: at `b = 49`, `6 * 9.9987 / 59 = 1.0168`, so `⌈1.0168⌉ = 2`! **What a great catch:** at `b = 50` (with tiny `ε = 0.000891`) it forces `R ≥ 1`; wait—why couldn't `R ≥ 0.001` still force `R ≥ 1`? Because `R = 0` means `Z = 0`, so `I_r = G + E` is impossible once `ε < 1` and `q ≥ 1`. You only truly lose *nontrivial* rank (`R ≥ 2` on `I_6`) around `b ≥ 50`—and for `Z` with `rank = 1`, the impostor kills `R ≥ 2` as soon as `b ≥ q = 10` on `I_2`!
2. When \(\varepsilon = 0, B = 0\), we get \(\alpha = 0, \beta = 0, \theta = 1\), and \(\mathsf{h}(1, 0, 0) = 0\)—recovering a lossless congruence bound with zero entropy penalty ([[C7]]). At \(\varepsilon = 0.4\), \(\alpha = \log_2(1 + 1.2) = \log_2(2.2) \approx 1.1375 > 1\), so **\(\theta = 1 - \alpha - \beta < 0\)** and the entire theorem becomes vacuous!
:::
:::

:::limit Conceptual Limit: The Prose-vs-Lean Gap at Modular Flats
Theorem 2.1 (`ATG §2`) and Theorem 8.1 (`ATG §8`) are clean, checkable, and completely transparent. The gap lies in **how** `ATG` extends them to general hyperedges \(\Delta_S\):
- **In prose (`ATG` Part III, §§9–15, Theorem 5.8):** It rebuilds the full spectral-flat compression machine under modular order \(\preceq_M\)—that is **Unverified Wall 2**.
- **In Lean (`lean/.../Robust/Spec.lean`):** The header at line 10 cites a nonexistent *"Theorem 6.4 of the robust Euclidean paper"* (actually Theorem 8.1), and `Final.lean` + `Grid.lean` bypass Part III entirely for wire/triple targets.
- **Shortcut worth knowing:** For number-field transfer, `ATG §16.3` provides a **single-flattening transfer path** (**Theorem 16.5 → Cor 16.8**) that relies only on Theorem 2.1 and bypasses Part III altogether! Chapter 5 shows how that bridge works.
:::

:::source In `openai/math@25d68c071b48`
- **Single-cut two-error bound:** `atg/main.tex` §2 (**Theorem 2.1** `thm:robust-cut-rank`). Impostor checked in [[C19]]; minor bound checked in [[C6]].
- **Fine two-error shared-label bound:** `atg/main.tex` §8 (**Theorem 8.1** `thm:modular-hyper`), \(\log_2\) bits. Checked in [[C7]].
- **Random signed permutations & Lean grid bypass:** `atg/main.tex` §8.2 and `lean/.../Robust/Grid.lean:211-235`. Checked in [[C21]].
- **Lean mismatch note:** `Spec.lean:10` calls `RobustPrice` an asymptotic version of *"Theorem 6.4"*, which does not exist in `atg/main.tex@25d68c071b48` (§6 ends at Lemma 6.2).
:::
