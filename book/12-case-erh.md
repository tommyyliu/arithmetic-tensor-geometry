# Case Study 5: The Extended Riemann Hypothesis (`erh`, Dec 11)

Of all the December 2026 preprints, **`erh/main.tex`** is the most illuminating **engineering testbed** for arithmetic tensor geometry—because it contains **two opposing theorems side by side**, showing *both* the exact upper limit of what the tensor method can squeeze out (`Theorem 5.5`) and an explicit barrier construction (`Theorem 5.6`) proving why a prime-excess hypothesis is unavoidable!

## The Ch. 7 Encoding Card

| Axis | Answer for ERH (`erh/main.tex`, Dec 11) |
| --- | --- |
| **Placement** | Planar/multi-party layout tied to base-`q` digit decompositions `y = u + q^m v` (`0 ≤ u < q^m`, `0 ≤ v, b < q`). |
| **Target vs. Cover** | Opposing theorems on a prime-filtered exponential sum `e(T)`: **Thm 5.5** forces `e(T) ≤ o(1)` vs. **Thm 5.6** constructs `e(T) ≥ (Δ log q / 100) A − o(A)`. |
| **Error regime** | Low filtered powers (`k = m`, Mirror bound) vs. high digits (`k = q`, **Bit identity `P_k(X)`**); 3-stage bootstrap + Bini extraction. |
| **Transfer / Log base** | Calls **`[ACH] Thm A.1(1)–(3)`** (`Adelic`), **upgraded via Tychonoff compactness in `ERH Thm 4.2`** to a simultaneous `H` over `ℚ̄`. |

:::toy Anchor: The Masking Digit — One Line of Modular Arithmetic Gains `+log₂ q` Bits!
Write an integer \(y\) in mixed base `q^m`:
\[
y \;=\; u + q^m v, \qquad 0 \le u < q^m,\quad 0 \le v < q,
\]
and let \(b \in \{0, \dots, q-1\}\) be a secret digit (e.g., from Frobenius \(b^{q^u} \equiv b \bmod q\)!).
Suppose we want to publish a third coordinate `c` so the joint tensor of labels `(u, c, y)` has the **largest possible rank**:

- **Naive encoding (`c = v mod q`):** Given `u` and `c = v`, you already know `y = u + q^m v` uniquely! So the rank of `(u, c)` is `q^m · q = q^{m+1}`, and adding `y` adds **zero new dimensions**: `rank(u, c, y) = q^{m+1}`!
- **Masked encoding (`c = (v − b) mod q`):** Now `u` and `c` alone **do not** determine `y`, because `b` is free! Yet given `(u, c, y)` you recover `v = (y − u)/q^m` and `b = v − c mod q`! So:
  \[
  \operatorname{rank}(u) = q^m, \qquad \operatorname{rank}(u, c) = q^{m+1}, \qquad \operatorname{rank}(u, c, y) = q^{m+2}!
  \]
One tiny subtraction **`(v − b) mod q`** multiplies the joint rank by `q`—a pure gain of **`+log₂ q` bits**! (Notice this is the exact generalization of `perelmanai/atg` Ch. 16's `q=2, m=1, u=1, c=0` toy—and you can explore it for `q = 2, 3, 5` in Lab 6 below!)
:::

:::principle Three Mechanisms Driving `erh/main.tex`

**1 · Rolling Its Own Simultaneous Law (`ERH Thm 4.2`):**
Remember the date stamp from Ch. 6: `erh/main.tex` is dated **Dec 11, 2026**—three days *before* `Simultaneous Thm 1.3` (Dec 14)! So `erh` takes **`[ACH] Thm A.1(1)–(3)`** (our `Adelic Thm A.1`) and applies **Tychonoff compactness** directly in **Theorem 4.2** to extract a simultaneous global functional `H` over \(\overline{\mathbb{Q}}\).

**2 · Opposing Theorems (`Thm 5.5` vs. `Thm 5.6`):**
This is rare, refreshing mathematical honesty:
- **`Theorem 5.5` (Upper Bound):** Assuming a **prime excess** of at least `(\log q)/d + m^{-1+ξ}` (built from **Dwork's** local density `d_p = (p − 1)/p²`, tag certificates, a 3-stage bootstrap, and Bini extraction), it forces `e(T) ≤ o(1)`.
- **`Theorem 5.6` (Sharp Barrier):** *Without* that prime excess, there exist explicit constructions giving
  \[
  e(T) \;\ge\; \frac{\Delta \log q}{100}\,A - o(A),
  \qquad A = \lfloor\sqrt{\log m}\rfloor,
  \qquad \Delta = \frac{1}{2}\int_2^3 \frac{dt}{(1+t^2)^{3/2}} = \frac{1}{2}\!\left(\frac{3}{\sqrt{10}} - \frac{2}{\sqrt{5}}\right) \approx 0.027128!
  \]
  (Simpson quadrature matches the exact antiderivative to `< 1e-10` in [[C26]]!)

**3 · The Frobenius Trick & the Bit Identity Polynomial `P_k(X)`:**
To preserve congruence across low and high digits without introducing rounding loss:
- **Frobenius digit recovery:** `y = q^m(v − b^m) + (qb)^m`, exploiting `b^{q^u} ≡ b (mod q)` for prime `q`.
- **High-digit Bit identity (`k = q`):** Define the exact integer polynomial
  \[
  P_k(X) \;:=\; \sum_{u=k}^{2k-1} \binom{2k-1}{u} X^u (1 - X)^{2k-1-u}.
  \]
  Look at its two miraculous algebraic properties (checked over `BigInt` in [[C26]]!):
  1. \(P_k(X) \equiv 0 \pmod{X^k}\) (every coefficient of `X^0, …, X^{k-1}` cancels to **`0`**—for instance `P₂(X) = 3X² − 2X³`, `P₃(X) = 10X³ − 15X⁴ + 6X⁵`!).
  2. \(P_k(1 - X) = 1 - P_k(X)\), so \(P_k(X) \equiv 1 \pmod{(1 - X)^k}\)!
  In plain words, `P_k` turns any noisy `{0, 1}`-ish polynomial variable into a sharp binary indicator accurate to **order `k` at both `0` and `1`**—giving a **zero-loss** rounding gate across the bottleneck `N = m^{1+2ξ}`, `m ≍ X^{1/2 - δ}`!
:::

Play with the masking-digit rank table and plot `P_k(X)` in Lab 6 right here:

[[WIDGET:lab-erh-masking]]

:::axisswap Why Is `P_k(X)` Just the Smoothstep Function in Disguise?
Wait—recognize `P₂(X) = 3X² − 2X³` and `P₃(X) = 10X³ − 15X⁴ + 6X⁵`?!
Computer graphics engineers call `P₂` **Hermite smoothstep** (`smoothstep(0, 1, x)`) and `P₃` Ken Perlin's **smootherstep**! In probability theory, `P_k(p)` is simply the probability that a `Binomial(2k − 1, p)` coin-flip sequence wins a majority vote (`≥ k` heads)!
- Flipping `2k−1` coins drives `p ≈ 0` to `O(p^k)` and `p ≈ 1` to `1 − O((1−p)^k)`—and by symmetry of majority vote, `P_k(1−p) = 1 − P_k(p)`!
- **That** is why `erh` uses it on `q`-adic digits: boosting a `0/1` congruence from mod `X` to mod `X^k` (and `1 mod (1−X)` to `1 mod (1−X)^k`) with purely integer coefficients!
:::

:::exercise Break-This: Why Must `q` Be Prime (Not `q = 4`) for Frobenius? And Check `P₂(X)`!
1. Expand \(P_2(X) = \binom{3}{2} X^2(1-X) + \binom{3}{3} X^3\) by hand and verify `P₂(X) + P₂(1 − X) = 1`.
2. In the masking-digit Frobenius step `b^{q^u} ≡ b mod q`, test `q = 4` with `b = 2, u = 1`. What happens?

:::hint
In part 1, factor out `X²` to see `3X²(1−X) + X³`. In part 2, compute `2^4 mod 4`!
:::

:::solution
1. `P₂(X) = 3X² − 3X³ + X³ = 3X² − 2X³` (coefficients `[0, 0, 3, -2]`, matching [[C26]]!). Now compute `P₂(1 − X) = 3(1 − 2X + X²) − 2(1 − 3X + 3X² − X³) = (3−2) + (-6+6)X + (3−6)X² + 2X³ = 1 − 3X² + 2X³ = 1 − P₂(X)`!
2. At `q = 4, b = 2, u = 1`: `b^4 = 16 ≡ 0 (mod 4) ≠ 2`! Fermat's little theorem / Frobenius fails for composite moduli—forcing `q` to be **prime** (or prime-power with a Teichmüller lift). Notice that the *rank jump* `q^{m+1} → q^{m+2}` holds for any `q ≥ 2`, while the Frobenius recovery step specifically needs prime `q`.
:::
:::

:::limit Conceptual Limit & Verification Status
- **Derived & Checked ([[C26]]):** Masking rank jump `q^{m+1} → q^{m+2}`, Frobenius mod prime `q`, exact `BigInt` polynomials `P₂, P₃`, and exact antiderivative vs. Simpson quadrature for `Δ = (3/√10 − 2/√5)/2 ≈ 0.027128`.
- **Reported / Unverified Dependencies:** Because `erh/main.tex` invokes **`Adelic Thm A.1(1)–(3)`** and upgrades it to a simultaneous `H` via Tychonoff compactness in **ERH Thm 4.2**, it inherits **Unverified Wall 3** (and parallels **Wall 4**). The zero-loss budget across `N = m^{1+2ξ}`, `m ≍ X^{1/2 − δ}` and the full 3-stage bootstrap inside `Thm 5.5` are **not** independently audited here.
:::

:::source In `openai/math@25d68c071b48`
- **Primary file:** `erh/main.tex` (Dec 11, 2026).
- **Opposing theorem `Thm 5.6` & exact `Δ`:** `erh/main.tex:2994-2997, 7020-7024`. Checked in [[C26]].
- **Adelic call:** Cites `[ACH] Thm A.1(1)–(3)` and upgrades it via `ERH Thm 4.2` (Tychonoff compactness).
- **Outside reading:** B. Dwork, *On the rationality of the zeta function of an algebraic variety* (for the `p`-adic density `d_p = (p−1)/p²` intuition); R. Stanley / probability texts for Bernstein/majority-vote polynomials.
:::
