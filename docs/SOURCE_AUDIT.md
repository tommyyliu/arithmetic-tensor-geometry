# Primary Source Audit (`openai/math` at `25d68c071b48`)

All theorem numbers, symbol conventions, Lean scope claims, and bibliography citations in this repository are reconciled directly against the primary LaTeX and Lean sources in `openai/math` at commit `25d68c071b48`.

## 1. Primary Manuscripts Audited

| Short Name | Manuscript (`preprints/` at `25d68c071b48`) | Date | Log Base | Key Results Used |
| --- | --- | --- | --- | --- |
| **Euclidean** | `Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026` | 24 Nov 2026 | $\log_2$ (bits) | Thm 1.1 (`thm:main`), Thm 1.2 (`thm:flats`), Prop 3.3, Thm 4.1 (`thm:crossing`), Thm 4.3 (`thm:geometry`), Thm 5.3 (`thm:flatlaw`), §11–16 |
| **ATG** | `Arithmetic-tensor-geometry-December-11-2026` | 11 Dec 2026 | $\log_2$ (bits; App. B uses $\ln$) | §1.1 (little CW decoy), Thm 1.1 (`thm:geometric-cost`), Thm 2.1 (`thm:robust-cut-rank`), Def 5.1 ($\preceq_{\mathrm{M}}$), Thm 5.8, Thm 8.1 (`thm:modular-hyper`), Lem 16.2–16.3, Thm 16.4–16.7, Cor 16.8–16.9 |
| **Adelic** | `Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026` | 11 Dec 2026 | $\ln$ (nats) | Thm A.1 (`thm:Aprices`), $P_v$ direct-sum rule $\operatorname{soft}_{W(S)+\lambda/2}$ at $\infty$ vs. $\operatorname{soft}_{W(S)}$ at finite places, Lem A.11 |
| **Simultaneous** | `Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026` | 14 Dec 2026 | $\ln$ (nats) | §1 matrix case, Def 1.2, Thm 1.3 (`thm:A3`), global $(v, P_1)$ over $\overline{\mathbb{Q}}$ across all $\lambda > 0$ (finite places only; no $\lambda/2$) |
| **MM 9/4 (Aside)** | `The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026` | 24 Nov 2026 | $\log_2$ (bits) | `intro.tex` §1.3 (`prop:tripod`): why Euclidean flats cap at ratio $2$ while a unit-arm CAT(0) tripod achieves $6 / (8/3) = 9/4$ |

## 2. Lean Scope & Discrepancies Verified

Files audited: `lean/docs/379.md`, `lean/docs/382.md`, `lean/OAI/Hierarchy/PrimeFlats.lean`, `lean/OAI/LinearAlgebra/SpectralBooks/GaussianLower.lean`, `lean/OAI/NumberTheory/Transcendence/Tensor/Price.lean`, `lean/OAI/NumberTheory/Transcendence/Tensor/Robust/Spec.lean`, `Final.lean`, and `Schanuel/Proof.lean`.

1. **Outdated theorem pointer in `Spec.lean`:** The module docstring (`Spec.lean:10`) cites *"Theorem 6.4 of the robust Euclidean paper"*, which does not exist in `atg/main.tex` (where §6 ends at Lemma 6.2 and the modular two-error bound for shared labels is **Theorem 8.1**, `modular:thm:modular-hyper`).
2. **Synthetic supply `TP` vs. spectral functionals:** Rather than formalizing modular $k$-flats (ATG Part III / Thm 5.8), `Price.lean` defines an upper-bound predicate `TP` via short sums of exact wire restrictions (`W.cost >= 0`), and `Final.lean` / `Grid.lean` constructs an explicit $R \times R$ triangular grid amplifier for wire and triple labels to prove `RobustPrice`. Consequently, `TP L 0 0` holds for the zero tensor (nonnegative cost), whereas the prose papers set $H(0) = -\infty$ ($F(0) = 0$).
3. **Finite-dimensional flats in Lean:** `379.md:17` explicitly records that Lean formalizes finite-dimensional Euclidean charts in CAT(0) spaces (`PrimeFlats.lean`), leaving the infinite-dimensional real Hilbert space extension (`euclidean` Thm 1.1 / §6) unformalized.
4. **High-level family scope (`382.md:24`):** Lean Comparator statements for Family 382 cover downstream transcendence theorems (e.g. Schanuel, $p$-adic Schanuel, odd zeta values) conditional on internal interfaces, and explicitly do *not* formalize general tensor bounds or adelic comparison of Hodge filtrations.

## 3. Notation & Equation Reconciliations

* **The undefined `s` in Single Cut (`ATG §2`, Theorem 2.1):** On an $r \times r$ identity block of $Y$ where $\|E_0\|_F \le \epsilon\sqrt{r}$, define $B = Z_0 + G_0 = I_r - E_0$ and **$s := \operatorname{rank} B$** ($s \ge (1-\epsilon^2)r$). Expanding a nonzero $s \times s$ minor $D$ of $B$ yields $|D| \ge 2^{q(s-R)-bR}$ and $|D| \le (1 + \epsilon\sqrt{r/s})^s$.
* **Spectral point symbols:** `euclidean/` denotes a spectral point by $F$ ($F_S$) with $H(T) = \log_2 F(T)$ (using $\varphi$ only in Lemma 10.3), whereas `atg/` §2 uses $\varphi$ and $H = a\log_2\varphi$.
* **Little Coppersmith–Winograd location:** Appears in `atg/main.tex` §1.1 (not `euclidean/`), though introduced in Part I of our guide for immediate pedagogical contrast with cut ranks.
* **Transfer size bound letter:** `atg/main.tex` Theorem 16.4 writes the condition as $\rho Q \ge H/g^4$ where $H$ is the tensor size bound (`size(T) <= H`); our explainer keeps $H_{\text{size}}$ distinct from price $H(T)$ to prevent symbol collision.
* **Attributions in primary `.tex` sources:**
  * `euclidean/references.bib`: cites **Claude (Anthropic)** (*A $2^{o(n)}$ time algorithm for 3-SAT*, Hexagon preprint `2610.00577v1`, Oct 27, 2026, Appendix B) and **Kirill Khoruzhii** (*Crossing decomposition for subquadratic noncommutative circuits*, Nov 2/4, 2026) for the fermionic crossing construction.
  * `atg/main.tex` & `simultaneous/main.tex`: cite **Bryant–Tupper** (diversities / mean-width diversity) and **H. Zhou** (`arXiv:2611.38525v3`, 2026).
