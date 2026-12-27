# Case Study 4: The *abc* Conjecture (`abc`, Dec 11)

Before looking at a single formula in `abc/main.tex`, check **what the file actually proves** versus what it **imports**.

A widespread mistake is assuming `abc/main.tex` proves the headline explicit bound
\[
c \;\le\; \max\bigl\{\operatorname{tow}_6(10^{15} N),\; \operatorname{rad}(abc)^{1+\varepsilon}\bigr\} \qquad (\textbf{Theorem A},\ N = 1 + \lceil 1/\varepsilon\rceil)
\]
directly using arithmetic tensor geometry. **It does not!** Lines `144–148` of `abc/main.tex` explicitly delegate **`Theorem A`** (and its explicit tower-of-6 constant) to an external preprint cited as **`[EffectiveVojta]`** (`Theorem A` and `Appendix A, Theorem A.1`).

What `abc/main.tex` **directly proves** using `Adelic Thm A.1` (Ch. 6) is **`Theorem D`** (`thm:scales`, `l.253–264`): bounding the number of exceptional **doubly-exponential intervals** `ℐ_j = [2^{2^j}, 2^{2^{j+1}})` (dyadic intervals for `log₂ c`!) containing triples with `c ∈ ℐ_j` and `rad(abc) ≤ c^{1−η}` by **`exp(exp(exp(10^{12}/η)))`**!
*(Notice: finitely many exceptional intervals **already implies qualitative *abc*** — `c ≤ K_η rad(abc)^{1/(1−η)}` — because all sufficiently large `c` escape the finite bad list! What `Theorem D` cannot give is an **effective** bound on `K_η`, which is why `[EffectiveVojta]` is imported for `Theorem A`.)*

:::principle Problem & Symbol Decoder (`abc/main.tex`)
- ***abc* triple & radical:** Coprime positive integers `a + b = c`; `rad(abc)` is the product of the distinct prime factors of `abc`. The conjecture says `c ≤ K_ε rad(abc)^{1+ε}`.
- **Key symbols decoded:**
  - `N = 1 + ⌈1/ε⌉`; `tow_6(x)` is a height-6 power tower `x^{x^{···}}`; `η ∈ (0, 1)`: quality margin (`rad(abc) ≤ c^{1−η}`).
  - **Witt jet / Witt probe (`S_{i,1}, S_{i,2}, S_{i,3}`):** `abc/main.tex:468–476` views integer coordinates modulo `p^s` as **Witt vectors** over `𝔽_p`, adds a formal increment `Δ = (Δ_0, …, Δ_{s-1})` with slot `Δ_j` weighted `p^j`, and truncates to weighted degree `≤ ρTP` (`P = p^{s-1}`, `ρ, T` = truncation/length parameters).
  - **Hidden-position target `X_m`:** `X_m = ∑_{k=1}^m e_k^{(M)} ⊗ U^{⊗(k-1)} ⊗ C ⊗ U^{⊗(m-k)}`, where `U` is a clean baseline tensor, `C` is a defect/probe tensor hidden at slot `k`, and party `M` sees which slot `k ∈ [m]` holds `C`.
  - `ℓ, G, t`: trapezoid coordinates `A=(−1,0), L=(0,t), M=(ℓ,t), T=(ℓ+G,0)` (width `w ≈ ℓ + G + 1`).
  - `σ > 0`: local norm-saving parameter; `h_0`: height scale (`h_0 > 2 ln(2)/σ`); `W_0, D_0`: width/degree bounds inside `prices:input`.
  - *(Notation clash hazard: `abc` uses **`θ`** inside `prices:input` as a free adelic multiplier—playing the role of **Ch. 6's `λ`**, **not** Ch. 4's `θ = 1 − α − β`!)*
:::

:::principle Problem → Tensor Hook (What Is *Reported* vs. Derived Here!)
In **`abc/main.tex`** (graded ***Reported*** outside `C25`), a putative *abc*-violating triple `a + b = c` produces two integer matrices—one with a large common prime-power divisor across the primes dividing `abc`, the other with small entries. Approximating their difference modulo high powers of each prime `p | abc` by three competing Witt probes `S_{i,1}, S_{i,2}, S_{i,3}` creates a placewise decomposition `X = E_v + Y_v` (balancing small local norm of `E_v` against small global height `H(Y_v)`). Comparing `Adelic Thm A.1` in two regimes (`θ → 0` and `θ > W_0 D_0 + 1`) against `Proposition prices:menu` rules out having many widely separated exceptional intervals `ℐ_j`.
:::

## The Ch. 7 Encoding Card

| Axis | Answer for *abc* (`abc/main.tex`, Dec 11) |
| --- | --- |
| **Placement** | 4-point **planar trapezoid**: `A=(−1,0)`, `L=(0,t)`, `M=(ℓ,t)`, `T=(ℓ+G,0)` (keeping `W` close to `ℓ + G + 1`!). |
| **Target vs. Cover** | Hidden-position tensor `X_m` vs. three prime-tailored Witt probes `S_{i,1}, S_{i,2}, S_{i,3}`. |
| **Error regime** | **Placewise choice (`prices:menu`)**: `X = E_v + Y_v` at each place `v`; quadratic-weight copy `(x−y)²`; error grouping **`m² → 2m`**. |
| **Transfer / Log base** | **Direct caller of `Adelic Thm A.1`** (`prices:input`); **`ln` (nats)** throughout! |

:::toy Anchor: The Classic LTE Sharpness Family (`1 + (3^{2^j} − 1) = 3^{2^j}`)
Why can't *any* theorem replace `rad(abc)^{1+ε}` with `O(rad(abc))`?
Test the explicit coprime family:
\[
a = 1, \qquad b = 3^{2^j} - 1, \qquad c = 3^{2^j}.
\]
By **Lifting the Exponent (LTE)**, for every integer `j ≥ 1`, `v_2(3^{2^j} − 1) = j + 2` (check `j=1`: `1 + 8 = 9`, `v_2(8) = 3`; `j=2`: `1 + 80 = 81`, `v_2(80) = 4`; verified through `j = 5` in [[C25]]!).
Because `2^{j+2}` collapses to a single factor `2` in `rad(abc)`:
\[
\operatorname{rad}(abc) \;\le\; 3 \cdot \frac{3^{2^j} - 1}{2^{j+1}}
\quad\Longrightarrow\quad
\frac{c}{\operatorname{rad}(abc)} \;\ge\; \frac{2^{j+1}}{3} \;\longrightarrow\; \infty!
\]
That **refutes `c = O(rad(abc))`** (though by itself it grows only like `log c`, so it doesn't rule out `O(rad (log rad)^A)`—still showing why extra slack above `rad(abc)` is unavoidable!).
:::

:::principle Three Reusable Mechanisms Inside `abc/main.tex`

**1 · Calling `Adelic Thm A.1` Twice (`θ → 0` and `θ > W₀ D₀ + 1`):**
Inside `prices:input`, `abc` evaluates `Adelic Thm A.1` (Ch. 6, where `abc`'s `θ` acts as Ch. 6's `λ`!) in two regimes:
- Sending **`θ → 0`** yields **`prices:height`** (comparing height against global tensor price).
- Sending **`θ > W₀ D₀ + 1`** yields **`prices:residue`** (extracting residue-field approximations accurate to `o(1)` as residue characteristic grows).

**2 · Placewise Choice Uniform in Degree *and* Menu Size (`Proposition prices:menu`, `l.3658–3675`):**
A naive union bound over places swapping among probes would blow up with both `[K : ℚ]` and the number of available decompositions. Instead, expanding `(E_v + Y_v)^{\otimes m}` and separating terms with `≤ αm` copies of `Y_v` gives a loss **uniform in both `[K : ℚ]` and the number of available choices** (for `h₀ > 2 ln(2) / σ`, checked in [[C25]]):
\[
H(X) \;\le\; \max_v H(Y_v) \;+\; w \ln\!\left(\frac{3}{2^\alpha - 1}\right),
\qquad \alpha = \frac{\sigma}{2(\sigma + 20)}.
\]
*(Here `log` means `ln` (nats), `2^α = e^{α ln 2}` is purely dimensionless, and the constant **`3`** comes from the binomial/power-split argument—not from the number of probes! And notice why `max_v H(Y_v)` is a global menu bound: each `Y_v` lives over `K` and has a single global `H(Y_v)`, so `max_v` takes the worst over the finite set of chosen decompositions `Y_v` across places.)*

**3 · Integral Copying & Error Grouping (`m² → 2m`):**
To keep height costs linear in `m` across the `m` positions of `X_m`, `abc` pairs indices `(x, y)` using quadratic weight `(x − y)² = x² + y² − 2xy` (vanishing **iff `x = y`**, same idea as Leopoldt's Ch. 5/CS 3 split!) and regroups `m²` cross-pair error terms into just **`2m`** blocks (`2·4 = 8 < 16` in [[C25]]).
:::

[[WIDGET:lab-abc-placewise]]

:::axisswap Single-Prime Transfer (`Leopoldt`) vs. Placewise Choice (`abc`)
In **Leopoldt** (CS 3), a single prime `p` produces the congruence, so `ATG Thm 1.1` works. In ***abc***, `a, b, c` can be divisible by high powers of *thousands* of primes simultaneously—so `prices:menu` lets each place `v` pick its own cheapest Witt probe `E_v` for a single uniform tax `w ln(3/(2^α − 1))`.
:::

## Exercises

:::exercise Exercise 4.1 (CS 4) · Instructive: Evaluate the LTE Family at `j = 1, 2, 3`!
Compute the exact triples `(a, b, c) = (1, 3^{2^j} − 1, 3^{2^j})`, factor `b`, compute the **exact** radical `rad(abc)`, and compare `c / rad(abc)` against the lower bound `2^{j+1} / 3` for `j = 1, 2, 3`.

:::hint
`3^2 = 9`, `3^4 = 81`, `3^8 = 6561`. Remember `6560 = 32 · 205 = 32 · 5 · 41`!
:::

:::solution
- **`j = 1`:** `(1, 8, 9)`, `8 = 2³`, `rad = 2·3 = 6`. Exact `c/rad = 9/6 = 1.500`; bound `4/3 ≈ 1.333` ✓.
- **`j = 2`:** `(1, 80, 81)`, `80 = 2⁴·5`, `rad = 2·3·5 = 30`. Exact `c/rad = 81/30 = 2.700`; bound `8/3 ≈ 2.667` ✓.
- **`j = 3`:** `(1, 6560, 6561)`, `6560 = 2⁵·5·41`, `rad = 2·3·5·41 = 1230`. Exact `c/rad = 6561/1230 ≈ 5.334`; bound `16/3 ≈ 5.333` ✓! (It is *almost* exact whenever `b / 2^{j+2}` is squarefree!)
:::
:::

:::exercise Exercise 4.2 (CS 4) · Break-This: Check `prices:loss` at `σ → ∞` and `σ = 0.1`
With `α = σ / (2(σ + 20))` and `loss(σ, w) = w ln(3 / (2^α − 1))`:
1. Does `loss(σ, w)` ever reach `0` as `σ → ∞`? Compute its exact floor—and note why it is **independent of the menu size**!
2. At `σ = 0.1`, compute `α`, `loss(0.1, w)`, and the minimum height `h₀ > 2 ln(2) / σ`.

:::hint
As `σ → ∞`, `α → 1/2`, so `2^α − 1 → √2 − 1 ≈ 0.4142`.
:::

:::solution
1. **No!** As `σ → ∞`, `α → ½`, so `loss(σ, w) → w ln(3 / (√2 − 1)) = w ln(3(√2 + 1)) ≈ 1.980·w` nats—an **absolute constant** from the `m`-power binomial split in `prices:menu` (independent of both `[K : ℚ]` and how many decompositions are in the menu!). Thus when `prices:menu` is invoked with a large normalized input tensor (such as `X_m` at scale `m`), that fixed `1.980·w` additive overhead vanishes per unit of `m` (unlike naively plugging a single-copy decomposition into `X^{⊗m}`, which would alter the local saving!).
2. At `σ = 0.1`: `α = 0.1 / 40.2 ≈ 0.002488`, `2^α − 1 ≈ 0.001726`, `loss ≈ 7.461·w` nats, and `h₀ > 2 ln(2) / 0.1 ≈ 13.863`. Tiny local savings force both larger heights and larger placewise loss.
:::
:::

:::exercise Exercise 4.3 (CS 4) · Creative: Compute the Width `W(S)` of `abc`'s Flat Trapezoid!
Take the trapezoid vertices `A = (−1, 0)`, `L = (0, t)`, `M = (ℓ, t)`, `T = (ℓ + G, 0)` (with `ℓ, G, t > 0`).
1. Compute the exact mean width `W(S) = ½ perim(conv S)`.
2. Show that for tiny height **`t ≪ min(1, G)`**, the excess `W(S) − (ℓ + G + 1)` shrinks as **`O(t²)`** (matching Leopoldt's bent path!).

:::hint
Top edge length is `ℓ`, bottom edge is `ℓ + G + 1`, left slant is `√(1 + t²)`, right slant is `√(G² + t²)`.
:::

:::solution
1. `perim = (ℓ + G + 1) + ℓ + √(1 + t²) + √(G² + t²)`, so:
   \[
   W(S) \;=\; \ell + \frac{G + 1 + \sqrt{1 + t^2} + \sqrt{G^2 + t^2}}{2}.
   \]
2. When `t ≪ min(1, G)`, both `t²` and `t²/G²` are tiny, so `√(1 + t²) ≈ 1 + t²/2` and `√(G² + t²) ≈ G + t²/(2G)`. Then:
   \[
   W(S) \;\approx\; \ell + G + 1 + \frac{t^2}{4}\!\left(1 + \frac{1}{G}\right)!
   \]
   Again, Pythagoras buys 2D geometric separation (keeping `L, M` strictly off the baseline `AT`!) for only a **quadratic `O(t²)`** width tax!
:::
:::

:::limit Conceptual Limit & Verification Status
- **Derived & Checked ([[C25]]):** LTE valuation `v₂(3^{2^j} − 1) = j + 2` (`j = 1..5`), `prices:loss` curve, quadratic copying `(x−y)²`, and `m² → 2m` grouping.
- **Delegated:** Headline **`Theorem A`** (`tow_6(10^{15} N)`) is delegated externally to **`EffectiveVojta`** (`abc/main.tex:144–148`).
- **Unverified Wall 3:** `abc/main.tex`'s own **`Theorem D`** (`thm:scales`) calls **`Adelic Thm A.1`** directly, inheriting **Unverified Wall 3** (`Adelic §§A7–A8` + `382.md:24`).
:::

:::source In `openai/math@25d68c071b48`
- **Primary file:** `abc/main.tex` (Dec 11, 2026, `ln` nats): `Thm A` / `N` (`l.129–136`), `EffectiveVojta` delegation (`l.144–148`), `Thm D` (`thm:scales`, `l.253–264`), Witt jets (`l.468–476`), `prices:menu` / `prices:loss` (`l.3658–3675`). Checked in [[C25]].
- **Outside reading:** A. Granville & T. Tucker, *It's as easy as abc* (Notices AMS 2002).
:::
