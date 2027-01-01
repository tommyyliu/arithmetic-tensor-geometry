# Case Study 8: From Diagrams to a Curve (`Family 389`, Dec 30)

In Chapters 1–7 and Case Studies 1–7, every theorem needed a **custom planar layout**—an equilateral triangle for slice rank, a bent path for Leopoldt, a flat trapezoid for *abc*. On December 30, 2026 (`openai/math@a2bbc6fd79`), **Family 389** (*The arithmetic tensor curve*, 39 papers) proposed a sharper shift: **build one universal geometric curve `𝒞_F` once, and read off `L`-zeros, heights, and periods from it.**

This compact closing chapter covers only the **three high-clarity conceptual ideas**—deliberately skipping the ~15,000 pages of specialized automorphic and Shimura-tower machinery (Papers V–XXVIII).

:::toy Anchor: One `2 × 2` Period Matrix & One Omitted Euler Factor (`guide.tex` Div. 7)
In classical arithmetic geometry, comparing Betti homology and de Rham cohomology on `H_1(𝔾_m, {1, 3})` produces the `2 × 2` period matrix
\[
P_\infty \;=\; \begin{pmatrix} 2\pi i & \log 3 \\ 0 & 1 \end{pmatrix}.
\]
The diagonal entries stay algebraic-twisted, while the off-diagonal **`log 3 = ∫_1^3 dx/x`** records a *genuine extension* (changing the endpoint from `3` to `5` changes `log 3` to `log 5` without changing any Frobenius trace!).

Similarly, removing the Euler factor at `p = 3` from `z ζ(1 + z) = 1 + γ z + O(z²)` yields
\[
z\,\zeta(1+z)\,\frac{1 - 3^{-1-z}}{1 - 3^{-1}} \;=\; 1 + \left(\gamma + \frac{\ln 3}{2}\right) z + O(z^2),
\]
because the derivative of `(1 − p^{−1−z})/(1 − p^{−1})` at `z = 0` is `(ln p)/(p − 1)` (giving **`½ ln 3 ≈ 0.5493`** at `p = 3`, checked in [[C31]]!).
:::

:::principle Idea 1 · One Universal Curve `𝒞_F = [K_F \ Y]` + Deninger Flow (`I, II, IV`, *Reported*)
On `Spec ℤ ×_ℤ Spec ℤ = Spec ℤ`, both projections collapse together, blocking Weil's proof of RH on `C × C`. Family 389 instead constructs a stack quotient `𝒞_F = [K_F \ Y]` from an admissible Euclidean tensor price (Ch. 6's `Def. 2.1` & `Thm 2.2`, [[C31]]):
- **Closed orbits:** Each finite place of norm `q` gives a periodic orbit of length `log q` under the flow `ℝ` (`Z_F = ℝ × K_F`, with `K_F ↠ Gal(ℚ̄/F)`); archimedean places are fixed points.
- **Hilbert–Pólya space from heights:** Pulling back **elliptic families** (`M : y² = x³ − x`, extending CS 7's BSD idea) yields a positive semidefinite height pairing whose completion is a Hilbert space `ℋ` of harmonic `1`-forms. *Why does a canonical section `b(h)` emerge from arbitrary placements?* If a point of height `q` defines `h ∈ ℋ`, two independent placements differ by height `2(q − ‖h‖²)`; averaging `n` independent copies preserves `h` and divides that variance by `n` (law-of-large-numbers collapse!). Pullback scales height by `e^x`, so `e^{−x/2} φ_x^* = e^{i x D}` defines a self-adjoint operator `D`, and Paper IV equates Weil's explicit formula with an alternating trace `∑_v I_v(h) = ℒh(−½) + ℒh(½) − ∑_t m(t) ℒh(it)`.
- **Why finite stabilizers need `SU(2)` (Paper III):** On the split-multiplicative curve `y² + xy = x³ + p`, the first two averaged return traces at `p` are `p^{−1/2}` and `p^{−1}` (`t₂ = t₁²`). If the action factored through `W_{ℚ_p}` alone, a single matrix `B ∈ SL₂(ℂ)` would obey Cayley–Hamilton `tr(B²) = (tr B)² − 2` (at `p = 2`: `−3/2 ≠ 1/2`), failing immediately—making the extra `SU(2)` monodromy factor visible in two lines.
- **Two gauge-fixing surprises (`X`, `XIV`):** Contrary to Arthur's expectation, `Z_F` admits a continuous splitting over `W_F`—yet for any fixed splitting, the primes where the split lift matches the curve's first returns `z_v = (log q_v, h_v)` have **density zero** (`X`). And because doubling all weight-`−1` extension maps preserves finite operators while quadrupling `‖u_P‖²`, **one** nonzero rational height (e.g., `P_* = (25/4, 75/8)` on `y² = x³ − 25x`) pins the entire scale (`XIV`).
- **Independent convergence (Dec 29–30):** Notice that `constantterm/gln-B` (Dec 29, Ch. 7) independently converged on the same structural target—a synthetic curve `Curve L Z` with a continuous flow and height-controlled sections! (Paper I also notes that comparison with Scholze's Gestalt / `(Spec ℤ)^{Weil}_S` remains open.)
:::

:::principle Idea 2 · Does the Choice of Tensor Price Change Arithmetic? (`XXIX`, *Reported*)
Ever since Chapter 1, an alert reader asks: *Strassen's spectrum `Spec(S)` is huge—if we swap one admissible price `F_0` for another `F_1`, do we get different mathematics?* Paper XXIX attacks that question head-on:
1. **Comparing period matrices everywhere:** Fix rational Betti (`B_i`) and de Rham (`D_i`) structures on curves `i = 0, 1`, and ask for rational maps `f_B, f_D` satisfying `f_D P_{0,v} = P_{1,v} f_B` simultaneously at `v = ∞` (`ℂ`) and every `v = p` (`B_{dR,p}`).
2. **A growth-rate test for total agreement:** Let `𝒞 = ⋂_i ℳ_i` be the intersection of systems common to all admissible prices, and let `γ(𝒮) = limsup_n n^{−1} log(1 + t_v(𝒮, n))` measure the exponential growth rate of period transcendence degrees. Paper XXIX claims **`γ(𝒞) = γ(ℳ₀) ⇔ 𝒞 = ℳ_i` for every `i`**—and leaves open whether every pure system or every iterated extension of common simple systems is automatically curve-independent!
3. **Euler's constant `γ`:** Writing `M` for the field of all mixed periods of the curve (which contains Kontsevich–Zagier periods), Paper XXIX claims `trdeg_M M(γ, log(2π)) = 2`—implying Kontsevich and Zagier's conjecture that `γ` is not a period.
:::

## Exercises

:::exercise Exercise 8.1 · Instructive: Compute the Omitted-Prime Shift for `p = 2, 3, 5`
1. Differentiate `g_p(z) = (1 − p^{−1−z}) / (1 − p^{−1})` at `z = 0` to verify `g_p'(0) = (ln p)/(p − 1)`.
2. Evaluate `g_p'(0)` at `p = 2, 3, 5` (checking against [[C31]]).
3. On `P_∞ = [[2πi, log 3], [0, 1]]`, compute `det P_∞` and explain why changing `3 → 5` leaves the determinant and Frobenius traces untouched.

:::hint
Write `p^{−1−z} = p^{−1} e^{−z ln p}` and differentiate at `z = 0`.
:::

:::solution
1. `g_p'(z) = p^{−1} (ln p) e^{−z ln p} / (1 − p^{−1})`. At `z = 0`: `(ln p)/(p − 1)`.
2. `p = 2`: `ln 2 ≈ 0.6931`; `p = 3`: `½ ln 3 ≈ 0.5493`; `p = 5`: `¼ ln 5 ≈ 0.4024` ([[C31]]).
3. `det P_∞ = 2πi` (independent of the upper-right entry!). The off-diagonal `log 3` vs. `log 5` lives purely inside the unipotent extension (Kummer class of `3` vs. `5`), not on the weight-graded diagonal pieces where traces live.
:::
:::

:::exercise Exercise 8.2 · Break-This: Try Dropping `4a` in Rodgers' Test (`[[C31]]`)
Take `D = [[1, 7], [2, 14]]` and `a = 4` (`2^a = 16`, `2^{a−1} = 8`) with `φ = rank` (`w = 1`).
1. Check `rank(D)` and compute the centered residue matrix `R_4 D` (entries in `(−8, 8]`).
2. Check `0 < ‖R_4 D‖₂ < 8` and `rank(R_4 D)`. Why does the naive rule `φ(R_a D) ≤ φ(D)` fail immediately?

:::hint
Only the entry `14` leaves `(−8, 8]`: replace `14` by `14 − 16 = −2`.
:::

:::solution
1. `det D = 14 − 14 = 0`, so **`rank(D) = 1`**. Reducing mod `16` gives **`R_4 D = [[1, 7], [2, −2]]`**.
2. `‖R_4 D‖₂ = √(1 + 49 + 4 + 4) = √58 ≈ 7.6158 < 8`, yet `det(R_4 D) = −2 − 14 = −16 ≠ 0`, so **`rank(R_4 D) = 2 > 1`**! Dropping `4a` breaks admissibility even for ordinary `2 × 2` matrix rank; keeping `4a` (`2 ≤ 16`) leaves headroom for bit-count rounding ([[C31]]).
:::
:::

:::exercise Exercise 8.3 · Creative: Tune the Cutoff in `Thm 2.2` on `diag(1, 2)^⊗k`
For `T = diag(1, 2)` (`h(T) = ½ ln 5 ≈ 0.8047`) and `k = 8`, test dropping all terms divisible by `2^3` (keeping `j ≤ 2` factors of `2`).
1. Compute `rank(D_8)`, price saving per copy `δ = (ln 256 − ln rank(D_8))/8`, and `a_2 = (3 ln 2)/8`, verifying `a_2 ≤ h(T)` ([[C31]]).
2. What happens as `k → ∞` if you keep `j ≤ p k` for any fixed `p ∈ (0, ½)`?

:::hint
Use Stirling / binary entropy: `C(k, ≤ pk) ≈ 2^{H_2(p) k}` where `H_2(p) = −p log₂ p − (1−p) log₂(1−p)`.
:::

:::solution
1. `rank(D_8) = 1 + 8 + 28 = 37`, so `δ = (ln 256 − ln 37)/8 ≈ 0.2418 > 0`, and `a_2 = (3 ln 2)/8 ≈ 0.2599 ≤ 0.8047 = h(T)`!
2. Asymptotically, `δ → (1 − H_2(p)) ln 2 > 0` for every `p ∈ (0, ½)`, while `a_2 → p ln 2 < ½ ln 2 ≈ 0.3466 < 0.8047 = h(T)`—confirming `Thm 2.2` with comfortable room to spare!
:::
:::

:::limit Conceptual Limit & Scope Audit (`lean/docs/389.md`)
- **Derived & Checked ([[C31]]):** `[[1, 2^{a−1}−1], [2, 2^a−2]]` rank jump inside `‖R_a D‖₂ < 2^{a−1}`, `diag(1, 2)^⊗8` in `Thm 2.2`, and the `(ln p)/(p − 1)` Euler-factor slope.
- **Followed:** `I/paper.tex:1148–1192` (`Def. 2.1` & `Thm 2.2`).
- **Reported / Unverified Scope:** `lean/docs/389.md` lists 11 comparator links covering **Papers I–VIII and XI–XIII** (not IX–X or XIV–XXIX). Papers V–XXVIII (~15,000+ pages of Shimura towers, `E_8`/`F_4` transfer, `p`-adic local Langlands, and higher Chow groups) are **not** audited here, and Family 389 inherits Part I's unverified foundational walls alongside its own vast new architecture.
:::

:::source In `openai/math@a2bbc6fd79`
- **Family 389 (Dec 30, 2026):** `guide/guide.tex` (Divs. 1–3 & 5–7 conceptual sections read, ~1,400 of ~2,700 lines; technical middles of Divs. 2, 4, 5, 6 and Papers V–XXVIII unread), `I/paper.tex:1125–1192` (Bryant–Tupper citation, J. Rodgers Dec 15 admissibility test, `Thm 2.2`), and `lean/docs/389.md`.
- **Earlier spine cited by `guide.tex`:** `EuclideanPrices` (Ch. 1–3), `AdelicTensorComparison` (Ch. 6), `DedekindERH` (CS 5), `ArtinInterpolation` / `BSDElliptic` / `SyntheticComparison` (CS 7).
:::
