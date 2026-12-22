import { CHECK_MANIFEST, disclosureBlock, el, provenanceBar } from '../utils/dom.js';
import { createHeroGeometryWidget } from '../widgets/hero-geometry.js';
import { createCwDecoyWidget } from '../widgets/cw-decoy.js';
import { createCrossingRigidityWidget } from '../widgets/crossing-rigidity.js';
import { createCutIntegralPlotWidget } from '../widgets/cut-integral-plot.js';

export function renderGuideView({ navigate }) {
  const frag = document.createDocumentFragment();

  // Sub-navigation anchor bar
  frag.appendChild(
    el('nav', { class: 'subnav', 'aria-label': 'Geometry view sections' }, [
      el('div', { class: 'subnav-inner' }, [
        el('span', { class: 'subnav-label' }, 'On this view'),
        el('a', { class: 'subnav-link', href: '#guide:game' }, '1. Wire vs. Label Game'),
        el('a', { class: 'subnav-link', href: '#guide:rigidity' }, '2. Forced Geometry'),
        el('a', { class: 'subnav-link', href: '#guide:flat-law' }, '3. Mean-Width Law'),
        el('a', { class: 'subnav-link', href: '#guide:aside' }, 'Aside: ω = 9/4'),
      ]),
    ])
  );

  // Compact Above-the-Fold Hero
  const hero = el('section', { class: 'hero' });
  const heroLeft = el('div', {}, [
    el('h1', {}, 'Arithmetic tensor geometry'),
    el(
      'p',
      { class: 'hero-lead' },
      'Put a tensor’s indices at points of the plane and charge each one-bit wire its Euclidean length. Any bit shared across those points then has a forced price: their mean width, half the perimeter of their hull.'
    ),
    el('p', { class: 'hero-sub' }, [
      'Stabilized against tiny noise and ',
      el('span', { html: '\\(2^q\\mathbb{Z}\\)' }),
      ' congruences, this geometric price transfers across the places of a number field—forming the base of four unrefereed preprints in ',
      el('a', { href: 'https://github.com/openai/math', target: '_blank', rel: 'noreferrer' }, 'openai/math'),
      ' (Nov–Dec 2026).',
    ]),
    el('div', { class: 'hero-epistemic' }, [
      el('strong', {}, 'Read this as an interactive map, not a verdict. '),
      `Core deep theorems are reported from LaTeX (commit 25d68c071b48), while the elementary layer is verified by `,
      el('strong', {}, `${CHECK_MANIFEST.passedChecks} / ${CHECK_MANIFEST.totalChecks} executable checks`),
      ' in this repository.',
    ]),
    el('div', { class: 'hero-actions' }, [
      el(
        'button',
        {
          type: 'button',
          class: 'hero-btn',
          onClick: () => document.getElementById('guide:game')?.scrollIntoView({ behavior: 'smooth' }),
        },
        'Start with the game ↓'
      ),
      el(
        'button',
        { type: 'button', class: 'hero-btn', onClick: () => navigate('transfer') },
        'Jump to Arithmetic Transfer →'
      ),
      el(
        'button',
        { type: 'button', class: 'hero-btn', onClick: () => navigate('audit') },
        'Inspect Proof Map →'
      ),
    ]),
  ]);

  hero.appendChild(
    el('div', { class: 'container hero-grid' }, [heroLeft, createHeroGeometryWidget()])
  );
  frag.appendChild(hero);

  // §1 The Wire-vs.-Shared-Bit Game
  const secGame = el('section', { class: 'section', id: 'guide:game' });
  const gameProse = el('div', { class: 'prose-col' }, [
    el('p', {}, [
      el('span', { class: 'micro-lead' }, 'The rules. '),
      'Sites hold the legs (indices) of a tensor over a field ',
      el('span', { html: '\\(k\\)' }),
      '. Local linear maps at individual sites are free: ',
      el('span', { html: '\\(X \\le Y\\)' }),
      ' (“',
      el('span', { html: '\\(X\\)' }),
      ' is a restriction of ',
      el('span', { html: '\\(Y\\)' }),
      '”) means one linear map per site transforms ',
      el('span', { html: '\\(Y\\)' }),
      ' into ',
      el('span', { html: '\\(X\\)' }),
      '.',
    ]),
    el('div', { class: 'theorem-box' }, [
      el('div', { class: 'theorem-box-title' }, 'Wires vs. Shared Labels'),
      el('p', { style: 'margin-bottom: 0.45rem;' }, [
        'A ',
        el('strong', {}, 'shared label '),
        el('span', { html: '\\(\\Delta_S(q) = \\sum_{j=1}^q \\bigotimes_{s \\in S} e_j\\)' }),
        ' gives every site in ',
        el('span', { html: '\\(S\\)' }),
        ' the same ',
        el('span', { html: '\\(q\\)' }),
        '-valued symbol. When ',
        el('span', { html: '\\(S = \\{a, b\\}\\)' }),
        ', it is a ',
        el('strong', {}, 'wire '),
        el('span', { html: '\\(E_{ab}(q)\\)' }),
        ' of capacity ',
        el('span', { html: '\\(\\log_2 q\\)' }),
        ' bits.',
      ]),
      el('p', { style: 'margin: 0;' }, [
        'On a unit equilateral triangle, every corner needs the shared bit. Two wires reach all three corners for cost ',
        el('span', { html: '\\(2\\)' }),
        ', while Behrend’s 3-AP-free wire packing builds ',
        el('span', { html: '\\(\\Delta_3\\)' }),
        ' at cost ',
        el('span', { html: '\\(3/2\\)' }),
        ' per bit—half the perimeter.',
      ]),
      provenanceBar({ gradeLabel: 'Proved & Checked', gradeTone: 'teal', checks: ['C12', 'C13'], source: 'Euclidean §2.1, §5.1' }),
    ]),
    el('p', {}, [
      el('span', { class: 'micro-lead' }, 'Why bipartition ranks fail. '),
      'A naive lower bound splits the sites into two groups and takes matrix rank across the cut. In ',
      el('strong', {}, 'ATG §1.1'),
      ', the little Coppersmith–Winograd tensor ',
      el('span', {
        html: '\\(U_d = \\sum_{j=2}^d (e_1\\otimes e_j\\otimes e_j + e_j\\otimes e_1\\otimes e_j + e_j\\otimes e_j\\otimes e_1)\\)',
      }),
      ' has rank ',
      el('span', { html: '\\(d\\)' }),
      ' across every cut—identical to ',
      el('span', { html: '\\(\\Delta_3(d)\\)' }),
      '—yet decomposes into three ',
      el('span', { html: '\\((d-1)\\)' }),
      '-wires, making it strictly cheaper than ',
      el('span', { html: '\\(\\Delta_3(d)\\)' }),
      ' once ',
      el('span', { html: '\\(d \\ge 25\\)' }),
      '.',
    ]),
    disclosureBlock({
      tag: 'Outside reading',
      title: 'What is Strassen’s asymptotic spectrum?',
      bodyHtml:
        '<p>Tensor rank is subadditive and submultiplicative, making asymptotic rates tricky. Strassen (1987/1988) proved that asymptotic restriction \\(X \\lesssim Y\\) is completely governed by real-valued monotone semiring homomorphisms—points in the <em>asymptotic spectrum</em>. Instead of optimizing over all spectral points, Euclidean tensor geometry restricts attention to spectral points whose wire values match distances in a metric space.</p>',
    }),
  ]);

  secGame.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 1 · The Combinatorial Game'),
        el('h2', {}, 'Shared labels cost more than pairwise cuts can detect'),
        el(
          'p',
          { class: 'section-lead' },
          'Before any geometry enters, the game asks how cheaply pairwise wires can simulate a multi-party shared symbol—and why ordinary matrix rank across cuts gets fooled.'
        ),
      ]),
      el('div', { class: 'split-grid' }, [gameProse, createCwDecoyWidget()]),
    ])
  );
  frag.appendChild(secGame);

  // §2 What Spectral Axioms Force
  const secRigidity = el('section', { class: 'section section-alt', id: 'guide:rigidity' });
  const rigidityProse = el('div', { class: 'prose-col' }, [
    el('p', {}, [
      el('span', { class: 'micro-lead' }, 'Spectral axioms & the sum rule. '),
      'A ',
      el('strong', {}, 'spectral point '),
      el('span', { html: '\\(F\\)' }),
      ' (written ',
      el('span', { html: '\\(\\varphi\\)' }),
      ' in ATG §2) assigns ',
      el('span', { html: '\\(F(T) \\ge 0\\)' }),
      ' with ',
      el('span', { html: '\\(F(0)=0, F(1)=1\\)' }),
      ', monotone under ',
      el('span', { html: '\\(\\le\\)' }),
      ', multiplicative under ',
      el('span', { html: '\\(\\otimes\\)' }),
      ', and additive under ',
      el('span', { html: '\\(\\oplus\\)' }),
      '. Taking ',
      el('span', { html: '\\(H(T) = c\\log_2 F(T)\\)' }),
      ' gives the ',
      el('strong', {}, 'sum rule'),
      ':',
    ]),
    el('div', { class: 'theorem-box' }, [
      el('div', { class: 'theorem-box-title' }, 'Spectral Sum Rule (Euclidean §2.1 · ATG §1.1)'),
      el('div', { html: '\\[H\\!\\left(\\sum_{i=1}^m T_i\\right) \\le c\\log_2 \\sum_{i=1}^m 2^{H(T_i)/c} \\le \\max_i H(T_i) + c\\log_2 m.\\]' }),
      provenanceBar({ gradeLabel: 'Proved & Checked', gradeTone: 'teal', checks: ['C3'] }),
    ]),
    el('p', {}, [
      el('span', { class: 'micro-lead' }, 'Why axioms force Euclidean & CAT(0) geometry. '),
      'Placing wires in a metric space and asking that spectral prices behave consistently forces geodesics (via exterior-algebra leg moving) and a crossing inequality: splitting two crossing wires ',
      el('span', { html: '\\(E_{X_+X_-}(2^{nt}) \\otimes E_{Y_+Y_-}(2^{nu}) = T_+ + T_-\\)' }),
      ' forces the dual norm on any planar patch to satisfy ',
      el('span', { html: '\\(\\|tf + ug\\|_*^2 + \\|tf - ug\\|_*^2 \\le 2(t^2+u^2)\\)' }),
      '. As the interactive unit ball shows, ',
      el('strong', {}, 'only the ℓ² norm (p = 2)'),
      ' passes—upgrading every spectral space into a ',
      el('strong', {}, 'CAT(0) space'),
      '.',
    ]),
    disclosureBlock({
      tag: 'Under the hood',
      title: 'How exterior operators and free fermions build the crossing identity',
      checks: ['C8', 'C14', 'C20'],
      bodyHtml:
        '<p><strong>Leg moving (Euclidean §3.2):</strong> On exterior algebra \\(\\bigwedge \\mathbb{Z}^n\\), left wedge multiplication \\(L_i\\) and signed contraction \\(D_j\\) satisfy \\(D_j L_i + L_i D_j = \\delta_{ij} I\\) over \\(\\mathbb{Z}\\) (valid even in characteristic 2), interpolating indices smoothly along wires and proving joint convexity of \\(H(T; x)\\).</p><p style="margin-bottom:0;"><strong>Fermionic crossing (Euclidean §4.1):</strong> Normal-ordered vertex operators \\(Y_I(z)\\) satisfy an algebraic commutator identity extracting modes of energy \\(E+H\\pm s\\). Counting Fock states of energy \\(\\le H\\) yields \\(\\log_2 D(H) \\sim c\\sqrt{H}\\) with \\(c = \\pi/(\\sqrt{3}\\ln 2) \\approx 2.6168\\), turning tensor-product energies into Euclidean squares \\(t^2+u^2\\). (Attributed in <code>euclidean/</code> to Claude (Anthropic) and K. Khoruzhii.)</p>',
    }),
    el('button', { type: 'button', class: 'btn', onClick: () => navigate('labs', 'labs:fermions') }, 'Open Lab 2: Inspect actual crossing matrices over ℤ →'),
  ]);

  secRigidity.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 2 · Forced Geometry'),
        el('h2', {}, 'Spectral axioms allow no geometry other than Euclidean ℓ²'),
        el(
          'p',
          { class: 'section-lead' },
          'You cannot choose an arbitrary distance function—say Manhattan ℓ¹—and still satisfy tensor multiplicativity and direct-sum additivity.'
        ),
      ]),
      el('div', { class: 'split-grid' }, [rigidityProse, createCrossingRigidityWidget()]),
    ])
  );
  frag.appendChild(secRigidity);

  // §3 The Flat Law: Mean Width
  const secFlat = el('section', { class: 'section', id: 'guide:flat-law' });
  const flatProse = el('div', { class: 'prose-col' }, [
    el('div', { class: 'theorem-box' }, [
      el('div', { class: 'theorem-box-title' }, 'Theorem 5.3 · The Flat Law (Euclidean §5.2)'),
      el('div', {
        html: '\\[\\begin{aligned} \\delta(V) = W(V) &= \\sqrt{2\\pi}\\,\\mathbb{E}_{g\\sim N(0,I_D)}\\max_{v\\in V}\\langle g, v\\rangle \\\\ &= \\frac{\\operatorname{perim}(\\operatorname{conv} V)}{2} \\qquad (V\\subset \\mathbb{R}^2). \\end{aligned}\\]',
      }),
      el('p', { style: 'margin: 0;' }, [
        'Every nonempty finite set ',
        el('span', { html: '\\(V\\subset \\mathbb{R}^D\\)' }),
        ' embedded in a spectral flat forces its binary shared label ',
        el('span', { html: '\\(\\Delta_V(2)\\)' }),
        ' to cost exactly its normalized mean width ',
        el('span', { html: '\\(W(V)\\)' }),
        '.',
      ]),
      provenanceBar({ gradeLabel: 'Proved & Checked', gradeTone: 'teal', checks: ['C1', 'C12'], source: 'Euclidean §5.2' }),
    ]),
    el('p', {}, [
      el('span', { class: 'micro-lead' }, 'Five-step proof outline: '),
      '(1) Points inside ',
      el('span', { html: '\\(\\operatorname{conv}(V)\\)' }),
      ' are free by joint convexity; (2) homogenization makes ',
      el('span', { html: '\\(\\delta\\)' }),
      ' positively degree-1 and translation-invariant; (3) subadditivity on Minkowski sums; (4) Behrend’s 3-AP construction matches half-perimeter on every triangle; (5) Gaussian smoothing / Schneider’s triangle density theorem extends triangles to all convex polytopes.',
    ]),
    el('p', {}, [
      el('span', { class: 'micro-lead' }, 'Why cut integrals only work on labels: '),
      'Because a Gaussian hyperplane cuts each edge with probability proportional to its length, integrating ',
      el('span', { html: '\\(\\log_2\\operatorname{rank}\\)' }),
      ' across random hyperplane cuts reproduces ',
      el('span', { html: '\\(W(V)\\)' }),
      ' on pure shared labels ',
      el('span', { html: '\\(\\Delta_V\\)' }),
      '. On a simple sum of two collinear wires, however, ranks add while spectral prices only grow by ',
      el('span', { html: '\\(\\log_2 2\\)' }),
      '—so the cut integral overshoots the true sum-rule ceiling.',
    ]),
    disclosureBlock({
      tag: 'Deep proof · Reported',
      title: 'Why spectral flats exist in every finite dimension (Euclidean Thm 1.2)',
      bodyHtml:
        '<p><strong>Proof by contradiction (Euclidean §§7–16):</strong> Suppose a spectral space contains a \\(k\\)-flat but no \\((k+1)\\)-flat (excluding the \\((k+1)\\)-cube). (1) <em>Compress:</em> use CAT(0) local splitting and bounded-degree port-graph expanders to squeeze wire volume inside a box. (2) <em>Sort & iterate:</em> amplify savings using compaction expanders until universal weighted-RAM ticks fit strictly inside smaller capacity. (3) <em>Diagonalise:</em> spread ticks across a \\(k\\)-grid and evaluate a controller trace that outputs \\(\\widehat{Z}(a) + I\\), forcing a lower-price contradiction.</p><p style="margin-bottom:0;"><strong>Lean scope note:</strong> <code>lean/docs/379.md</code> confirms Lean proves finite-dimensional flats (<code>PrimeFlats.lean</code>), while the infinite-dimensional Hilbert space extension (Thm 1.1 / §6) remains unformalized.</p>',
    }),
  ]);

  secFlat.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 3 · The Flat Law'),
        el('h2', {}, 'On a flat, shared bits cost mean width—not cut integrals'),
        el(
          'p',
          { class: 'section-lead' },
          'Once geometry is forced to be Euclidean, shared-label prices evaluate cleanly to half the convex hull perimeter, while naive cut integrals break on sums.'
        ),
      ]),
      el('div', { class: 'split-grid' }, [flatProse, createCutIntegralPlotWidget()]),
    ])
  );
  frag.appendChild(secFlat);

  // §3b Cleanly Isolated Aside: Matrix Multiplication 9/4
  const secAside = el('section', { class: 'section section-alt', id: 'guide:aside' });
  secAside.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'theorem-box theorem-box-warn', style: 'margin: 0;' }, [
        el('div', { class: 'theorem-box-title' }, 'Outside-Reading Aside (Not Part of ATG) · Matrix Multiplication ω = 9/4'),
        el('p', {}, [
          'In the Nov 24 matrix-multiplication companion paper (',
          el('code', {}, 'The-matrix-multiplication-exponent-is-nine-fourths'),
          '), placing ',
          el('span', { html: '\\(T_n = \\sum e_{ij}\\otimes e_{jk}\\otimes e_{ki}\\)' }),
          ' at three points ',
          el('span', { html: '\\(A, B, C\\)' }),
          ' bounds ',
          el('span', { html: '\\(\\omega_F \\ge \\operatorname{perim}(ABC)/\\delta(\\{A,B,C\\})\\)' }),
          '. On any Euclidean triangle, Theorem 5.3 forces ',
          el('span', { html: '\\(\\operatorname{perim}/W = 2\\)' }),
          ' identically—so Euclidean flats can never prove ',
          el('span', { html: '\\(\\omega > 2\\)' }),
          '. Instead, that preprint leaves Euclidean flats for a ',
          el('strong', {}, 'non-Euclidean CAT(0) tripod'),
          ' with unit arms (pairwise distance 2, perimeter 6, shared-label rate ',
          el('span', { html: '\\(8/3\\)' }),
          '), giving ',
          el('span', { html: '\\(6 / (8/3) = 9/4\\)' }),
          '. By contrast, ',
          el('strong', {}, 'arithmetic tensor geometry'),
          ' stays directly on planar Euclidean flats and makes them robust to arithmetic errors.',
        ]),
        provenanceBar({ gradeLabel: 'Check C17 · MM 9/4 §1.3', gradeTone: 'coral', checks: ['C17'] }),
      ]),
    ])
  );
  frag.appendChild(secAside);

  // Bottom Pager
  frag.appendChild(
    el('div', { class: 'container view-pager' }, [
      el('span', { style: 'font-size: 0.85rem; color: var(--ink-soft);' }, 'View 1 of 5 · Foundations & Geometry'),
      el('button', { type: 'button', class: 'btn is-active', onClick: () => navigate('transfer') }, 'Next: View 2 — Arithmetic & Transfer →'),
    ])
  );

  return frag;
}
