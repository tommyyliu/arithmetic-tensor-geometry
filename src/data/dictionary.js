export const ESCALATION_LADDER = [
  {
    rung: 1,
    title: 'One wire network',
    cheat: 'Use a single network of two-endpoint wires to supply a shared bit among three or more sites.',
    whyFails: 'Cut ranks already rule it out: every vertex must receive the full bit, yet a wire only crosses cuts separating its two endpoints.',
    scalarAnalogy: 'None needed—rank across a single bipartition settles it.',
    sectionRef: '#guide:game',
  },
  {
    rung: 2,
    title: 'A short sum of wire networks',
    cheat: 'Add m different cheap wire networks together so each cut sees high rank even though no single term spans everything.',
    whyFails: 'The spectral sum rule plus Euclidean mean width (half the hull perimeter) forces the best summand to pay at least W(S) − c log₂ m.',
    scalarAnalogy: 'Triangle inequality: |a₁ + … + aₘ| ≤ m · maxᵢ |aᵢ|.',
    sectionRef: '#guide:flat-law',
  },
  {
    rung: 3,
    title: 'Sum + tiny error + 2^q-divisible grid',
    cheat: 'Approximate a shared label by a cheap dyadic tensor Z ∈ 2⁻ᵇℤ, plus a large G ∈ 2^qℤ, plus a tiny Frobenius error E.',
    whyFails: 'On a lattice box, boundary flux and parity checks preserve the price lower bound whenever Z uses few binary denominator digits (b ≪ q).',
    scalarAnalogy: 'Divisibility vs. size: a nonzero integer divisible by 2^q satisfies |N| ≥ 2^q.',
    sectionRef: '#transfer:two-errors',
  },
  {
    rung: 4,
    title: 'Algebraic tensor cheap at selected places',
    cheat: 'Find a tensor T over a number field K that hugs a shared label at one embedding ι, while staying cheaper at other places.',
    whyFails: 'Taking tensor powers T^⊗t, Banaszczyk covering, and entrywise trace Tr(ξ U) turns the algebraic problem into Rung 3.',
    scalarAnalogy: 'Liouville inequality: |c|_ι cannot be tiny if conjugates and denominators are bounded.',
    sectionRef: '#transfer:transfer',
  },
  {
    rung: 5,
    title: 'Small-height tensor cheap across places',
    cheat: 'Keep an algebraic tensor of modest global height while making it systematically cheaper across primes or archimedean places.',
    whyFails: 'Global height bounds the total expected local discount ∑ᵥ nᵥ (𝔼[Pᵥ(T)] − H(T)) ≥ 0 across all places simultaneously.',
    scalarAnalogy: 'Product formula: ∑ᵥ nᵥ log |c|ᵥ = 0 for every nonzero c ∈ K×.',
    sectionRef: '#transfer:adelic',
  },
];

export const SCALAR_TENSOR_DICTIONARY = [
  {
    classical: 'Log absolute value log |c|',
    tensor: 'Spectral price H(T) = log₂ F(T) (base e in Adelic/Simultaneous)',
    source: 'Euclidean §2.1, Adelic §A1',
  },
  {
    classical: 'Multiplicativity |xy| = |x| |y|',
    tensor: 'Additivity on tensor products: H(X ⊗ Y) = H(X) + H(Y)',
    source: 'Euclidean §2.1 (prices.tex)',
  },
  {
    classical: 'Triangle inequality |∑ xᵢ| ≤ m max |xᵢ|',
    tensor: 'Soft-max sum rule: H(∑ Tᵢ) ≤ max H(Tᵢ) + c log m',
    source: 'Euclidean §2.1, ATG §1.1',
  },
  {
    classical: '2^q ∣ N ≠ 0 ⇒ |N| ≥ 2^q',
    tensor: 'Y ≠ cheap(2⁻ᵇℤ) + divisible(2^qℤ) + tiny(‖E‖_F)',
    source: 'ATG Thm 2.1, Thm 8.1',
  },
  {
    classical: 'Field trace Tr_{K/ℚ}(ξc) ∈ 2^qℤ',
    tensor: 'Entrywise field trace Tr_{K/ℚ}(ξ T^⊗t) ∈ 2^qℤ',
    source: 'ATG §16.3 (Proof of Thm 16.4)',
  },
  {
    classical: 'Minkowski convex body / strong approx.',
    tensor: 'Banaszczyk covering lemma in adeles of K',
    source: 'ATG Lem 16.3 (lem:cover)',
  },
  {
    classical: 'Liouville height bound ρQ ≤ 2 H_ht',
    tensor: 'Archimedean & p-adic transfer (ρQ ≥ H_size / g⁴ impossible)',
    source: 'ATG Thm 16.4, Thm 16.7',
  },
  {
    classical: 'Product formula ∑ᵥ nᵥ log |c|ᵥ = 0',
    tensor: 'Adelic comparison: ∑ᵥ nᵥ (𝔼[Pᵥ(T)] − H(T)) ≥ 0',
    source: 'Adelic Thm A.1',
  },
  {
    classical: 'Global height h(c) = ∑ᵥ nᵥ log⁺ |c|ᵥ',
    tensor: 'Simultaneous loss bound: ∑ₚ 𝔼[H(T) − P_λ(T)] ≤ λ h_∞(T)',
    source: 'Simultaneous Thm 1.3',
  },
];

export const TRANSFER_VARIANTS = [
  {
    variant: 'One flattening (single cut)',
    geometryUsed: 'None—replaces spectral price ℘ with log₂(rank) across one bipartition',
    coreBounds: 'ATG Thm 2.1, Thm 16.5, Cor 16.8',
    flatsNeeded: 'None (bypasses Part II & Part III completely)',
    auditNote: 'Simplest independent verification target: depends only on linear-algebraic minor bounds and Banaszczyk covering.',
  },
  {
    variant: 'On a line (1D)',
    geometryUsed: 'Points in ℝ¹ with compatible complex 1-flat supremum',
    coreBounds: 'ATG Thm 8.1 (k = 1), Cor 16.9',
    flatsNeeded: 'Modular spectral line (Prop 5.7, Part II only)',
    auditNote: 'Avoids the full 2D grid-routing/diagonalisation machine in Part III.',
  },
  {
    variant: 'Planar (full 2D)',
    geometryUsed: 'Points in ℝ² with full complex planar supremum ℘ = ℘₂',
    coreBounds: 'ATG Thm 1.1, Thm 8.1 (k = 2), Thm 16.4, Thm 16.7',
    flatsNeeded: 'Modular spectral 2-flat (Thm 5.8, full Part III)',
    auditNote: 'Needed when multi-way shared labels on triangles/polygons interact (e.g. Hodge / transcendence targets).',
  },
];
