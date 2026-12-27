# Case Study 6: Schanuel & Odd Zeta — The `[Est]` Bridge Discovery

If you read only the summaries of December 2026's transcendence announcements, it is natural to assume `schanuel/main.tex` and `oddzeta/main.tex` plug directly into `Adelic Thm A.1` or `ATG Thm 16.4`.

**Auditing the actual LaTeX citations overturns that assumption.**
**Neither** `schanuel/main.tex` **nor** `oddzeta/main.tex` directly cites `Euclidean`, `ATG`, or `Adelic Thm A.1`! Both route **every** arithmetic and tensor bound through a **separate bridge paper** titled *Monodromy and algebraic relations among periods* (cited as **`[Est]`** in Schanuel and **`[Estimates]`** in Odd Zeta).

Think of this final case study as an **architectural X-ray**, separating the geometry inside those manuscripts from what sits behind `[Est]` / `[Estimates]`.

## Part A: Schanuel's Conjecture (`schanuel/main.tex`, Dec 11)

:::principle Problem & Symbol Decoder (`schanuel/main.tex:155–161, 953–966, 1730–1750`)
- **Statement of Schanuel's conjecture:** For any `z_1, …, z_m ∈ ℂ`,
  \[
  \operatorname{trdeg}_{\mathbb{Q}} \mathbb{Q}(z_1, \dots, z_m, e^{z_1}, \dots, e^{z_m}) \;\ge\; \operatorname{rk}_{\mathbb{Q}}(z_1, \dots, z_m).
  \]
  (Example: if `z_1, …, z_m` are `ℚ`-linearly independent, at least `m` of the `2m` numbers `z_i, e^{z_i}` are algebraically independent—implying Lindemann–Weierstrass and algebraic independence of `e` and `π` via `z = (1, iπ)`!)
- **Inside the paper (plain-English gloss, graded *Reported*):**
  - `A_d`: polynomials of total degree `≤ d` over `ℚ` carrying a group action (`ρ(g)p(u) = p(g^{-1}u)`), paired with its twist `A_d^{𝒯}` to form the ambient space `U = A_d ⊕ A_d^{𝒯}` (with total dimension `n = Ld`, where `L` absorbs multiplicity/rank relative to the degree parameter `d`).
  - `y_1`: a local polydisk coordinate along a moving-endpoint family (when `y_1` is constant/algebraic, the fixed-line test applies immediately).
  - `h(F'_p) / q`: normalized **contact order** of a filtration element `F'_p` at precision `q` (vanishing order along a period leaf divided by `q`).
  - `η_0 ∈ (0, 1)` (from `[Est, Prop 7.1]`), `h = dim H` (`1 ≤ h ≤ s + 1`, subgroup/jet dimension), and `C_1 ≥ 0` (structural constant): **all independent of `d` and `L`!**
  - **Bridge calls:** **`[Est, Cor 7.2]`** (*Fixed line test*) and **`[Est, Prop 7.1]`** (`Thm 5.5 + 5.2`). **Lean:** `Schanuel Proof.lean` exists (partial — delegates core bounds to `TransferLaws` / `RobustPrice`).
:::

### Constant Endpoints vs. Moving Endpoints

1. **Constant algebraic endpoints:** Invoke **`[Est, Cor 7.2]`** (*Fixed line test*) directly—no filtration swap needed.
2. **Moving endpoints (`y_1` transcendental):** Build an ambient filtration on `U = A_d ⊕ A_d^{𝒯}` (`dim = n = Ld`), **swap monodromy actions `ρ(c)^{-1} F → ρ(σ)^{-1} F` before intersecting** (moving the filtration from a generic loop `c` to a comparison path `σ`), and pit two opposing bounds on `h(F'_p) / q` against each other:
   - **Lower bound (inside `schanuel/main.tex:1736–1739`, checked in [[C27]]):**
     \[
     \frac{h(F'_p)}{q} \;\ge\; n - \frac{C_1 \sum_{j=1}^n j^{h-1}}{\binom{d+h}{h}} \;\ge\; Ld - C_1\,h!\,L^h.
     \]
     Because `∑_{j=1}^n j^{h-1} ≤ n^h = L^h d^h` and `C(d+h, h) ≥ d^h / h!`, their ratio is bounded by **`h! L^h`**, completely **independent of `d`**! (At `L=3, d=10, h=3`: `9455/286 ≈ 33.059 ≤ 162`.)
   - **Upper bound (imported from `[Est, Prop 7.1]` as `Prop 6.1`):**
     \[
     \frac{h(F'_p)}{q} \;\le\; \frac{3 - \eta_0}{\eta_0}\,d.
     \]
   **Scaling separation (and why you can't just send `L → ∞` at fixed `d`!):** Fix `L > (3 − η_0) / η_0` **first**, *then* send `d → ∞`: the linear term `Ld` beats `((3−η_0)/η_0) d` while the constant loss `C_1 h! L^h` falls behind! (If instead you held `d` fixed and increased `L`, for `C_1 > 0` and `h ≥ 2` the penalty `−C_1 h! L^h` would overpower `+Ld` and destroy the bound!)

## Part B: Algebraic Independence of `π` and Odd Zeta Values (`oddzeta/main.tex`, Dec 11)

:::principle Problem & Symbol Decoder (`oddzeta/main.tex:90–93, 141–151, 339–340, 435`)
- **Headline claim (graded *Reported* / bridged via `[Estimates]`):** The numbers **`π, ζ(3), ζ(5), ζ(7), …`** are algebraically independent over `ℚ`, and the **Hoffman words** in `{2, 3}` form a `ℚ`-basis for multiple zeta values (MZVs) in each weight `w`—confirming Zagier's dimension conjecture **`d_w = [t^w] 1 / (1 − t² − t³)`**!
- **Plain-English gloss of the motivic pieces:**
  - `V_N = M_N ⊕ ℚ(1)` (`l.435`): a **mixed Tate motive** built via Beilinson relative cohomology whose period matrix encodes odd zeta values up to weight `2N` together with the homological Tate line **`ℚ(1) = H_1(𝔾_m)`**, whose Betti loop paired with `dz/z` produces the entry **`2πi`** (`l.339–340`).
  - **Suspension `u_i v_i = f_i`:** An affine hypersurface trick turning divisor loci `f_i = 0` into smooth quadric-like fibrations (where `df_i ≠ 0` along the locus keeps the equation smooth so periods remain computable via algebraic differential forms).
  - **`2`-adic Galois density `D = H_{N, ℚ₂}`:** Shows the motivic Galois group acts *as large as possible* on the `2`-adic realization, using **Rost–Voevodsky**, **Bloch–Lichtenbaum**, and finite generation of motivic cohomology `H¹_mot(ℚ(i), ℤ(n))` (`n ≥ 2`).
  - **Bridge dependency:** **Zero** jet-order computation inside `oddzeta/main.tex`—all tensor/adelic bounds are black-boxed inside **`[Estimates, Thm 7.3]`** (*orbit bound*).
:::

:::toy Anchor: Counting MZV Dimensions / Hoffman `{2, 3}` Words (`oddzeta/main.tex:92`)
Every Hoffman word in the **noncommutative** alphabet `{2, 3}` of weight `w` ends in either `2` (leaving weight `w − 2`) or `3` (leaving weight `w − 3`). Thus `d_w = d_{w-2} + d_{w-3}` (the **Padovan sequence**):
\[
\sum_{w \ge 0} d_w t^w \;=\; \frac{1}{1 - t^2 - t^3}
\;=\; 1 + t^2 + t^3 + t^4 + 2t^5 + 2t^6 + 3t^7 + 4t^8 + 5t^9 + 7t^{10} + 9t^{11} + 12t^{12} + \cdots
\]
*(Why does this match `ℚ[f_2] ⊗ ℚ⟨f_3, f_5, …⟩`? Commutative powers of `f_2` (`π²`) contribute `1/(1−t²)`, while noncommutative **words** in odd letters `f_3, f_5, f_7, …` contribute `1/(1 − t³ − t⁵ − …)`—and their product simplifies algebraically to `1/(1 − t² − t³)`! Verified in [[C27]]!)*
:::

:::axisswap Comparing the Four Architectures of Part II
1. **Pure algebraic / no transfer:** *Slice rank* (CS 1, `ATG Thm 8.1`) and *MM `9/4`* (CS 2, CAT(0) tripod).
2. **Direct single-prime transfer (`ATG Thm 1.1`):** *Leopoldt* (CS 3, bent path + Strassen split + `Lem 16.2/16.3`).
3. **Direct adelic (`Adelic Thm A.1`):** *abc `Thm D`* (CS 4, placewise choice `prices:menu`) and *ERH* (CS 5, Tychonoff `Thm 4.2` + masking + `P_k(X)`).
4. **Indirect via bridge preprint (`[Est]` / `[Estimates]` / `EffectiveVojta`):** *abc `Thm A`*, *Schanuel* (CS 6A), and *Odd Zeta* (CS 6B). Always audit the bridge!
:::

## Exercises

:::exercise Exercise 6.1 (CS 6) · Instructive: Compute `d_w` Through `w = 10` & List the Weight-`8` Hoffman Basis!
1. Using `d_w = d_{w-2} + d_{w-3}` with `d_0 = 1, d_1 = 0, d_2 = 1`, verify `d_5 = 2, d_6 = 2, d_7 = 3, d_8 = 4, d_9 = 5, d_{10} = 7`.
2. Explicitly write out all **`d_8 = 4`** Hoffman words in `{2, 3}` summing to weight `8`!

:::hint
To sum to `8` using `2`s and `3`s, you can use either `four 2s` or `two 3s + one 2`!
:::

:::solution
1. `d_3 = d_1+d_0 = 1`, `d_4 = d_2+d_1 = 1`, `d_5 = 1+1 = 2`, `d_6 = 1+1 = 2`, `d_7 = 2+1 = 3`, `d_8 = 2+2 = 4`, `d_9 = 3+2 = 5`, `d_{10} = 4+3 = 7` (matches [[C27]]!).
2. The `4` words are: **`(2, 2, 2, 2)`**, **`(2, 3, 3)`**, **`(3, 2, 3)`**, and **`(3, 3, 2)`**! (In weight `8`, the **4-dimensional** space of classical MZVs is spanned by `ζ(2)⁴` (a rational multiple of `π⁸`), `ζ(3)² ζ(2)`, **`ζ(3) ζ(5)`**, and `ζ(3, 5)`—just `4` independent periods instead of the `2^{8-2} = 64` naive convergent compositions of `8` starting with `≥ 2`!)
:::
:::

:::exercise Exercise 6.2 (CS 6) · Break-This: Optimize `L` to Minimize Schanuel's Threshold `d`!
Compare `Ld − C_1 h! L^h` against `S d` where `S = (3 − η_0)/η_0 = 5` (`η_0 = 1/2`), `C_1 = 1`, `h = 2` (so `d > 2L²/(L − 5)` for `L > 5`):
1. Compute the threshold `d` at `L = 6` — and verify what breaks if you pick `L = 4 < 5`.
2. **Minimize `2L² / (L − 5)` over integers `L > 5`** (or prove calculus optimum **`L* = hS / (h − 1)`** for general `h ≥ 2`!). How much smaller is the optimal threshold `d` than at `L = 6`?

:::hint
Differentiate `L^h / (L − S)` with respect to `L` and set the numerator to `0`!
:::

:::solution
1. At `L = 6`: `d > 2(36)/(6 − 5) = 72`, so **`d = 73`** is the first contradiction (`366 > 365`). At `L = 4 < 5`, the lower-bound slope is smaller than the upper-bound slope, so sending `d → ∞` makes the inequality strictly *easier* to satisfy and never yields a contradiction!
2. Setting `d/dL [L^h / (L − S)] = 0` gives `h(L − S) = L`, hence **`L* = hS / (h − 1)`**! For `h = 2, S = 5`: **`L* = 10`** uniquely minimizes the continuous bound, dropping it from `d > 72` down to **`d > 2(100)/5 = 40`** (so **`d = 41`** works; note integer neighbors `L = 9 → 40.5` and `L = 11 → 40.33` also hit `d = 41`!) — while pushing `L` higher (e.g. `L = 12 → 41.14`) raises it again because `−C_1 h! L^h` grows quadratically!
:::
:::

:::exercise Exercise 6.3 (CS 6) · Creative: What Does Schanuel Predict About `e`, `π`, and `e^π`?
Apply Schanuel's conjecture `trdeg_ℚ ℚ(z_1, …, z_m, e^{z_1}, …, e^{z_m}) ≥ rk_ℚ(z_1, …, z_m)` to **`z = (1, iπ)`**, and then to **`z = (1, iπ, π)`**.
1. What does `z = (1, iπ)` immediately imply about `e` and `π`?
2. What stronger independence statement follows from `z = (1, iπ, π)`—and what is already known classically (Nesterenko 1996)?

:::hint
Check whether `1` and `iπ` are `ℚ`-linearly independent! Then check `1, iπ, π` (note `e^1 = e`, `e^{iπ} = −1`, `e^π = e^π`).
:::

:::solution
1. Since `1` is real and `iπ` is purely imaginary (nonzero), `rk_ℚ(1, iπ) = 2`. Schanuel gives `trdeg_ℚ ℚ(1, iπ, e, −1) = trdeg_ℚ ℚ(iπ, e) ≥ 2`. Since `i` is algebraic over `ℚ`, adjoining `i` does not change transcendence degree: `trdeg_ℚ ℚ(e, π) = trdeg_ℚ ℚ(i, e, π) = trdeg_ℚ ℚ(i, iπ, e) = trdeg_ℚ ℚ(iπ, e) ≥ 2`—so **`e` and `π` are algebraically independent over `ℚ`**!
2. For `z = (1, iπ, π)`: `1, iπ, π` are `ℚ`-linearly independent (`1` and `π` are real with `π` irrational; `iπ` is imaginary), so `rk_ℚ = 3`. Here `i = (iπ)/π` already lies in the generated field, giving `trdeg_ℚ ℚ(1, iπ, π, e, −1, e^π) = trdeg_ℚ ℚ(i, e, π, e^π) = trdeg_ℚ ℚ(e, π, e^π) ≥ 3`—so **`e`, `π`, and `e^π` are algebraically independent over `ℚ`**! (Classically, **Nesterenko (1996)** already proved that `π, e^π`, and `Γ(1/4)` are algebraically independent over `ℚ`—it is bringing **`e`** into that triple that remains wide open!)
:::
:::

:::limit Conceptual Limit & Epistemic Bottom Line
- **Derived & Checked ([[C27]]):** Padovan/Zagier dimension sequence `d_0..d_12` from `1/(1−t²−t³)` and Schanuel's discrete contact loss bound `∑ j^{h-1}/C(d+h,h) ≤ h! L^h`.
- **Delegated / Outside This Snapshot:** Both **`[Est]` / `[Estimates]`** (*Monodromy and algebraic relations among periods*) and **`EffectiveVojta`** (*abc* `Thm A`) lie outside the four audited core preprints. Odd Zeta's motivic realization + `2`-adic Galois density and Schanuel's moving-endpoint intersection swap are strictly **Reported**.
:::

:::source In `openai/math@25d68c071b48`
- **Schanuel primary file:** `schanuel/main.tex` (Dec 11, 2026): Thm 1 (`l.155–161`), `A_d` (`l.953–966`), contact bound (`l.1736–1739`). Checked in [[C27]].
- **Odd Zeta primary file:** `oddzeta/main.tex` (Dec 11, 2026): `1/(1−t²−t³)` (`l.92`), Hoffman basis (`l.141–151`), `ℚ(1)` (`l.339–340`), `V_N` (`l.435`). Checked in [[C27]].
- **Bridge citation:** Both cite *Monodromy and algebraic relations among periods* (`[Est]` / `[Estimates]`).
- **Outside reading:** F. Brown, *Mixed Tate motives over ℤ* (Annals 2012); J. Burgos Gil & J. Fresán, *Multiple Zeta Values: From Numbers to Motives*.
:::
