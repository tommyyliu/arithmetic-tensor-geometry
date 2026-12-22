export const SYMBOL_CLASHES = [
  {
    symbol: 'Δ (Delta)',
    meaningA: 'Euclidean & ATG §1: Shared label tensor Δ_S(q) = ∑_{j=1}^q ⊗_{s∈S} eⱼ.',
    meaningB: 'ATG §8 (Thm 8.1): Normalized mean width Δ(S) = W(S) of point set S; also D_I(q) for shared labels.',
  },
  {
    symbol: 'H',
    meaningA: 'Euclidean & Adelic: Spectral price functional H(T) = log₂ F(T) (or ln F).',
    meaningB: 'ATG §16.3 (Thm 16.4): Upper bound on arithmetic size of T (size(T) ≤ H); energy cutoff in fermionic Fock space.',
  },
  {
    symbol: 'log',
    meaningA: 'Euclidean, ATG Parts I–IV & App. A: Base-2 logarithm (bits).',
    meaningB: 'ATG App. B, Adelic, Simultaneous: Natural logarithm ln (nats; conversion P = (ln 2) H).',
  },
  {
    symbol: 'F vs. φ',
    meaningA: 'Euclidean: F (or F_S) denotes a spectral point; Fᵥ in Adelic means Frobenius / local entry norm.',
    meaningB: 'ATG §2 & Euclidean §10.2: φ denotes a spectral point with H = a log₂ φ.',
  },
  {
    symbol: 'q',
    meaningA: 'Shared label alphabet size Δ_S(q).',
    meaningB: 'Divisibility exponent 2^q in ATG §2 / §16 (G ∈ 2^qℤ), or matrix rank q in Simultaneous §1.',
  },
  {
    symbol: 'W vs. w',
    meaningA: 'W(S): Normalized Euclidean mean width (half perimeter in ℝ²).',
    meaningB: 'w(Y): Nominal label price ∑_ν W(P_ν) log q_ν in ATG, or temperature parameter in soft_w.',
  },
  {
    symbol: 'D vs. d',
    meaningA: 'd(u, v): Wire price / metric distance; d = alphabet size in CW decoy; D = ambient dimension in ℝᴰ or even radix in ATG §8.',
    meaningB: 'D_Y: Product of local dimensions; Dⱼ: exterior contraction operator; dᵥ: normalized local degree [Kᵥ : ℚ_{v₀}]/r.',
  },
  {
    symbol: 'g & h',
    meaningA: 'g: Standard Gaussian vector in W(S) = √(2π) 𝔼[max ⟨g, s⟩], or per-copy spectral discount gap in ATG §16.',
    meaningB: 'h(p): Binary Shannon entropy −∑ pᵢ log₂ pᵢ, or logarithmic height h(c), or overhead per copy in Lean RobustPrice.',
  },
  {
    symbol: 'k vs. K',
    meaningA: 'k (lowercase): Ground field (Euclidean §2, Simultaneous §1.1), or dimension of a flat ℝᵏ, or factor cutoff ⌊g² t⌋ in ATG §16.',
    meaningB: 'K (uppercase): Real Hilbert space in Euclidean Thm 1.1, convex polytope in §5.2, or number field K in ATG Part IV & Adelic.',
  },
];

export const GLOSSARY_ENTRIES = [
  {
    term: 'Tensor restriction (X ≤ Y)',
    category: 'Foundations',
    firstAppears: '#guide:game',
    sourceRef: 'Euclidean §2.1',
    definition: 'One linear map per party (site) transforms tensor Y into tensor X. Local computation at each party is free; only cross-party communication/shared structure costs.',
    notConfuseWith: 'Does not allow bilinear/multilinear interaction across different sites without explicit wires or shared labels.',
  },
  {
    term: 'Shared label Δ_S(q)',
    category: 'Foundations',
    firstAppears: '#guide:game',
    sourceRef: 'Euclidean §1, §2.2',
    definition: 'The tensor ∑_{j=1}^q ⊗_{s∈S} eⱼ representing one uniform q-valued symbol held simultaneously by all sites in S (with 1-D spaces elsewhere).',
    notConfuseWith: 'Not a single pairwise wire when |S| ≥ 3; a wire E_{ab}(q) only connects two points, whereas Δ_{a,b,c}(q) correlates three.',
  },
  {
    term: 'Spectral point (F or φ) & Price H',
    category: 'Foundations',
    firstAppears: '#guide:rigidity',
    sourceRef: 'Euclidean §2.1',
    definition: 'A monotone semiring homomorphism F from tensors to ℝ_{≥0} (multiplicative on ⊗, additive on ⊕, F(0) = 0, F(1) = 1). Its price is H(T) = log₂ F(T).',
    notConfuseWith: 'Not an eigenvalue of a matrix, and not tensor rank (which is subadditive and submultiplicative rather than exact on ⊕ and ⊗).',
  },
  {
    term: 'Normalized mean width W(S)',
    category: 'Geometry',
    firstAppears: '#guide:flat-law',
    sourceRef: 'Euclidean §1, §5.2',
    definition: 'W(S) = √(2π) 𝔼[max_{s∈S} ⟨g, s⟩] for standard Gaussian g. Normalized so a line segment has width equal to its length; in ℝ² it equals half the convex hull perimeter.',
    notConfuseWith: 'Not the diameter (max distance), and not the unnormalized average projection width (which differs by a factor of π/2 in ℝ²).',
  },
  {
    term: 'Spectral flat',
    category: 'Geometry',
    firstAppears: '#guide:flat-law',
    sourceRef: 'Euclidean §1 (Thm 1.2)',
    definition: 'A Euclidean space ℝᵈ equipped with compatible spectral points at every finite subset such that binary wires cost exact Euclidean distance ‖u − v‖.',
    notConfuseWith: 'Not a geometric flat submanifold in Riemannian geometry, and does not exist trivially without the compressor + diagonalisation proof.',
  },
  {
    term: 'CAT(0) space (Hadamard space)',
    category: 'Geometry',
    firstAppears: '#guide:rigidity',
    sourceRef: 'Euclidean §4.3 (Lem 4.4)',
    definition: 'A geodesic metric space whose triangles are no fatter than Euclidean triangles (satisfying the CN inequality d(x,m)² ≤ ½ d(x,y)² + ½ d(x,z)² − ¼ d(y,z)²).',
    notConfuseWith: 'Euclidean spaces are CAT(0) with equality; non-Euclidean CAT(0) spaces like metric tripods have strictly negative curvature at branch points (used in MM 9/4).',
  },
  {
    term: 'Little Coppersmith–Winograd decoy U_d',
    category: 'Geometry',
    firstAppears: '#guide:game',
    sourceRef: 'ATG §1.1',
    definition: '∑_{j=2}^d (e₁ ⊗ eⱼ ⊗ eⱼ + eⱼ ⊗ e₁ ⊗ eⱼ + eⱼ ⊗ eⱼ ⊗ e₁). Matches Δ₃(d) with rank d across every bipartition, yet decomposes into 3 wires of size d−1, costing less than (3/2) log₂ d for d ≥ 25.',
    notConfuseWith: 'Not a counterexample to the mean-width theorem; it proves cut ranks alone cannot enforce the shared-label price.',
  },
  {
    term: 'Modular order (X ⪯_M Y)',
    category: 'Two Errors',
    firstAppears: '#transfer:two-errors',
    sourceRef: 'ATG §5.1 (Def 5.1)',
    definition: 'Dyadic X ⪯_M Y means X^⊗n equals a short sum of restrictions of Y^⊗n plus a tiny Frobenius error ≤ 2⁻ᶜⁿ AND a 2ᶜⁿ-divisible integer tensor, with controlled dyadic denominators.',
    notConfuseWith: 'Stronger than ordinary asymptotic restriction ≤ because both tiny archimedean noise and 2ᶜⁿ congruences are permitted simultaneously.',
  },
  {
    term: 'Polynomial certificate (Def 16.1)',
    category: 'Transfer',
    firstAppears: '#transfer:transfer',
    sourceRef: 'ATG §16.1 (Def 16.1)',
    definition: 'An algebraic-geometric witness V = Φ(z) where Φ is an integer-coefficient polynomial map of polynomial degree/norm satisfying ℘(Φ(z′)) ≤ u for ALL z′ ∈ ℂᴺ.',
    notConfuseWith: 'Not just a low-rank decomposition at one numerical point z; uniformity over all z′ ∈ ℂᴺ is required so complex interpolation transfers bounds.',
  },
  {
    term: 'Banaszczyk covering lemma',
    category: 'Transfer',
    firstAppears: '#transfer:transfer',
    sourceRef: 'ATG §16.2 (Lem 16.3)',
    definition: 'Guarantees a field multiplier ξ ∈ K inside prescribed local balls of radii 2^{rᵥ} whenever ∑ᵥ dᵥ rᵥ ≥ log₂(r |disc K|^{1/r}).',
    notConfuseWith: 'Improves naive Minkowski convex-body bounds via Banaszczyk’s transference theorem λ₁(L*) · μ(L) ≤ r/2.',
  },
  {
    term: 'Local price functional Pᵥ (P_{v,λ})',
    category: 'Adelic',
    firstAppears: '#transfer:adelic',
    sourceRef: 'Adelic Thm A.1 & Sim. Def 1.2',
    definition: 'Random tensor functional at place v satisfying Pᵥ(c) = λ ln |c|ᵥ on scalars, controlled by local operator norms, and obeying soft_{W(S)+λ/2} at infinity vs. soft_{W(S)} at finite v.',
    notConfuseWith: 'Not a single deterministic functional—the lower bound holds in expectation 𝔼[Pᵥ(T)] ≥ H(T) in Adelic, though Simultaneous achieves P_λ ≤ H across the support.',
  },
  {
    term: 'Synthetic supply predicate TP',
    category: 'Lean Audit',
    firstAppears: '#audit:lean',
    sourceRef: 'Price.lean:69-80',
    definition: 'Lean predicate TP L T p meaning T^⊗n is a short sum of ≤ 2^{εn} exact wire restrictions costing ≤ (p + ε)n.',
    notConfuseWith: 'Not dual to a spectral point on zero tensors: TP L 0 0 holds (nonnegative cost), whereas H(0) = −∞.',
  },
];

export const OUTSIDE_READING = [
  {
    topic: 'Strassen’s Asymptotic Spectrum of Tensors',
    neededFor: 'View 1 (§1–§2)',
    summary: 'Strassen (1987/1988) showed that asymptotic tensor restriction X ≤ Y is characterized by the compact space of monotone, additive, multiplicative functionals (“spectral points”). In Euclidean geometry, we restrict attention to spectral points whose wire values satisfy triangle inequality + ℓ² geometry.',
    references: [
      'V. Strassen, “Relative bilinear complexity and matrix multiplication” (1987) & “The asymptotic spectrum of tensors” (1988)',
      'M. Christandl, P. Vrana, J. Zuiddam, “Universal points in the asymptotic spectrum of tensors” (2018/2023)',
    ],
  },
  {
    topic: 'Behrend’s 3-AP-Free Sets & Copying Triangles',
    neededFor: 'View 1 (§3)',
    summary: 'To build a 3-way shared label Δ₃ out of 3 pairwise wires without losing half the capacity, take a subset B ⊂ {1…N} with no nontrivial 3-term arithmetic progression (x + z = 2y ⇒ x = y = z). Placing indices on lattice sphere shells achieves |B| = N^{1−o(1)}.',
    references: [
      'F. A. Behrend, “On sets of integers which contain no three terms in arithmetic progression” (PNAS, 1946)',
      'Check C12 in this repo constructs an explicit Behrend set and verifies the exact restriction.',
    ],
  },
  {
    topic: 'CAT(0) Geometry & Non-Euclidean Tripod (Aside: ω = 9/4)',
    neededFor: 'View 1 (§2 & Aside)',
    summary: 'A metric space is CAT(0) if every triangle is at least as thin as its Euclidean comparison triangle. Euclidean flats are CAT(0) with equality, so perimeter/W = 2 limits any matrix-multiplication bound from Euclidean flats to ω ≥ 2. Moving to a negatively curved 3-arm tripod pushes the ratio to 6/(8/3) = 9/4.',
    references: [
      'M. Bridson & A. Haefliger, “Metric Spaces of Non-Positive Curvature” (Ch. II.1)',
      'OpenAI Math preprint: “The matrix multiplication exponent is nine fourths” (Nov 24, 2026)',
    ],
  },
  {
    topic: 'Free Fermions & Vertex Operator Crossing',
    neededFor: 'View 1 (§2 Under-the-Hood)',
    summary: 'Splitting two crossing wires into two cheaper summands across orthogonal cuts uses the anticommutation algebra aᵢ cⱼ + cⱼ aᵢ = δᵢⱼ I on Fock space ∧ℂᴹ. The number of states of energy ≤ H grows like 2^{c√H} with c = π/(√3 ln 2), matching the quadratic energy sum t² + u².',
    references: [
      'V. Kac & W. Wang, “Vertex operators and superalgebras” (1994)',
      'Claude (Anthropic), Hexagon 2610.00577v1 App. B; K. Khoruzhii, Nov 2026',
    ],
  },
  {
    topic: 'Number Fields, Places, Adeles & Banaszczyk Transference',
    neededFor: 'View 2 (§6–§7)',
    summary: 'A number field K has archimedean places (real/complex embeddings) and finite places (prime ideals). The classical product formula says ∑ᵥ nᵥ log |c|ᵥ = 0. Banaszczyk (1993) relates the shortest vector of a dual lattice to the covering radius of the primal lattice, enabling sharp CRT-style multipliers ξ ∈ K.',
    references: [
      'W. Banaszczyk, “New bounds in some transference theorems in the geometry of numbers” (Math. Ann. 1993)',
      'E. Bombieri & W. Gubler, “Heights in Diophantine Geometry” (Ch. 1–2)',
    ],
  },
  {
    topic: 'Companion AI-Written Textbook: Arithmetic Tensor Geometry Done Right',
    neededFor: 'Ch. 0–13 & Part III tours',
    summary: 'The 126-page undergraduate-oriented PDF perelmanai/atg (v5, Dec 2026) offers strong Chapter 0 motivation, consistent base-2 units, worked exercises, and Chapter 12’s slice-rank walkthrough—while leaving Euclidean rigidity (crossing/fermions), modular flat existence, and Lean discrepancies largely black-boxed.',
    references: [
      'https://perelmanai.github.io/atg/book.pdf (compare Ch. 0 & 12 alongside View 3 Deep Dive Labs 1–5)',
      'Read green cited boxes critically and cross-check Lean claims in View 4 (Proof Map & Audit).',
    ],
  },
];
