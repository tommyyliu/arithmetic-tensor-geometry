import { ESCALATION_LADDER, SCALAR_TENSOR_DICTIONARY, TRANSFER_VARIANTS } from '../data/dictionary.js';
import { disclosureBlock, el, provenanceBar } from '../utils/dom.js';
import { createTwoErrorExplorerWidget } from '../widgets/two-error-explorer.js';
import { createCoveringBudgetWidget } from '../widgets/covering-budget.js';
import { createPadicDepthWidget } from '../widgets/padic-depth.js';

export function renderTransferView({ navigate }) {
  const frag = document.createDocumentFragment();

  frag.appendChild(
    el('nav', { class: 'subnav', 'aria-label': 'Arithmetic view sections' }, [
      el('div', { class: 'subnav-inner' }, [
        el('span', { class: 'subnav-label' }, 'On this view'),
        el('a', { class: 'subnav-link', href: '#transfer:ladder' }, '4. Escalation Ladder'),
        el('a', { class: 'subnav-link', href: '#transfer:two-errors' }, '5. Two Errors'),
        el('a', { class: 'subnav-link', href: '#transfer:transfer' }, '6. Transfer'),
        el('a', { class: 'subnav-link', href: '#transfer:adelic' }, '7. Adelic Comparison'),
      ]),
    ])
  );

  // §4 The 5-Rung Ladder & Dictionary (now introduced when arithmetic begins!)
  const secLadder = el('section', { class: 'section', id: 'transfer:ladder' });
  const ladderTable = el('div', { class: 'table-wrap', style: 'margin-bottom: 1.25rem;' }, [
    el('table', {}, [
      el('thead', {}, [
        el('tr', {}, [
          el('th', { style: 'width: 72px;' }, 'Rung'),
          el('th', {}, 'Allowed “cheat”'),
          el('th', {}, 'Why the cheat fails'),
          el('th', {}, 'Classical scalar version'),
        ]),
      ]),
      el(
        'tbody',
        {},
        ESCALATION_LADDER.map((row) =>
          el('tr', {}, [
            el('td', { style: 'font-family: var(--font-mono); font-weight: 700;' }, `Rung ${row.rung}`),
            el('td', {}, [el('strong', {}, row.title + ': '), row.cheat]),
            el('td', {}, row.whyFails),
            el('td', { style: 'color: var(--ink-muted);' }, row.scalarAnalogy),
          ])
        )
      ),
    ]),
  ]);

  const dictTable = el('div', { class: 'table-wrap' }, [
    el('table', {}, [
      el('thead', {}, [
        el('tr', {}, [
          el('th', {}, 'Classical (scalars / matrices)'),
          el('th', {}, 'Arithmetic Tensor Geometry'),
          el('th', {}, 'Source'),
        ]),
      ]),
      el(
        'tbody',
        {},
        SCALAR_TENSOR_DICTIONARY.map((d) =>
          el('tr', {}, [
            el('td', {}, d.classical),
            el('td', {}, d.tensor),
            el('td', { style: 'font-family: var(--font-mono); font-size: 0.78rem; color: var(--ink-soft);' }, d.source),
          ])
        )
      ),
    ]),
  ]);

  secLadder.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 4 · From Geometry to Number Theory'),
        el('h2', {}, 'The five-rung escalation ladder'),
        el(
          'p',
          { class: 'section-lead' },
          'View 1 settled Rungs 1 and 2: neither a single wire network nor a short sum of networks can discount a shared bit below mean width. Rungs 3–5 explain how that lower bound survives noise, congruences, and field embeddings.'
        ),
      ]),
      ladderTable,
      disclosureBlock({
        tag: 'Reference dictionary',
        title: 'Scalar-to-tensor translation dictionary (9 concepts)',
        bodyHtml: dictTable,
      }),
    ])
  );
  frag.appendChild(secLadder);

  // §5 Two Errors at Once (ATG §§2, 8)
  const secErrors = el('section', { class: 'section section-alt', id: 'transfer:two-errors' });
  const errorsProse = el('div', { class: 'prose-col' }, [
    el('p', {}, [
      el('span', { class: 'micro-lead' }, 'Why two simultaneous errors? '),
      'A nonzero integer divisible by ',
      el('span', { html: '\\(2^q\\)' }),
      ' has size at least ',
      el('span', { html: '\\(2^q\\)' }),
      '. In the tensor version, an entrywise field trace ',
      el('span', { html: '\\(\\operatorname{Tr}(\\xi U) \\in 2^q\\mathbb{Z}\\)' }),
      ' plays the role of that integer: it can have huge entries so long as it is congruent to ',
      el('span', { html: '\\(0 \\pmod{2^q}\\)' }),
      ', while the remaining approximation ',
      el('span', { html: '\\(Z\\)' }),
      ' has small dyadic denominators (',
      el('span', { html: '\\(Z \\in 2^{-b}\\mathbb{Z}\\)' }),
      ') and tiny Frobenius residual ',
      el('span', { html: '\\(E\\)' }),
      '.',
    ]),
    el('div', { class: 'theorem-box theorem-box-warn' }, [
      el('div', { class: 'theorem-box-title' }, 'First Try to Break It · The 2×2 Denominator Warning'),
      el('p', { style: 'margin-bottom: 0.45rem;' }, [
        'For ',
        el('span', { html: '\\(M = 2^q\\)' }),
        ', write ',
        el('span', { html: '\\(I_2 = \\begin{pmatrix}1 & M^{-1}\\\\ M & 1\\end{pmatrix} + \\begin{pmatrix}0 & 0\\\\ -M & 0\\end{pmatrix} + \\begin{pmatrix}0 & -M^{-1}\\\\ 0 & 0\\end{pmatrix}\\)' }),
        '. Here ',
        el('span', { html: '\\(Z\\)' }),
        ' has rank 1, ',
        el('span', { html: '\\(G\\in 2^q\\mathbb{Z}\\)' }),
        ', and ',
        el('span', { html: '\\(\\|L\\|_F = 2^{-q}\\)' }),
        '—yet ',
        el('span', { html: '\\(Z\\)' }),
        ' had to spend ',
        el('span', { html: '\\(b = q\\)' }),
        ' denominator digits! That is why every two-error bound requires ',
        el('span', { html: '\\(b/(b+q) \\ll 1\\)' }),
        '.',
      ]),
      el('button', { type: 'button', class: 'btn', onClick: () => navigate('labs', 'labs:impostor') }, 'Open Lab 1: Try to beat b = q interactively →'),
      provenanceBar({ gradeLabel: 'Derived · C19', gradeTone: 'teal', checks: ['C19'] }),
    ]),
    el('div', { class: 'theorem-box' }, [
      el('div', { class: 'theorem-box-title' }, 'Single Cut Bound · ATG §2 (Theorem 2.1)'),
      el('p', { style: 'margin-bottom: 0.45rem;' }, [
        'Write ',
        el('span', { html: '\\(Y = Z + G + E\\)' }),
        ' with ',
        el('span', { html: '\\(Z \\in 2^{-b}\\mathbb{Z}\\)' }),
        ', ',
        el('span', { html: '\\(G \\in 2^q\\mathbb{Z}\\)' }),
        ', and ',
        el('span', { html: '\\(\\|E\\|_F \\le \\varepsilon\\|Y\\|_F\\)' }),
        '. On an ',
        el('span', { html: '\\(r\\times r\\)' }),
        ' identity block of ',
        el('span', { html: '\\(Y\\)' }),
        ' with error ',
        el('span', { html: '\\(\\|E_0\\|_F \\le \\varepsilon\\sqrt{r}\\)' }),
        ', set ',
        el('span', { html: '\\(B = Z_0 + G_0 = I_r - E_0\\)' }),
        ' and ',
        el('strong', {}, el('span', { html: '\\(s := \\operatorname{rank}(B) \\ge (1-\\varepsilon^2)r\\)' })),
        '. Expanding a nonzero ',
        el('span', { html: '\\(s\\times s\\)' }),
        ' minor ',
        el('span', { html: '\\(D\\)' }),
        ' of ',
        el('span', { html: '\\(B\\)' }),
        ' gives ',
        el('span', { html: '\\(2^{q(s-R)-bR} \\le |D| \\le (1 + \\varepsilon\\sqrt{r/s})^s\\)' }),
        ', forcing:',
      ]),
      el('div', {
        html: '\\[R \\ge (1-\\varepsilon^2)\\,r\\,\\frac{q - \\log_2\\!\\bigl(1 + \\varepsilon/\\sqrt{1-\\varepsilon^2}\\bigr)}{q + b}.\\]',
      }),
      provenanceBar({ gradeLabel: 'Proved & Checked', gradeTone: 'teal', checks: ['C6'], source: 'atg/main.tex §2' }),
    ]),
    el('div', { class: 'theorem-box' }, [
      el('div', { class: 'theorem-box-title' }, 'Fine Planar Modular Bound · ATG §8 (Theorem 8.1)'),
      el('p', { style: 'margin-bottom: 0.35rem;' }, [
        'For modular order ',
        el('span', { html: '\\(\\preceq_{\\mathrm{M}}\\)' }),
        ' and decomposition ',
        el('span', { html: '\\(Y = Z + L + G\\)' }),
        ' with ',
        el('span', { html: '\\(\\alpha = \\log_2(1 + 3\\varepsilon)\\)' }),
        ', ',
        el('span', { html: '\\(\\beta = B/(B+Q)\\)' }),
        ', and ',
        el('span', { html: '\\(\\theta = 1 - \\alpha - \\beta > 0\\)' }),
        ':',
      ]),
      el('div', {
        html: '\\[\\theta\\bigl(w(Y) - \\mathcal{P}_k(Z)\\bigr) \\le \\alpha K_L + \\beta K_G + \\Delta(S)\\,\\mathsf{h}(\\theta,\\alpha,\\beta).\\]',
      }),
      el('p', { style: 'margin: 0; font-size: 0.86rem; color: var(--ink-muted);' }, [
        'Here ',
        el('span', { html: '\\(K_A = \\max(0, \\mathcal{P}_k(A)-w) \\le \\operatorname{diam}(S)\\log_2 D_Y\\)' }),
        ' bounds the price excess of the error terms, while binary entropy ',
        el('span', { html: '\\(\\mathsf{h}(\\theta,\\alpha,\\beta) \\le \\log_2 3\\)' }),
        ' pays for tracking which copies in a lattice box were corrected.',
      ]),
      provenanceBar({ gradeLabel: 'Followed', gradeTone: 'blue', checks: ['C7'], source: 'atg/main.tex Thm 8.1' }),
    ]),
    disclosureBlock({
      tag: 'Lean comparison',
      title: 'How Lean’s RobustPrice differs from ATG Theorem 8.1',
      bodyHtml:
        '<p>In <code>lean/.../Tensor/Robust/Spec.lean</code>, <code>RobustPrice</code> formalizes an asymptotic special case for products of wires and triple labels under \\(\\ell^1\\) error \\(\\le 2^{-n}\\), proved directly via an \\(R\\times R\\) triangular grid amplifier (<code>Grid.lean</code>, <code>Final.lean</code>) without building full modular \\(k\\)-flats.</p><p style="margin-bottom:0;">Note: <code>Spec.lean</code>’s docstring refers to “Theorem 6.4 of the robust Euclidean paper”—a stale pointer from earlier numbering; in <code>atg/main.tex</code> at <code>25d68c071b48</code>, that bound is <strong>Theorem 8.1</strong>.</p>',
    }),
  ]);

  secErrors.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 5 · Two Simultaneous Errors'),
        el('h2', {}, 'The lower bound survives small noise and 2^q congruences together'),
        el(
          'p',
          { class: 'section-lead' },
          'Theorem 2.1 controls a single matrix cut directly; Theorem 8.1 lifts that stability to whole Euclidean flats via lattice boxes, parity checks, and boundary flux.'
        ),
      ]),
      el('div', { class: 'split-grid' }, [errorsProse, createTwoErrorExplorerWidget()]),
    ])
  );
  frag.appendChild(secErrors);

  // §6 Arithmetic Transfer (ATG Part IV, §16)
  const secTransfer = el('section', { class: 'section', id: 'transfer:transfer' });
  const transferProse = el('div', { class: 'prose-col' }, [
    el('p', {}, [
      el('span', { class: 'micro-lead' }, 'Scalar Liouville shadow. '),
      'If ',
      el('span', { html: '\\(c \\in K^\\times\\)' }),
      ' has logarithmic height at most ',
      el('span', { html: '\\(H_{\\mathrm{ht}}\\)' }),
      ' and satisfies ',
      el('span', { html: '\\(\\log_2 |c|_v \\le -Q\\)' }),
      ' on archimedean places of total weight ',
      el('span', { html: '\\(\\rho\\)' }),
      ', the product formula forces ',
      el('span', { html: '\\(\\rho Q \\le 2 H_{\\mathrm{ht}}\\)' }),
      '.',
    ]),
    el('div', { class: 'theorem-box' }, [
      el('div', { class: 'theorem-box-title' }, 'Archimedean Transfer · ATG §16.3 (Theorem 16.4)'),
      el('p', { style: 'margin-bottom: 0.4rem;' }, [
        'For ',
        el('span', { html: '\\(1/\\mathrm{poly} \\le g = o(1)\\)' }),
        ' and algebraic tensor ',
        el('span', { html: '\\(T\\)' }),
        ' of arithmetic size ',
        el('span', { html: '\\(\\le H_{\\mathrm{size}}\\)' }),
        ', it is impossible for ',
        el('span', { html: '\\(T\\)' }),
        ' to hug a target ',
        el('span', { html: '\\(X\\)' }),
        ' within ',
        el('span', { html: '\\(2^{-P^{1/5}}\\)' }),
        ' at one embedding ',
        el('span', { html: '\\(\\iota\\)' }),
        ', have polynomial certificates bounded by ',
        el('span', { html: '\\(w+1\\)' }),
        ' at every embedding, and admit ',
        el('span', { html: '\\(2^{-Q}\\)' }),
        '-accurate approximations with certificate bound ',
        el('span', { html: '\\(w - g\\)' }),
        ' on weight ',
        el('span', { html: '\\(\\rho\\)' }),
        ' once ',
        el('span', { html: '\\(\\rho Q \\ge H_{\\mathrm{size}} / g^4\\)' }),
        '.',
      ]),
      el('p', { style: 'margin: 0; font-size: 0.86rem; color: var(--ink-muted);' }, [
        'Proof skeleton: take tensor power ',
        el('span', { html: '\\(U = T^{\\otimes t}\\)' }),
        ', choose ',
        el('span', { html: '\\(\\xi \\in K\\)' }),
        ' via ',
        el('strong', {}, 'Banaszczyk’s covering lemma (Lem 16.3)'),
        ' so ',
        el('span', { html: '\\(\\operatorname{Tr}_{K/\\mathbb{Q}}(\\xi U) \\in 2^q\\mathbb{Z}\\)' }),
        ' while keeping ',
        el('span', { html: '\\(\\iota(\\xi) \\approx 1/e_\\iota\\)' }),
        ', truncate factors beyond ',
        el('span', { html: '\\(k = \\lfloor g^2 t\\rfloor\\)' }),
        ' (yielding ',
        el('span', { html: '\\(g^{-4}\\)' }),
        '), and pass complex parameter rounding (Lem 16.2) into Theorem 1.1.',
      ]),
      provenanceBar({ gradeLabel: 'Followed', gradeTone: 'blue', checks: ['C11', 'C15', 'C16'], source: 'atg/main.tex §16' }),
    ]),
    disclosureBlock({
      tag: 'Under the hood',
      title: 'How finite-prime transfer works via complex interpolation (Theorem 16.7)',
      bodyHtml:
        '<p>When cheap approximations live at finite places \\(\\Sigma\\) over a prime \\(p\\) along an algebraic relation \\(F(a,b)=0\\), the proof keeps \\(\\xi\\) integral away from \\(\\Sigma\\), reduces \\(d(a)^D F_v^{\\otimes t} \\bmod F\\) into coefficient tensors \\(c_\\mu\\), and lifts multipliers \\(u_\\mu\\) with Lemma 16.3 so \\(\\operatorname{Tr}(\\xi U - \\sum M_v) \\in 2^q\\mathbb{Z}\\).</p><p style="margin-bottom:0;">Then Vandermonde elimination across the \\(\\deg_b F\\) sheets in \\(b\\) plus multivariate complex interpolation on polydiscs (Lemma 16.6) recovers each \\(\\sigma(c_\\mu)\\) to feed into the modular two-error bound.</p>',
    }),
  ]);

  const variantTable = el('div', { class: 'table-wrap', style: 'margin-top: 1.5rem;' }, [
    el('table', {}, [
      el('thead', {}, [
        el('tr', {}, [
          el('th', {}, 'Transfer Variant'),
          el('th', {}, 'Geometry Used'),
          el('th', {}, 'ATG References'),
          el('th', {}, 'Flats Required'),
          el('th', {}, 'Audit Priority'),
        ]),
      ]),
      el(
        'tbody',
        {},
        TRANSFER_VARIANTS.map((v) =>
          el('tr', {}, [
            el('td', { style: 'font-weight: 600;' }, v.variant),
            el('td', {}, v.geometryUsed),
            el('td', { style: 'font-family: var(--font-mono); font-size: 0.78rem;' }, v.coreBounds),
            el('td', {}, v.flatsNeeded),
            el('td', { style: 'color: var(--ink-muted);' }, v.auditNote),
          ])
        )
      ),
    ]),
  ]);

  secTransfer.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 6 · Arithmetic Transfer'),
        el('h2', {}, 'Transfer is Liouville’s principle with “small” replaced by “cheap”'),
        el(
          'p',
          { class: 'section-lead' },
          'Taking tensor powers and choosing a covering multiplier ξ ∈ K turns local spectral discounts into a Rung-3 modular approximation contradiction.'
        ),
      ]),
      el('div', { class: 'split-grid' }, [transferProse, createCoveringBudgetWidget()]),
      variantTable,
    ])
  );
  frag.appendChild(secTransfer);

  // §7 Adelic Comparison & Simultaneous Version
  const secAdelic = el('section', { class: 'section section-alt', id: 'transfer:adelic' });
  const adelicProse = el('div', { class: 'prose-col' }, [
    el('div', { class: 'theorem-box theorem-box-warn', style: 'margin-top: 0;' }, [
      el('div', { class: 'theorem-box-title' }, 'Unit Change Notice · Natural Logs (nats)'),
      el('p', { style: 'margin: 0;' }, [
        'Both ',
        el('strong', {}, 'Adelic'),
        ' and ',
        el('strong', {}, 'Simultaneous'),
        ' switch from base-2 bits to ',
        el('strong', {}, 'natural logarithms (ln)'),
        ': ',
        el('span', { html: '\\(P_x(T) = (\\ln 2)\\,H(T;x)\\)' }),
        '.',
      ]),
    ]),
    el('p', {}, [
      el('span', { class: 'micro-lead' }, 'The matrix prototype (Simultaneous §1). '),
      'For an integer matrix ',
      el('span', { html: '\\(T\\)' }),
      ' of rank ',
      el('span', { html: '\\(q > 0\\)' }),
      ' with nonzero Smith factors ',
      el('span', { html: '\\(d_1,\\dots,d_q\\)' }),
      ', placing legs at distance 1 gives ',
      el('span', { html: '\\(H(T) = \\ln q\\)' }),
      ' and ',
      el('span', { html: '\\(P_{p,\\lambda}(T) = \\ln\\sum_{j=1}^q |d_j|_p^\\lambda\\)' }),
      '. Simultaneous §1 proves ',
      el('span', { html: '\\(\\sum_p \\ln\\bigl(q / \\sum_j |d_j|_p^\\lambda\\bigr) \\le \\lambda\\ln\\|T\\|_F\\)' }),
      '. Applying AM-GM + Hadamard on a nonzero ',
      el('span', { html: '\\(q\\times q\\)' }),
      ' minor tightens this elementarily to ',
      el('span', { html: '\\(\\frac{\\lambda}{2}\\ln(\\|T\\|_F^2 / q)\\)' }),
      ' (matching Bost–Chen’s Arakelov rank term).',
    ]),
    el('div', { class: 'theorem-box' }, [
      el('div', { class: 'theorem-box-title' }, 'Adelic Comparison (Adelic Thm A.1) vs. Simultaneous (Thm 1.3)'),
      el('p', { style: 'margin-bottom: 0.45rem;' }, [
        el('strong', {}, 'Adelic (Theorem A.1, fixed totally imaginary '),
        el('span', { html: '\\(K\\)' }),
        el('strong', {}, '): '),
        'Constructs random local functionals ',
        el('span', { html: '\\(P_v\\)' }),
        ' at all places (infinite and finite) satisfying ',
        el('span', { html: '\\(P_v(T) \\le H(T) + \\lambda\\ln F_v(T)\\)' }),
        ' and ',
        el('span', { html: '\\(\\sum_v n_v\\bigl(\\mathbb{E}P_v(T) - H(T)\\bigr) \\ge 0\\)' }),
        '. At ',
        el('span', { html: '\\(v\\mid\\infty\\)' }),
        ', ',
        el('span', { html: '\\(F_\\infty(\\Delta_S(q)) = \\sqrt{q}\\)' }),
        ' shifts the direct-sum temperature to ',
        el('span', { html: '\\(\\operatorname{soft}_{W(S) + \\lambda/2}\\)' }),
        '.',
      ]),
      el('p', { style: 'margin: 0;' }, [
        el('strong', {}, 'Simultaneous (Theorem 1.3, global over '),
        el('span', { html: '\\(\\overline{\\mathbb{Q}}\\)' }),
        el('strong', {}, '): '),
        'Uses one global ',
        el('span', { html: '\\(H\\)' }),
        ' and one law ',
        el('span', { html: '\\((v, P_1)\\)' }),
        ' per prime ',
        el('span', { html: '\\(p\\)' }),
        ' simultaneously across ',
        el('em', {}, 'all'),
        ' integral tensors ',
        el('span', { html: '\\(T\\)' }),
        ' and ',
        el('em', {}, 'all'),
        ' scales ',
        el('span', { html: '\\(\\lambda > 0\\)' }),
        ' via ',
        el('span', { html: '\\(P_\\lambda(T;\\mathbf{x}) = \\lambda P_1(T;\\mathbf{x}/\\lambda)\\)' }),
        ' (finite places only—no ',
        el('span', { html: '\\(\\lambda/2\\)' }),
        ' term—with ',
        el('span', { html: '\\(\\sum_p \\mathbb{E}[H(T) - P_\\lambda(T)] \\le \\lambda h_\\infty(T)\\)' }),
        ').',
      ]),
      provenanceBar({ gradeLabel: 'Matrix C9 · Adelic C18', gradeTone: 'amber', checks: ['C9', 'C18'], source: 'Adelic Thm A.1, Sim. Thm 1.3' }),
    ]),
  ]);

  secAdelic.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 7 · The Adelic Product Formula'),
        el('h2', {}, 'Adelic comparison balances finite-prime discounts against height'),
        el(
          'p',
          { class: 'section-lead' },
          'Local tensor prices P_v replace scalar absolute values |·|_v, turning global arithmetic height into a budget over all places.'
        ),
      ]),
      el('div', { class: 'split-grid' }, [adelicProse, createPadicDepthWidget()]),
    ])
  );
  frag.appendChild(secAdelic);

  // Bottom Pager
  frag.appendChild(
    el('div', { class: 'container view-pager' }, [
      el('button', { type: 'button', class: 'btn', onClick: () => navigate('guide') }, '← View 1: Geometry'),
      el('button', { type: 'button', class: 'btn is-active', onClick: () => navigate('labs') }, 'Next: View 3 — Live Dissection Labs (C19–C23) →'),
    ])
  );

  return frag;
}
