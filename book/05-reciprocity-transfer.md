# Chapter 5: Reciprocity & Transfer — From Tensor Rank to Number Fields

Suppose you hold a powerful **two-error tensor bound** from Chapter 4: *"if \(Y = Z + G + E\) with \(G \in 2^q\mathbb{Z}\), \(Z \in 2^{-b}\mathbb{Z}\), and \(\|E\|_F \le \varepsilon\), then \(Z\) cannot have small rank (or small price)."*

How does that say anything about algebraic numbers in a number field \(K\) (like \(\mathbb{Q}(\sqrt{2})\) or \(\mathbb{Q}(\zeta_m)\)), where you care about **real/complex embeddings** \(\sigma: K \hookrightarrow \mathbb{C}\), **height** \(M\), and **prime divisibility**?

That translation is the **Transfer Machine** (`ATG §16`). It runs on three gears:
1. **Scalar Product Formula** (the 1D shadow you're trying to imitate for tensors),
2. **Banaszczyk Covering Lemma** (finding a multiplier \(\xi \in \mathcal{O}_K\) sending a target into \(2^q\mathbb{Z}\) via the field trace), and
3. **Laurent Truncation via Lagrange Interpolation** (rounding parameters *without* triggering Chapter 4's `b ≥ q` blowup).

:::toy Anchor: The 1-Dimensional Scalar Liouville Shadow (`ATG §1.3`)
Watch the product formula work on a *single number* \(c \in K^\times\).
Suppose \(c\) has logarithmic height at most \(M\) (\(h_2(c) = \sum_v n_v \log_2^+ |c|_v \le M\)), where the normalized local weights satisfy \(\sum_{v\mid\infty} n_v = 1\) and \(\sum_v n_v \log_2 |c|_v = 0\). Suppose \(|c|_v \le 2^{-Q}\) on a subset of archimedean places of total weight \(\rho \in (0, 1]\).

Splitting the product formula sum gives:
\[
0 \;=\; \sum_v n_v \log_2 |c|_v
\;\le\; -\rho Q + \sum_{\text{other } v} n_v \log_2^+ |c|_v
\;\le\; -\rho Q + M
\quad\Longrightarrow\quad \rho\,Q \;\le\; M!
\]
(Note: if a paper instead bounds the **archimedean** height and **finite** denominator height separately by `M` each, the right-hand side relaxes to **`ρQ ≤ 2M`**—which is the conservative bound checked in [[C15]]!)

Try `c = (√2 − 1)^{10}` in `K = ℚ(√2)` ([[C15]]): it is an algebraic unit (`|c|_v = 1` at all finite `v`), tiny at `σ₁` (`ρ = 1/2`, `Q = 10 log₂(√2 + 1) ≈ 12.715`), and large at `σ₂` (`M = Q/2 ≈ 6.358`), hitting **`ρQ = M`** with exact equality!

**The goal of tensor transfer** (`atg/main.tex:368–383`) is to prove an analogous inequality \(\rho Q < H / g^4\) for a whole **tensor** \(T\) over \(K\) (with logarithmic size/height `H`) whenever \(T\) stays within \(2^{-Q}\) of a **polynomial certificate** whose spectral price is `≤ w(Y) − g` at the selected places (and `≤ w(Y) + 1` at all conjugates)!
:::

:::principle The Three Gears of the Transfer Machine (`ATG §16`)

**Gear 1 · Field Trace & Banaszczyk Covering (`Lemma 16.3`, [[C16]]):**
First, see how the **field trace** lands inside `2^q ℤ` on a tiny toy (`K = ℚ(√2)`): take `ξ = 2^q` and `x = a + b√2 ∈ ℤ[√2]`. Its conjugates are `a ± b√2`, so the `√2` cancels identically:
\[
\operatorname{Tr}_{K/\mathbb{Q}}(\xi x) \;=\; 2^q(a + b\sqrt{2}) + 2^q(a - b\sqrt{2}) \;=\; 2^{q+1} a \;\in\; 2^q\mathbb{Z}!
\]
(Verified in [[C22]]!) For a general number field `K` of degree `r = [K : ℚ]` and discriminant `disc K`, you want to find a *small* lattice vector `ξ` inside a scaled fractional ideal `L` (so `‖ξ‖` doesn't blow up Hadamard's bound) matching prescribed target remainders modulo `2^q`.
Embed `L` in `ℝ^r` with placewise radii `2^{r_v}` (local degrees `d_v`, `∑ d_v = r`). AM–GM bounds the shortest vector of the dual lattice `L*` via
\[
\sum_v d_v r_v \;\ge\; \log_2\!\bigl(r\,|\operatorname{disc} K|^{1/r}\bigr) \;\Longrightarrow\; \lambda_1(L^*) \;\ge\; r,
\]
and **Banaszczyk's transference theorem** guarantees covering radius `≤ r / (2 λ_1(L*)) < 1`—so you can always shift an arbitrary point within distance `1` of the lattice `L`! (Checked on `ℚ(√5)`, `ℚ(√2)`, `ℚ(i)` in [[C16]].)

**Gear 2 · The `g < 1/√15` Covering Budget (`Theorem 16.4`, [[C11]]):**
Inside the normalized balance of `ATG Thm 16.4`, assume `ρQ = γ H / g^4` (baseline `γ = 1`), where `g` is the spectral gap `w(Y) − P` of the local polynomial certificate. In `ATG §16.3`'s normalized accounting per unit of `H/g²`, the selected places contribute a positive gain of `γ / (3g²)`, while the covering radius (`1`) and the four archimedean/conjugate/truncation/error budgets (`4`) subtract `5`:
\[
\text{Net budget} \;=\; \frac{\gamma}{3g^2} - 1 - 4 \;>\; 0 \quad\Longleftrightarrow\quad g \;<\; \sqrt{\frac{\gamma}{15}} \;\approx\; 0.2582\ (\text{at }\gamma = 1).
\]
*(Epistemic note: the widget below lets you inspect this exact normalized inequality from `Thm 16.4`; the individual constants `3` and `4` come from the proof's tensor-power balancing step rather than an elementary formula.)*

**Gear 3 · Rounding Parameters, *Not* Products (`Lemma 16.2`, [[C22]]):**
Suppose your tensor entries are **products of `d` numbers**, each rounded to `s` binary digits (`2^{-s}ℤ`).
Expanding the product naively puts entries in **`2^{-ds}ℤ`** (`b = ds`), blowing past `q` and waking up Chapter 4's `2×2` impostor (or Case Study 3's `det = −1` flooring disaster on `⌊(1/32)[[25,35],[35,49]]⌋`).

**The fix:** Replace the base `2` by a formal variable `z` while keeping every factor **unexpanded** inside a Laurent polynomial \(W(z) = \sum_{e=-ds}^{ds} c_e z^e\). The truncated value you actually want—\(Z_0 = [z^{\ge -b} W(z)]_{z=2}\)—is a **linear functional** on the `(2ds + 1)`-dimensional space of Laurent polynomials of span `[-ds, ds]`. So **Lagrange interpolation** at any `2ds + 1` distinct nonzero nodes \(x_1, \dots, x_{2ds+1}\) gives:
\[
Z_0 \;=\; \sum_{k=1}^{2ds+1} \lambda_k\,W(x_k)
\]
**identically**, throwing away every term `e < −b` with zero error while every `W(x_k)` stays factored!

*Sharp student question:* **"Wait—don't the Lagrange coefficients `λ_k` introduce huge denominators that ruin `b ≪ q`?"**
Great catch! The nodes `x_k` are **chosen** as small fixed integers/dyadic points (depending only on `ds`, *not* on the huge tensor entries!), so all `λ_k` share a single modest denominator independent of `H` and `q`—and you can clear/absorb `log₂(2ds + 1)` plus the weight height into the `O(ds)` term, tiny compared to `q`!
:::

[[WIDGET:covering-budget]]

Test Gear 3 directly in Lab 4 below—pick any Laurent polynomial of degree `ds = 3` (`7` nodes), drop the negative tail `e < −b`, and watch Lagrange interpolation reconstruct `Z_0` from the 7 untruncated evaluations (checked in [[C22]]):

[[WIDGET:lab-transfer-toy]]

:::axisswap Function Fields & the Single-Flattening Bypass
- **Single-flattening bypass (`ATG Thm 16.5 → Cor 16.8`):** Unlike `Thm 16.4`, Theorem 16.5 invokes *only* Chapter 4's single-cut **Theorem 2.1**, skipping **Unverified Wall 2** completely! It is the highest-priority path for an independent verifier.
- **Finite-prime transfer (`ATG Thm 16.7`):** Swap archimedean smallness (`|c|_∞ ≤ 2^{-Q}`) for **`p`-adic smallness** (`|c|_p ≤ p^{-Q}`), keeping `2` as the auxiliary trace prime.
- **Function field `𝔽_q(t)`:** Replace Banaszczyk's lattice transference theorem by **Riemann–Roch** on a curve (exact dimension count!), and replace `2`-adic rounding by formal truncation in `t`. Lagrange interpolation works identically!
:::

## Exercises

:::exercise Exercise 5.1 · Instructive: Exact Scalar Shadow on `ℚ(√2)` + `ℚ(√2)` Trace
1. Take \(c = (3 - 2\sqrt{2})^4 / 5 \in \mathbb{Q}(\sqrt{2})^\times\) (checked in [[C15]]!). Compute `|c|_1`, `|c|_2`, and `|c|_5`, confirm the product formula `½ log₂|c|_1 + ½ log₂|c|_2 + log₂|c|_5 = 0`, and check `ρQ ≤ M` (with `ρ = ½`).
2. Take `ξ = 2^6 = 64` and `x = 3 + 5√2`. Compute `Tr_{ℚ(√2)/ℚ}(ξ x)` and confirm it lies in `2^6 ℤ`.

:::hint
Note `3 − 2√2 = (√2 − 1)²` is a unit, so `(3−2√2)(3+2√2) = 1`. Thus `|1/5|_5 = 5` is the only nontrivial finite absolute value!
:::

:::solution
1. First note `(3 − 2√2)^4 = (17 − 12√2)² = 577 − 408√2 ≈ 0.0008666`, so `|c|_1 ≈ 0.0001733`, `|c|_2 = (577 + 408√2)/5 ≈ 230.80`, and `|c|_5 = 5`. Check product: `|c|_1 |c|_2 = 1/25`, so `√(|c|_1 |c|_2) · |c|_5 = (1/5)·5 = 1` (log sum `= 0`!). Now `Q = −log₂|c|_1 ≈ 12.494`, `ρQ = 6.247`, and `M = ½ log₂(230.80) + log₂(5) ≈ 3.925 + 2.322 = 6.247` → **`ρQ = M` with exact equality**!
2. `Tr(64(3 + 5√2)) = 64(3 + 5√2) + 64(3 − 5√2) = 128 · 3 = 384 = 6 · 64 ∈ 2^6 ℤ`!
:::
:::

:::exercise Exercise 5.2 · Break-This: Why `2ds` Nodes Fail in Lemma 16.2
Suppose a product combines `d = 4` factors, each in `z^{-5}, …, z^5` (`ds = 20`), and we want `Z_0 = [z^{\ge -2} W(z)]_{z=2}`.
1. Compare naive expansion (`b = ds = 20`) against `q = 15` in Chapter 4's fraction `q / (q + b)`.
2. Prove explicitly that **no** linear functional using only **`2ds = 40`** evaluations `W(x_1), …, W(x_{40})` can recover `Z_0` for all `W` of span `[-20, 20]`.

:::hint
Construct a *nonzero* Laurent polynomial `P(z) ∈ span{z^{-20}, …, z^{20}}` that vanishes at every node `x_1, …, x_{40}`!
:::

:::solution
1. Naive expansion gives `b = 20 > q = 15`, dropping `q/(q+b)` to `15/35 ≈ 0.429` (below `1/2`, letting the impostor slip through!).
2. Consider `P(z) := z^{-20} ∏_{k=1}^{40} (z − x_k)`. Its lowest power is `z^{-20}` and highest is `z^{20}`, so `P` lies in our space—yet **`P(x_k) = 0` for all `k = 1..40`**, forcing any linear combination `∑ λ_k P(x_k)` to return `0`. Meanwhile, the leading term of `P(z)` is `+1 · z^{20}`, so `[z^{\ge -2} P(z)]_{z=2}` is generically **nonzero** (and you can add `z^{20} + 1` adjustments if it happened to cancel at `z = 2`!). Thus **`2ds + 1 = 41` nodes is sharp.**
:::
:::

:::exercise Exercise 5.3 · Creative: Design a Tiny `ds = 1` Lagrange Truncation Formula by Hand!
Take `ds = 1`, so `W(z) = c_{-1} z^{-1} + c_0 + c_1 z` (`3` terms), and we want to drop `c_{-1} z^{-1}` to recover:
\[
Z_0 \;=\; \bigl[z^{\ge 0} W(z)\bigr]_{z=2} \;=\; c_0 + 2 c_1.
\]
Pick the three easiest nonzero nodes `x_1 = −1`, `x_2 = 1`, `x_3 = 2`. Solve for exact weights `λ_1, λ_2, λ_3` such that `λ_1 W(−1) + λ_2 W(1) + λ_3 W(2) = c_0 + 2c_1` for **every** choice of `(c_{-1}, c_0, c_1)`!

:::hint
Plug in the three basis monomials `W(z) = z^{-1}`, `W(z) = 1`, and `W(z) = z` to get a `3 × 3` linear system!
:::

:::solution
- From `z^{-1}`: `−λ_1 + λ_2 + ½ λ_3 = 0`.
- From `1`: `λ_1 + λ_2 + λ_3 = 1`.
- From `z`: `−λ_1 + λ_2 + 2 λ_3 = 2`.

Subtract eq. 1 from eq. 3: `(3/2) λ_3 = 2` → **`λ_3 = 4/3`**!
Substitute `λ_3 = 4/3` into eq. 1 & 2: `λ_2 − λ_1 = −2/3` and `λ_2 + λ_1 = −1/3`. Adding gives `2λ_2 = −1` → **`λ_2 = −1/2`**, **`λ_1 = 1/6`**!

**Quick check on `W(z) = 12 z^{-1} + 5 + 3z` (true `Z_0 = 5 + 6 = 11`):**
`W(−1) = −10`, `W(1) = 20`, `W(2) = 17`.
`(1/6)(−10) + (−1/2)(20) + (4/3)(17) = (−5 − 30 + 68)/3 = 33/3 = 11`! Notice also the common denominator is just **`6`**—independent of `12, 5, 3`!
:::
:::

:::limit Conceptual Limit: The `g^{-4}` Tax Makes Effective Constants Astronomical
Because transfer bounds scale as `ρQ ≥ H / g^4` and require `O(ds)` Lagrange evaluations plus field-degree discriminant bounds, they turn easily into *asymptotic* contradictions, while explicit constants (like *abc*'s `Theorem A` or Leopoldt's exponent `C`) become monumental. Also note Lean's `TransferLaws` formalizes a shadow of this pipeline rather than every detail of Lemma 16.2.
:::

:::source In `openai/math@25d68c071b48`
- **Scalar Liouville shadow:** `atg/main.tex` §1.3. Checked in [[C15]].
- **Lemma 16.2 (Laurent truncation):** `atg/main.tex` §16.1–16.3. Checked in [[C22]].
- **Lemma 16.3 (Banaszczyk covering):** `atg/main.tex` §16.2. Checked in [[C16]].
- **Theorem 16.4 (`g < 1/√15`), Thm 16.5 (single-flattening bypass), Thm 16.7 (finite-prime):** `atg/main.tex:368-390` & §16.3–16.4 (`log₂` bits). Budget checked in [[C11]].
- **Outside reading:** W. Banaszczyk (Math. Ann. 1993); E. Bombieri & W. Gubler, *Heights in Diophantine Geometry*.
:::
