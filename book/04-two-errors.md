# Chapter 4: Surviving Two Kinds of Error Simultaneously

Linear algebra hates noise. Numerical analysts fight **small real noise** \(\|E\|_F \le \varepsilon\) (SVD). Algebraists fight **high-precision congruences** \(G \in 2^q \mathbb{Z}\) (work mod \(2^q\)).

Arithmetic problems force you to survive **both at the same time**:
\[
Y \;=\; Z \;+\; G \;+\; E,
\]
where \(Y\) is a clean target (say \(I_n\) or \(\Delta_S(d)\)), \(G \in 2^q \mathbb{Z}\) can be **arbitrarily huge** in real magnitude, \(E\) is tiny (\(\|E\|_F \le \varepsilon \|Y\|_F\), possibly irrational/real), and \(Z\) is the approximating object whose rank or price we want to lower-bound.

:::toy Anchor: The `2 × 2` Rank-1 Denominator Impostor
Can we write \(I_2 = Z + G + E\) with **`rank(Z) = 1`**, `G ∈ 2^q ℤ`, and `‖E‖_F ≤ 2^{-q}`?
**YES!** Put `u = k · 2^q` in the bottom-left and `v = 1/u` in the top-right:
\[
I_2 \;=\; \underbrace{\begin{pmatrix}1 & 1/u \\ u & 1\end{pmatrix}}_{Z\ (\det Z = 0,\ \text{rank }1)}
\;+\; \underbrace{\begin{pmatrix}0 & 0 \\ -u & 0\end{pmatrix}}_{G \in 2^q\mathbb{Z}}
\;+\; \underbrace{\begin{pmatrix}0 & -1/u \\ 0 & 0\end{pmatrix}}_{E\ (\|E\|_F = 1/u)}.
\]
The only way to kill this impostor is to **cap the denominator** of `Z`: requiring `Z ∈ 2^{-b} ℤ` with `b < q` (notice `1/(k·2^q)` either has an odd factor or forces `b ≥ q`!). Play with `q` and `k` below ([[C19]]).
:::

[[WIDGET:lab-impostor]]

:::principle The Single-Cut Determinant Trap (`ATG Thm 2.1`)
Suppose `I_n = Z + G + E` with `Z ∈ 2^{-b} ℤ^{n×n}`, `G ∈ 2^q ℤ^{n×n}`, and `‖E‖_F ≤ ε √n`. How do we force `R := rank(Z)` close to `n`?

1. **Extract an invertible `s × s` submatrix (`s ≥ (1 − ε²)n`):** Let `m = nullity(I_n − E)` and pick `m` orthonormal vectors `v_1, …, v_m ∈ ker(I_n − E)`. Then `E v_i = v_i`, so `m = ∑ ‖E v_i‖₂² ≤ ‖E‖_F² ≤ ε² n`, giving `s := rank(I_n − E) = n − m ≥ (1 − ε²)n`. Take an invertible `s × s` submatrix `B = Z_0 + G_0` (with matching submatrix `E_0` of `E`) and let `D_0 := det(B) ≠ 0`.
2. **`2`-adic lower bound (`b` fights `q`):** Clear denominators via `M := 2^b B = 2^b Z_0 + 2^b G_0 ∈ ℤ^{s×s}`. Put the integer matrix `2^b Z_0` (rank `≤ R`) into **Smith normal form** first (`U (2^b Z_0) V` has at most `R` nonzero rows). Then the bottom `s − R` rows of `UMV = U(2^b Z_0)V + U(2^b G_0)V` are divisible by `2^{q+b}`! Pulling `2^{q+b}` out of each of those `s − R` rows gives `2^{(s−R)(q+b)} | det(UMV) = ± det M = ± 2^{bs} D_0`, so:
   \[
   2^{bs} |D_0| \;\ge\; 2^{(s - R)(q + b)}.
   \]
3. **Hadamard + AM–GM upper bound (`ε` fights `q`):** By Hadamard's inequality on the `s` columns of `B`, triangle inequality, **AM–GM**, and Cauchy–Schwarz, `|D_0| ≤ ∏_j (1 + ‖(e_0)_j‖₂) ≤ (1 + (1/s) ∑ ‖(e_0)_j‖₂)^s ≤ (1 + ε√(n/s))^s`. Taking `log₂` of Step 2 ≤ Step 3 and rearranging yields **Theorem 2.1 of `ATG`** ([[C6]]):
   \[
   R \;\ge\; (1 - \varepsilon^2)\,n\;\frac{q - \log_2\!\bigl(1 + \varepsilon / \sqrt{1 - \varepsilon^2}\bigr)}{q + b}.
   \]

Note: the numerator hits `0` strictly before `ε = 1` (at `ε/√(1−ε²) = 2^q − 1`), and as `b → q`, `q/(q+b) → 1/2`—letting the `2×2` impostor slip through!
:::

## Upgrading to Multi-Party Tensors (`ATG Thm 8.1`)

For a target tensor `Y` on terminal set `S` (a product of shared labels) decomposed as `Y = Z + G + L` with `Z ∈ D_0^{-B} ℤ`, `G ∈ D_0^Q ℤ` (`D_0 ≥ 2` an even integer base, e.g. `D_0 = 2`), and Frobenius-small real error `L` (`ε := ‖L‖_F / ‖Y‖_F`), **Theorem 8.1** (`atg/main.tex:2037–2060`) states:
\[
\theta\bigl(w - \mathcal{P}_k(Z)\bigr) \;\le\; \alpha K_L + \beta K_G + \Delta_{\mathrm{tot}}\,\mathsf{h}(\theta, \alpha, \beta) \qquad (\theta > 0).
\]

| Symbol | Meaning (`atg/main.tex:2037–2058`) |
| --- | --- |
| **`k`-flat** | A `k`-dimensional Euclidean space `ℝ^k` carrying a modular spectral price `P_k` (supremum of ordinary `ℝ`/`ℂ` spectral prices on `ℝ^k`). |
| `w = w(Y)` | Geometric spectral value of the clean target `Y` (bits). |
| `α = log₂(1 + 3ε)` | Weight charging the tiny real error `L` (the `3` comes from the proof's tensor-power norm/entropy split). |
| `β = B / (B + Q)` | Weight charging denominator vs. congruence—directly mirroring `b / (q + b)` in `Thm 2.1`! |
| `θ = 1 − α − β` | Surviving clean signal fraction (`θ` matches `1 − β` when `ε = 0`; must be `> 0`). |
| `K_L, K_G` | Excess spectral price of each error above `w`: `K_A := max{0, P_k(A) − w}` (`K_0 = 0`). *(Unlike `Thm 2.1`'s matrix rank—which ignores huge `G` completely!—multi-party hyperedge bounds pay `β K_G` if `G` has huge **spectral** price `P_k(G)`.)* |
| `Δ_tot` | Target width/bit-size scale (`Δ(S)` in `atg`, renamed here to avoid colliding with the tensor `Δ_S(d)`). |
| `h(θ, α, β)` | Ternary Shannon entropy `−θ log₂ θ − α log₂ α − β log₂ β ≤ log₂ 3` of splitting terms into `{Z, G, L}`. |

Explore the balance between `α, β, θ`, and `h` interactively ([[C7]]):

[[WIDGET:two-error-explorer]]

:::principle Random Signed Permutations & Lean's `Grid.lean` Bypass
1. **Random signed permutations (`ATG §8.2`):** Averaging over all signed permutation matrices `P_±` (one `±1` per row/col of size `m`) cancels off-diagonal entries identically, giving `𝔼[(VP_±)* VP_±] = (‖V‖_F² / m) I` (checked over all `8` signed `2×2` matrices in [[C21]]).
2. **Lean's `Grid.lean` bypass (`Grid.lean:211–235`):** In prose, `ATG` Part III builds modular spectral flats (`Thm 5.8`, §§9–15 — **Unverified Wall 2**). Lean bypasses Part III for wire/triple targets using an `R × R` triangular grid whose edge-weight compatibility equations `u(c) − v(opp(c, s)) = w(line)` are solved explicitly mod `m` and over `ℤ` via prefix sums `u(a, b) = F_h(b+1) − F_v(a) − F_d(R+b−a)`. Explore it in Lab 3 below ([[C21]]).
:::

[[WIDGET:lab-grid-signs]]

:::axisswap Function Fields & Quantum Stabilizers
- **Function fields `𝔽_q[t, t^{-1}]`:** Replace `2^q ℤ` by `t^q 𝔽_q[t]`, `2^{-b} ℤ` by `t^{-b} 𝔽_q[t]`, and `‖E‖_F ≤ ε` by small degree at `∞` (negative powers of `t`). Pure degree-vs-order!
- **Quantum error-correcting codes:** `Z` = low-entanglement state, `G` = vanishes on a code subspace, `E` = amplitude noise. Without capping dynamic range (`b`) against code distance (`q`), an impostor mimics maximal entanglement.
:::

## Exercises

:::exercise Exercise 4.1 · Instructive: Tight `s ≥ (1−ε²)n` & Smith Normal Form
1. Take `n = 4` and `E = diag(1, 1, 0, 0)` (so `I_4 − E` has rank `s = 2`). Verify `(1 − ε²)n = 2 = s` with exact equality!
2. Take `M = [[1,1,1],[1,1,1],[1,1,1]] + 16 I_3` (`rank(Z_0) = 1`, `G_0 ∈ 2^4 ℤ`). Find `det(M)` and its **exact Smith normal form**, confirming `2^{(s−R)q} = 256` divides `det(M)`.

:::hint
Eigenvalues of `M` are `19, 16, 16`; check row operations subtracting row `1` from rows `2, 3`!
:::

:::solution
1. `‖E‖_F = √2`, `ε = √2/2`, `ε² = ½` ⇒ `(1 − ½)·4 = 2 = s` (tight!).
2. `det(M) = 19 · 16² = 4864`. Subtracting row `1` from rows `2, 3` and clearing quickly gives SNF **`diag(1, 16, 304)`** (`1 | 16 | 304`, `16·19 = 304`)—two pivots are divisible by `16 = 2^4`, so `256 | 4864`!
:::
:::

:::exercise Exercise 4.2 · Break-This: Exact `b = 49` vs. `50` Cutoff & Vacuous `θ < 0`
1. Fix `n = 6, q = 10, ε = 0.000891` in `ATG Thm 2.1` (keep the `(1 − ε²)` factor!). Find the exact integer `b` where the bound drops from forcing **`R ≥ 2`** to **`R ≥ 1`** (and explain why no finite `b` drops `⌈bound⌉` to `0`).
2. In `Thm 8.1`, evaluate `α, β, θ, h(θ, α, β)` at **(a)** `ε = 0, B = 0, Q > 0` and **(b)** `ε = 0.4, B = 0, Q > 0`.

:::hint
Compute `1 − ε² ≈ 0.9999206` and `10 − log₂(1 + ε/√(1−ε²)) ≈ 9.998715`.
:::

:::solution
1. - `b = 49`: `6 · 0.9999206 · 9.998715 / 59 ≈ 1.01674` → **`⌈R⌉ = 2`**.
   - `b = 50`: `6 · 0.9999206 · 9.998715 / 60 ≈ 0.99979` → **`⌈R⌉ = 1`** ([[C6]]).
   Because `q > log₂(1+...)`, the formula stays `> 0` for all finite `b` (`R = 0` means `I_n = G + E`, impossible when `ε < 1, q ≥ 1`).
2. **(a)** `α = 0, β = 0, θ = 1, h(1, 0, 0) = 0` (lossless, [[C7]]).
   **(b)** `α = log₂(2.2) ≈ 1.1375`, `β = 0`, **`θ ≈ −0.1375 < 0`**—`h` is undefined and `Thm 8.1` becomes completely vacuous!
:::
:::

:::exercise Exercise 4.3 · Creative: Port the `2 × 2` Impostor to `3^q ℤ` and `𝔽_2[t, t^{-1}]`
1. Construct `I_2 = Z + G + E` with `rank(Z) = 1`, `G ∈ 3^q ℤ`, `‖E‖_F = 3^{-q}`. What `b` in `Z ∈ 3^{-b} ℤ` is required?
2. Port the exact same impostor to **`𝔽_2[t, t^{-1}]`** (where `t^q 𝔽_2[t]` plays `2^q ℤ` and "small norm" means negative degree at `∞`, i.e., `E` uses negative powers of `t`).

:::hint
Replace `2^q` with `3^q` (and `t^q` in `𝔽_2[t, t^{-1}]`).
:::

:::solution
1. `Z = [[1, 3^{-q}], [3^q, 1]]`, `G = [[0, 0], [−3^q, 0]] ∈ 3^q ℤ`, `E = [[0, −3^{-q}], [0, 0]]` (`‖E‖_F = 3^{-q}`), forcing `b ≥ q`.
2. `Z = [[1, t^{-q}], [t^q, 1]]` (`det = 1 + 1 = 0` in char `2`!), `G = [[0, 0], [t^q, 0]] ∈ t^q 𝔽_2[t]`, `E = [[0, t^{-q}], [0, 0]]` (deg `−q` at `∞`). The impostor works in *every* ring with two competing valuations unless `b < q`!
:::
:::

:::limit Conceptual Limit: Prose vs. Lean at Modular Flats
`Thm 2.1` and `Thm 8.1` are transparent. The gap sits in prose Part III (`ATG §§9–15, Thm 5.8`, **Unverified Wall 2**)—and `lean/.../Robust/Spec.lean:10` mistakenly cites *"Theorem 6.4"* instead of `Thm 8.1`, while `Grid.lean` bypasses Part III for wire/triple targets. Chapter 5 shows how `ATG §16.3` also offers a single-flattening bypass (`Thm 16.5 → Cor 16.8`) needing only `Thm 2.1`!
:::

:::source In `openai/math@25d68c071b48`
- **Single-cut two-error bound:** `atg/main.tex` §2 (**Thm 2.1**). Checked in [[C19]] & [[C6]].
- **Fine shared-label bound:** `atg/main.tex:2037-2060` (**Thm 8.1**, `log₂` bits). Checked in [[C7]].
- **Signed perms & Lean grid bypass:** `atg/main.tex` §8.2, `Grid.lean:211-235`. Checked in [[C21]].
:::
