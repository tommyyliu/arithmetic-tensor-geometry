# Chapter 5: Reciprocity & Transfer — From Tensor Rank to Number Fields

Chapter 4 gives us a two-error tensor bound over `ℤ`: *"if `Y = Z + G + E` with `G ∈ 2^q ℤ`, `Z ∈ 2^{-b} ℤ` (`b ≪ q`), and `‖E‖_F ≤ ε`, then `Z` cannot have low rank (or low price)."*

Now we export that tool to **algebraic numbers** inside a number field `K` (like `ℚ(√2)` or `ℚ(ζ_m)`). Before touching a single lemma, take 60 seconds for the exact algebraic number theory vocabulary this chapter uses—starting right from `ℚ`!

:::reading A CS Student's 60-Second ANT Survival Kit (via `ℚ` and `ℚ(√2)`)
- **Product formula on `ℚ`:** Every nonzero rational `a/b` satisfies `|a/b|_∞ · ∏_p |a/b|_p = 1`, so taking `log₂` gives `log₂|a/b|_∞ + ∑_p log₂|a/b|_p = 0`.
- **Number field `K` & ring of integers `𝒪_K`:** A finite extension of `ℚ` of degree `d_K = [K : ℚ]` (e.g. `K = ℚ(√2)`, `d_K = 2`, `𝒪_K = ℤ[√2]`). It has `d_K` embeddings `σ : K ↪ ℂ` (real or conjugate complex pairs).
- **Places `v`, local degrees `d_v`, weights `n_v = d_v / d_K`:** Each embedding (or complex pair, `d_v = 2`) is an **archimedean place `v | ∞`** (`∑_{v|∞} d_v = d_K`, `∑_{v|∞} n_v = 1`). Each prime ideal `𝔭 ⊂ 𝒪_K` above a rational prime `p` is a **finite place `v | p`**: in `ℚ(√2)`, **`5`** stays prime (*inert*, 1 place with `d_v = 2, n_v = 1`), while **`7 = (3+√2)(3−√2)`** splits into two places (`d_v = 1, n_v = ½` each). The normalized product formula is **`∑_v n_v log₂ |c|_v = 0`**, and the logarithmic **height** is `h₂(c) := ∑_v n_v log₂⁺ |c|_v` (where `log₂⁺ x = max(0, log₂ x)`).
- **Field trace & discriminant:** `Tr_{K/ℚ}(x) = ∑_σ σ(x) ∈ ℤ` (for `x ∈ 𝒪_K`). Embedding `𝒪_K` into `ℝ^{d_K}` via its `d_K` embeddings gives a lattice of covolume **`|disc K|^{1/2}`** (`disc ℚ(√2) = 8`, `disc ℚ(√5) = 5`, `disc ℚ(i) = −4`).
- **Dual lattice `L*`, `λ_1(L*)`, covering radius `μ(L)`:** `L* = {y : ⟨y, x⟩ ∈ ℤ ∀x ∈ L}`, `λ_1(L*)` is the length of its shortest nonzero vector, and `μ(L)` is the maximum distance from any point of `ℝ^{d_K}` to the nearest point of `L`.
:::

:::toy Anchor: The 1-Dimensional Scalar Liouville Shadow (`ATG §1.3`)
Watch the product formula work on a single number `c ∈ K^×` with height `h₂(c) ≤ M` that is **`2^{-Q}`-tiny** on a set of archimedean places of total weight `ρ ∈ (0, 1]`.
Splitting `∑_v n_v log₂ |c|_v = 0` gives:
\[
0 \;\le\; -\rho Q + \sum_{\text{other } v} n_v \log_2^+ |c|_v \;\le\; -\rho Q + M
\quad\Longrightarrow\quad \rho\,Q \;\le\; M!
\]
*(If archimedean and finite heights are each bounded by `M` separately, this relaxes to `ρQ ≤ 2M`, checked in [[C15]].)*
Try `c = (√2 − 1)^{10}` in `ℚ(√2)` ([[C15]]): finite `|c|_v = 1`, tiny at `σ₁` (`ρ = ½`, `Q = 10 log₂(√2 + 1) ≈ 12.716`), huge at `σ₂` (`M = Q/2 ≈ 6.358`) → **`ρQ = M`!**

**Goal of tensor transfer (`atg/main.tex:368–383`):** Prove **`ρQ < H / g^4`** for a tensor `T` over `K` (log-size/denominator bound `H`) whenever `T` is within `2^{-Q}` of a **polynomial certificate**—a low-degree algebraic tensor family whose price is `≤ w(Y) − g` at the selected places (and `≤ w(Y) + 1` at all other conjugates)!
:::

:::principle The Three Gears of the Transfer Machine (`ATG §16`)

**Gear 1 · Why `ξ = 2^q` Alone Fails — Field Trace & Banaszczyk Covering (`Lem 16.3`, [[C16]]):**
On `K = ℚ(√2)`, multiplying `x = a + b√2 ∈ ℤ[√2]` by `ξ = 2^q` yields `Tr(2^q x) = 2^{q+1} a ∈ 2^q ℤ` ([[C22]]). **Wait—why isn't `ξ = 2^q` enough?** Because if `T` is *close* to `Y` at `σ₁`, multiplying by a giant `ξ = 2^q` blows up the conjugate errors `σ₂(ξ T)` by `2^q`, wrecking Hadamard's bound!
Instead, we need a **small** multiplier `ξ ∈ L` in a scaled lattice `L = diag(2^{-r_v}) 𝒪_K` (shifted to hit prescribed remainders mod `2^q`). By AM–GM on the `d_K` coordinates of `L*` (`‖y‖₂ ≥ √d_K · 2^{∑ n_v r_v} · |disc K|^{-1/d_K}`), choosing radii `r_v` with the **exact** threshold
\[
\sum_v n_v r_v \;\ge\; \log_2\!\bigl(\sqrt{d_K}\,|\operatorname{disc} K|^{1/d_K}\bigr)
\quad\bigl(\text{equiv. } \sum_v d_v r_v \ge \log_2(d_K^{d_K/2}\,|\operatorname{disc} K|)\bigr)
\]
guarantees **`λ_1(L*) ≥ d_K`**. By **Banaszczyk's transference theorem**, the covering radius satisfies **`μ(L) ≤ d_K / (2 λ_1(L*)) ≤ ½ < 1`**—so every target shift sits within distance `½` of a lattice vector `ξ`! *(Verified tightly across `ℚ(√5)`, `ℚ(√2)`, `ℚ(i)`, and `ℚ(√101)` in [[C16]].)*

**Gear 2 · The `g < 1/√15` Small-Gap Budget (`Thm 16.4`, [[C11]]):**
Assuming for contradiction that **`ρQ = γ H / g^4`** (`γ ≥ 1`, `g` the certificate gap), `ATG §16.3` normalizes the tensor-power inequality per unit of `H/g²`: the selected places yield signal `γ / (3g²)`, while the covering radius (`1`) and the four archimedean/conjugate/truncation/error losses (`4`) subtract `5`:
\[
\text{Net budget} \;=\; \frac{\gamma}{3g^2} - 1 - 4 \;>\; 0 \quad\Longleftrightarrow\quad g \;<\; \sqrt{\frac{\gamma}{15}} \;\approx\; 0.2582\ (\gamma = 1).
\]
Positive net budget triggers the contradiction—proving **`ρQ < H / g^4`** in the small-gap regime `g < 1/√15`! *(Note: `3` and `4` are the normalized constants from `Thm 16.4`'s tensor-power balancing step; inspect the phase curve below.)*

**Gear 3 · Rounding Parameters, *Not* Products (`Lem 16.2`, [[C22]]):**
Suppose tensor entries are **products of `d` factors**, each rounded to `s` binary digits with exponents in `[−s, +s]`. Expanding naively drops entries into `2^{-ds} ℤ` (`b = ds`), waking up Ch. 4's impostor!
Instead, replace `2` by a formal variable `z` and keep the product **factored** as `W(z) = ∑_{e=-ds}^{ds} c_e z^e`. The truncated matrix we actually want,
\[
Z_0 \;:=\; \bigl[z^{\ge -b} W(z)\bigr]_{z=2} \;=\; \sum_{e=-b}^{ds} c_e 2^e,
\]
is a linear functional on the `(2ds + 1)`-dimensional space `span{z^{-ds}, …, z^{ds}}`. By **Lagrange interpolation** at `2ds + 1` distinct **odd** integer nodes `x_1, …, x_{2ds+1}`:
\[
Z_0 \;=\; \sum_{k=1}^{2ds+1} \lambda_k\,W(x_k)!
\]
**The punchline:**
- Each `W(x_k)` stays **factored**, preserving its low tensor price (so the sum rule only adds **`+ log₂(2ds + 1)`** instead of breaking the factorization!).
- The discarded `e < −b` tail becomes part of the tiny real error `E`!
- Picking **odd** integer nodes `x_k` keeps `x_k` invertible mod `2^q` (`v_2 = 0`), and although Lagrange denominators divide `(2ds + 1)!` (odd denominator height `Θ(ds log ds)`), their **`2`-adic** denominator exponent is only `O(ds)` and can be cleared cleanly by a single scalar independent of `H` and `q`!
:::

[[WIDGET:covering-budget]]

Test Gear 3 directly in Lab 4 (`ds = 3`, `7` nodes, exact reconstruction of `Z_0`, [[C22]]):

[[WIDGET:lab-transfer-toy]]

:::axisswap The Single-Flattening Bypass (`Thm 16.5`) & Function Fields
- **Single-flattening bypass (`ATG Thm 16.5 → Cor 16.8`):** Applies the exact same Banaszczyk + trace + Lagrange pipeline to a **single matrix flattening** using only Ch. 4's **Theorem 2.1**, skipping **Unverified Wall 2** completely!
- **Finite-prime transfer (`ATG Thm 16.7`):** Swaps archimedean smallness for `p`-adic smallness (`|c|_p ≤ p^{-Q}`, `p ≠ 2`), keeping `2` as the auxiliary trace prime.
- **Function fields `𝔽_q(t)`:** Replaces Banaszczyk lattice covering by **Riemann–Roch** on a curve (exact vector-space dimension counting!) and `2`-rounding by truncation in `t`.
:::

## Exercises

:::exercise Exercise 5.1 · Instructive: Exact Scalar Shadow on `ℚ(√2)` + Field Trace
1. Take `c = (3 − 2√2)^4 / 5 ∈ ℚ(√2)^×` ([[C15]]). Note `5` is **inert** in `ℚ(√2)` (`n_5 = 1`, `|1/5|_5 = 5`), while `3 − 2√2 = (√2 − 1)²` is a unit (`|c|_v = 1` at all other finite primes!). Verify the product formula and `ρQ = M` (with `ρ = ½`).
2. Take `ξ = 64 = 2^6`, `x = 3 + 5√2`: verify `Tr_{ℚ(√2)/ℚ}(ξ x) ∈ 2^6 ℤ`.

:::hint
`(3 − 2√2)^4 = (17 − 12√2)² = 577 − 408√2`, and `(3 − 2√2)(3 + 2√2) = 1`.
:::

:::solution
1. `|c|_1 = (577 − 408√2)/5 ≈ 0.0001733`, `|c|_2 = (577 + 408√2)/5 ≈ 230.80`, `|c|_5 = 5`. Check: `√(|c|_1 |c|_2) · |c|_5 = (1/5)·5 = 1` (log sum `= 0`!). `Q = −log₂|c|_1 ≈ 12.494`, `ρQ ≈ 6.247`, and `M = ½ log₂(230.80) + log₂(5) ≈ 3.925 + 2.322 = 6.247 = ρQ`!
2. `Tr(64(3 + 5√2)) = 128 · 3 = 384 = 6 · 64 ∈ 2^6 ℤ`!
:::
:::

:::exercise Exercise 5.2 · Break-This: When Do `2ds` Nodes Fail in Lemma 16.2?
With `d = 4, s = 5` (`ds = 20`) and target `Z_0(W) = [z^{≥−2} W(z)]_{z=2}`:
1. Compare naive expansion (`b = 20`) against `q = 15` in `q / (q + b)`.
2. For **generic** distinct nonzero nodes `x_1, …, x_{40}`, prove no linear combination `∑_{k=1}^{40} λ_k W(x_k)` recovers `Z_0(W)` for all `W ∈ span{z^{-20}, …, z^{20}}`—and as a bonus surprise, find **`2` nodes** that *accidentally* work for `ds = 1` (`Z_0 = c_0 + 2c_1`)!

:::hint
Build `P(z) = z^{-20} ∏_{k=1}^{40} (z − x_k)`. For the `ds = 1` accident, solve `Z_0((z − x_1)(z − x_2)/z) = 0`!
:::

:::solution
1. `q/(q+b) = 15/35 ≈ 0.429 < ½`—naive expansion kills the single-cut bound!
2. `P(z) = z^{-20} ∏_{k=1}^{40} (z − x_k)` lies in `span{z^{-20}, …, z^{20}}` and satisfies `P(x_k) = 0` for all `40` nodes, so `∑ λ_k P(x_k) = 0`. For *generic* nodes, `Z_0(P) ≠ 0`, making exact recovery impossible!
   *(Surprise accident when `Z_0(P) = 0`!)* For `ds = 1`, set **`x_1 = −1, x_2 = 3`**: then `¼ W(−1) + ¾ W(3) = c_0 + 2c_1 = Z_0(W)` identically (`P(z) = z − 2 − 3z^{-1}` has `Z_0(P) = 2 − 2 = 0`!). That's why `2ds + 1` guarantees recovery for **every** choice of distinct nonzero nodes!
:::
:::

:::exercise Exercise 5.3 · Creative: Derive Exact `ds = 1` Lagrange Weights by Hand!
For `ds = 1` (`W(z) = c_{-1} z^{-1} + c_0 + c_1 z`) and `Z_0 = c_0 + 2c_1`, pick nodes `x_1 = −1, x_2 = 1, x_3 = 2` and solve for `λ_1, λ_2, λ_3` such that `λ_1 W(−1) + λ_2 W(1) + λ_3 W(2) = Z_0` identically.

:::hint
Evaluate at the basis monomials `z^{-1}, 1, z` to get a `3 × 3` linear system.
:::

:::solution
Equations: `−λ_1 + λ_2 + ½ λ_3 = 0`, `λ_1 + λ_2 + λ_3 = 1`, `−λ_1 + λ_2 + 2 λ_3 = 2`.
Subtracting eq. 1 from eq. 3 gives `(3/2)λ_3 = 2` ⇒ **`λ_3 = 4/3`**, **`λ_2 = −1/2`**, **`λ_1 = 1/6`** (common denominator `6`, independent of `W`!).
Check `W(z) = 12 z^{-1} + 5 + 3z` (true `Z_0 = 11`): `(1/6)(−10) + (−1/2)(20) + (4/3)(17) = 33/3 = 11`!
:::
:::

:::limit Conceptual Limit: Contradicting `ρQ ≥ H / g^4` Needs Huge Parameters
To trigger the contradiction (proving **`ρQ < H / g^4`**), parameters must satisfy `g < 1/√15`, and the `g^{-4}` blowup plus `O(ds)` interpolation terms make effective bounds astronomical. Also, Lean's `TransferLaws` formalizes a shadow of this pipeline rather than every detail of `Lem 16.2`.
:::

:::source In `openai/math@25d68c071b48`
- **Scalar shadow:** `atg/main.tex` §1.3 ([[C15]]).
- **Lemma 16.2 (Lagrange):** `atg/main.tex` §16.1–16.3 ([[C22]]).
- **Lemma 16.3 (Banaszczyk):** `atg/main.tex` §16.2 ([[C16]] — fixed exact `∑ n_v r_v` threshold!).
- **Thm 16.4 (`g < 1/√15`), Thm 16.5 (single-cut bypass), Thm 16.7 (finite-prime):** `atg/main.tex:368-390` ([[C11]]).
- **Outside reading:** W. Banaszczyk (Math. Ann. 1993); E. Bombieri & W. Gubler, *Heights in Diophantine Geometry*.
:::
