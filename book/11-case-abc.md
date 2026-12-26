# Case Study 4: The *abc* Conjecture (`abc`, Dec 11)

Before looking at a single formula in `abc/main.tex`, check **what the file actually proves** versus what it **imports**.

A widespread mistake is assuming `abc/main.tex` proves the headline explicit bound
\[
c \;\le\; \max\bigl\{\operatorname{tow}_6(10^{15} N),\; \operatorname{rad}(abc)^{1+\varepsilon}\bigr\} \qquad (\textbf{Theorem A})
\]
directly using arithmetic tensor geometry. **It does not!** Lines 144–148 of `abc/main.tex` explicitly delegate `Theorem A` (and its explicit numerical constant) to an external preprint cited as **`[EffectiveVojta]`** (`Theorem A` and `Appendix A, Theorem A.1`).

What `abc/main.tex` **directly proves** using `Adelic Thm A.1` (Ch. 6) is **`Theorem D`** (`thm:scales`): bounding the number of exceptional dyadic scales `[2^{2^j}, 2^{2^{j+1}})` containing *abc*-violating triples by `exp(exp(exp(10^{12}/η)))`!

## The Ch. 7 Encoding Card

| Axis | Answer for *abc* (`abc/main.tex`, Dec 11) |
| --- | --- |
| **Placement** | 4-point **planar trapezoid**: `A=(-1,0)`, `L=(0,t)`, `M=(ℓ,t)`, `T=(ℓ+G,0)` (keeping `W` close to `ℓ + G + 1`!). |
| **Target vs. Cover** | Hidden-position tensor \(X_m = \sum_{k=1}^m e_k^{(M)} \otimes U^{\otimes (k-1)} \otimes C \otimes U^{\otimes (m-k)}\) vs. three prime-tailored Witt probes `S_{i,1}, S_{i,2}, S_{i,3}`. |
| **Error regime** | **Placewise choice (`prices:menu`)**: pick `X = E_v + Y_v` at each place `v` from a finite menu; quadratic-weight copy `(x-y)²`; error grouping **`m² → 2m`**. |
| **Transfer / Log base** | **Direct caller of `Adelic Thm A.1`** (`prices:input`); **`ln` (nats)** — *watch out for mixed `2^α` inside `ln` in `eq. prices:loss`!* |

:::toy Anchor: The Classic LTE Sharpness Family (`1 + (3^{2^j} − 1) = 3^{2^j}`)
Why can't *any* theorem replace `rad(abc)^{1+ε}` with `O(rad(abc))`?
Test the explicit triple family:
\[
a = 1, \qquad b = 3^{2^j} - 1, \qquad c = 3^{2^j}.
\]
By **Lifting the Exponent (LTE)**, for every integer \(j \ge 1\), the 2-adic valuation of \(b\) is exact: \(v_2(3^{2^j} - 1) = j + 2\) (check `j=1`: `3² - 1 = 8 = 2³`, `v_2 = 3`; `j=2`: `3⁴ - 1 = 80 = 16·5`, `v_2 = 4`; verified via BigInt through `j = 5` in [[C25]]!).
Because `2^{j+2}` collapses to a single factor `2` inside the radical \(\operatorname{rad}(abc)\), we get:
\[
\operatorname{rad}(abc) \;\le\; 3 \cdot \frac{3^{2^j} - 1}{2^{j+1}}
\quad\Longrightarrow\quad
\frac{c}{\operatorname{rad}(abc)} \;\ge\; \frac{2^{j+1}}{3} \;\longrightarrow\; \infty!
\]
That is why *abc* needs the `+ε` exponent (and why any proof must survive **arbitrarily many places** simultaneously).
:::

:::principle Three Reusable Mechanisms Inside `abc/main.tex`

**1 · Calling `Adelic Thm A.1` Twice (`θ → 0` and `θ > W₀D₀ + 1`):**
Inside `prices:input`, the preprint takes `Adelic Thm A.1` (Ch. 6) in two opposite regimes:
- Sending **`θ → 0`** yields **`prices:height`** (comparing height against global tensor price).
- Sending **`θ > W₀ D₀ + 1`** yields **`prices:residue`** (extracting residue-field functions approximating the values of a fixed finite list up to `o(1)` as residue characteristic grows).

**2 · Placewise Choice Without Degree Dependence (`Proposition prices:menu`, `l.3661–3675`):**
Suppose at *each* place `v` of a number field `K`, you swap freely between **three** prime-tailored Witt probes (`S_{i,1}, S_{i,2}, S_{i,3}`) writing `X = E_v + Y_v` with saving parameter `σ > 0` and `h > 2 ln(2)/σ`. Notice a naive union bound over places would blow up with `[K:ℚ]`!
Instead, expanding `(E_v + Y_v)^{\otimes m}` and separating terms with `≤ αm` copies of `Y_v` gives a bound **completely uniform in `[K:ℚ]` and menu size** ([[C25]]):
\[
H(X) \;\le\; \max_v H(Y_v) \;+\; w \ln\!\left(\frac{3}{2^\alpha - 1}\right),
\qquad \alpha = \frac{\sigma}{2(\sigma + 20)}.
\]
*(Sharp auditing eye: notice line 3674 literally writes `log` meaning `ln` throughout `abc/main.tex`, yet keeps `2^\alpha` inside the fraction! We reproduce that exact formula verbatim in Lab 7 and [[C25]].)*

**3 · Integral Copying & Error Grouping (`m² → 2m`):**
To keep tensor cost from growing quadratically when comparing `m` positions of `X_m`, `abc` uses:
- **Quadratic-weight copying:** `(x - y)² = x² + y² - 2xy`, which vanishes **iff `x = y`** and stays strictly positive everywhere else (same diagonal trick as Leopoldt's slope split!).
- **Error grouping:** regrouping `m²` cross-pair error terms into just **`2m`** structured blocks (`2·4 = 8 < 16`, checked in [[C25]]) so the height penalty stays linear in `m` rather than quadratic.
:::

Explore both the placewise-choice loss curve and the LTE sharpness family interactively right here in Lab 7:

[[WIDGET:lab-abc-placewise]]

:::axisswap Comparing Single-Prime Transfer (`Leopoldt`) vs. Placewise Choice (`abc`)
Why didn't *abc* just use `ATG Thm 16.4` like Leopoldt (CS 3)?
- In **Leopoldt**, one prime `p` produces a huge congruence; the covering lemma puts it into `2^q ℤ`.
- In ***abc***, a triple can have huge powers of **thousands of distinct primes** in `abc` (say `a`, `b`, `c` all smooth). No single prime knows the whole radical! Using `prices:menu` lets each place `v` choose the *locally cheapest* Witt probe `E_v`, paying a **uniform global tax** `w ln(3/(2^α − 1))`—and that explains the dramatic jump in `abc`'s architecture from `ATG` (Ch. 5) to `Adelic` (Ch. 6)!
:::

:::exercise Break-This: Check `prices:loss` Behavior as `σ → 0⁺` and `σ → ∞`
Using `α = σ / (2(σ + 20))` and `loss(σ, w) = w ln(3 / (2^α − 1))`:
1. What happens to `α` and `loss(σ, w)` when the local saving `σ → ∞`? Does the loss ever reach `0`?
2. What happens to the minimum height requirement `h₀ > 2 ln(2) / σ` and the loss when `σ` shrinks toward `0.1`?

:::hint
As `σ → ∞`, `σ/(σ+20) → 1`, so `α → 1/2`! Plug `α = 1/2` into `3/(2^{1/2} − 1)`.
:::

:::solution
1. As `σ → ∞`, `α → 1/2`, so `2^α − 1 → √2 − 1 ≈ 0.4142`. Therefore `loss(σ, w) → w ln(3 / (√2 − 1)) = w ln(3(√2 + 1)) ≈ 1.980·w` nats! **No—it never hits `0`**, because you always pay a fixed combinatorial tax for choosing among the three Witt probes across places!
2. As `σ = 0.1`, `α = 0.1 / 40.2 ≈ 0.002488`, `2^α − 1 ≈ 0.001726`, and `loss(0.1, w) ≈ 7.46·w` nats—while the height threshold jumps to `h₀ > 2 ln(2) / 0.1 ≈ 13.86`! Tiny local savings force *both* larger heights and larger placewise loss (though still independent of `[K:ℚ]`).
:::
:::

:::limit Conceptual Limit & Verification Status
- **Derived & Checked ([[C25]]):** LTE valuation `v₂(3^{2^j} − 1) = j + 2` for `j = 1..5`, monotonicity of `prices:loss`, quadratic copying `(x-y)²`, and `m² → 2m` grouping.
- **Delegated (Critical Audit Finding!):** The explicit headline `abc` bound **`Theorem A`** (`tow_6(10^{15} N)`) is **not** proved inside `abc/main.tex`; it is delegated to **`EffectiveVojta`** (`Thm A` & `App. A Thm A.1`), which is outside this repository snapshot.
- **Unverified Wall 3:** `abc/main.tex`'s own `Theorem D` (`thm:scales`) invokes **`Adelic Thm A.1`** directly, so it inherits **Unverified Wall 3** (`Adelic §§A7–A8` + `382.md:24`).
:::

:::source In `openai/math@25d68c071b48`
- **Primary file:** `abc/main.tex` (Dec 11, 2026, `ln` nats).
- **Delegation of `Theorem A`:** `abc/main.tex:144-148` citing `[EffectiveVojta]`.
- **Placewise choice (`Proposition prices:menu`, eq. `prices:loss`):** `abc/main.tex:3661-3675`. Checked in [[C25]] and visualized in Lab 7.
- **Outside reading:** A. Granville & T. Tucker, *It's as easy as abc* (Notices AMS 2002); J. Oesterlé / D. Masser for classical *abc* background and LTE sharpness triples.
:::
