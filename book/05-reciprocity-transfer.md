# Chapter 5: Reciprocity & Transfer — From Tensor Rank to Number Fields

Suppose you hold a powerful **two-error tensor bound** from Chapter 4: *"if \(Y = Z + G + E\) with \(G \in 2^q\mathbb{Z}\), \(Z \in 2^{-b}\mathbb{Z}\), and \(\|E\|_F \le \varepsilon\), then \(Z\) cannot have small rank (or small price)."*

How on earth does that say anything about algebraic numbers in a number field \(K\) (like \(\mathbb{Q}(\sqrt{2})\) or \(\mathbb{Q}(\zeta_m)\)), where you care about **real embeddings** \(\sigma: K \hookrightarrow \mathbb{C}\), **height** \(M\), and **prime divisibility**?

That translation is the **Transfer Machine** (`ATG §16`). It runs on a classic three-piece engine:
1. **Product Formula (Scalar Shadow):** Why huge congruence at one place forces huge height somewhere.
2. **Banaszczyk Covering Lemma:** How to turn a divisibility gap into a nonzero algebraic multiplier \(\xi \in \mathcal{O}_K\) whose *trace* lands inside \(2^q\mathbb{Z}\) while staying bounded at infinity.
3. **Laurent Truncation via Lagrange Interpolation:** How to round complex parameters to \(s\) binary digits **without** triggering the `b ≥ q` denominator blowup from Chapter 4!

:::toy Anchor: The 1-Dimensional Scalar Liouville Shadow
Before touching a single tensor, watch the product formula work on a *single number* \(c \in K^\times\).
Suppose \(c\) has logarithmic height at most \(M\) (using base-2 logs: \(h_2(c) = \sum_v n_v \log_2^+ |c|_v \le M\)), and suppose \(c\) is \(2^{-Q}\)-tiny on a subset of archimedean places of total weight \(\rho \in (0, 1]\).

By the **product formula**, \(\sum_v n_v \log_2 |c|_v = 0\). Split the sum into:
- The tiny archimedean places: contribute \(\le -\rho Q\).
- All other places: contribute \(\le \sum_v n_v \log_2^+ |c|_v \le M\) (in fact, even bounding the remaining archimedean part by \((1-\rho)M\) and finite part by \(M\) gives \(\le (2-\rho)M\)).

Therefore:
\[
0 \;\le\; -\rho Q + 2M \quad\Longrightarrow\quad \rho\,Q \;\le\; 2M.
\]
Try \(c = (\sqrt{2} - 1)^{10}\) in \(K = \mathbb{Q}(\sqrt{2})\) (checked in [[C15]]!): it's a unit of \(\mathcal{O}_K\) (all finite \(|c|_v = 1\)), tiny at \(\sigma_1\) with weight \(\rho = 1/2\), and huge at \(\sigma_2\) with height \(M = Q/2\), so \(\rho Q = M \le 2M\).

**The goal of tensor transfer** is to reproduce \(\rho Q \le C \cdot M\) **not** for a single scalar, **not** by naive elimination, **but** by packing a huge tensor decomposition into a trace \(\operatorname{Tr}(\xi T^t) \in 2^q \mathbb{Z}\) so the Chapter 4 lower bound forces a contradiction if \(Q\) is too big!
:::

:::principle The Three Gears of the Transfer Machine (`ATG §16`)

**Gear 1 · Banaszczyk Covering Lemma (`Lemma 16.3`, [[C16]]):**
We need an algebraic integer \(\xi \in \mathcal{O}_K\) (or lattice vector in an ideal/dual lattice) that puts a big power of `2` into the trace while staying small enough at archimedean places so Hadamard's bound doesn't explode.
In a number field \(K\) of degree \(r = [K:\mathbb{Q}]\) and discriminant \(\operatorname{disc} K\), Minkowski's lattice \(L\) scaled by placewise radii \(2^{r_v}\) has dual shortest vector bounded by AM–GM:
\[
\sum_v d_v r_v \;\ge\; \log_2\!\bigl(r\,|\operatorname{disc} K|^{1/r}\bigr) \;\Longrightarrow\; \lambda_1(L^*) \;\ge\; r,
\]
so Banaszczyk's transference theorem bounds the covering radius by \(r/(2\lambda_1) < 1\)! (Check concrete numbers on \(\mathbb{Q}(\sqrt{5})\), \(\mathbb{Q}(\sqrt{2})\), and \(\mathbb{Q}(i)\) in [[C16]].)

**Gear 2 · The `g < 1/√15` Covering Budget (`Theorem 16.4`, [[C11]]):**
Why is there a mysterious constant \(1/\sqrt{15} \approx 0.2582\) in `ATG`?
Under the scaling \(\rho Q = \gamma H_{\text{size}} / g^4\) (with \(\gamma = 1\) in the baseline case), selecting the active trace components contributes a positive signal of \(\gamma / (3g^2)\), while paying for the covering radius (`1`) and the four archimedean/truncation/error losses (`4`) subtracts `5`:
\[
\text{Net budget} \;=\; \frac{\gamma}{3g^2} - 1 - 4 \;>\; 0 \quad\Longleftrightarrow\quad g \;<\; \sqrt{\frac{\gamma}{15}}.
\]
Slide \(g\) and \(\gamma\) below to watch the budget cross zero right at \(1/\sqrt{15}\)!

**Gear 3 · Rounding Parameters, *Not* Products (`Lemma 16.2`, [[C22]]):**
Wait—here is the subtlest trap in all of arithmetic tensor geometry!
Suppose your tensor entries are **products of \(d\) numbers**, each rounded to \(s\) binary digits (i.e., living in \(2^{-s}\mathbb{Z}\)).
If you expand the product, the result lives in **`2^{-ds}ℤ`**—meaning the denominator exponent is **`b = ds`**, which blows right past \(q\) and triggers Chapter 4's `2×2` impostor! (And remember Case Study 3: naive entrywise flooring of \(\frac{1}{32}\begin{psmallmatrix}25&35\\35&49\end{psmallmatrix}\) jumps from rank `1` to `det = -1`!)

**Lemma 16.2's astonishing fix:** Replace the base `2` by a formal indeterminate \(z\)! Keep the rounded parameters **factored** inside a Laurent polynomial \(W(z) = \sum_{e=-ds}^{ds} c_e z^e\) of degree at most `2ds`.
Then the truncated matrix you actually want—\(Z_0 = [z^{\ge -b} W(z)]_{z=2}\), keeping only exponents \(\ge -b\)—is a **linear functional** on the `(2ds + 1)`-dimensional space of Laurent polynomials!
So **Lagrange interpolation** at any `2ds + 1` distinct nodes \(x_1, \dots, x_{2ds+1}\) writes \(Z_0\) *identically* as a fixed linear combination of full, **untruncated** evaluations:
\[
Z_0 \;=\; \sum_{k=1}^{2ds+1} \lambda_k\,W(x_k)!
\]
Every single \(W(x_k)\) stays factored (small rank/price!), and the discarded \(e < -b\) tail vanishes **exactly**!
:::

[[WIDGET:covering-budget]]

Test Gear 3 directly in Lab 4 below—pick any Laurent polynomial of degree `ds = 3` (7 nodes), throw away the negative tail \(e < -b\), and watch Lagrange interpolation reconstruct \(Z_0\) to machine precision from the 7 untruncated evaluations (checked in [[C22]]):

[[WIDGET:lab-transfer-toy]]

:::axisswap What Happens in `𝔽_q(t)` or for Finite-Prime Transfer?
- **Finite-prime transfer (`ATG Thm 16.7`):** Swap archimedean smallness (`|c|_∞ ≤ 2^{-Q}`) for **`p`-adic smallness** (`|c|_p ≤ p^{-Q}`). Almost nothing changes! The covering lemma still builds \(\xi \in \mathcal{O}_K\) sending the target into `2^q ℤ` (at the auxiliary prime `2`, distinct from `p`), and the Laurent truncation still protects `b ≪ q`.
- **Single-flattening vs. hypergraph transfer (`ATG Thm 16.5` vs `Thm 16.4`):** Notice `ATG` offers a **bypass lane**! Theorem 16.5 only invokes **Theorem 2.1** (a single matrix cut!) instead of full modular flats (Theorem 5.8). Its constant is slightly looser, yet it avoids **Unverified Wall 2** completely—making it the single highest-priority path for an independent verifier!
- **Function field `𝔽_q(t)`:** Replace Banaszczyk's lattice covering lemma with **Riemann–Roch** on a curve (exact dimension count instead of Gaussian transference!) and replace `2`-rounding with formal truncation in `t`. The exact same `ds + 1` interpolation trick applies—in fact over `𝔽_q(t)` it's just ordinary polynomial interpolation!
:::

:::exercise Break-This: Why Can't You Use `b = ds`, and How Many Interpolation Nodes Do You Need?
Suppose a tensor product combines \(d = 4\) factors, each rounded to \(s = 5\) binary digits (so each factor involves powers \(z^{-5}, \dots, z^5\)), and you want to keep only precision \(b = 2\) (i.e., `Z_0 ∈ 2^{-2}ℤ`).

1. If you expand the product naively, what is the worst-case denominator exponent? If \(q = 15\), what happens to Chapter 4's single-cut bound \(q/(q+b)\)?
2. Using Lemma 16.2, how many untruncated evaluations \(W(x_k)\) are needed to isolate \([z^{\ge -2} W(z)]_{z=2}\) *exactly*—regardless of how tiny \(b\) is?
3. What if you try to get away with only `2ds` evaluations instead of `2ds + 1`?

:::hint
Count the exponents from \(-ds\) to \(+ds\) inclusive! For part 3, think of the Laurent polynomial \(P(z) = z^{-ds} \prod_{k=1}^{2ds} (z - x_k)\).
:::

:::solution
1. Expanding `d = 4` factors with exponent `-5` produces \(z^{-20}\), so naive denominator exponent is `b = ds = 20`. Against `q = 15`, **`b > q`**! Chapter 4's fraction drops to \(q/(q+b) = 15/35 \approx 0.429\), destroying the rank bound (and even for a `2×2` matrix, the impostor slips straight through).
2. Exponents run from `-20` to `+20` inclusive—that's `2ds + 1 = 41` basis monomials. You need **41** distinct nonzero nodes \(x_1, \dots, x_{41}\). That number grows only *polynomially* (`O(ds)`), **not** exponentially, and keeps the *effective* price bounded by a sum of 41 factored terms (only `log₂(41) ≈ 5.36` extra bits!).
3. With only `2ds = 40` nodes \(x_1, \dots, x_{40}\), the nonzero Laurent polynomial \(P(z) = z^{-20} \prod_{k=1}^{40} (z - x_k)\) vanishes at *every* evaluation node \(x_k\), so any linear combination \(\sum \lambda_k P(x_k)\) returns `0`—yet \([z^{\ge -2} P(z)]_{z=2}\) is generally nonzero (e.g., its leading `z^{20}` term is `1`!). So `2ds + 1` is **sharp**.
:::
:::

:::limit Conceptual Limit: The Covering Constant `1/√15` Needs Huge Parameters
Look at what the transfer inequality outputs: \(\rho Q \ge H_{\text{size}} / g^4\) (for small \(g < 1/\sqrt{15}\)). In practice, the `g^{-4}` blowup and the `O(ds)` Lagrange evaluations multiply together with the field degree and height—so transfer bounds are easy to apply **asymptotically** (producing ineffective or multiply-exponential contradictions), whereas getting *usable* constants in concrete Diophantine theorems (*abc* `Theorem A`, Leopoldt) requires monumental case-specific care (Part II, Case Studies 3–4). And note that `TransferLaws` in Lean formalizes a **shadow** of this pipeline rather than every detail of Lemma 16.2.
:::

:::source In `openai/math@25d68c071b48`
- **Scalar Liouville shadow:** `atg/main.tex` §1.3. Checked in [[C15]].
- **Lemma 16.2 (Laurent truncation via Lagrange):** `atg/main.tex` §16.1–16.3. Checked in [[C22]].
- **Lemma 16.3 (Banaszczyk covering):** `atg/main.tex` §16.2. Checked in [[C16]].
- **Theorem 16.4 (`g < 1/√15`), Thm 16.5 (single-flattening bypass), Thm 16.7 (finite-prime):** `atg/main.tex` §16.3–16.4 (`log₂` bits). Budget checked in [[C11]].
- **Outside reading:** W. Banaszczyk, *New bounds in some transference theorems in the geometry of numbers* (Math. Ann. 1993); E. Bombieri & W. Gubler, *Heights in Diophantine Geometry* (product formula & adeles).
:::
