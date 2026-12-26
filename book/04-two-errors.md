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

**How do you stop the impostor?** Look at the top-right entry \(1/(k \cdot 2^q)\) of \(Z\). Either \(k\) has an odd prime factor (so \(Z\) isn't even a dyadic rational), or \(k = 2^a\) and \(Z \in 2^{-b}\mathbb{Z}\) requires denominator exponent **\(b \ge q\)**. Once you forbid giant denominators—requiring \(Z \in 2^{-b}\mathbb{Z}\) with \(b \ll q\)—the impostor dies instantly. Play with \(q\) and \(k\) right here (checked in [[C19]]).
:::

[[WIDGET:lab-impostor]]

:::principle The Single-Cut Determinant Trap (`ATG Thm 2.1`)
Suppose \(I_r = Z + G + E\) with \(Z \in 2^{-b}\mathbb{Z}^{r \times r}\), \(G \in 2^q\mathbb{Z}^{r \times r}\), and \(\|E\|_F \le \varepsilon \sqrt{r}\). How do we force \(R := \operatorname{rank}(Z)\) close to \(r\)?

**Step 1 — Extract an invertible `s × s` minor (`s ≥ (1 − ε²)r`):**
Why does \(I_r - E\) always have rank at least \((1 - \varepsilon^2)r\)? Let \(m\) be the nullity of \(I_r - E\). Pick \(m\) orthonormal vectors \(v_1, \dots, v_m \in \ker(I_r - E)\). Then \(E v_i = v_i\), so \(\|E v_i\|_2^2 = 1\) for each \(i\), which forces
\[
m \;=\; \sum_{i=1}^m \|E v_i\|_2^2 \;\le\; \|E\|_F^2 \;\le\; \varepsilon^2 r.
\]
Hence \(s := \operatorname{rank}(I_r - E) = r - m \ge (1 - \varepsilon^2)r\)! Pick an invertible \(s \times s\) submatrix \(B = Z_0 + G_0\) of \(I_r - E\) (with corresponding submatrix \(E_0\) of \(E\)), and let \(D := \det(B) \ne 0\).

**Step 2 — `2`-adic lower bound (`b` fights `q`):**
Clear denominators by multiplying by \(2^b\): set \(M := 2^b B = 2^b Z_0 + 2^b G_0 \in \mathbb{Z}^{s \times s}\).
Modulo \(2^{q+b}\), the matrix \(2^b G_0\) vanishes completely, so \(M \equiv 2^b Z_0\) has rank at most \(R = \operatorname{rank}(Z)\). Put \(M\) into **Smith normal form** (row/column operations over `ℤ` that preserve \(|\det M|\)): at most \(R\) diagonal pivots can avoid divisibility by \(2^{q+b}\), leaving at least \(s - R\) pivots divisible by \(2^{q+b}\)! (For example, if \(s = 3, R = 1\), at least two pivots of \(\operatorname{diag}(d_1, d_2, d_3)\) vanish mod \(2^{q+b}\), so \(2^{2(q+b)} \mid d_1 d_2 d_3 = \det M\).) Since \(D \ne 0\):
\[
2^{(s - R)(q + b)} \;\mid\; 2^{bs} D \quad\Longrightarrow\quad 2^{bs} |D| \;\ge\; 2^{(s - R)(q + b)}.
\]

**Step 3 — Hadamard upper bound (`ε` fights `q`):**
By Cauchy–Schwarz and Hadamard's inequality on the \(s\) columns of \(B\) (each differing from a unit column of \(I_r\) by part of \(E_0\)), \(|D| \le (1 + \varepsilon\sqrt{r/s})^s\). Taking \(\log_2\) of Step 2 ≤ Step 3 gives
\[
bs + s\log_2\!\bigl(1 + \varepsilon\sqrt{r/s}\bigr) \;\ge\; (s - R)(q + b).
\]
Rearranging for \(R\) (and using \(s \ge (1 - \varepsilon^2)r\)) yields **Theorem 2.1 of `ATG`** (checked in [[C6]]):
\[
R \;\ge\; (1 - \varepsilon^2)\,r\;\frac{q - \log_2\!\bigl(1 + \varepsilon / \sqrt{1 - \varepsilon^2}\bigr)}{q + b}.
\]

Read that fraction like an engineer:
- If \(\varepsilon \to 1\), `(1 − ε²)` and the log crush `R` to `0`.
- If \(b \to q\), `q / (q + b)` drops to `1/2`, opening the door to the `2×2` impostor (`1 ≤ ½ · 2`).
- Whenever \(\varepsilon\) is tiny **and** \(b/q \to 0\), **both** errors vanish and \(R \to r\)!
:::

## Upgrading to Multi-Party Tensors (`ATG Thm 8.1`)

For a general target tensor \(Y\) built as a product of shared labels on terminal set \(S\)—decomposed as \(Y = Z + G + L\) with \(Z \in D^{-B}\mathbb{Z}\) (denominator exponent \(B\)), \(G \in D^Q\mathbb{Z}\) (congruence exponent \(Q\), even integer \(D \ge 2\)), and Frobenius-small real error \(L\) (\(\epsilon := \|L\|_F / \|Y\|_F\))—**Theorem 8.1** (`atg/main.tex:2037–2060`) gives:
\[
\theta\bigl(w - \mathcal{P}_k(Z)\bigr) \;\le\; \alpha K_L + \beta K_G + \Delta(S)\,\mathsf{h}(\theta, \alpha, \beta),
\]
whenever \(\theta > 0\). Here is every symbol decoded cleanly:

| Symbol | Meaning (`atg/main.tex:2037–2058`) |
| --- | --- |
| \(w = w(Y)\) | Geometric spectral value of the clean target \(Y\) (in bits). |
| \(\mathcal{P}_k(Z)\) | Supremum of ordinary real/complex spectral prices of \(Z\) across the whole `k`-flat. |
| \(\alpha = \log_2(1 + 3\epsilon)\) | Error weight charging the tiny real error \(L\). |
| \(\beta = B / (B + Q)\) | Error weight charging the denominator-to-congruence ratio (`B` vs. `Q`). |
| \(\theta = 1 - \alpha - \beta\) | Surviving fraction of clean target signal (must be `> 0`!). |
| \(K_L, K_G\) | Excess cost of each error tensor above `w`: \(K_A := \max\{0, \mathcal{P}_k(A) - w\}\) (with `K_0 = 0`). |
| \(\Delta(S)\) | Total bit-size / width scale of the target's shared labels on terminals `S`. |
| \(\mathsf{h}(\theta, \alpha, \beta)\) | Ternary Shannon entropy `−θ log₂ θ − α log₂ α − β log₂ β ≤ log₂ 3`, pricing the split into `{Z, G, L}`. |

Explore the live balance between \(\alpha\), \(\beta\), \(\theta\), and \(\mathsf{h}\) right here (checked in [[C7]]):

[[WIDGET:two-error-explorer]]

:::principle Two Clever Tricks Inside the Proof: Random Signs & Grid Integration
1. **Random signed permutations (`ATG §8.2`):** To extract a clean diagonal from an arbitrary matrix \(V\) without blowing up norms, average over all signed permutation matrices \(Q\) (matrices with one `±1` per row and column). Every off-diagonal inner product cancels by sign symmetry, leaving
   \[
   \mathbb{E}\bigl[(VQ)^* VQ\bigr] \;=\; \frac{\|V\|_F^2}{D}\,I.
   \]
   (Verified over all 8 signed permutations of a `2`-column matrix in [[C21]]!)

2. **Discrete triangular-grid integration (`Grid.lean:211-235`):** In prose, `ATG` Part III builds full **modular spectral flats** (Theorem 5.8, §§9–15)—still unaudited (**Unverified Wall 2**). Remarkably, **Lean bypasses Part III completely!** On an \(R \times R\) triangular grid, given constant edge signals along horizontal, vertical, and diagonal lines, explicit prefix sums build potentials \(u(a, b) = F_h(b+1) - F_v(a) - F_d(R+b-a)\) solving every edge equation mod \(m\) *and* over `ℤ` identically! Explore the exact solver below ([[C21]]).
:::

[[WIDGET:lab-grid-signs]]

:::axisswap Function Fields & Quantum Stabilizers
The `Y = Z + G + E` split works whenever **two incompatible metrics** constrain the same object and **`b ≪ q`**:
- **Function fields `𝔽_q[t]`:** Replace `2^q ℤ` by `t^q 𝔽_q[t]` (high vanishing order at `t = 0`), `2^{-b} ℤ` by poles `t^{-b} 𝔽_q[t]`, and `‖E‖_F ≤ ε` by small degree at `∞`. Hadamard's `1 + ε` disappears—the trap becomes pure degree-vs-order!
- **Quantum error-correcting codes:** `Z` is a low-entanglement state, `G` vanishes on a code subspace, and `E` is amplitude noise `‖E‖ ≤ ε`. Without capping the coefficient precision (`b`) relative to code distance (`q`), an impostor state mimics maximal entanglement.
- **Two competing primes `p₁, p₂`:** Replace real noise by `p₁`-adic smallness and `2^q` by `p₂^q` divisibility—pure product-formula competition (anticipating Chapter 6!).
:::

## Exercises

:::exercise Exercise 4.1 · Instructive: Check `s ≥ (1 − ε²)r` and Smith Normal Form by Hand
1. Take `r = 4` and suppose `E = diag(1, 1, 0, 0)` (so `I_4 − E = diag(0, 0, 1, 1)` has rank `s = 2`). Compute `‖E‖_F`, `ε = ‖E‖_F / √4`, and verify `(1 − ε²)r` hits **`s = 2` with exact equality**!
2. Take the `3 × 3` integer matrix `M = [[1, 1, 1], [1, 1, 1], [1, 1, 1]] + 16 · I_3` (so `Z_0` has rank `R = 1` and `G_0 ∈ 2^4 ℤ`). Compute `det(M)` and confirm it is divisible by `2^{(s−R)·q} = 2^{2·4} = 256`!

:::hint
In part 2, `[[1,1,1],[1,1,1],[1,1,1]]` has eigenvalues `3, 0, 0`—shift all eigenvalues by `+16`!
:::

:::solution
1. `‖E‖_F = √(1² + 1²) = √2`, so `ε = √2 / 2 = 1/√2`, giving `ε² = 1/2`. Then `(1 − ε²)r = (1 − ½)·4 = 2 = s`! The singular-value bound is **completely tight**.
2. The eigenvalues of `M` are `16 + 3 = 19`, `16`, and `16`! Therefore `det(M) = 19 · 16² = 19 · 256 = 4864`, which is **exactly divisible by `256 = 2^{(3−1)·4}`**!
:::
:::

:::exercise Exercise 4.2 · Break-This: Where Does `ATG Thm 2.1` Stop Forcing `R ≥ 2` (and Where Does `Thm 8.1` Go Vacuous)?
1. Keep `r = 6, q = 10, ε = 0.000891` fixed in Theorem 2.1. Find the **exact integer `b`** where the bound drops from forcing **`R ≥ 2`** down to forcing only **`R ≥ 1`**. (Also explain why *no* finite `b` drops the bound all the way to `0`!)
2. In Theorem 8.1, evaluate `α`, `β`, `θ`, and `h(θ, α, β)` at **(a)** `ε = 0, B = 0` (pure congruence) and **(b)** `ε = 0.4, B = 0`.

:::hint
In part 1, test `b = 49` vs. `b = 50` inside `6(1−ε²)(10 − log₂(1 + ε/√(1−ε²))) / (10 + b)`. In part 2, compute `log₂(1 + 3·0.4)`.
:::

:::solution
1. Since `10 − log₂(1 + 0.000891) ≈ 9.99871`:
   - At `b = 49`: `6 · 9.99871 / 59 ≈ 1.0168` → **`⌈R⌉ = 2`** (forces `R ≥ 2`).
   - At `b = 50`: `6 · 9.99871 / 60 ≈ 0.99987` → **`⌈R⌉ = 1`** (matches [[C6]]!).
   Because `q > log₂(1+...)`, the formula stays strictly `> 0` for every finite `b`, so `⌈bound⌉ ≥ 1` forever (`R = 0` means `I_r = G + E`, impossible when `ε < 1` and `q ≥ 1`).
2. **(a)** `α = 0, β = 0, θ = 1, h(1,0,0) = 0`—lossless congruence bound ([[C7]]).
   **(b)** `α = log₂(2.2) ≈ 1.1375 > 1`, so **`θ = 1 − α < 0`**, and Theorem 8.1 becomes completely vacuous!
:::
:::

:::exercise Exercise 4.3 · Creative: Build a `2 × 2` Impostor for a *Prime* `p = 3` (and One Over `𝔽_2[t]`)
1. Replace `2^q ℤ` by `3^q ℤ` and construct an explicit decomposition `I_2 = Z + G + E` with `rank(Z) = 1`, `G ∈ 3^q ℤ`, and `‖E‖_F = 3^{-q}`. What denominator exponent `b` in `Z ∈ 3^{-b} ℤ` is required?
2. Now port the exact same impostor to **`𝔽_2[t, t^{-1}]`** (where `t^q 𝔽_2[t]` plays `2^q ℤ` and "small norm" means **small degree at `∞`**, i.e., `E` consists of negative powers of `t`).

:::hint
Keep `Z = [[1, 1/r], [r, 1]]` and simply swap `r = 2^q` for `r = 3^q` (and `r = t^q` over `𝔽_2[t, t^{-1}]`)!
:::

:::solution
1. Put `r = 3^q`: `Z = [[1, 3^{-q}], [3^q, 1]]` (`det Z = 1 − 1 = 0`, rank `1`), `G = [[0, 0], [−3^q, 0]] ∈ 3^q ℤ`, `E = [[0, −3^{-q}], [0, 0]]` (`‖E‖_F = 3^{-q}`). Denominator exponent must be **`b ≥ q`** in base `3`.
2. Over `𝔽_2[t, t^{-1}]`: `Z = [[1, t^{-q}], [t^q, 1]]` (`det Z = 1 + 1 = 0` in char `2`!), `G = [[0, 0], [t^q, 0]] ∈ t^q 𝔽_2[t]`, `E = [[0, t^{-q}], [0, 0]]` (degree `−q` at `∞`!). The impostor works in *every* ring with two competing valuations unless you cap the negative-valuation exponent `b < q`!
:::
:::

:::limit Conceptual Limit: The Prose-vs-Lean Gap at Modular Flats
Theorem 2.1 (`ATG §2`) and Theorem 8.1 (`ATG §8`) are completely transparent. The gap sits in how `ATG` extends them to general hyperedges:
- **In prose (`ATG` Part III, §§9–15, Theorem 5.8):** Rebuilds full modular spectral flats under order \(\preceq_M\)—**Unverified Wall 2**.
- **In Lean (`lean/.../Robust/Spec.lean:10`):** Calls `RobustPrice` an asymptotic version of a nonexistent *"Theorem 6.4"* (actually **Theorem 8.1**), and `Final.lean` + `Grid.lean` bypass Part III completely for wire/triple targets.
- **Shortcut worth knowing:** For number-field transfer, `ATG §16.3` provides a **single-flattening bypass** (**Theorem 16.5 → Cor 16.8**) needing only Theorem 2.1!
:::

:::source In `openai/math@25d68c071b48`
- **Single-cut two-error bound:** `atg/main.tex` §2 (**Theorem 2.1** `thm:robust-cut-rank`). Checked in [[C19]] & [[C6]].
- **Fine two-error shared-label bound:** `atg/main.tex:2037-2060` (**Theorem 8.1**, `log₂` bits). Checked in [[C7]].
- **Random signed permutations & Lean grid bypass:** `atg/main.tex` §8.2 and `lean/.../Robust/Grid.lean:211-235`. Checked in [[C21]].
:::
