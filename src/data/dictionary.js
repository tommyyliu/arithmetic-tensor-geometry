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
    whyFails: 'The spectral sum rule plus Euclidean mean width (half the hull perimeter) forces the best summand to pay at least W(S) - c log2(m).',
    scalarAnalogy: 'Triangle inequality: |a1 + ... + am| <= m * max_i |ai|.',
    sectionRef: '#guide:flat-law',
  },
  {
    rung: 3,
    title: 'Sum + tiny error + 2^q-divisible grid',
    cheat: 'Approximate a shared label by a cheap dyadic tensor Z in 2^{-b} Z, plus a large 2^q Z term G, plus a tiny Frobenius error E.',
    whyFails: 'On a lattice box, the boundary flux and parity checks preserve the price lower bound whenever Z uses few binary denominator digits (b << q).',
    scalarAnalogy: 'Divisibility vs. size: a nonzero integer divisible by 2^q has |N| >= 2^q.',
    sectionRef: '#transfer:two-errors',
  },
  {
    rung: 4,
    title: 'Algebraic tensor cheap at selected places',
    cheat: 'Find a tensor T over a number field K that hugs a shared label at one embedding iota, while staying cheaper at other places.',
    whyFails: 'Taking tensor powers T^{otimes t}, Banaszczyk covering, and entrywise trace Tr(xi U) turns the algebraic problem into Rung 3.',
    scalarAnalogy: 'Liouville inequality: |c|_iota cannot be tiny if conjugates and denominators are bounded.',
    sectionRef: '#transfer:transfer',
  },
  {
    rung: 5,
    title: 'Small-height tensor cheap across places',
    cheat: 'Keep an algebraic tensor of modest global height while making it systematically cheaper across primes or archimedean places.',
    whyFails: 'Global height bounds the total expected local discount sum_v n_v (E[P_v(T)] - H(T)) >= 0 across all places simultaneously.',
    scalarAnalogy: 'Product formula: sum_v n_v log |c|_v = 0 for every nonzero c in K^x.',
    sectionRef: '#transfer:adelic',
  },
];

export const SCALAR_TENSOR_DICTIONARY = [
  {
    classical: 'Log absolute value log |c|',
    tensor: 'Spectral price H(T) = log2 F(T) (base e in Adelic/Simultaneous)',
    source: 'Euclidean §2.1, Adelic §A1',
  },
  {
    classical: 'Multiplicativity |xy| = |x| |y|',
    tensor: 'Additivity on tensor products: H(X (x) Y) = H(X) + H(Y)',
    source: 'Euclidean §2.1 (prices.tex)',
  },
  {
    classical: 'Triangle inequality |sum x_i| <= m max |x_i|',
    tensor: 'Soft-max sum rule: H(sum T_i) <= max H(T_i) + c log m',
    source: 'Euclidean §2.1, ATG §1.1',
  },
  {
    classical: '2^q | N != 0 => |N| >= 2^q',
    tensor: 'Y != cheap(2^{-b} Z) + divisible(2^q Z) + tiny(||E||_F)',
    source: 'ATG Thm 2.1, Thm 8.1',
  },
  {
    classical: 'Field trace Tr_{K/Q}(xi c) in 2^q Z',
    tensor: 'Entrywise field trace Tr_{K/Q}(xi T^{otimes t}) in 2^q Z',
    source: 'ATG §16.3 (Proof of Thm 16.4)',
  },
  {
    classical: 'Minkowski convex body / strong approx.',
    tensor: 'Banaszczyk covering lemma in adeles of K',
    source: 'ATG Lem 16.3 (lem:cover)',
  },
  {
    classical: 'Liouville height bound rho Q <= 2 H_height',
    tensor: 'Archimedean & p-adic transfer (rho Q >= H_size / g^4 impossible)',
    source: 'ATG Thm 16.4, Thm 16.7',
  },
  {
    classical: 'Product formula sum_v n_v log |c|_v = 0',
    tensor: 'Adelic comparison: sum_v n_v (E[P_v(T)] - H(T)) >= 0',
    source: 'Adelic Thm A.1',
  },
  {
    classical: 'Global height h(c) = sum_v n_v log+ |c|_v',
    tensor: 'Simultaneous loss bound: sum_p E[H(T) - P_lambda(T)] <= lambda h_inf(T)',
    source: 'Simultaneous Thm 1.3',
  },
];

export const TRANSFER_VARIANTS = [
  {
    variant: 'One flattening (single cut)',
    geometryUsed: 'None—replaces spectral price P with log2(rank) across one bipartition',
    coreBounds: 'ATG Thm 2.1, Thm 16.5, Cor 16.8',
    flatsNeeded: 'None (bypasses Part II & Part III completely)',
    auditNote: 'Simplest independent verification target: depends only on linear-algebraic minor bounds and Banaszczyk covering.',
  },
  {
    variant: 'On a line (1D)',
    geometryUsed: 'Points in R^1 with compatible complex 1-flat supremum',
    coreBounds: 'ATG Thm 8.1 (k=1), Cor 16.9',
    flatsNeeded: 'Modular spectral line (Prop 5.7, Part II only)',
    auditNote: 'Avoids the full 2D grid-routing/diagonalisation machine in Part III.',
  },
  {
    variant: 'Planar (full 2D)',
    geometryUsed: 'Points in R^2 with full complex planar supremum P = P_2',
    coreBounds: 'ATG Thm 1.1, Thm 8.1 (k=2), Thm 16.4, Thm 16.7',
    flatsNeeded: 'Modular spectral 2-flat (Thm 5.8, full Part III)',
    auditNote: 'Needed when multi-way shared labels on triangles/polygons interact (e.g. Hodge / transcendence targets).',
  },
];
