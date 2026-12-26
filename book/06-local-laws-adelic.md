# Chapter 6: Local Laws & the Adelic Product Formula

Chapters 1–5 worked one prime at a time: pick a congruence modulus `2^q`, cap denominators `b`, pay a Banaszczyk tax, and export a bound at one place. That works brilliantly when one prime carries the whole contradiction (Leopoldt, Case Study 3)—and runs out of steam when an obstruction spreads across **arbitrarily many primes at once** (*abc* and ERH, Case Studies 4–5).

The December 2026 **Adelic** and **Simultaneous** papers make a conceptual leap: **replace separate prime perturbations with random local prices \(P_v\) at every place \(v\) of a number field \(K\) simultaneously!**

And notice the unit change right at the door: `Adelic`, `Simultaneous`, and *abc* switch from `log₂` (**bits**) to **`ln` (nats)**.

:::toy Anchor: One Diagonal Matrix & One Missing `λ/2` (`Simultaneous §1`)
Look at a `q × q` nonsingular integer matrix \(T\) with Smith diagonal factors \(d_1, \dots, d_q \in \mathbb{Z}_{>0}\) (for instance \(T = \operatorname{diag}(1, p^m)\), so `q = 2`).
At each prime `p` and scale parameter `λ > 0`, define the **`p`-adic depth loss**:
\[
\operatorname{loss}_p(T; \lambda) \;:=\; \ln\!\left(\frac{q}{\sum_{j=1}^q |d_j|_p^\lambda}\right).
\]
Check `T = diag(1, p^m)`: as `λ → 0`, every `|d_j|_p^λ → 1` so `loss_p → 0`; as `λ → ∞`, `|p^m|_p^λ → 0` so `loss_p → ln(q / rank_p(T)) = ln(2/1) = ln 2`.

Now sum over **all primes** `p`! Using three elementary steps:
1. **Product formula** on each Smith factor: `∏_p |d_j|_p^{-1} = d_j` (so `∑_p ln |d_j|_p = −ln d_j`).
2. **AM–GM** on the `q` terms `|d_j|_p^λ`: `(1/q) ∑ |d_j|_p^λ ≥ (∏ |d_j|_p)^{λ/q}`, turning `loss_p ≤ (λ/q) ∑ (−ln |d_j|_p)`.
3. **Hadamard + AM–GM** on the `q` squared row norms of `T`: `∏ d_j² = det(T)² ≤ ∏ ‖row_i‖₂² ≤ (‖T‖_F² / q)^q`.

Combining 1–3 gives the sharp **matrix adelic bound** (checked in [[C9]]!):
\[
\sum_p \ln\!\left(\frac{q}{\sum_{j=1}^q |d_j|_p^\lambda}\right)
\;\le\; \frac{\lambda}{2}\ln\!\left(\frac{\|T\|_F^2}{q}\right)
\;\le\; \lambda \ln \|T\|_F.
\]
**Stare at `1/√q` inside the middle term!** On `T = I_q`, `‖I_q‖_F = √q`: the middle bound hits **`(λ/2) ln(q/q) = 0` (exact!)**, whereas the naive right-hand bound gives `(λ/2) ln q > 0`! (That sharpening is a classical **Bost–Chen** Arakelov slope inequality—dropped on p. 80 of `perelmanai/atg`!)

Drag the widget below (and toggle **Nats ↔ Bits**) to inspect `diag(1, p^m)` and scrambled unimodular matrices.
:::

[[WIDGET:padic-depth]]

:::principle Bridging `loss_p` to Random Local Prices `P_v(T)` (`Adelic Thm A.1`)
How does that matrix inequality turn into a **tensor** theorem over a totally imaginary number field `K`?

Look at the algebraic rearrangement of `loss_p`:
\[
\underbrace{\sum_p \bigl(\ln q - \ln\!\textstyle\sum |d_j|_p^\lambda\bigr)}_{\text{finite-place deficit}}
\;\le\; \underbrace{\frac{\lambda}{2}\ln\!\frac{\|T\|_F^2}{q}}_{\text{archimedean cost}}.
\]
Think of **`ln q`** as the **global geometric price `H(T)`**, **`ln(∑ |d_j|_p^λ)`** as the **finite local price `P_p(T)`** (integral entries keep `P_p ≤ H`), and **`(λ/2) ln ‖T‖_F²`** as the **archimedean price `P_∞(T)`** (large real entries push `P_∞ ≥ H`)!

For an arbitrary **`S`-party tensor** `T` over `K`, **Adelic Theorem A.1** constructs a **probability distribution** over local prices `P_v` at each place `v` (using random parity-check averaging in `Adelic §§A7–A8` — check [[C18]], where `k` independent binary parity checks cut survival probability by exactly `2^{-k}`!) obeying:
\[
\sum_v n_v\,\bigl(\mathbb{E}[P_v(T)] - H(T)\bigr) \;\ge\; 0.
\]
Two details explain almost everything you will see in Part II:
1. **Why random (`𝔼[P_v]`)?** Compactness extracts a *joint probability law* over local functionals whose *expectation* beats `H(T)` after averaging over random coset/parity projections.
2. **Why `soft_{W(S) + λ/2}` appears *only* at infinity (`v | ∞`):**
   Test on the diagonal tensor **`Δ_S(q)`** (all `q` nonzero entries equal `1`):
   - At every finite prime `v`, `|1|_v = 1` → local norm is `1` (`ln 1 = 0`), so the direct-sum rule uses plain **`soft_{W(S)}`**.
   - At infinity, the Frobenius norm is **`F_∞(Δ_S(q)) = √q`** (NOT `q`!), so scaling by `λ` shifts the archimedean threshold by **`λ ln √q = (λ/2) ln q`** ([[C18]]!).
   Thus at `Δ_S(q)`, `𝔼[P_∞]` equals `H + (λ/2) ln q − λ ln √q = H`, hitting **exact equality `0 = 0`**! Drop `λ/2`, and the inequality turns into `−(λ/2) ln q ≥ 0` (**false** — [[C28]]!).
:::

:::axisswap Single Number Field (`Adelic Thm A.1`) vs. All of `ℚ̄` (`Simultaneous Thm 1.3`)

| Feature | **Adelic `Thm A.1` (Dec 11)** | **Simultaneous `Thm 1.3` (Dec 14)** |
| --- | --- | --- |
| **Base field** | Fixed totally imaginary number field `K` | Algebraic closure `ℚ̄` (all `K` at once) |
| **Scope of tensors** | Fixed finite list / tensor over `K` | **All** integral tensors simultaneously |
| **Scale parameter `λ`** | Fixed `λ > 0` | **All** `λ > 0` simultaneously |
| **Archimedean shift** | Explicitly keeps `+(λ/2)` at `v | ∞` | Stated for **finite places only** (no `λ/2` term) |
| **Used directly by** | *abc* (`prices:input`) and ERH (`[ACH] Thm A.1`) | Standalone generalization (dated 3 days later!) |

Because `Simultaneous` is dated **Dec 14, 2026**—three days *after* *abc* and ERH (Dec 11)—neither cites it! Instead, ERH rolls its own Tychonoff compactness upgrade directly from `Adelic Thm A.1(1)–(3)` in **ERH Thm 4.2**.
:::

## Exercises

:::exercise Exercise 6.1 · Instructive: Verify the Matrix Adelic Bound on `diag(1, 2^5)` at `λ = 1` and `λ = 4`
Take `T = diag(1, 32)` (`p = 2, m = 5, q = 2`).
1. Compute `‖T‖_F²`, the **sharper** middle bound `(λ/2) ln(‖T‖_F² / 2)`, and the **naive** bound `λ ln ‖T‖_F` at `λ = 1` and `λ = 4`.
2. Compute the exact `2`-adic loss `ln(2 / (1 + 32^{-λ}))` at `λ = 1` and `λ = 4`, and verify `loss ≤ sharper < naive` in both cases (compare [[C9]]!).
3. What does `loss_2(T; λ)` converge to as `λ → ∞`?

:::hint
`‖T‖_F² = 1² + 32² = 1025`. And remember `ln 2 ≈ 0.6931`.
:::

:::solution
1. `‖T‖_F² = 1025`, `‖T‖_F² / 2 = 512.5`.
   - At `λ = 1`: sharper `= ½ ln(512.5) ≈ 3.1197` nats; naive `= ½ ln(1025) ≈ 3.4662` nats (`gap = ½ ln 2 ≈ 0.3466`).
   - At `λ = 4`: sharper `= 2 ln(512.5) ≈ 12.4786` nats; naive `= 2 ln(1025) ≈ 13.8649` nats (`gap = 2 ln 2 ≈ 1.3863`).
2. - At `λ = 1`: `loss_2 = ln(2 / (1 + 1/32)) = ln(64/33) ≈ 0.6624 ≤ 3.1197 < 3.4662` ✓.
   - At `λ = 4`: `loss_2 = ln(2 / (1 + 2^{-20})) ≈ 0.6931 ≤ 12.4786 < 13.8649` ✓.
3. As `λ → ∞`, `loss_2 → ln(2 / 1) = ln 2 ≈ 0.6931` nats = `1` bit (`log₂(rank / rank mod 2)`)!
:::
:::

:::exercise Exercise 6.2 · Break-This: Watch `Adelic Thm A.1` Fail Without `+λ/2`
Evaluate the local-to-global inequality on `T = Δ_S(8)` (`q = 8`), `λ = 2`, over `K = ℚ(i)` (total archimedean weight `1`):
1. With the `+λ/2` shift present, compute `𝔼[P_∞(Δ_S(8))] − H` when `F_∞(Δ_S(8)) = √8`.
2. Without `+λ/2`, show the exact negative violation in nats (matching [[C28]]).

:::hint
Since `Δ_S(8)` has `8` entries equal to `1`, all finite places give `0` excess, and `P_∞ = (W(S) + λ/2) ln 8 − λ ln √8` (shifted by `−H = −W(S) ln 8`).
:::

:::solution
1. With `+λ/2`: `(λ/2) ln 8 − λ ln √8 = ln 8 − 2·(½ ln 8) = 0` nats—exact balance!
2. Without `+λ/2`: `0 − 2 ln √8 = −ln 8 ≈ −2.0794` nats `< 0`, directly contradicting `∑ n_v (𝔼[P_v] − H) ≥ 0`!
:::
:::

:::exercise Exercise 6.3 · Creative: Design a `2 × 2` Integer Matrix That Gets Closer to Saturating the Sharper Bound!
On `T = diag(1, 32)` at `λ = 1`, we saw `loss = 0.6624` vs. `sharper = 3.1197` (huge slack because `32` sits only on one diagonal entry while `p` only gives `ln 2` max!).
How can you make **a `2 × 2` integer matrix** hit **`loss = sharper` identically** (zero slack!)? What about **`loss` close to `ln q` across *all* primes**?

:::hint
Try a scalar multiple `T = k · I_q` (every Smith factor equals `k`!)!
:::

:::solution
Take **`T = k · I_q`** for any positive integer `k`!
- **Exact `loss_p`:** Every Smith factor is `k`, so `∑ |d_j|_p^λ = q |k|_p^λ`, giving `loss_p = −λ ln |k|_p`. Summing over all primes `p` gives **`λ ln k`**!
- **Exact sharper bound:** `‖k I_q‖_F² = q k²`, so `(λ/2) ln((q k²)/q) = (λ/2) ln(k²) =` **`λ ln k`**!
**Zero slack at every `k ≥ 1`, every `q ≥ 1`, and every `λ > 0`!** Meanwhile, the naive bound `λ ln(√q · k)` overshoots by `(λ/2) ln q` for *every* `k`—proving the `1/√q` sharpening is **100% optimal**.
:::
:::

:::limit Conceptual Limit: Unverified Walls 3 & 4
Everything on `diag(1, p^m)` ([[C9]]), parity-check norm decay ([[C18]]), and `λ/2` sharpness ([[C28]]) is elementary and checked. Beyond them sit **Unverified Wall 3** (`Adelic §§A7–A8` joint-law compactness + Hodge comparison, unformalized per `lean/docs/382.md:24`) and **Unverified Wall 4** (`Simultaneous §2` Prokhorov compactness closing uncountably many real scales `λ > 0` over `ℚ̄`).
:::

:::source In `openai/math@25d68c071b48`
- **Matrix adelic depth bound:** `simultaneous/main.tex:96-103, 257-278` (§1, `ln` nats). Checked in [[C9]].
- **Adelic comparison over `K` (`+λ/2`):** `adelic/main.tex:453-461, 1683-1838` (**Theorem A.1**, **Lemma A.11**, `ln` nats). Checked in [[C18]].
- **Simultaneous comparison over `ℚ̄`:** `simultaneous/main.tex` (**Theorem 1.3**, finite places only, `ln` nats).
- **Outside reading:** J.-B. Bost & H. Chen, *Concerning the semistability of tensor products in Arakelov geometry* (2013).
:::
