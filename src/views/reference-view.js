import { OPEN_QUESTIONS } from '../data/audit.js';
import { GLOSSARY_ENTRIES, OUTSIDE_READING, SYMBOL_CLASHES } from '../data/glossary.js';
import { el } from '../utils/dom.js';

export function renderReferenceView({ navigate }) {
  const frag = document.createDocumentFragment();

  frag.appendChild(
    el('nav', { class: 'subnav', 'aria-label': 'Reference view sections' }, [
      el('div', { class: 'subnav-inner' }, [
        el('span', { class: 'subnav-label' }, 'On this view'),
        el('a', { class: 'subnav-link', href: '#reference:clashes' }, '12. Symbol Clashes'),
        el('a', { class: 'subnav-link', href: '#reference:glossary' }, '13. Glossary'),
        el('a', { class: 'subnav-link', href: '#reference:reading' }, '14. Outside Reading'),
        el('a', { class: 'subnav-link', href: '#reference:questions' }, '15. Open Questions'),
      ]),
    ])
  );

  // §12 Symbol Clashes
  const secClashes = el('section', { class: 'section', id: 'reference:clashes' });
  const clashTable = el('div', { class: 'table-wrap' }, [
    el('table', {}, [
      el('thead', {}, [
        el('tr', {}, [
          el('th', { style: 'width: 110px;' }, 'Symbol'),
          el('th', {}, 'Usage A'),
          el('th', {}, 'Usage B'),
        ]),
      ]),
      el(
        'tbody',
        {},
        SYMBOL_CLASHES.map((c) =>
          el('tr', {}, [
            el('td', { style: 'font-family: var(--font-mono); font-weight: 700; color: var(--accent);' }, c.symbol),
            el('td', {}, c.meaningA),
            el('td', {}, c.meaningB),
          ])
        )
      ),
    ]),
  ]);

  secClashes.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 12 · Notation Reconciliation'),
        el('h2', {}, 'Overloaded symbols across the four preprints'),
        el(
          'p',
          { class: 'section-lead' },
          'The four preprints were released independently across three weeks and reuse letters like Δ, H, q, W, and log with different meanings.'
        ),
      ]),
      clashTable,
    ])
  );
  frag.appendChild(secClashes);

  // §13 Searchable Glossary
  const secGlossary = el('section', { class: 'section section-alt', id: 'reference:glossary' });
  let query = '';
  let category = 'All';

  const categories = ['All', ...new Set(GLOSSARY_ENTRIES.map((g) => g.category))];
  const searchInput = el('input', {
    type: 'search',
    placeholder: 'Filter terms (e.g. spectral, Behrend, CAT(0), modular, adelic...)',
    style: 'flex: 1 1 260px;',
    'aria-label': 'Search glossary entries',
  });
  const countLabel = el('span', { style: 'font-family: var(--font-mono); font-size: 0.8rem; color: var(--ink-soft);' });
  const catRow = el('div', { class: 'controls-row' });
  const catBtns = new Map();

  for (const cat of categories) {
    const btn = el(
      'button',
      {
        type: 'button',
        class: `btn ${cat === category ? 'is-active' : ''}`,
        onClick: () => {
          category = cat;
          renderList();
        },
      },
      cat
    );
    catBtns.set(cat, btn);
    catRow.appendChild(btn);
  }

  const listGrid = el('div', { class: 'card-grid-2', style: 'margin-top: 1rem;' });

  function renderList() {
    for (const [k, btn] of catBtns.entries()) btn.classList.toggle('is-active', k === category);
    const q = query.trim().toLowerCase();
    const filtered = GLOSSARY_ENTRIES.filter((entry) => {
      if (category !== 'All' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        entry.notConfuseWith.toLowerCase().includes(q)
      );
    });
    countLabel.textContent = `Showing ${filtered.length} of ${GLOSSARY_ENTRIES.length} glossary entries`;

    listGrid.innerHTML = '';
    if (filtered.length === 0) {
      listGrid.appendChild(el('p', { style: 'color: var(--ink-soft);' }, 'No matching glossary entries.'));
      return;
    }

    for (const entry of filtered) {
      const [viewId, anchorId] = entry.firstAppears.replace('#', '').split(':');
      listGrid.appendChild(
        el('div', { class: 'info-card' }, [
          el('div', { style: 'display: flex; justify-content: space-between; align-items: baseline; gap: 0.5rem; margin-bottom: 0.35rem;' }, [
            el('h4', {}, entry.term),
            el('span', { class: 'pill pill-blue' }, entry.category),
          ]),
          el('p', { style: 'margin-bottom: 0.5rem;' }, entry.definition),
          el('p', { style: 'margin-bottom: 0.55rem; font-size: 0.83rem; color: var(--coral);' }, [
            el('strong', {}, 'Do not confuse with: '),
            entry.notConfuseWith,
          ]),
          el('div', { style: 'display: flex; justify-content: space-between; align-items: center; font-size: 0.78rem; color: var(--ink-soft); border-top: 1px solid var(--border); padding-top: 0.45rem;' }, [
            el('span', { style: 'font-family: var(--font-mono);' }, entry.sourceRef),
            el(
              'button',
              {
                type: 'button',
                class: 'btn',
                onClick: () => navigate(viewId, anchorId ? `${viewId}:${anchorId}` : undefined),
              },
              'See in guide →'
            ),
          ]),
        ])
      );
    }
  }

  searchInput.addEventListener('input', () => {
    query = searchInput.value;
    renderList();
  });

  secGlossary.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 13 · Definitions & Disambiguations'),
        el('h2', {}, 'Glossary'),
        el('p', { class: 'section-lead' }, 'Each term pairs a precise definition with an explicit “Do not confuse with” boundary and jumps back to its section.'),
      ]),
      el('div', { class: 'controls-row' }, [searchInput, countLabel]),
      catRow,
      listGrid,
    ])
  );
  renderList();
  frag.appendChild(secGlossary);

  // §14 Outside Reading Primers
  const secReading = el('section', { class: 'section', id: 'reference:reading' });
  const readingGrid = el(
    'div',
    { class: 'card-grid-2' },
    OUTSIDE_READING.map((item) =>
      el('div', { class: 'info-card' }, [
        el('div', { style: 'display: flex; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.35rem;' }, [
          el('h4', {}, item.topic),
          el('span', { class: 'pill pill-teal' }, item.neededFor),
        ]),
        el('p', { style: 'margin-bottom: 0.55rem;' }, item.summary),
        el(
          'ul',
          { style: 'margin: 0; padding-left: 1.15rem; font-size: 0.82rem; color: var(--ink-muted);' },
          item.references.map((r) => el('li', { style: 'margin-bottom: 0.25rem;' }, r))
        ),
      ])
    )
  );

  secReading.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 14 · Broader Background'),
        el('h2', {}, 'Outside-reading notes for unfamiliar prerequisites'),
        el(
          'p',
          { class: 'section-lead' },
          'Background pointers for readers approaching the papers from outside asymptotic tensor complexity or arithmetic geometry.'
        ),
      ]),
      readingGrid,
    ])
  );
  frag.appendChild(secReading);

  // §15 Open Questions
  const secQuestions = el('section', { class: 'section section-alt', id: 'reference:questions' });
  const qGrid = el(
    'div',
    { class: 'card-grid-3' },
    OPEN_QUESTIONS.map((grp) =>
      el('div', { class: 'info-card' }, [
        el('h4', {}, grp.group),
        el(
          'ul',
          { style: 'margin: 0.5rem 0 0; padding-left: 1.1rem;' },
          grp.items.map((it) => el('li', { style: 'margin-bottom: 0.45rem;' }, it))
        ),
      ])
    )
  );

  secQuestions.appendChild(
    el('div', { class: 'container' }, [
      el('div', { class: 'section-header' }, [
        el('div', { class: 'section-kicker' }, 'Section 15 · Open Agenda'),
        el('h2', {}, 'Where an independent verification effort should look next'),
      ]),
      qGrid,
    ])
  );
  frag.appendChild(secQuestions);

  // Bottom Pager
  frag.appendChild(
    el('div', { class: 'container view-pager' }, [
      el('button', { type: 'button', class: 'btn', onClick: () => navigate('audit') }, '← View 3: Proof Map & Audit'),
      el('button', { type: 'button', class: 'btn is-active', onClick: () => navigate('guide') }, 'Back to View 1: Geometry of Prices →'),
    ])
  );

  return frag;
}
