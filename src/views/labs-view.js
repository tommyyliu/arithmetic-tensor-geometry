import { el, provenanceBar } from '../utils/dom.js';
import { createImpostorLabWidget } from '../widgets/lab-impostor.js';
import { createFermionLabWidget } from '../widgets/lab-fermion.js';
import { createGridSignsLabWidget } from '../widgets/lab-grid-signs.js';
import { createTransferToyLabWidget } from '../widgets/lab-transfer-toy.js';
import { createSliceRankLabWidget } from '../widgets/lab-slice-rank.js';
import { createErhMaskingLabWidget } from '../widgets/lab-erh-masking.js';
import { createAbcPlacewiseLabWidget } from '../widgets/lab-abc-placewise.js';

const UNVERIFIED_WALLS = [
  {
    wall: 'Wall 1 · Expander & port-graph degree refresh',
    source: 'Euclidean §11 & §13.4',
    whatClaimed: 'After shrinking 6-party motifs inside a CAT(0) spectral space, a bounded-degree balanced replacement product restores degree uniformly so compression iterates indefinitely.',
    attackSurface: 'Check whether the nonlinear Poincaré constant γ stays independent of iteration depth when local motif shrinking changes edge weights, and whether the Lean PrimeFlats.lean version matches the Hilbert-space proof in prose.',
  },
  {
    wall: 'Wall 2 · Modular spectral flats & diagonalisation',
    source: 'ATG Part III (§§9–15, Thm 5.8)',
    whatClaimed: 'Re-runs the full compression, permutation routing, and controller-trace diagonalisation argument under dyadic modular order ⪯_M while tracking precision loss b/q → 0.',
    attackSurface: 'Verify that repairing exceptional columns near carry boundaries (ATG §15 / Lem B.1) never inflates denominator heights faster than q grows, and note Lean completely bypasses Part III via Grid.lean.',
  },
  {
    wall: 'Wall 3 · Adelic mixed-product gradient & compactness',
    source: 'Adelic §§A7–A8 (Lem A.10 & A.11)',
    whatClaimed: 'Regularized soft-max functionals r(T^⊗n)/n converge to a random family Pᵥ whose expectation satisfies ∑ᵥ nᵥ (𝔼[Pᵥ(T)] − H(T)) ≥ 0 and pins the ∞ direct-sum scale at W(S) + λ/2.',
    attackSurface: 'Audit the separation/compactness selection step that extracts a single joint law across all places simultaneously, plus the transition from tensor comparison to Hodge filtrations (explicitly unformalized per 382.md:24).',
  },
  {
    wall: 'Wall 4 · Simultaneous global law on ℚ̄',
    source: 'Simultaneous §2 (Thm 1.3)',
    whatClaimed: 'Prokhorov compactness over an exhaustion ℚ̄ = ⋃ K_j yields one law (v, P₁) per prime p enforcing P_λ ≤ H across ALL integral tensors and ALL scales λ > 0 on the full support.',
    attackSurface: 'Check the countable-condition closure step (simultaneous §2.1) ensuring null sets never escape uncountable intersections over real scales λ > 0 and arbitrary finite placements in ℝ².',
  },
];

export function renderLabsView({ navigate }) {
  const frag = document.createDocumentFragment();

  frag.appendChild(
    el('nav', { class: 'subnav', 'aria-label': 'Deep Dive labs' }, [
      el('div', { class: 'subnav-inner' }, [
        el('span', { class: 'subnav-label' }, 'Labs'),
        el('a', { class: 'subnav-link', href: '#labs:impostor' }, '1 · 2×2 Impostor'),
        el('a', { class: 'subnav-link', href: '#labs:fermions' }, '2 · Fermions'),
        el('a', { class: 'subnav-link', href: '#labs:grid' }, '3 · Grid.lean'),
        el('a', { class: 'subnav-link', href: '#labs:laurent' }, '4 · Laurent'),
        el('a', { class: 'subnav-link', href: '#labs:slicerank' }, '5 · Slice Rank'),
        el('a', { class: 'subnav-link', href: '#labs:erh' }, '6 · ERH Masking'),
        el('a', { class: 'subnav-link', href: '#labs:abc' }, '7 · abc Choice'),
        el('a', { class: 'subnav-link', href: '#labs:walls' }, 'Walls'),
      ]),
    ])
  );

  // Intro Header
  const intro = el('section', { class: 'section' }, [
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header', style: 'margin-bottom: 0;' }, [
        el('div', { class: 'section-kicker' }, 'Interactive Dissection Labs'),
        el('h2', {}, 'Seven load-bearing joints, opened up to the exact matrix level'),
        el(
          'p',
          { class: 'section-lead' },
          'Rather than hiding hard mechanics inside green-box textbook citations, each lab below works out the smallest honest object you can compute, perturb, and try to break—directly backed by checks C19–C23 in checks/checks.mjs.'
        ),
      ]),
    ]),
  ]);
  frag.appendChild(intro);

  // Lab 1: 2x2 Rank-1 Denominator Impostor
  frag.appendChild(
    el('section', { class: 'section section-alt', id: 'labs:impostor' }, [
      el('div', { class: 'container split-grid' }, [
        el('div', { class: 'prose-col' }, [
          el('div', { class: 'section-kicker' }, 'Joint 1 · Why Denominators Matter'),
          el('h3', { style: 'margin-top:0.2rem; font-size:1.55rem;' }, 'Before Theorem 2.1: try to break I₂'),
          el('p', {}, [
            'Suppose someone hands you ',
            el('span', { html: '\\(I_2 = Z + G + L\\)' }),
            ' where ',
            el('span', { html: '\\(Z\\)' }),
            ' has rank 1, ',
            el('span', { html: '\\(G\\in 2^q\\mathbb{Z}\\)' }),
            ', and ',
            el('span', { html: '\\(\\|L\\|_F = 2^{-q}\\)' }),
            '. It looks like two simultaneous errors just defeated matrix rank! Why doesn’t this refute the two-error theorem?',
          ]),
          el('p', {}, [
            'Because ',
            el('span', { html: '\\(\\det(Z) = 1 - rs = 0\\)' }),
            ' forces ',
            el('span', { html: '\\(s = 1/r = 1/(k\\cdot 2^q)\\)' }),
            '. If ',
            el('span', { html: '\\(k\\)' }),
            ' is a power of 2, ',
            el('span', { html: '\\(s\\)' }),
            ' spends ',
            el('span', { html: '\\(b \\ge q\\)' }),
            ' binary denominator digits—borrowing the exact precision ',
            el('span', { html: '\\(q\\)' }),
            ' it gained from ',
            el('span', { html: '\\(G\\)' }),
            '. If ',
            el('span', { html: '\\(k\\)' }),
            ' has any odd prime factor, ',
            el('span', { html: '\\(Z\\)' }),
            ' isn’t dyadic at all.',
          ]),
          el('p', { style: 'font-size:0.86rem; color:var(--ink-muted);' }, [
            el('strong', {}, 'Pedagogical note: '),
            'Seeing this 2×2 failure first (as in ',
            el('em', {}, 'perelmanai/atg'),
            ' Ch. 0) makes the ',
            el('span', { html: '\\(b/(b+q)\\)' }),
            ' ratio in Theorems 2.1 and 8.1 feel inevitable instead of arbitrary.',
          ]),
          provenanceBar({ gradeLabel: 'Derived · C19', gradeTone: 'teal', checks: ['C19', 'C6'] }),
        ]),
        createImpostorLabWidget(),
      ]),
    ])
  );

  // Lab 2: Fermionic Crossing Identity (the black box perelmanai/atg skipped!)
  frag.appendChild(
    el('section', { class: 'section', id: 'labs:fermions' }, [
      el('div', { class: 'container split-grid' }, [
        el('div', { class: 'prose-col' }, [
          el('div', { class: 'section-kicker' }, 'Joint 2 · Opening the Black Box'),
          el('h3', { style: 'margin-top:0.2rem; font-size:1.55rem;' }, 'Why spectral prices are forced to be Euclidean'),
          el('p', {}, [
            'Most introductory summaries treat ',
            el('span', { html: '\\(\\ell^2\\)' }),
            ' Euclidean geometry as a cited black box. Here is the actual algebraic engine from ',
            el('code', {}, 'crossing-appendix.tex'),
            ' Eq. (4.1): define fermion fields ',
            el('span', { html: '\\(\\psi(z) = \\sum_{i\\ge 0}(c_i z^i + a_i z^{-i-1})\\)' }),
            ' with divided derivatives ',
            el('span', { html: '\\(\\psi_j(z) = \\partial_z^{(j)}\\psi(z)\\)' }),
            ' over ',
            el('span', { html: '\\(\\mathbb{Z}\\)' }),
            '.',
          ]),
          el('div', { class: 'theorem-box' }, [
            el('div', { class: 'theorem-box-title' }, 'Exact Integer Commutator Identity'),
            el('div', { html: '\\[(z-w)^L\\bigl(Y_I(z)Y_J(w) - (-1)^{m^2}Y_J(w)Y_I(z)\\bigr) = C_{IJ}\\sum_{s\\in\\mathbb{Z}} z^{-s-1}w^s\\,\\mathrm{Id}.\\]' }),
            el('p', { style: 'margin:0; font-size:0.84rem; color:var(--ink-muted);' }, [
              'Extracting ',
              el('span', { html: '\\([z^{-s-1}w^s]\\)' }),
              ' splits ',
              el('span', { html: '\\(C_{IJ}\\mathbf{1}_{\\alpha=\\beta}\\)' }),
              ' into ',
              el('span', { html: '\\(T_+ + T_-\\)' }),
              ' with intermediate energies ',
              el('span', { html: '\\(E+H\\pm s\\)' }),
              '. Because Vandermonde’s identity gives ',
              el('span', { html: '\\(C = \\pm P^{[m]}(P^{[m]})^{\\mathsf T}\\)' }),
              ' with unit lower-triangular ',
              el('span', { html: '\\(P^{[m]}\\)' }),
              ', ',
              el('span', { html: '\\(C\\)' }),
              ' inverts exactly over ',
              el('span', { html: '\\(\\mathbb{Z}\\)' }),
              '—and works even mod 2!',
            ]),
          ]),
          provenanceBar({ gradeLabel: 'Reconstructed · C20', gradeTone: 'teal', checks: ['C20', 'C14', 'C5'] }),
        ]),
        createFermionLabWidget(),
      ]),
    ])
  );

  // Lab 3: Random Signed Permutations & Grid.lean Bypass
  frag.appendChild(
    el('section', { class: 'section section-alt', id: 'labs:grid' }, [
      el('div', { class: 'container split-grid' }, [
        el('div', { class: 'prose-col' }, [
          el('div', { class: 'section-kicker' }, 'Joint 3 · Inside Two-Error Control'),
          el('h3', { style: 'margin-top:0.2rem; font-size:1.55rem;' }, 'Prose parity box vs. Lean’s triangular grid'),
          el('p', {}, [
            'Two distinct mechanisms keep errors from blowing up inside the modular lower bound:',
          ]),
          el('p', {}, [
            el('strong', {}, '1. Prose route (ATG §8.2): '),
            'Multiplying tiles by random signed permutations ',
            el('span', { html: '\\(Q\\)' }),
            ' guarantees ',
            el('span', { html: '\\(\\mathbb{E}[(VQ)^* VQ] = (\\|V\\|_F^2 / D)I\\)' }),
            '—canceling cross-terms and replacing Frobenius amplification with exact averages along the boundary sweep.',
          ]),
          el('p', {}, [
            el('strong', {}, '2. Lean route (Grid.lean:211–235): '),
            'Rather than formalizing modular ',
            el('span', { html: '\\(k\\)' }),
            '-flats and parity boxes, Lean embeds an ',
            el('span', { html: '\\(R\\times R\\)' }),
            ' parallelogram of up and down triangles. Prefix sums of the four straight-path signal families (',
            el('code', {}, 'h, v, upper, lower'),
            ') reconstruct face potentials ',
            el('span', { html: '\\(u(a,b), v(x,y)\\)' }),
            ' so every shared edge carries ',
            el('span', { html: '\\(u - v = w(\\text{line})\\)' }),
            ' in ',
            el('em', {}, 'any'),
            ' abelian group.',
          ]),
          provenanceBar({ gradeLabel: 'Derived · C21', gradeTone: 'teal', checks: ['C21'] }),
        ]),
        createGridSignsLabWidget(),
      ]),
    ])
  );

  // Lab 4: Lemma 16.2 Laurent Truncation & One-Flattening Transfer
  frag.appendChild(
    el('section', { class: 'section', id: 'labs:laurent' }, [
      el('div', { class: 'container split-grid' }, [
        el('div', { class: 'prose-col' }, [
          el('div', { class: 'section-kicker' }, 'Joint 4 · Complete Transfer Trick'),
          el('h3', { style: 'margin-top:0.2rem; font-size:1.55rem;' }, 'How Lemma 16.2 cuts denominators without breaking certificates'),
          el('p', {}, [
            'In ',
            el('strong', {}, 'Theorem 16.5'),
            ' (one-flattening transfer, which bypasses modular flats completely), rounding a complex parameter to ',
            el('span', { html: '\\(s\\)' }),
            ' binary digits inside a degree-',
            el('span', { html: '\\(d\\)' }),
            ' certificate explodes denominators to ',
            el('span', { html: '\\(2^{ds}\\)' }),
            '—destroying ',
            el('span', { html: '\\(b/q \\to 0\\)' }),
            '!',
          ]),
          el('p', {}, [
            el('strong', {}, 'The trick: '),
            'Replace the radix ',
            el('span', { html: '\\(2\\)' }),
            ' with a formal variable ',
            el('span', { html: '\\(z\\)' }),
            ', giving a Laurent tensor ',
            el('span', { html: '\\(W(z)\\)' }),
            ' with exponents in ',
            el('span', { html: '\\([-ds, ds]\\)' }),
            '. Truncate powers below ',
            el('span', { html: '\\(-b\\)' }),
            ' and evaluate at ',
            el('span', { html: '\\(z=2\\)' }),
            ' to get ',
            el('span', { html: '\\(Z_0\\in 2^{-b}\\mathbb{Z}\\)' }),
            '. Because “truncate & evaluate at 2” is linear on a ',
            el('span', { html: '\\((2ds+1)\\)' }),
            '-dimensional space, ',
            el('strong', {}, 'Lagrange interpolation'),
            ' expresses ',
            el('span', { html: '\\(Z_0\\)' }),
            ' as a fixed sum of ',
            el('span', { html: '\\(2ds+1\\)' }),
            ' full evaluations ',
            el('span', { html: '\\(W(x_k)\\)' }),
            '—every one still obeying the uniform polynomial certificate bound!',
          ]),
          provenanceBar({ gradeLabel: 'Derived · C22', gradeTone: 'teal', checks: ['C22', 'C15'] }),
        ]),
        createTransferToyLabWidget(),
      ]),
    ])
  );

  // Lab 5: Capstone Slice-Rank Lower Bound
  frag.appendChild(
    el('section', { class: 'section section-alt', id: 'labs:slicerank' }, [
      el('div', { class: 'container split-grid' }, [
        el('div', { class: 'prose-col' }, [
          el('div', { class: 'section-kicker' }, 'Joint 5 · One Complete Application'),
          el('h3', { style: 'margin-top:0.2rem; font-size:1.55rem;' }, 'Designing a wire layout: arithmetic slice rank'),
          el('p', {}, [
            'Instead of glossing over ',
            el('em', {}, 'abc'),
            ' or ',
            el('em', {}, 'RH'),
            ' in two-paragraph summaries, here is a complete payoff you can actually derive yourself: lower-bounding the ',
            el('strong', {}, 'slice rank'),
            ' of ',
            el('span', { html: '\\(Z\\)' }),
            ' in any two-error approximation ',
            el('span', { html: '\\(\\Delta_{ABC}(d) = Z + G + L\\)' }),
            '.',
          ]),
          el('p', {}, [
            'A naive bound charges ',
            el('span', { html: '\\(\\frac{3}{2}\\log_2 r\\)' }),
            ' for choosing which slice is active across all three corners, giving only ',
            el('span', { html: '\\(d^{1/3}\\)' }),
            '. By expanding ',
            el('span', { html: '\\(M_\\ell\\)' }),
            ' in the standard basis at ',
            el('span', { html: '\\(C\\)' }),
            ' (',
            el('span', { html: '\\(Z_A = \\sum u_\\ell \\otimes (M_\\ell e_j) \\otimes e_j\\)' }),
            '), site ',
            el('span', { html: '\\(C\\)' }),
            ' never learns ',
            el('span', { html: '\\(\\ell\\)' }),
            '—cutting the cost to ',
            el('span', { html: '\\(\\log_2 d + \\log_2 r + \\frac{3}{2}\\log_2 3\\)' }),
            ' and lifting the bound to ',
            el('span', { html: '\\(\\operatorname{sr}(Z) \\ge \\frac{1}{27} d^{1/2 - 9t/2}\\)' }),
            '.',
          ]),
          provenanceBar({ gradeLabel: 'Derived · C23', gradeTone: 'teal', checks: ['C23', 'C2'] }),
        ]),
        createSliceRankLabWidget(),
      ]),
    ])
  );

  // Lab 6: ERH Masking-Digit & Bit-Identity Polynomial
  frag.appendChild(
    el('section', { class: 'section', id: 'labs:erh' }, [
      el('div', { class: 'container split-grid' }, [
        el('div', { class: 'prose-col' }, [
          el('div', { class: 'section-kicker' }, 'Joint 6 · ERH Case Study'),
          el('h3', { style: 'margin-top:0.2rem; font-size:1.55rem;' }, 'Masking digits & the bit-identity polynomial'),
          el('p', {}, [
            'In ',
            el('code', {}, 'erh/main.tex'),
            ', encoding ',
            el('span', { html: '\\(y = u + q^m v\\)' }),
            ' with the naive digit ',
            el('span', { html: '\\(c = v \\bmod q\\)' }),
            ' collapses the joint rank of ',
            el('span', { html: '\\((u, c, y)\\)' }),
            ' to ',
            el('span', { html: '\\(q^{m+1}\\)' }),
            '. Masking via ',
            el('span', { html: '\\(c = (v - b) \\bmod q\\)' }),
            ' gains a full ',
            el('span', { html: '\\(\\log_2 q\\)' }),
            ' bits of joint rank, while the binomial polynomial ',
            el('span', { html: '\\(P_k(X)\\)' }),
            ' handles high-digit rounding with zero loss up to order ',
            el('span', { html: '\\(k\\)' }),
            '.',
          ]),
          provenanceBar({ gradeLabel: 'Derived · C26', gradeTone: 'teal', checks: ['C26'] }),
        ]),
        createErhMaskingLabWidget(),
      ]),
    ])
  );

  // Lab 7: abc Placewise-Choice & Sharpness Family
  frag.appendChild(
    el('section', { class: 'section section-alt', id: 'labs:abc' }, [
      el('div', { class: 'container split-grid' }, [
        el('div', { class: 'prose-col' }, [
          el('div', { class: 'section-kicker' }, 'Joint 7 · abc Case Study'),
          el('h3', { style: 'margin-top:0.2rem; font-size:1.55rem;' }, 'Placewise choice without degree dependence'),
          el('p', {}, [
            'When the ',
            el('em', {}, 'abc'),
            ' preprint swaps between three prime-tailored Witt probes at each place ',
            el('span', { html: '\\(v\\)' }),
            ', Proposition ',
            el('code', {}, 'prices:menu'),
            ' keeps the global loss bounded by ',
            el('span', { html: '\\(w\\ln\\frac{3}{2^\\alpha - 1}\\)' }),
            ' uniformly in the field degree ',
            el('span', { html: '\\([K:\\mathbb Q]\\)' }),
            ' and menu size. Test the curve alongside the LTE sharpness family ',
            el('span', { html: '\\(1 + (3^{2^j}-1) = 3^{2^j}\\)' }),
            '.',
          ]),
          provenanceBar({ gradeLabel: 'Derived · C25', gradeTone: 'teal', checks: ['C25', 'C18'] }),
        ]),
        createAbcPlacewiseLabWidget(),
      ]),
    ])
  );

  // Explicit Unverified Walls & Attack Surfaces
  frag.appendChild(
    el('section', { class: 'section', id: 'labs:walls' }, [
      el('div', { class: 'container' }, [
        el('div', { class: 'section-header' }, [
          el('div', { class: 'section-kicker' }, 'Here Be Dragons · Honest Boundary'),
          el('h2', {}, 'The four unverified walls & what a skeptic should attack'),
          el(
            'p',
            { class: 'section-lead' },
            'Every lab above isolates an elementary mechanism that passes real computation. Beyond those joints lie four deep constructions in openai/math@25d68c071b48 that neither this repo nor perelmanai/atg has independently verified.'
          ),
        ]),
        el(
          'div',
          { class: 'card-grid-2' },
          UNVERIFIED_WALLS.map((w) =>
            el('div', { class: 'info-card', style: 'border-top: 3px solid var(--coral);' }, [
              el('div', { style: 'font-family:var(--font-mono); font-size:0.74rem; color:var(--coral); margin-bottom:0.25rem;' }, w.source),
              el('h4', {}, w.wall),
              el('p', { style: 'margin-bottom:0.45rem;' }, [el('strong', {}, 'Claimed: '), w.whatClaimed]),
              el('p', { style: 'margin:0; font-size:0.84rem;' }, [el('strong', {}, 'Attack surface: '), w.attackSurface]),
            ])
          )
        ),
      ]),
    ])
  );

  frag.appendChild(
    el('div', { class: 'container view-pager' }, [
      el('button', { type: 'button', class: 'btn', onClick: () => navigate('book') }, '← Read the Book'),
      el('button', { type: 'button', class: 'btn is-active', onClick: () => navigate('audit') }, 'Next: Proof Map & Audit →'),
    ])
  );

  return frag;
}
