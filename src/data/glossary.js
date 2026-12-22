export const SYMBOL_CLASHES = [
  {
    symbol: 'Δ (Delta)',
    meaningA: 'Euclidean & ATG §1: Shared label tensor Δ_S(q) = sum_{j=1}^q (x)_{s in S} e_j.',
    meaningB: 'ATG §8 (Thm 8.1): Normalized mean width Δ(S) = W(S) of point set S; also D_I(q) for shared labels.',
  },
  {
    symbol: 'H',
    meaningA: 'Euclidean & Adelic: Spectral price functional H(T) = log2 F(T) (or ln F).',
    meaningB: 'ATG §16.3 (Thm 16.4): Upper bound on arithmetic size of T (size(T) <= H); energy cutoff in fermionic Fock space.',
  },
  {
    symbol: 'log',
    meaningA: 'Euclidean, ATG Parts I–IV & App. A: Base-2 logarithm (bits).',
    meaningB: 'ATG App. B, Adelic, Simultaneous: Natural logarithm ln (nats; conversion P = (ln 2) H).',
  },
  {
    symbol: 'F vs. φ',
    meaningA: 'Euclidean: F (or F_S) denotes a spectral point; F_v in Adelic means Frobenius / local entry norm.',
    meaningB: 'ATG §2 & Euclidean §10.2: φ denotes a spectral point with H = a log2 φ.',
  },
  {
    symbol: 'q',
    meaningA: 'Shared label alphabet size Δ_S(q).',
    meaningB: 'Divisibility exponent 2^q in ATG §2 / §16 (G in 2^q Z), or matrix rank q in Simultaneous §1.',
  },
  {
    symbol: 'W vs. w',
    meaningA: 'W(S): Normalized Euclidean mean width (half perimeter in R^2).',
    meaningB: 'w(Y): Nominal label price sum_nu W(P_nu) log q_nu in ATG, OR temperature parameter in soft_w.',
  },
  {
    symbol: 'D vs. d',
    meaningA: 'd(u, v): Wire price / metric distance; d = alphabet size in CW decoy; D = ambient dimension in R^D or even radix in ATG §8.',
    meaningB: 'D_Y: Product of local dimensions; D_j: exterior contraction operator; d_v: normalized local degree [K_v : Q_{v_0}]/r.',
  },
  {
    symbol: 'g & h',
    meaningA: 'g: Standard Gaussian vector in W(S) = sqrt(2 pi) E[max <g, s>], OR per-copy spectral discount gap in ATG §16.',
    meaningB: 'h(p): Binary Shannon entropy -sum p_i log2 p_i, OR logarithmic height h(c), OR overhead per copy in Lean RobustPrice.',
  },
  {
    symbol: 'k',
    meaningA: 'Ground field (Euclidean §2, Simultaneous §1.1), OR dimension of a flat R^k, OR factor truncation cutoff floor(g^2 t) in ATG §16.',
    meaningB: 'K (uppercase): Real Hilbert space in Euclidean Thm 1.1, convex polytope in §5.2, OR number field K in ATG Part IV & Adelic.',
  },
];

export const GLOSSARY_ENTRIES = [
  {
    term: 'Tensor restriction (X <= Y)',
    category: 'Foundations',
    firstAppears: '#guide:game',
    sourceRef: 'Euclidean §2.1',
    definition: 'One linear map per party (site) transforms tensor Y into tensor X. Local computation at each party is free; only cross-party communication/shared structure costs.',
    notConfuseWith: 'Does NOT allow bilinear/multilinear interaction across different sites without explicit wires or shared labels.',
  },
  {
    term: 'Shared label Δ_S(q)',
    category: 'Foundations',
    firstAppears: '#guide:game',
    sourceRef: 'Euclidean §1, §2.2',
    definition: 'The tensor sum_{j=1}^q (x)_{s in S} e_j representing one uniform q-valued symbol held simultaneously by all sites in S (with 1-D spaces elsewhere).',
    notConfuseWith: 'Not a single pairwise wire when |S| >= 3; a wire E_{ab}(q) only connects two points, whereas Δ_{a,b,c}(q) correlates three.',
  },
  {
    term: 'Spectral point (F or φ) & Price H',
    category: 'Foundations',
    firstAppears: '#guide:rigidity',
    sourceRef: 'Euclidean §2.1',
    definition: 'A monotone semiring homomorphism F from tensors to R_{>=0} (multiplicative on (x), additive on (+), F(0)=0, F(1)=1). Its price is H(T) = log2 F(T).',
    notConfuseWith: 'Not an eigenvalue of a matrix, and not tensor rank (which is subadditive and submultiplicative rather than exact on (+) and (x)).',
  },
  {
    term: 'Normalized mean width W(S)',
    category: 'Geometry',
    firstAppears: '#guide:flat-law',
    sourceRef: 'Euclidean §1, §5.2',
    definition: 'W(S) = sqrt(2 pi) E[max_{s in S} <g, s>] for standard Gaussian g. Normalized so a line segment has width equal to its length; in R^2 it equals half the convex hull perimeter.',
    notConfuseWith: 'Not the diameter (max distance), and not the unnormalized average projection width (which differs by a factor of pi/2 in R^2).',
  },
  {
    term: 'Spectral flat',
    category: 'Geometry',
    firstAppears: '#guide:flat-law',
    sourceRef: 'Euclidean §1 (Thm 1.2)',
    definition: 'A Euclidean space R^d equipped with compatible spectral points at every finite subset such that binary wires cost exact Euclidean distance ||u - v||.',
    notConfuseWith: 'Not a geometric flat submanifold in Riemannian geometry, and does not exist trivially without the compressor + diagonalisation proof.',
  },
  {
    term: 'CAT(0) space (Hadamard space)',
    category: 'Geometry',
    firstAppears: '#guide:rigidity',
    sourceRef: 'Euclidean §4.3 (Lem 4.4)',
    definition: 'A geodesic metric space whose triangles are no fatter than Euclidean triangles (satisfying the CN inequality d(x,m)^2 <= 0.5 d(x,y)^2 + 0.5 d(x,z)^2 - 0.25 d(y,z)^2).',
    notConfuseWith: 'Euclidean spaces are CAT(0) with equality; non-Euclidean CAT(0) spaces like metric tripods have strictly negative curvature at branch points (used in mm94).',
  },
  {
    term: 'Little Coppersmith–Winograd decoy U_d',
    category: 'Geometry',
    firstAppears: '#guide:game',
    sourceRef: 'ATG §1.1',
    definition: 'Sum_{j=2}^d (e_1 e_j e_j + e_j e_1 e_j + e_j e_j e_1). Matches Δ_3(d) with rank d across every bipartition, yet decomposes into 3 wires of size d-1, costing less than (3/2) log2 d for d >= 25.',
    notConfuseWith: 'Not a counterexample to the mean-width theorem; it proves cut ranks alone cannot enforce the shared-label price.',
  },
  {
    term: 'Modular order (X <=_M Y)',
    category: 'Two Errors',
    firstAppears: '#transfer:two-errors',
    sourceRef: 'ATG §5.1 (Def 5.1)',
    definition: 'Dyadic X <=_M Y means X^{otimes n} equals a short sum of restrictions of Y^{otimes n} plus a tiny Frobenius error <= 2^{-cn} AND a 2^{cn}-divisible integer tensor, with controlled dyadic denominators.',
    notConfuseWith: 'Stronger than ordinary asymptotic restriction <= because both tiny archimedean noise and 2^{cn} congruences are permitted simultaneously.',
  },
  {
    term: 'Polynomial certificate (Def 16.1)',
    category: 'Transfer',
    firstAppears: '#transfer:transfer',
    sourceRef: 'ATG §16.1 (Def 16.1)',
    definition: 'An algebraic-geometric witness V = Phi(z) where Phi is an integer-coefficient polynomial map of polynomial degree/norm satisfying P(Phi(z\')) <= u for ALL z\' in C^N.',
    notConfuseWith: 'Not just a low-rank decomposition at one numerical point z; uniformity over all z\' in C^N is required so complex interpolation transfers bounds.',
  },
  {
    term: 'Banaszczyk covering lemma',
    category: 'Transfer',
    firstAppears: '#transfer:transfer',
    sourceRef: 'ATG §16.2 (Lem 16.3)',
    definition: 'Guarantees a field multiplier xi in K inside prescribed local balls of radii 2^{r_v} whenever sum_v d_v r_v >= log2(r |disc K|^{1/r}).',
    notConfuseWith: 'Improves naive Minkowski convex-body bounds via Banaszczyk\'s transference theorem lambda_1(L*) * mu(L) <= r/2.',
  },
  {
    term: 'Local price functional P_v (P_{v, lambda})',
    category: 'Adelic',
    firstAppears: '#transfer:adelic',
    sourceRef: 'Adelic Thm A.1 & Sim. Def 1.2',
    definition: 'Random tensor functional at place v satisfying P_v(c) = lambda ln |c|_v on scalars, controlled by local operator norms, and obeying soft_{W(S) + lambda/2} at infinity vs. soft_{W(S)} at finite v.',
    notConfuseWith: 'Not a single deterministic functional—the lower bound holds in expectation E[P_v(T)] >= H(T) in Adelic, though Simultaneous achieves P_lambda <= H across the support.',
  },
  {
    term: 'Synthetic supply predicate TP',
    category: 'Lean Audit',
    firstAppears: '#audit:lean',
    sourceRef: 'Price.lean:69-80',
    definition: 'Lean predicate TP L T p meaning T^{otimes n} is a short sum of <= 2^{eps n} exact wire restrictions costing <= (p+eps)n.',
    notConfuseWith: 'Not dual to a spectral point on zero tensors: TP L 0 0 holds (nonnegative cost), whereas H(0) = -inf.',
  },
];

export const OUTSIDE_READING = [
  {
    topic: 'Strassen’s Asymptotic Spectrum of Tensors',
    neededFor: 'View 1 (§1–§2)',
    summary: 'Strassen (1987/1988) showed that asymptotic tensor restriction X <= Y is characterized by the compact space of monotone, additive, multiplicative functionals ("spectral points"). In Euclidean geometry, we restrict attention to spectral points whose wire values satisfy triangle inequality + l^2 geometry.',
    references: [
      'V. Strassen, "Relative bilinear complexity and matrix multiplication" (1987) & "The asymptotic spectrum of tensors" (1988)',
      'M. Christandl, P. Vrana, J. Zuiddam, "Universal points in the asymptotic spectrum of tensors" (2018/2023)',
    ],
  },
  {
    topic: 'Behrend’s 3-AP-Free Sets & Copying Triangles',
    neededFor: 'View 1 (§3)',
    summary: 'To build a 3-way shared label Δ_3 out of 3 pairwise wires without losing half the capacity, take a subset B of {1..N} with no nontrivial 3-term arithmetic progression (x + z = 2y => x = y = z). Placing indices on lattice sphere shells achieves |B| = N^{1-o(1)}.',
    references: [
      'F. A. Behrend, "On sets of integers which contain no three terms in arithmetic progression" (PNAS, 1946)',
      'Check C12 in this repo constructs an explicit Behrend set and verifies the exact restriction.',
    ],
  },
  {
    topic: 'CAT(0) Geometry & Non-Euclidean Tripod (Aside: ω = 9/4)',
    neededFor: 'View 1 (§2 & Aside)',
    summary: 'A metric space is CAT(0) if every triangle is at least as thin as its Euclidean comparison triangle. Euclidean flats are CAT(0) with equality, so perimeter/W = 2 limits any matrix-multiplication bound from Euclidean flats to ω >= 2. Moving to a negatively curved 3-arm tripod pushes the ratio to 6/(8/3) = 9/4.',
    references: [
      'M. Bridson & A. Haefliger, "Metric Spaces of Non-Positive Curvature" (Ch. II.1)',
      'OpenAI Math preprint: "The matrix multiplication exponent is nine fourths" (Nov 24, 2026)',
    ],
  },
  {
    topic: 'Free Fermions & Vertex Operator Crossing',
    neededFor: 'View 1 (§2 Under-the-Hood)',
    summary: 'Splitting two crossing wires into two cheaper summands across orthogonal cuts uses the anticommutation algebra a_i c_j + c_j a_i = delta_{ij} I on Fock space /\\ C^M. The number of states of energy <= H grows like 2^{c sqrt(H)} with c = pi/(sqrt(3) ln 2), matching the quadratic energy sum t^2 + u^2.',
    references: [
      'V. Kac & W. Wang, "Vertex operators and superalgebras" (1994)',
      'Claude (Anthropic), Hexagon 2610.00577v1 App. B; K. Khoruzhii, Nov 2026',
    ],
  },
  {
    topic: 'Number Fields, Places, Adeles & Banaszczyk Transference',
    neededFor: 'View 2 (§6–§7)',
    summary: 'A number field K has archimedean places (real/complex embeddings) and finite places (prime ideals). The classical product formula says sum_v n_v log |c|_v = 0. Banaszczyk (1993) relates the shortest vector of a dual lattice to the covering radius of the primal lattice, enabling sharp CRT-style multipliers xi in K.',
    references: [
      'W. Banaszczyk, "New bounds in some transference theorems in the geometry of numbers" (Math. Ann. 1993)',
      'E. Bombieri & W. Gubler, "Heights in Diophantine Geometry" (Ch. 1–2)',
    ],
  },
];
