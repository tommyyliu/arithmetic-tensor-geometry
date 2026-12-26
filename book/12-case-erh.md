# Case Study 5: The Extended Riemann Hypothesis (`erh`, Dec 11)

Of all the December 2026 preprints, **`erh/main.tex`** (*The extended Riemann hypothesis for Dedekind zeta functions*, `l.13`) is the cleanest **engineering testbed** for arithmetic tensor geometry—because it states **two opposing theorems side by side**, isolating both the upper bound (`Theorem 5.5`) and an explicit barrier construction (`Theorem 5.6`) proving why a prime-excess hypothesis is indispensable!

:::principle Problem & Symbol Decoder (`erh/main.tex`)
- **What is ERH here (`erh/main.tex:13`)?** The Extended Riemann Hypothesis for **Dedekind zeta functions `ζ_K(s)`** of number fields `K` (generalizing Dirichlet `L`-functions `L(s, χ)`): all nontrivial zeros lie on `Re(s) = 1/2`. *(Log base throughout `erh`: **`ln`**, written `log`.)*
- **What is `e(T)` (`erh/main.tex:1027–1032`)?** Not an exponential sum! It is the **excess price per output** for an admissible tensor family `T` with `n` outputs:
  \[
  e(T) \;:=\; \frac{J(T^+) - H(T) - \mathcal{B}_{\mathrm{low}}}{n},
  \]
  comparing the value `J(T^+)` gained after copying labels to prescribed outputs against the initial global price `H(T)` plus the low-order allowance `ℬ_low`.
- **Key symbols decoded:** `q` = prime base / modulus; `m` = digit width (`q^m`, and a power of `q` in the Frobenius split); `y = u + q^m v` (`0 ≤ u < q^m`, `0 ≤ v, b < q`) = mixed-base index with secret Frobenius digit `b`; `A = ⌊√(log m)⌋`; `d, ξ, δ` = prime-excess / exponent parameters (`N = m^{1+2ξ}`, `m ≍ X^{1/2−δ}`); `d_p = (p−1)/p²` = Dwork's local density.
:::

:::principle Problem → Tensor Hook (What Is *Reported* vs. Derived Here!)
In **`erh/main.tex`** (graded ***Reported*** outside `C26`), an off-line zero of a Dedekind zeta function `ζ_K(s)` creates a biased prime-ideal distribution—supplying a **prime excess** of at least `(log q)/d + m^{-1+ξ}` in arithmetic progressions / Frobenius classes. Feeding that excess into **`Theorem 5.5`** (`e(T) ≤ o(1)`) and applying it to **`Theorem 5.6`**'s admissible barrier family (whose `e(T)` grows like `(Δ log q / 100) A`!) yields the contradiction `0 ≥ c_0 A − o(A)`.
:::

## The Ch. 7 Encoding Card

| Axis | Answer for ERH (`erh/main.tex`, Dec 11) |
| --- | --- |
| **Placement** | Multi-party layout encoding base-`q` digits `y = u + q^m v` and masking digit `c = (v − b) mod q`. |
| **Target vs. Cover** | **Thm 5.5** (`e(T) ≤ o(1)` with prime excess) vs. **Thm 5.6** (`e(T) ≥ (Δ log q / 100) A − o(A)` without it!). |
| **Error regime** | Low filtered powers (`k = m`, Mirror bound) vs. high digits (`k = q`, **Bit identity `P_k(X)`**); 3-stage bootstrap + Bini extraction. |
| **Transfer / Log base** | Calls **`[ACH] Thm A.1(1)–(3)`** (`Adelic`), upgraded via Tychonoff compactness in **`ERH Thm 4.2`** to a simultaneous `H` over `ℚ̄`; **`ln` (nats)**. |

:::toy Anchor: The Masking Digit — Concrete `q = 2, m = 1` Table (`+1` Bit of Support!)
Encode `y = u + 2v` with `u ∈ {0, 1}`, `v ∈ {0, 1}`, and secret bit `b ∈ {0, 1}` (`2³ = 8` states total). Compare publishing `c = v mod 2` (direct) versus **`c = (v − b) mod 2`** (masked), counting the **distinct `(u, c, y)` triples** (= support size, i.e., rank of the indicator `I_S` viewed as a linear combination of basis triples `e_u ⊗ e_c ⊗ e_y`—or a 4-party tensor holding `b` separately!):

| `(u, v, b)` | `y = u + 2v` | Direct `(u, c=v, y)` | Masked `(u, c=v−b, y)` |
| --- | --- | --- | --- |
| `(0, 0, 0)` / `(0, 0, 1)` | `0` | `(0, 0, 0)` *(collides!)* | `(0, 0, 0)` & `(0, 1, 0)` *(distinct!)* |
| `(0, 1, 0)` / `(0, 1, 1)` | `2` | `(0, 1, 2)` *(collides!)* | `(0, 1, 2)` & `(0, 0, 2)` *(distinct!)* |
| `(1, 0, 0)` / `(1, 0, 1)` | `1` | `(1, 0, 1)` *(collides!)* | `(1, 0, 1)` & `(1, 1, 1)` *(distinct!)* |
| `(1, 1, 0)` / `(1, 1, 1)` | `3` | `(1, 1, 3)` *(collides!)* | `(1, 1, 3)` & `(1, 0, 3)` *(distinct!)* |

- **Direct:** `(u, c)` determines `y`, so only **`4 = 2^{m+1}`** distinct `(u, c, y)` triples exist!
- **Masked:** Fixing `(u, c)` leaves **all `q = 2` choices for `v`** open (setting `b = (v − c) mod q`!), while `(u, c, y)` uniquely recovers both `v` and `b = (v − c) mod 2`—giving all **`8 = 2^{m+2}`** distinct triples! *(Subtle trap for careful readers: this **`4 → 8`** jump is **support size** / `v`-ambiguity given `c`, **not** 3-party flattening rank! As a matrix `M_{(u,c), y}`, direct has rank `4`, whereas masked splits into two identical blocks for `c = 0, 1`, so its flattening rank actually **drops from `4` to `2`**—the rank jump in `erh` comes from independent Vandermonde rows over `v` remaining open modulo `q^{m+1}`!)*

In general, masking multiplies the distinct-triple support count from `q^{m+1}` to `q^{m+2}`—a factor of `q` (**`+log₂ q` bits** / `+ln q` nats). Test `q = 2, 3, 5` in Lab 6 below!
:::

:::principle Three Mechanisms Driving `erh/main.tex`

**1 · Rolling Its Own Simultaneous Law (`ERH Thm 4.2`):**
Because `erh/main.tex` is dated **Dec 11, 2026**—three days *before* `Simultaneous Thm 1.3` (Dec 14)—it imports **`[ACH] Thm A.1(1)–(3)`** (`Adelic`) and applies **Tychonoff compactness** directly in **Theorem 4.2** to obtain a simultaneous `H` over `ℚ̄`.

**2 · Opposing Theorems (`Thm 5.5` vs. `Thm 5.6`):**
- **`Theorem 5.5` (Upper Bound):** Assuming a **prime excess** of at least `(log q)/d + m^{-1+ξ}` (using Dwork's local density `d_p = (p − 1)/p²`, tag certificates, a 3-stage bootstrap, and Bini extraction), **`lim sup e(T) ≤ 0`** for every admissible family `T`.
- **`Theorem 5.6` (Sharp Barrier):** Using *only* interval lengths, gaps, and covering properties—with **no** prime excess!—`erh` constructs an admissible family with
  \[
  e(T) \;\ge\; \frac{\Delta \log q}{100}\,A - o(A),
  \qquad A = \lfloor\sqrt{\log m}\rfloor,
  \qquad \Delta = \frac{1}{2}\int_2^3 \frac{dt}{(1+t^2)^{3/2}} = \frac{1}{2}\!\left(\frac{3}{\sqrt{10}} - \frac{2}{\sqrt{5}}\right) \approx 0.027128!
  \]
  (Simpson quadrature matches the exact antiderivative to `< 1e-10` in [[C26]]!)
  Applying `Thm 5.5` to `Thm 5.6`'s family produces the contradiction (`0 ≥ c_0 A − o(A)` with `c_0 > 0`)!

**3 · Frobenius Power-Split & the Bit Identity Polynomial `P_k(X)`:**
- **Frobenius identity (`erh/main.tex:468–482`):** First split `y = u + q^m v` into `q^m v = q^m(v − b) + q^m b`: knowing the first term `mod q^{m+1}` reveals only `c = (v − b) mod q`, keeping all `q` choices of `v` open! To turn the second summand into an **exact `m`-th power**, pick **`m` to be a power of prime `q`** (`m = q^k`). By Frobenius / Fermat's little theorem (`b^m = b^{q^k} ≡ b (mod q)`), replace the split by:
  \[
  q^m v \;=\; \underbrace{q^m(v - b^m)}_{w} \;+\; \underbrace{q^m b^m}_{z\,=\,(qb)^m},
  \qquad w \equiv q^m c \pmod{q^{m+1}}.
  \]
  Now **`z = (qb)^m` is an exact `m`-th power**, while `w mod q^{m+1}` *still* reveals only `c`—retaining all `q` choices for `v`!
- **High-digit Bit identity (`k = q`):** Define the exact integer polynomial
  \[
  P_k(X) \;:=\; \sum_{u=k}^{2k-1} \binom{2k-1}{u} X^u (1 - X)^{2k-1-u}.
  \]
  It satisfies **(i)** `P_k(X) ≡ 0 (mod X^k)` (`P₂(X) = 3X² − 2X³`, `P₃(X) = 10X³ − 15X⁴ + 6X⁵` — [[C26]]!) and **(ii)** `P_k(1 − X) = 1 − P_k(X)`, hence `P_k(X) ≡ 1 (mod (1 − X)^k)`.
:::

[[WIDGET:lab-erh-masking]]

:::axisswap `P_k(X)` Is Smoothstep / Majority Vote in Disguise
In computer graphics, `P₂(x) = 3x² − 2x³` is **Hermite smoothstep** and `P₃(x) = 10x³ − 15x⁴ + 6x⁵` is Ken Perlin's **smootherstep**. In probability, `P_k(p)` is simply the chance that **`2k − 1` biased coins win a majority vote (`≥ k` heads)**! Flipping `2k − 1` coins turns `p ≈ 0` into `O(p^k)` and `p ≈ 1` into `1 − O((1−p)^k)`—and by coin symmetry, `P_k(1−p) = 1 − P_k(p)`. That is why `erh` uses it as an integer-coefficient zero-loss rounding gate across `N = m^{1+2ξ}`, `m ≍ X^{1/2 − δ}`!
:::

## Exercises

:::exercise Exercise 5.1 (CS 5) · Instructive: Expand `P₂(X)` & Verify the Majority-Vote Meaning
1. Expand `P₂(X) = C(3,2) X²(1−X) + C(3,3) X³` by hand and check `P₂(X) + P₂(1 − X) = 1`.
2. Evaluate `P₂(1/4)` (a coin landing heads `25%` of the time) and interpret why majority vote amplifies confidence!
3. Check the exact antiderivative of `∫ (1 + t²)^{-3/2} dt` by differentiating `t / √(1 + t²)`.

:::hint
In part 2, `3(1/16) − 2(1/64) = 10/64`. In part 3, apply the quotient rule to `t (1 + t²)^{-1/2}`!
:::

:::solution
1. `P₂(X) = 3X² − 3X³ + X³ = 3X² − 2X³` (`[0, 0, 3, −2]`, [[C26]]). Check: `P₂(1−X) = 3(1−2X+X²) − 2(1−3X+3X²−X³) = 1 − 3X² + 2X³ = 1 − P₂(X)`!
2. `P₂(1/4) = 10/64 = 0.15625 < 0.25` (pushing `0.25` down toward `0`), and by symmetry `P₂(3/4) = 54/64 = 0.84375 > 0.75` (pushing `0.75` up toward `1`).
3. `d/dt [t / √(1+t²)] = [√(1+t²) − t²/√(1+t²)] / (1+t²) = 1 / (1+t²)^{3/2}`! Plugging `t = 2..3` and halving gives `Δ = ½(3/√10 − 2/√5) ≈ 0.027128` ([[C26]]).
:::
:::

:::exercise Exercise 5.2 (CS 5) · Break-This: Composite `q = 4` & the Missing Mask
1. Test the Frobenius congruence `b^{q^r} ≡ b (mod q)` at **`q = 4`**, `b = 2`, `r = 1`. What breaks?
2. Suppose in the `q = 2, m = 1` masking table you pick **`b` uniformly at random, independent of `(u, v)`**, and release only **`u` and `c = (v − b) mod 2`**, without `y`. Can an adversary recover `v`? What if you reuse the **same** `b` for two different `v_1, v_2`? *(And recall our flattening-rank surprise: check the rank of the `4 × 4` indicator matrix `M_{(u,c), y}` with and without masking!)*

:::hint
In part 1, `2^4 = 16`. In part 2, subtract `c_1 − c_2`!
:::

:::solution
1. `2^4 = 16 ≡ 0 (mod 4) ≠ 2`! Fermat/Frobenius fails on composite `q = 4` (even though the raw support-count jump `q^{m+1} → q^{m+2}` works for any `q ≥ 2`).
2. Given only `(u, c)` with uniform independent `b`, `b` acts as a **one-time pad**, hiding `v` perfectly! If you reuse `b` for `v_1, v_2`, then `c_1 − c_2 ≡ v_1 − v_2 (mod q)` leaks the difference `v_1 − v_2` immediately—classic one-time-pad reuse! (And for `M_{(u,c), y}`, direct has rank `4`—one `1` per row—while masked puts `1` in *both* `c = 0` and `c = 1` for every `(u, y)`, giving rank **`2`**!)
:::
:::

:::exercise Exercise 5.3 (CS 5) · Creative: Derive `P₃(X)` and Check How Fast `P_k(X)` Sharpens `1/4`
1. Using the majority-vote interpretation (`Binomial(5, p)` wins with `≥ 3` heads), compute `P₃(1/4)` directly as a fraction with denominator `4^5 = 1024`.
2. Compare `P₁(1/4) = 0.25`, `P₂(1/4) = 0.156`, and `P₃(1/4)`—and think: why is `P_k(X)` ideal for `q`-adic Hensel lifting (even for composite `q`!), and why is **polynomial degree `2k − 1`** so much cheaper than iterating `P₂` `t` times (`deg = 3^t`)?

:::hint
`P₃(p) = C(5,3) p³(1−p)² + C(5,4) p⁴(1−p) + C(5,5) p⁵` (expanded: `10p³ − 15p⁴ + 6p⁵`!).
:::

:::solution
1. Plug `p = 1/4, 1−p = 3/4`:
   - `10 · (1/64) · (9/16) = 90/1024`
   - `5 · (1/256) · (3/4) = 15/1024`
   - `1 · (1/1024) = 1/1024`
   Total: **`P₃(1/4) = 106/1024 ≈ 0.1035`** (down from `0.25 → 0.156 → 0.104`!).
2. Algebraically, for **any** integer `q ≥ 2` (prime *or* composite!), if `X ≡ 0 (mod q)` then `P_k(X) ≡ 0 (mod q^k)`, and if `X ≡ 1 (mod q)` then `P_k(X) ≡ 1 (mod q^k)`—so `P_k` lifts **both** `0` and `1` simultaneously to precision `q^k` using a single fixed polynomial over **`ℤ`** (zero divisions, zero denominators!). Plus, reaching precision `q^k` costs degree only **`2k − 1`** (linear in `k`!) instead of `3^t` when composing `P_2` `t` times (`k = 2^t` gives degree `2^{t+1} − 1 < 3^t`!).
:::
:::

:::limit Conceptual Limit & Verification Status
- **Derived & Checked ([[C26]]):** Masking support jump `q^{m+1} → q^{m+2}`, Frobenius mod prime `q`, exact `BigInt` polynomials `P₂, P₃`, and exact antiderivative vs. Simpson quadrature for `Δ`.
- **Reported / Unverified Dependencies:** Because `erh/main.tex` calls **`Adelic Thm A.1(1)–(3)`** and upgrades it via Tychonoff compactness (`ERH Thm 4.2`), it inherits **Unverified Wall 3** (and parallels **Wall 4**). The full 3-stage bootstrap inside `Thm 5.5` is not independently audited here.
:::

:::source In `openai/math@25d68c071b48`
- **Primary file:** `erh/main.tex` (Dec 11, 2026): title/Dedekind zeta (`l.13`), Frobenius split (`l.468–482`), `e(T)` definition (`l.1027–1032`), opposing theorems (`l.1045–1055`), `Thm 5.6` & `Δ` (`l.2994–2997, 7020–7024`). Checked in [[C26]].
- **Outside reading:** B. Dwork (*On the rationality of the zeta function*, for `d_p = (p−1)/p²`); R. Stanley / probability texts for Bernstein & majority-vote polynomials.
:::
