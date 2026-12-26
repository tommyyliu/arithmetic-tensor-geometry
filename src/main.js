import 'katex/dist/katex.min.css';
import '@fontsource/newsreader/latin-400.css';
import '@fontsource/newsreader/latin-500.css';
import '@fontsource/newsreader/latin-600.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-600.css';
import '@fontsource/jetbrains-mono/latin-700.css';
import './styles/tokens.css';
import './styles/main.css';

import { SOURCE_PAPERS } from './data/audit.js';
import { CHECK_MANIFEST, CHECK_MAP, el, setOpenCheckHandler } from './utils/dom.js';
import { renderMathInElement, texDisplay } from './utils/render-math.js';
import { renderBookView } from './views/book-view.js';
import { renderLabsView } from './views/labs-view.js';
import { renderAuditView } from './views/audit-view.js';
import { renderReferenceView } from './views/reference-view.js';

const VIEWS = [
  { id: 'book', label: 'Book', render: renderBookView },
  { id: 'labs', label: 'Labs', render: renderLabsView },
  { id: 'audit', label: 'Proof Map', render: renderAuditView },
  { id: 'reference', label: 'Reference', render: renderReferenceView },
];

const VIEW_IDS = new Set(VIEWS.map((v) => v.id));

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { view: 'book', subRoute: 'preface', anchor: null };
  const [viewCandidate, second] = raw.split(':');
  // Preserve legacy links from earlier 5-view layout
  if (viewCandidate === 'guide') return { view: 'book', subRoute: 'ch1', anchor: null };
  if (viewCandidate === 'transfer') return { view: 'book', subRoute: 'ch4', anchor: null };
  if (viewCandidate === 'book') {
    return { view: 'book', subRoute: second || 'preface', anchor: null };
  }
  if (VIEW_IDS.has(viewCandidate)) {
    return { view: viewCandidate, subRoute: null, anchor: raw.includes(':') ? raw : null };
  }
  return { view: 'book', subRoute: 'preface', anchor: null };
}

function buildApp() {
  const root = document.getElementById('app');
  if (!root) return;

  // Persistent Topbar
  const tabButtons = new Map();
  const navTabs = el('div', { class: 'nav-tabs', role: 'tablist', 'aria-label': 'Explainer views' });
  for (const v of VIEWS) {
    const btn = el(
      'button',
      {
        type: 'button',
        role: 'tab',
        class: 'nav-tab',
        onClick: () => navigate(v.id),
      },
      v.label
    );
    tabButtons.set(v.id, btn);
    navTabs.appendChild(btn);
  }

  const statusChip = el(
    'button',
    {
      type: 'button',
      class: 'status-chip',
      title: 'Click to inspect executable verification suite',
      onClick: () => navigate('audit', 'audit:ledger'),
    },
    `✓ ${CHECK_MANIFEST.passedChecks}/${CHECK_MANIFEST.totalChecks} checks`
  );

  const topbar = el('header', { class: 'topbar' }, [
    el('div', { class: 'topbar-inner' }, [
      el(
        'a',
        {
          class: 'brand',
          href: '#book',
          onClick: (e) => {
            e.preventDefault();
            navigate('book', 'book:preface');
          },
        },
        [
          el('span', { class: 'brand-title' }, 'Arithmetic Tensor Geometry'),
          el('span', { class: 'brand-tag' }, 'openai/math@25d68c07'),
        ]
      ),
      navTabs,
      statusChip,
    ]),
  ]);

  const mainEl = el('main', { id: 'main-content' });

  // Footer
  const footer = el('footer', { class: 'site-footer' }, [
    el('div', { class: 'container' }, [
      el('strong', {}, 'Primary sources audited from LaTeX and Lean in openai/math (commit 25d68c071b48):'),
      el(
        'div',
        { class: 'footer-grid' },
        SOURCE_PAPERS.map((p) =>
          el('div', {}, [
            el('div', {}, [
              el('strong', {}, `${p.short} (${p.date}): `),
              el('em', {}, p.title),
              ` · ${p.logBase}`,
            ]),
          ])
        )
      ),
      el(
        'div',
        {},
        'Also reconciled against lean/docs/379.md, lean/docs/382.md, Price.lean, Spec.lean, Final.lean, and PrimeFlats.lean. Executable checks live in checks/checks.mjs; book chapters live in book/*.md.'
      ),
    ]),
  ]);

  // Live Check Modal
  const modalBackdrop = el('div', { class: 'modal-backdrop', hidden: true, role: 'dialog', 'aria-modal': 'true' });
  const modalDialog = el('div', { class: 'modal-dialog' });
  modalBackdrop.appendChild(modalDialog);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) modalBackdrop.hidden = true;
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop.hidden) modalBackdrop.hidden = true;
  });

  function showCheckModal(id) {
    const chk = CHECK_MAP.get(id);
    if (!chk) return;
    modalDialog.innerHTML = '';
    modalDialog.appendChild(
      el('div', { class: 'modal-head' }, [
        el('div', {}, [
          el('div', { style: 'display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;' }, [
            el('span', { class: `pill pill-check ${chk.passed ? 'is-pass' : 'is-fail'}` }, `${chk.passed ? '✓ PASS' : '✗ FAIL'} · ${chk.id}`),
            el('span', { style: 'font-family: var(--font-mono); font-size: 0.76rem; color: var(--ink-soft);' }, `${chk.paper} (${chk.theoremRef})`),
          ]),
          el('h3', { style: 'font-size: 1.3rem;' }, chk.title),
        ]),
        el(
          'button',
          {
            type: 'button',
            class: 'btn',
            onClick: () => {
              modalBackdrop.hidden = true;
            },
          },
          'Close'
        ),
      ])
    );

    modalDialog.appendChild(el('p', { style: 'font-size: 0.92rem;' }, chk.claim));
    if (chk.formula) {
      modalDialog.appendChild(texDisplay(chk.formula));
    }
    modalDialog.appendChild(
      el('div', { class: `stat-banner ${chk.passed ? 'is-ok' : 'is-warn'}`, style: 'margin-bottom: 0.8rem;' }, chk.summary)
    );
    modalDialog.appendChild(el('p', { style: 'font-size: 0.84rem; color: var(--ink-muted);' }, [el('strong', {}, 'Method: '), chk.codeSummary]));
    modalDialog.appendChild(
      el('pre', { class: 'modal-pre' }, JSON.stringify(chk.metrics, null, 2))
    );
    modalBackdrop.hidden = false;
  }

  setOpenCheckHandler(showCheckModal);

  let activeRouteKey = null;

  function renderCurrentView() {
    const { view, subRoute, anchor } = parseHash();
    const spec = VIEWS.find((v) => v.id === view) || VIEWS[0];
    const routeKey = `${spec.id}:${subRoute || ''}`;

    for (const [id, btn] of tabButtons.entries()) {
      const isAct = id === spec.id;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
      if (isAct) {
        if (spec.id === VIEWS[0].id) navTabs.scrollLeft = 0;
        else btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }

    if (activeRouteKey !== routeKey) {
      activeRouteKey = routeKey;
      mainEl.innerHTML = '';
      mainEl.appendChild(spec.render({ navigate, subRoute }));
      renderMathInElement(mainEl);
    }

    if (anchor) {
      requestAnimationFrame(() => {
        const target = document.getElementById(anchor);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function navigate(viewId, anchorId) {
    const nextHash = anchorId ? `#${anchorId}` : `#${viewId}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      renderCurrentView();
    }
  }

  window.addEventListener('hashchange', renderCurrentView);

  root.appendChild(topbar);
  root.appendChild(mainEl);
  root.appendChild(footer);
  root.appendChild(modalBackdrop);

  renderCurrentView();
}

buildApp();
