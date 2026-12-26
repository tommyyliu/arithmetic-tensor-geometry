# Chapter 6: Local Laws & the Adelic Product Formula

Chapters 1–5 worked one prime at a time: pick a single congruence modulus `2^q`, control denominators `b`, pay a Banaszczyk tax, and export a bound at one archimedean or `p`-adic place. That works brilliantly when one prime carries the whole contradiction (like Leopoldt, Case Study 3)—and runs out of steam when an arithmetic obstruction is spread across **infinitely many primes at once** (like *abc* and *ERH*, Case Studies 4–5).

The December 2026 **Adelic** and **Simultaneous** papers make a radical conceptual leap: **stop treating primes as separate ad-hoc perturbations, and replace them with random local prices \(P_v\) at every place \(v\) of a number field \(K\) simultaneously!**

And notice the unit change right at the door: starting in `Adelic`, `Simultaneous`, and *abc*, the papers switch from `log₂` (**bits**) to **`ln` (nats)**.

:::toy Anchor: One Diagonal Matrix & One Missing `λ/2`
Forget tensors for 30 seconds and look at a `q × q` integer matrix \(T\) of rank \(q\) with Smith diagonal factors \(d_1, \dots, d_q \in \mathbb{Z}_{>0}\) (for instance \(T = \operatorname{diag}(1, p^m)\), so \(q = 2\)).

At each prime \(p\), pick a scale parameter \(\lambda > 0\) and measure how "small" the singular values are `p`-adically via the **depth loss**:
\[
\operatorname{loss}_p(T; \lambda) \;:=\; \ln\!\left(\frac{q}{\sum_{j=1}^q |d_j|_p^\lambda}\right).
\]
Check what happens on \(T = \operatorname{diag}(1, p^m)\):
- At \(\lambda \to 0\): every \(|d_j|_p^0 = 1\), so \(\operatorname{loss}_p = \ln(2/2) = 0\).
- At \(\lambda \to \infty\): \(|p^m|_p^\lambda \to 0\), so \(\operatorname{loss}_p \to \ln(q / \operatorname{rank}_p(T)) = \ln(2/1) = \ln 2\)!

Now sum across **all primes** \(p\)! Because \(\prod_p |d_j|_p^{-1} = d_j\) (the scalar product formula!), AM–GM on the `q` factors and Hadamard's inequality \(\prod_j d_j^2 = \det(T)^2 \le \prod_i \|row_i\|_2^2 \le (\|T\|_F^2 / q)^q\) give a remarkably sharp **matrix adelic bound** (checked in [[C9]]!):
\[
\sum_p \ln\!\left(\frac{q}{\sum_{j=1}^q |d_j|_p^\lambda}\right)
\;\le\; \frac{\lambda}{2}\ln\!\left(\frac{\|T\|_F^2}{q}\right)
\;\le\; \lambda \ln \|T\|_F.
\]
**Pause and stare at that `1/√q` inside the middle term!**
For `T = I_q` (the identity matrix of size `q`!), \(\|I_q\|_F = \sqrt{q}\), so:
- The **middle bound** gives \(\frac{\lambda}{2} \ln(q / q) = 0\)—**exact!**
- The **naive right-hand bound** gives \(\lambda \ln \sqrt{q} = \frac{\lambda}{2} \ln q > 0\)—it overshoots by **exactly \(\frac{\lambda}{2}\ln q\)**!
(By the way, that middle term is a classic Arakelov / **Bost–Chen** height-slope inequality, and the `perelmanai/atg` textbook drops the `1/√q` sharpening on p. 80!)

Now drag the widget below (toggle **Nats ↔ Bits** to verify the unit shift!) and watch the exact curve for `diag(1, p^m)` and scrambled unimodular matrices.
:::

[[WIDGET:padic-depth]]

:::principle Why `𝔼[P_v(T)]` and `+λ/2` Exist (Adelic Thm A.1)
When you generalize the matrix inequality above from a `2`-party matrix \(T\) to an arbitrary **`S`-party tensor** \(T\) over a totally imaginary number field \(K\), two genuinely new phenomena appear:

1. **Random local prices (`𝔼[P_v]` instead of a single `P_v`):**
   At each place \(v\), you don't get one deterministic valuation \(P_v\) matching the global geometric price \(H(T)\); you get a **probability distribution** over local prices \(P_v\) obeying the local soft-max sum rule (with threshold `soft_{W(S)}` at finite places \(v\)).
   Why a *random* law? Because in the proof (`Adelic §§A7–A8`), taking an average over random parity checks / coset masks is what kills unwanted norm mass (check [[C18]]: `k` independent binary parity checks cut survival probability by exactly `2^{-k}`!). Then compactness extracts a law whose **expectation** beats the global price \(H(T)\) when summed over all places:
   \[
   \sum_v n_v\,\bigl(\mathbb{E}[P_v(T)] - H(T)\bigr) \;\ge\; 0.
   \]
   Wait: check the sign! At *finite* places \(v\), an integral tensor has small `v`-adic norm, so \(P_v(T) \le W(S)\ln d\) (it *saves* compared to \(H(T)\)). At the *archimedean* places \(v \mid \infty\), large entries push \(P_v(T)\) *above* \(H(T)\). The inequality says the archimedean cost always **pays** for the finite-place savings—never letting you cheat the product formula on tensors!

2. **Why `+λ/2` appears *only* at infinity:**
   Check the test tensor \(\Delta_S(q)\) (a shared-label diagonal of size `q` with `1`s on the diagonal)!
   - At every finite prime \(v\), all entries are `1`, so \(|1|_v = 1\) and the finite norm is `1` (`ln 1 = 0`).
   - At an archimedean place \(v \mid \infty\), the Frobenius norm is **\(F_\infty(\Delta_S(q)) = \sqrt{q}\)**—NOT `q`!
   - Scaling the local norm by \(\lambda\) shifts the local price at \(\infty\) by \(\lambda \ln F_\infty(\Delta_S(q)) = \frac{\lambda}{2} \ln q\) (checked in [[C18]]!).
   That is why **Adelic Thm A.1** writes `soft_{W(S) + λ/2}` at `v | ∞` and plain `soft_{W(S)}` at finite `v`! Drop the `λ/2` shift and the theorem fails immediately on \(\Delta_S(q)\) (see [[C28]]!).
:::

:::axisswap Single Number Field (`Adelic Thm A.1`) vs. All of `ℚ̄` (`Simultaneous Thm 1.3`)
Compare the two December 2026 adelic theorems side by side—people routinely confuse them!

| Feature | **Adelic `Thm A.1` (Dec 11)** | **Simultaneous `Thm 1.3` (Dec 14)** |
| --- | --- | --- |
| **Base field** | Fixed totally imaginary number field \(K\) | Algebraic closure \(\overline{\mathbb{Q}}\) (all \(K\) at once) |
| **Scope of tensors** | Fixed finite list / tensor over \(K\) | **All** integral tensors simultaneously |
| **Scale parameter \(\lambda\)** | Fixed \(\lambda > 0\) | **All** \(\lambda > 0\) simultaneously |
| **Archimedean shift** | Explicitly keeps `+\lambda/2` at \(v \mid \infty\) | Stated for **finite places only** (no `λ/2` term!) |
| **Used directly by** | *abc* (`prices:input`) and ERH (`[ACH] Thm A.1`) | Standalone generalization (not yet cited by Dec 11 papers) |

Notice the date clue too! `Simultaneous` is dated **Dec 14, 2026**—three days *after* *abc* and *ERH* (Dec 11), which is why neither cites it! And when ERH wants a simultaneous `H` over \(\overline{\mathbb{Q}}\) in **ERH Thm 4.2**, it rolls its own Tychonoff compactness upgrade directly from `Adelic Thm A.1(1)–(3)`.
:::

:::exercise Break-This: Why Does Dropping `+λ/2` Break `Adelic Thm A.1`?
Evaluate both sides of the local-to-global inequality on the diagonal tensor \(T = \Delta_S(q)\) with \(q = 8\), \(\lambda = 2\), and normalized weights \(\sum_{v \mid \infty} n_v = 1\) (say \(K = \mathbb{Q}(i)\)).

1. Compute the finite-place contribution \(\sum_{v \nmid \infty} n_v \mathbb{E}[P_v(\Delta_S(8))]\) assuming pure `v`-adic normalization (`0` on `1`s).
2. Compute the Frobenius-scaled archimedean penalty \(\lambda \ln F_\infty(\Delta_S(8))\).
3. Show what happens if you compare the wrong unshifted threshold `0` against `-\lambda \ln \sqrt{8}`, versus the corrected shift `+\frac{\lambda}{2}\ln 8`.

:::hint
Since \(\Delta_S(q)\) has `q` nonzero entries each equal to `1`, \(F_\infty(\Delta_S(q)) = \sqrt{1^2 + \cdots + 1^2} = \sqrt{q}\).
:::

:::solution
1. Every entry of \(\Delta_S(8)\) is `1`, so every finite place has unit norm and gives contribution `0`. (Its normalized global price over `W(S)` cancels identically with `soft_{W(S)}` at finite `v`.)
2. At infinity, \(F_\infty(\Delta_S(8)) = \sqrt{8}\), so \(\lambda \ln F_\infty(\Delta_S(8)) = 2 \ln\sqrt{8} = \ln 8 \approx 2.0794\) nats.
3. Without the `+\frac{\lambda}{2}\ln q` shift in the archimedean `soft` rule, subtracting the archimedean term leaves `0 − 2 ln √8 = −2.0794 < 0`—a direct violation! (This exact failure is executable check [[C28]].) Restoring `+\frac{\lambda}{2}\ln 8 = +\ln 8` yields `0`—**exact equality**, proving that the `\lambda/2` term is **sharp**, not slack!
:::
:::

:::limit Conceptual Limit: Two Huge Unverified Walls Sit Right Here
Everything about `diag(1, p^m)` ([[C9]]), parity-check norm decay ([[C18]]), and the `λ/2` sharpness ([[C28]]) is elementary and verified. Beyond those tests lie **Unverified Wall 3** and **Unverified Wall 4**:
- **Wall 3 (`Adelic §§A7–A8`):** Proving that regularized soft-max functionals converge via compactness to a random law family `(P_v)` with exact shared-label equality—and `lean/docs/382.md:24` explicitly notes that neither general tensor bounds nor adelic Hodge comparison are formalized in Lean.
- **Wall 4 (`Simultaneous §2`):** Running Prokhorov compactness over an exhaustion \(\overline{\mathbb{Q}} = \bigcup K_j\) while closing uncountably many constraints across all real \(\lambda > 0\) and all finite placements in \(\mathbb{R}^2\) without letting null sets slip through.

If you are choosing where to spend serious refereeing energy, **Walls 3 and 4 are ground zero.**
:::

:::source In `openai/math@25d68c071b48`
- **Matrix adelic depth bound & Bost–Chen sharpening:** `simultaneous/main.tex:96-103, 257-278` (§1, `ln` nats). Checked in [[C9]].
- **Adelic comparison over `K` (`+λ/2`):** `adelic/main.tex:453-461, 1683-1838` (**Theorem A.1**, **Lemma A.11**, `ln` nats). Checked in [[C18]].
- **Simultaneous comparison over `ℚ̄`:** `simultaneous/main.tex` (**Theorem 1.3**, finite places only, `ln` nats).
- **Lean status:** Unformalized (`lean/docs/382.md:24`).
- **Outside reading:** J.-B. Bost & H. Chen, *Concerning the semistability of tensor products in Arakelov geometry* (2013), for classical slope inequalities matching the `1/√q` sharpening.
:::
