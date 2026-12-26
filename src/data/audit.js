export const SOURCE_PAPERS = [
  {
    short: 'Euclidean',
    title: 'Euclidean geometry in the asymptotic spectrum of tensors',
    date: '24 Nov 2026',
    family: 'Family 379',
    logBase: 'log₂ (bits)',
    path: 'preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026',
    role: 'Defines spectral spaces, proves ℓ² / CAT(0) rigidity, proves the mean-width law (Thm 5.3), and constructs spectral flats (Thm 1.2).',
  },
  {
    short: 'ATG',
    title: 'Arithmetic tensor geometry',
    date: '11 Dec 2026',
    family: 'Family 382',
    logBase: 'log₂ (bits; App. B uses ln)',
    path: 'preprints/Arithmetic-tensor-geometry-December-11-2026',
    role: 'Stabilizes the lower bound under tiny Frobenius + 2^qℤ errors (Thm 2.1, Thm 8.1) and lifts it to archimedean & p-adic number-field transfer (Thm 16.4, Thm 16.7).',
  },
  {
    short: 'Adelic',
    title: 'Adelic comparison for tensors and Hodge filtrations',
    date: '11 Dec 2026',
    family: 'Family 382',
    logBase: 'ln (nats)',
    path: 'preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026',
    role: 'Replaces local norms by random local prices Pᵥ over totally imaginary K, proving ∑ᵥ nᵥ (𝔼[Pᵥ(T)] − H(T)) ≥ 0 with +λ/2 at infinity (Thm A.1).',
  },
  {
    short: 'Simultaneous',
    title: 'Simultaneous adelic comparison and arithmetic tensor geometry',
    date: '14 Dec 2026',
    family: 'Family 385',
    logBase: 'ln (nats)',
    path: 'preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026',
    role: 'Passes to ℚ̄ and constructs one global H and one finite-place law per prime p simultaneously across all integral tensors and all scales λ > 0 (Thm 1.3).',
  },
];

export const JUSTIFICATION_LEDGER = [
  { claim: 'Spectral axioms & soft-max sum rule', source: 'Euclidean §2.1, ATG §1.1', grade: 'derived', lean: 'Price.lean (TP synthetic)', checks: ['C3'] },
  { claim: 'Mean width W(S) = perim(conv S)/2 in ℝ²', source: 'Euclidean §1, §5.2', grade: 'derived', lean: 'Price/Width.lean (finite dim)', checks: ['C1', 'C13'] },
  { claim: 'Little Coppersmith–Winograd fools all cuts (d ≥ 25)', source: 'ATG §1.1 (not Euclidean)', grade: 'derived', lean: 'None', checks: ['C2'] },
  { claim: 'Cut integrals overshoot sum-rule ceiling on sums', source: 'Euclidean / ATG App. A', grade: 'derived', lean: 'None', checks: ['C4'] },
  { claim: 'Exterior algebra leg moving Dⱼ Lᵢ + Lᵢ Dⱼ = δᵢⱼ I', source: 'Euclidean §3.2–3.3 (Prop 3.3)', grade: 'derived', lean: 'WireGeometry', checks: ['C8'] },
  { claim: 'Fermionic crossing decomposition & c = π/(√3 ln 2)', source: 'Euclidean §4.1 (Thm 4.1)', grade: 'reconstructed', lean: 'None', checks: ['C14', 'C20'] },
  { claim: 'Dual parallelogram crossing forces ℓ² & CAT(0)', source: 'Euclidean §4.2–4.3 (Lem 4.2, Thm 4.3)', grade: 'derived', lean: 'WireGeometry / CAT(0)', checks: ['C5', 'C10'] },
  { claim: 'Behrend 3-AP restriction & Schneider density → Thm 5.3', source: 'Euclidean §5.1–5.2 (Thm 5.3)', grade: 'derived', lean: 'Price/Width.lean', checks: ['C12'] },
  { claim: 'Existence of finite-dim spectral flats (and Hilbert extension)', source: 'Euclidean §7–16 (Thm 1.1, Thm 1.2)', grade: 'reported', lean: 'PrimeFlats.lean (finite dim only)', checks: [] },
  { claim: '2×2 rank-1 denominator impostor & single-cut bound (s = rank(Iᵣ − E₀))', source: 'ATG §2 (Thm 2.1)', grade: 'derived', lean: 'BlockSpec (asymptotic)', checks: ['C19', 'C6'] },
  { claim: 'Modular flats in ℝᵏ via compression & diagonalisation', source: 'ATG Part II–III (Thm 5.8, §§9–15)', grade: 'reported', lean: 'Bypassed via Grid.lean', checks: [] },
  { claim: 'Random signed permutations & Grid.lean discrete integration', source: 'ATG §8.2 & Grid.lean:211–235', grade: 'derived', lean: 'Grid.lean (exact)', checks: ['C21'] },
  { claim: 'Fine two-error modular bound for shared labels', source: 'ATG §8 (Thm 8.1) & §1.2 (Thm 1.1)', grade: 'followed', lean: 'Spec.lean (RobustPrice)', checks: ['C7'] },
  { claim: 'Banaszczyk covering lemma in adeles of K', source: 'ATG §16.2 (Lem 16.3)', grade: 'followed', lean: 'TransferLaws (shadow)', checks: ['C16'] },
  { claim: 'Lemma 16.2 Laurent truncation via exact Lagrange interpolation', source: 'ATG §16.1–16.3 (Lem 16.2)', grade: 'derived', lean: 'None', checks: ['C22'] },
  { claim: 'Archimedean & finite-prime transfer (ρQ ≥ H_size / g⁴)', source: 'ATG §16.3–16.4 (Thm 16.4, Thm 16.7)', grade: 'followed', lean: 'TransferLaws / Schanuel Proof.lean', checks: ['C11', 'C15'] },
  { claim: 'Capstone slice-rank lower bound sr(Z) ≥ (1/27) d^{1/2−9t/2}', source: 'ATG §8 / Capstone wiring', grade: 'derived', lean: 'None', checks: ['C23'] },
  { claim: 'Matrix adelic depth bound & Bost–Chen rank sharpening', source: 'Simultaneous §1', grade: 'derived', lean: 'None', checks: ['C9'] },
  { claim: 'Adelic comparison over K (+λ/2 at infinity)', source: 'Adelic §A.1 (Thm A.1, Lem A.11)', grade: 'reported', lean: 'None (382.md:24)', checks: ['C18'] },
  { claim: 'Simultaneous adelic comparison over ℚ̄ across all λ', source: 'Simultaneous §1–2 (Thm 1.3)', grade: 'reported', lean: 'None', checks: [] },
  { claim: 'Aside: ω = 9/4 via non-Euclidean CAT(0) tripod', source: 'MM 9/4 §1.3 (prop:tripod)', grade: 'reported', lean: 'MatrixExponent.lean', checks: ['C17'] },
  { claim: 'Leopoldt Strassen slope-split & naive truncation det = −1', source: 'leopoldt/main.tex:2471, 2897–2903', grade: 'derived', lean: 'None', checks: ['C24'] },
  { claim: 'abc sharpness family, placewise choice & m² → 2m grouping', source: 'abc/main.tex:3661–3675 (Thm A via EffectiveVojta)', grade: 'derived', lean: 'None', checks: ['C25'] },
  { claim: 'ERH masking-digit rank jump, bit identity Pₖ(X) & Δ integral', source: 'erh/main.tex:2996, 7020–7024 (Thm 5.5/5.6)', grade: 'derived', lean: 'None', checks: ['C26'] },
  { claim: 'Odd Zeta Zagier dims & Schanuel contact codimension', source: 'oddzeta/main.tex:92 & schanuel/main.tex:1736 (via [Est])', grade: 'derived', lean: 'Schanuel Proof.lean (partial)', checks: ['C27'] },
  { claim: 'Adversarial diagnostics: ℓ^∞ violation, b ≥ q & missing λ/2', source: 'Ch. 7 synthesis', grade: 'derived', lean: 'None', checks: ['C28'] },
];

export const LEAN_REALITY_FINDINGS = [
  {
    title: 'Spec.lean cites a nonexistent “Theorem 6.4”',
    file: 'lean/OAI/NumberTheory/Transcendence/Tensor/Robust/Spec.lean:10',
    detail: 'The module header calls RobustPrice an asymptotic version of “Theorem 6.4 of the robust Euclidean paper”. In atg/main.tex at 25d68c071b48, §6 stops at Lemma 6.2 and the shared-label modular bound is Theorem 8.1.',
  },
  {
    title: 'Grid.lean bypasses Part III modular flats',
    file: 'lean/OAI/NumberTheory/Transcendence/Tensor/Robust/Final.lean & Grid.lean',
    detail: 'Rather than formalizing modular k-flats (ATG Thm 5.8 / §§9–15), Lean uses a synthetic wire-supply predicate TP (Price.lean) and proves RobustPrice directly for wire and triple targets via an explicit R × R triangular grid amplifier.',
  },
  {
    title: 'Zero tensor has nonnegative TP cost vs. H(0) = −∞',
    file: 'lean/OAI/NumberTheory/Transcendence/Tensor/Price.lean:69-80',
    detail: 'Because TP defines an upper bound using empty/short sums of nonnegative wire costs (W.cost ≥ 0), TP L 0 0 holds in Lean, whereas the prose papers set F(0) = 0 and H(0) = −∞.',
  },
  {
    title: 'Hilbert spaces & adelic comparison remain unformalized',
    file: 'lean/docs/379.md:17 & lean/docs/382.md:24',
    detail: '379.md explicitly states that infinite-dimensional Hilbert flats remain unformalized (Lean formalizes finite-dimensional prime_flats). 382.md explicitly notes Comparator statements do not cover general tensor bounds or adelic comparison of Hodge filtrations.',
  },
];

export const ATTRIBUTION_NOTES = [
  {
    who: 'Claude (Anthropic) — Hexagon preprint 2610.00577v1 (Oct 27, 2026) & Kirill Khoruzhii (Nov 2/4, 2026)',
    where: 'Credited in euclidean/references.bib, intro.tex, prices.tex, curvature.tex',
    what: 'Explicitly cited for originating the fermionic crossing decomposition / subquadratic noncommutative crossing construction used in Theorem 4.1.',
  },
  {
    who: 'David Bryant & Paul Tupper (diversities / mean-width diversity)',
    where: 'Cited in atg/main.tex and simultaneous/main.tex (absent from euclidean/)',
    what: 'Metric-diversity precursors connecting finite subset diameters, Steiner trees, and convex mean width.',
  },
  {
    who: 'H. Zhou (arXiv:2611.38525v3, 2026)',
    where: 'Cited in atg/main.tex and simultaneous/main.tex (absent from euclidean/)',
    what: 'Recent work on asymptotic tensor geometry cited in the December 2026 papers.',
  },
  {
    who: 'V. Strassen, Christandl–Vrana–Zuiddam, Bridson–Haefliger, W. Banaszczyk, R. Schneider, J.-B. Bost & H. Chen',
    where: 'Cited across euclidean/, atg/, and simultaneous/',
    what: 'Classical foundations: asymptotic spectrum of tensors, CAT(0) spaces, transference theorems, convex geometry density, and Arakelov rank sharpening.',
  },
];

export const OPEN_QUESTIONS = [
  {
    group: 'Independent Verification Priorities',
    items: [
      'Audit the one-flattening transfer branch (ATG Thm 2.1 → Thm 16.5 → Cor 16.8) end-to-end: it bypasses modular flats completely and tests whether the Banaszczyk + trace + Laurent-truncation pipeline works cleanly.',
      'Check the expander/port-graph refresh step (Euclidean §11 & §13.4, ATG §10–15) where bounded degree must survive motif shrinking across iterative compression rounds.',
      'Audit the mixed-product gradient and compactness selection step in Adelic §§A7–A8 (Lemma A.10 & A.11) that enforces equality on shared labels.',
    ],
  },
  {
    group: 'Bridge Gaps & Lean Alignment',
    items: [
      'Reconcile Lean Spec.lean (which only covers products of wires and triples under ℓ¹ error ≤ 2⁻ⁿ) with general hyperedge shared labels Δ_S in ATG Theorem 8.1.',
      'Formalize or verify Lemma 16.2 (rounding complex parameters to s = ⌈2^{J^C}⌉ binary digits and recovering the truncated Laurent series via ≤ 2ds + 1 evaluations).',
      'Trace one downstream application (e.g. Schanuel Proof.lean) line-by-line from its RobustPrice / TransferLaws calls back to ATG Theorem 16.4.',
    ],
  },
  {
    group: 'Reproducible Experiments',
    items: [
      'Extend checks/ to construct explicit numerical instances of the diagonalisation controller trick (Euclidean §16) on small toy evaluators.',
      'Build explicit small-prime numerical tables testing Simultaneous Theorem 1.3 on scored exterior powers (ATG Appendix B) beyond the rank-q matrix special case.',
    ],
  },
];
