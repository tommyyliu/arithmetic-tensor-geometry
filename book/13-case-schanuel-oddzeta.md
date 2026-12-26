# Case Study 6: Schanuel & Odd Zeta — The `[Est]` Bridge Discovery

If you read only the summaries of December 2026's transcendence announcements, it is easy to imagine that `schanuel/main.tex` and `oddzeta/main.tex` directly plug numbers into `Adelic Thm A.1` or `ATG Thm 16.4`.

**Auditing the actual LaTeX citations overturns that assumption.**
**Neither** `schanuel/main.tex` **nor** `oddzeta/main.tex` directly cites `Euclidean`, `ATG`, or `Adelic Thm A.1`! Both route **every** arithmetic and tensor bound through a **separate bridge paper** titled *Monodromy and algebraic relations among periods* (cited as **`[Est]`** in Schanuel and **`[Estimates]`** in Odd Zeta).

Think of this final case study as an **architectural X-ray**: it separates what is *actually* inside those two manuscripts (filtrations, contact codimensions, motivic realizations, Galois density) from what sits behind the `[Est]` / `[Estimates]` bridge.

## Part A: Schanuel's Conjecture (`schanuel/main.tex`, Dec 11)

| Axis | Answer for Schanuel |
| --- | --- |
| **Bridge dependency** | Calls **`[Est, Cor 7.2]`** (*Fixed line test*) and **`[Est, Prop 7.1]`** (`Thm 5.5 + 5.2`). **No direct citation** of `ATG` or `Adelic`. |
| **Lean status** | `Schanuel Proof.lean` exists (partial — delegates core bounds to `TransferLaws` / `RobustPrice`). |
| **Core tension inside paper** | Pits a **uniform contact codimension lower bound** (`Lem 5.1–5.2`, `§7`) against **`[Est, Prop 7.1]`'s upper bound**. |

:::principle Constant Endpoints vs. Moving Endpoints in `schanuel`
`schanuel/main.tex` splits cleanly into two geometric regimes:

1. **Constant algebraic endpoints:** When the period endpoints are fixed algebraic numbers, the proof invokes **`[Est, Cor 7.2]`** (the *Fixed line test*) directly—no new filtration surgery required.
2. **Moving endpoints (`y_1` transcendental):** Build an algebraic ambient filtration on \(U = A_d \oplus A_d^{\mathcal{T}}\) of total dimension \(n = Ld\), **swap `ρ(c)^{-1} F → ρ(σ)^{-1} F` before intersecting**, and compare two opposing bounds on the contact order `h(F'_p) / q`:
   - **Lower bound (inside `schanuel/main.tex:1736–1739`):**
     \[
     \frac{h(F'_p)}{q} \;\ge\; n - \frac{C_1 \sum_{j=1}^n j^{h-1}}{\binom{d+h}{h}} \;\ge\; Ld - C_1\,h!\,L^h.
     \]
     Why? Because \(\sum_{j=1}^n j^{h-1} \le n^h = L^h d^h\) and \(\binom{d+h}{h} \ge d^h / h!\), so their quotient is at most `h! L^h` (verified numerically in [[C27]]: at `L = 3, d = 10, h = 3`, `∑ j² / C(13, 3) = 9455 / 286 ≈ 33.059 ≤ 6·27 = 162`).
   - **Upper bound (imported from `[Est, Prop 7.1]` as `Prop 6.1`):**
     \[
     \frac{h(F'_p)}{q} \;\le\; \frac{3 - \eta_0}{\eta_0}\,d.
     \]
   Notice the **scaling separation in `d`!** Both sides scale **linearly in `d`** (`Ld` vs. `((3−η₀)/η₀)·d`), while the contact loss `C_1 h! L^h` is **independent of `d`**! Picking `L > (3−η₀)/η₀` first and then sending `d → ∞` forces a clean contradiction!
:::

## Part B: Algebraic Independence of `π` and Odd Zeta Values (`oddzeta/main.tex`, Dec 11)

| Axis | Answer for Odd Zeta |
| --- | --- |
| **Bridge dependency** | **Zero** jet-order computation inside the paper—all tensor/adelic machinery is black-boxed inside **`[Estimates, Thm 7.3]`** (*orbit bound*). |
| **Geometric realization** | Smooth affine model of \(V_N = W_{2N}\mathcal{O}(\Pi(-1_1, +1_0)) \oplus \mathbb{Q}(1)\) via Beilinson relative cohomology + suspension **`u_i v_i = f_i`**. |
| **Arithmetic engine** | `2`-adic Galois density `D = H_{N, ℚ₂}` via **Rost–Voevodsky**, **Bloch–Lichtenbaum**, and finite generation of `H¹_mot(ℚ(i), ℤ(n))` (`n ≥ 2`). |
| **Dimension output** | **Zagier / Hoffman basis** of multiple zeta values: `d_w = [t^w] 1/(1 − t² − t³)` (checked in [[C27]]!). |

:::toy Anchor: Counting Odd Zeta Monomials with `1 / (1 − t² − t³)` (`oddzeta/main.tex:92`)
Hoffman conjectured (and Brown proved for *motivic* MZVs in 2012) that multiple zeta values indexed by words in `{2, 3}` form a basis in weight `w`. How many such words exist?
Since every word ends in `2` or `3`, the dimension satisfies the **Padovan recurrence** \(d_w = d_{w-2} + d_{w-3}\) with `d_0 = 1, d_1 = 0, d_2 = 1`:
\[
\sum_{w \ge 0} d_w t^w \;=\; \frac{1}{1 - t^2 - t^3}
\;=\; 1 + t^2 + t^3 + t^4 + 2t^5 + 2t^6 + 3t^7 + 4t^8 + 5t^9 + 7t^{10} + 9t^{11} + 12t^{12} + \cdots
\]
(Verified in [[C27]]!)
Notice why `oddzeta/main.tex` does **not** touch tensors directly: once **`[Estimates, Thm 7.3]`** handles the transcendence orbit bound from the algebraic period realization, the *entire* job of `oddzeta/main.tex` is pure motivic algebraic geometry—building a **smooth affine realization** (using suspension equations `u_i v_i = f_i` so singular divisors become smooth hypersurfaces) and proving maximal `2`-adic Galois image via Rost–Voevodsky + Bloch–Lichtenbaum!
:::

:::axisswap Comparing the Three Architectures of Part II
Stepping back across all six case studies reveals **three completely distinct ways** proofs attach to Part I:

1. **Direct single-prime transfer (`ATG Thm 1.1`):** *Slice rank* (CS 1, no transfer needed) and *Leopoldt* (CS 3, bent path + Strassen slope split + `Lem 16.2/16.3`).
2. **Direct adelic local-to-global (`Adelic Thm A.1`):** *abc `Thm D`* (CS 4, placewise choice `prices:menu` across primes) and *ERH* (CS 5, Tychonoff upgrade `Thm 4.2` + masking digit + `P_k(X)`).
3. **Indirect via bridge preprint (`[Est]` / `[Estimates]` / `EffectiveVojta`):** *abc `Thm A`*, *Schanuel* (CS 6A), and *Odd Zeta* (CS 6B). **Always audit the bridge**, because neither Schanuel nor Odd Zeta is self-contained on top of `Euclidean` / `ATG` / `Adelic`!
:::

:::exercise Break-This: When Does Schanuel's Contact Inequality Actually Bite?
In Schanuel's bound `h(F'_p)/q ≥ Ld − C_1 h! L^h` vs. `h(F'_p)/q ≤ ((3 − η₀)/η₀) d`:
1. Suppose `η₀ = 1/2`, so `(3 − η₀)/η₀ = 5`. Pick `L = 6`, `C_1 = 1`, `h = 2`. What is the **smallest** integer `d` where the lower bound `6d − 72` strictly beats the upper bound `5d`?
2. What breaks if you try to pick `L = 4` instead of `L = 6`?
3. Explain why the algebraic inequality `∑_{j=1}^{Ld} j^{h-1} / C(d+h, h) ≤ h! L^h` holds even when `d = 1`!

:::hint
For part 1, solve `6d − 72 > 5d`. For part 3, remember `∑_{j=1}^n j^{h-1} ≤ n · n^{h-1} = n^h` and `C(d+h, h) = (d+h)(d+h−1)⋯(d+1) / h! > d^h / h!`.
:::

:::solution
1. `6d − 72 > 5d` simplifies to **`d > 72`**, so **`d = 73`** is the first integer giving a strict contradiction (`366 > 365`)! Notice the exact order of quantifiers: **fix `h`, `C_1`, `L` first, then scale `d` linearly past `C_1 h! L^h / (L − (3−η₀)/η₀)`**.
2. With `L = 4 < 5`, the lower bound slope `4d` is strictly *smaller* than the upper bound slope `5d`! Increasing `d` makes the gap *worse*, never producing a contradiction.
3. For every `d ≥ 1` and `h ≥ 1`: every term `j^{h-1} ≤ n^{h-1}`, so the sum is at most `n^h = L^h d^h`; meanwhile each of the `h` numerator factors `(d + i)` in `C(d+h, h)` is strictly greater than `d`, so `C(d+h, h) > d^h / h!`. Dividing gives `< h! L^h` unconditionally! (Verified across `(L, d, h)` triples in [[C27]].)
:::
:::

:::limit Conceptual Limit & Epistemic Bottom Line
- **Derived & Checked ([[C27]]):** Padovan/Zagier dimension sequence `d_0..d_12 = [1,0,1,1,1,2,2,3,4,5,7,9,12]` from `1/(1−t²−t³)` and Schanuel's discrete contact loss inequality `∑ j^{h-1} / C(d+h,h) ≤ h! L^h`.
- **Delegated / Outside This Snapshot:** Both **`[Est]` / `[Estimates]`** (*Monodromy and algebraic relations among periods*) and **`EffectiveVojta`** (used for *abc* `Thm A`) are **external dependencies** not included in the audited core four preprints! Furthermore, Odd Zeta's motivic realization + `2`-adic Galois density (via Rost–Voevodsky & Bloch–Lichtenbaum) and Schanuel's moving-endpoint intersection swap are **Reported** only, not independently re-proved here.
:::

:::source In `openai/math@25d68c071b48`
- **Schanuel primary file:** `schanuel/main.tex` (Dec 11, 2026); contact bound at lines `1736–1739` (`Lem 5.1–5.2`, `§7`). Checked in [[C27]].
- **Odd Zeta primary file:** `oddzeta/main.tex` (Dec 11, 2026); Zagier/Hoffman series at line `92`. Checked in [[C27]].
- **Bridge citation:** Both cite *Monodromy and algebraic relations among periods* (`[Est]` / `[Estimates]`) rather than `Euclidean`, `ATG`, or `Adelic` directly.
- **Outside reading:** F. Brown, *Mixed Tate motives over ℤ* (Annals of Math. 2012, motivic Hoffman basis); J. Burgos Gil & J. Fresán, *Multiple Zeta Values: From Numbers to Motives* (accessible textbook bridge).
:::
