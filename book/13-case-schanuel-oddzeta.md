# Case Study 6: Schanuel & Odd Zeta — The `[Est]` Bridge Discovery

If you read only the summaries of December 2026's transcendence announcements, it is natural to assume `schanuel/main.tex` and `oddzeta/main.tex` plug directly into `Adelic Thm A.1` or `ATG Thm 16.4`.

**Auditing the actual LaTeX citations overturns that assumption.**
**Neither** `schanuel/main.tex` **nor** `oddzeta/main.tex` directly cites `Euclidean`, `ATG`, or `Adelic Thm A.1`! Both route **every** arithmetic and tensor bound through a **separate bridge paper** titled *Monodromy and algebraic relations among periods* (cited as **`[Est]`** in Schanuel and **`[Estimates]`** in Odd Zeta).

Think of this final case study as an **architectural X-ray**, separating the geometry inside those manuscripts from what sits behind `[Est]` / `[Estimates]`.

## Part A: Schanuel's Conjecture (`schanuel/main.tex`, Dec 11)

:::principle Problem & Symbol Decoder (`schanuel/main.tex:155–161`)
- **Statement of Schanuel's conjecture:** For any `z_1, …, z_m ∈ ℂ`,
  \[
  \operatorname{trdeg}_{\mathbb{Q}} \mathbb{Q}(z_1, \dots, z_m, e^{z_1}, \dots, e^{z_m}) \;\ge\; \operatorname{rk}_{\mathbb{Q}}(z_1, \dots, z_m).
  \]
  (Example: if `z_1, …, z_m` are `ℚ`-linearly independent, at least `m` of the `2m` numbers `z_i, e^{z_i}` are algebraically independent—implying Lindemann–Weierstrass and algebraic independence of `e` and `π` via `z = (1, iπ)`!)
- **Inside the paper (plain-English gloss):**
  - `A_d` and `A_d^{𝒯}`: degree-`d` polynomial spaces in the ambient period algebra (`n = Ld` total dimension, with integer multiplicity parameter `L`).
  - `h(F'_p) / q`: the normalized **contact order** (order of vanishing of a filtration element along a period leaf, divided by precision `q`).
  - `η_0 ∈ (0, 1)`: a fixed gap parameter coming from `[Est, Prop 7.1]`; `h ≥ 1`: jet/filtration order; `C_1`: a fixed structural constant independent of `d`.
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
   **Scaling separation:** Fix `L > (3 − η_0) / η_0` first, then send `d → ∞`: the linear term `Ld` beats `((3−η_0)/η_0) d` while the constant loss `C_1 h! L^h` falls behind!

## Part B: Algebraic Independence of `π` and Odd Zeta Values (`oddzeta/main.tex`, Dec 11)

:::principle Problem & Symbol Decoder (`oddzeta/main.tex:90–93, 141–151`)
- **Headline claim (graded *Reported* / bridged via `[Estimates]`):** The numbers **`π, ζ(3), ζ(5), ζ(7), …`** are algebraically independent over `ℚ`, and the **Hoffman words** in `{2, 3}` form a `ℚ`-basis for multiple zeta values (MZVs) in each weight `w`—confirming Zagier's dimension conjecture **`d_w = [t^w] 1 / (1 − t² − t³)`**!
- **Plain-English gloss of the motivic pieces:**
  - `V_N = W_{2N}𝒪(Π(−1_1, +1_0)) ⊕ ℚ(1)`: a **mixed Tate motive** built via Beilinson relative cohomology whose period matrix encodes `2πi` (`ℚ(1)`) and odd zeta values up to weight `2N`.
  - **Suspension `u_i v_i = f_i`:** A classic algebraic-geometry trick turning singular divisor crossings into smooth affine hypersurfaces so periods stay computable.
  - **`2`-adic Galois density `D = H_{N, ℚ₂}`:** Shows the motivic Galois group acts *as large as possible* on the `2`-adic realization, using **Rost–Voevodsky**, **Bloch–Lichtenbaum**, and finite generation of motivic cohomology `H¹_mot(ℚ(i), ℤ(n))` (`n ≥ 2`).
  - **Bridge dependency:** **Zero** jet-order computation inside `oddzeta/main.tex`—all tensor/adelic bounds are black-boxed inside **`[Estimates, Thm 7.3]`** (*orbit bound*).
:::

:::toy Anchor: Counting Odd Zeta Monomials with `1 / (1 − t² − t³)` (`oddzeta/main.tex:92`)
Every Hoffman word in `{2, 3}` of weight `w` ends in either `2` (leaving weight `w − 2`) or `3` (leaving weight `w − 3`). Thus `d_w = d_{w-2} + d_{w-3}` (the **Padovan sequence**):
\[
\sum_{w \ge 0} d_w t^w \;=\; \frac{1}{1 - t^2 - t^3}
\;=\; 1 + t^2 + t^3 + t^4 + 2t^5 + 2t^6 + 3t^7 + 4t^8 + 5t^9 + 7t^{10} + 9t^{11} + 12t^{12} + \cdots
\]
(Verified in [[C27]]!)
:::

:::axisswap Comparing the Three Architectures of Part II
1. **Direct single-prime transfer (`ATG Thm 1.1`):** *Slice rank* (CS 1, no transfer) and *Leopoldt* (CS 3, bent path + Strassen split + `Lem 16.2/16.3`).
2. **Direct adelic (`Adelic Thm A.1`):** *abc `Thm D`* (CS 4, placewise choice `prices:menu`) and *ERH* (CS 5, Tychonoff `Thm 4.2` + masking + `P_k(X)`).
3. **Indirect via bridge preprint (`[Est]` / `[Estimates]` / `EffectiveVojta`):** *abc `Thm A`*, *Schanuel* (CS 6A), and *Odd Zeta* (CS 6B). Always audit the bridge!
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
2. The `4` words are: **`(2, 2, 2, 2)`**, **`(2, 3, 3)`**, **`(3, 2, 3)`**, and **`(3, 3, 2)`**! (Compare: in weight `8`, `ζ(2)⁴ = c · π⁸`, `ζ(3)² ζ(2)`, and `ζ(3, 5)` span a 4-dimensional space—just `4` independent periods instead of `2^{8-2} = 64` naive MZV words!)
:::
:::

:::exercise Exercise 6.2 (CS 6) · Break-This: When Does Schanuel's Contact Inequality Actually Bite?
Compare `Ld − C_1 h! L^h` against `((3 − η_0)/η_0) d` with `η_0 = 1/2` (slope `5`), `C_1 = 1`, `h = 2`:
1. With `L = 6`, find the **smallest integer `d`** giving a strict contradiction (`6d − 72 > 5d`).
2. What breaks if you pick `L = 4` instead of `L = 6`?

:::hint
Solve `6d − 72 > 5d`. For part 2, compare the two slopes `4` and `5`.
:::

:::solution
1. `d > 72` → **`d = 73`** is the first contradiction (`366 > 365`). Notice the quantifier order: fix `h, C_1, L` first, *then* scale `d`!
2. With `L = 4 < 5`, the lower-bound slope is smaller than the upper-bound slope—sending `d → ∞` makes the inequality strictly *easier* to satisfy, never yielding a contradiction.
:::
:::

:::exercise Exercise 6.3 (CS 6) · Creative: What Does Schanuel Predict About `e`, `π`, and `e^π`?
Apply Schanuel's conjecture `trdeg_ℚ ℚ(z_1, …, z_m, e^{z_1}, …, e^{z_m}) ≥ rk_ℚ(z_1, …, z_m)` to **`z = (1, iπ)`**, and then to **`z = (1, iπ, π)`**.
1. What does `z = (1, iπ)` immediately imply about `e` and `π`?
2. What stronger independence statement follows from `z = (1, iπ, π)`?

:::hint
Check whether `1` and `iπ` are `ℚ`-linearly independent! Then check `1, iπ, π` (note `e^1 = e`, `e^{iπ} = −1`, `e^π = e^π`).
:::

:::solution
1. Since `1` is real and `iπ` is purely imaginary (nonzero), `rk_ℚ(1, iπ) = 2`. Schanuel gives `trdeg_ℚ ℚ(1, iπ, e, −1) ≥ 2`, which reduces to `trdeg_ℚ ℚ(i, π, e) ≥ 2`—and since `i` is algebraic over `ℚ`, **`e` and `π` are algebraically independent over `ℚ`**!
2. For `z = (1, iπ, π)`: `1, iπ, π` are `ℚ`-linearly independent (`1` and `π` are real and `π` is irrational; `iπ` is imaginary!), so `rk_ℚ = 3`. Schanuel gives `trdeg_ℚ ℚ(1, iπ, π, e, −1, e^π) = trdeg_ℚ ℚ(e, π, e^π) ≥ 3`—so **`e`, `π`, and `e^π` are algebraically independent over `ℚ`**! (Classically, only `e^π` being transcendental is known via Gelfond–Schneider!)
:::
:::

:::limit Conceptual Limit & Epistemic Bottom Line
- **Derived & Checked ([[C27]]):** Padovan/Zagier dimension sequence `d_0..d_12` from `1/(1−t²−t³)` and Schanuel's discrete contact loss bound `∑ j^{h-1}/C(d+h,h) ≤ h! L^h`.
- **Delegated / Outside This Snapshot:** Both **`[Est]` / `[Estimates]`** (*Monodromy and algebraic relations among periods*) and **`EffectiveVojta`** (*abc* `Thm A`) lie outside the four audited core preprints. Odd Zeta's motivic realization + `2`-adic Galois density and Schanuel's moving-endpoint intersection swap are strictly **Reported**.
:::

:::source In `openai/math@25d68c071b48`
- **Schanuel primary file:** `schanuel/main.tex` (Dec 11, 2026): Thm 1 (`l.155–161`), contact bound (`l.1736–1739`). Checked in [[C27]].
- **Odd Zeta primary file:** `oddzeta/main.tex` (Dec 11, 2026): `1/(1−t²−t³)` (`l.92`), Hoffman basis (`l.141–151`). Checked in [[C27]].
- **Bridge citation:** Both cite *Monodromy and algebraic relations among periods* (`[Est]` / `[Estimates]`).
- **Outside reading:** F. Brown, *Mixed Tate motives over ℤ* (Annals 2012); J. Burgos Gil & J. Fresán, *Multiple Zeta Values: From Numbers to Motives*.
:::
