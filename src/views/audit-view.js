import {
  ATTRIBUTION_NOTES,
  JUSTIFICATION_LEDGER,
  LEAN_REALITY_FINDINGS,
  SOURCE_PAPERS,
} from '../data/audit.js';
import { GRADE_META } from '../data/dag.js';
import { CHECK_MANIFEST, el, openCheckModal, provenanceBar } from '../utils/dom.js';
import { createProofDagWidget } from '../widgets/proof-dag.js';

export function renderAuditView({ navigate }) {
  const frag = document.createDocumentFragment();

  frag.appendChild(
    el('nav', { class: 'subnav', 'aria-label': 'Audit view sections' }, [
      el('div', { class: 'subnav-inner' }, [
        el('span', { class: 'subnav-label' }, 'On this view'),
        el('a', { class: 'subnav-link', href: '#audit:status' }, '8. Epistemic Status'),
        el('a', { class: 'subnav-link', href: '#audit:map' }, '9. Proof Dependency Map'),
        el('a', { class: 'subnav-link', href: '#audit:ledger' }, '10. Checks & Ledger'),
        el('a', { class: 'subnav-link', href: '#audit:lean' }, '11. Lean & Attributions'),
      ]),
    ])
  );

  // §8 Status & Grade Taxonomy (placed ABOVE the DAG!)
  const secStatus = el('section', { class: 'section', id: 'audit:status' });
  const metricsStrip = el('div', { class: 'metrics-strip' }, [
    el('div', { class: 'metric-card' }, [
      el('div', { class: 'metric-num' }, String(SOURCE_PAPERS.length)),
      el('div', { class: 'metric-label' }, 'Core unrefereed preprints in openai/math (24 Nov – 14 Dec 2026)'),
    ]),
    el('div', { class: 'metric-card' }, [
      el('div', { class: 'metric-num', style: 'color: var(--teal);' }, `${CHECK_MANIFEST.passedChecks} / ${CHECK_MANIFEST.totalChecks}`),
      el('div', { class: 'metric-label' }, 'Executable elementary checks passing in checks/verify_all'),
    ]),
    el('div', { class: 'metric-card' }, [
      el('div', { class: 'metric-num', style: 'color: var(--amber);' }, '0'),
      el('div', { class: 'metric-label' }, 'Independent peer-reviewed audits of flats, Thm 5.8, or Adelic Thm A.1'),
    ]),
    el('div', { class: 'metric-card' }, [
      el('div', { class: 'metric-num', style: 'color: var(--coral);' }, '15+'),
      el('div', { class: 'metric-label' }, 'Downstream manuscripts claiming Schanuel, abc, ERH, Beal, BSD'),
    ]),
  ]);

  const gradeLegend = el('div', { class: 'card-grid-3', style: 'margin-top: 1rem;' },
    Object.values(GRADE_META).map((g) =>
      el('div', { class: 'info-card', style: `border-top: 3px solid ${g.color};` }, [
        el('div', { style: 'display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.3rem;' }, [
          el('span', { class: 'pill', style: `background: ${g.bg}; color: ${g.color}; border-color: ${g.color}; font-weight: 600;` }, g.label),
        ]),
        el('p', { style: 'margin: 0; font-size: 0.84rem;' }, g.description),
      ])
    )
  );

  secStatus.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 8 · Epistemic Status'),
        el('h2', {}, 'Elementary mechanics pass locally; the deep cores remain unverified'),
        el(
          'p',
          { class: 'section-lead' },
          'Verification grades below are defined explicitly before inspecting the dependency map. Blue dots on nodes indicate partial Lean formalization in openai/math.'
        ),
      ]),
      metricsStrip,
      gradeLegend,
    ])
  );
  frag.appendChild(secStatus);

  // §9 Interactive Proof Dependency Map
  const secMap = el('section', { class: 'section section-alt', id: 'audit:map' });
  secMap.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 9 · Dependency Graph'),
        el('h2', {}, 'What rests on what across all four manuscripts'),
        el(
          'p',
          { class: 'section-lead' },
          'Solid arrows mean “used to prove”; dashed arrows mean “adapted from”. Select any node to trace its upstream dependencies, Lean coverage, and live checks.'
        ),
      ]),
      createProofDagWidget(),
    ])
  );
  frag.appendChild(secMap);

  // §10 Justification Ledger + Interactive Checks Explorer
  const secLedger = el('section', { class: 'section', id: 'audit:ledger' });
  const ledgerWrap = el('div', { class: 'table-wrap' }, [
    el('table', {}, [
      el('thead', {}, [
        el('tr', {}, [
          el('th', {}, 'Mathematical Claim'),
          el('th', {}, 'Source Location'),
          el('th', {}, 'Audit Grade'),
          el('th', {}, 'Lean Status'),
          el('th', {}, 'Live Checks'),
        ]),
      ]),
      el(
        'tbody',
        {},
        JUSTIFICATION_LEDGER.map((row) => {
          const meta = GRADE_META[row.grade];
          return el('tr', {}, [
            el('td', { style: 'font-weight: 500;' }, row.claim),
            el('td', { style: 'font-family: var(--font-mono); font-size: 0.78rem; color: var(--ink-muted);' }, row.source),
            el('td', {}, [
              el('span', { class: 'pill', style: `background: ${meta.bg}; color: ${meta.color}; border-color: ${meta.color};` }, meta.label),
            ]),
            el('td', { style: 'font-size: 0.84rem; color: var(--ink-muted);' }, row.lean),
            el('td', {}, row.checks.length ? provenanceBar({ checks: row.checks }) : el('span', { style: 'color: var(--ink-soft); font-size: 0.8rem;' }, '—')),
          ]);
        })
      ),
    ]),
  ]);

  const checkGallery = el(
    'div',
    { class: 'controls-row', style: 'margin-top: 1.25rem;' },
    [
      el('span', { style: 'font-size: 0.84rem; font-weight: 600; color: var(--ink-muted);' }, 'Inspect any live check directly:'),
      ...CHECK_MANIFEST.checks.map((c) =>
        el(
          'button',
          {
            type: 'button',
            class: `pill pill-check ${c.passed ? 'is-pass' : 'is-fail'}`,
            onClick: () => openCheckModal(c.id),
          },
          `${c.passed ? '✓' : '✗'} ${c.id}: ${c.title.slice(0, 32)}${c.title.length > 32 ? '…' : ''}`
        )
      ),
    ]
  );

  secLedger.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 10 · Claim-by-Claim Audit'),
        el('h2', {}, 'Justification ledger & live check suite'),
        el(
          'p',
          { class: 'section-lead' },
          `Every check pill executes real linear algebra, lattice arithmetic, or quadrature in checks/checks.mjs (${CHECK_MANIFEST.passedChecks}/${CHECK_MANIFEST.totalChecks} passing). Click any badge to inspect its formula and computed output.`
        ),
      ]),
      ledgerWrap,
      checkGallery,
    ])
  );
  frag.appendChild(secLedger);

  // §11 Lean Reality Check & Attributions
  const secLean = el('section', { class: 'section section-alt', id: 'audit:lean' });
  const leanCards = el(
    'div',
    { class: 'card-grid-2', style: 'margin-bottom: 1.5rem;' },
    LEAN_REALITY_FINDINGS.map((item) =>
      el('div', { class: 'info-card' }, [
        el('h4', {}, item.title),
        el('div', { style: 'font-family: var(--font-mono); font-size: 0.74rem; color: var(--accent); margin-bottom: 0.45rem;' }, item.file),
        el('p', { style: 'margin: 0;' }, item.detail),
      ])
    )
  );

  const attrTable = el('div', { class: 'table-wrap' }, [
    el('table', {}, [
      el('thead', {}, [
        el('tr', {}, [
          el('th', {}, 'Author / Source'),
          el('th', {}, 'Where Cited in openai/math@25d68c071b48'),
          el('th', {}, 'Contribution Audited'),
        ]),
      ]),
      el(
        'tbody',
        {},
        ATTRIBUTION_NOTES.map((a) =>
          el('tr', {}, [
            el('td', { style: 'font-weight: 600;' }, a.who),
            el('td', { style: 'font-family: var(--font-mono); font-size: 0.78rem; color: var(--ink-muted);' }, a.where),
            el('td', {}, a.what),
          ])
        )
      ),
    ]),
  ]);

  secLean.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 11 · Lean & Literature'),
        el('h2', {}, 'Lean scope reality check & primary-source attributions'),
        el(
          'p',
          { class: 'section-lead' },
          'Directly audited against lean/docs/379.md, lean/docs/382.md, Price.lean, Spec.lean, Final.lean, PrimeFlats.lean, and the preprint bibliographies.'
        ),
      ]),
      leanCards,
      attrTable,
    ])
  );
  frag.appendChild(secLean);

  // Bottom Pager
  frag.appendChild(
    el('div', { class: 'container view-pager' }, [
      el('button', { type: 'button', class: 'btn', onClick: () => navigate('transfer') }, '← View 2: Arithmetic & Transfer'),
      el('button', { type: 'button', class: 'btn is-active', onClick: () => navigate('reference') }, 'Next: View 4 — Glossary & Reading Map →'),
    ])
  );

  return frag;
}
