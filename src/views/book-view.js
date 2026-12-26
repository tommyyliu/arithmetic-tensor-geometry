import { BOOK_CHAPTERS, BOOK_CHAPTER_MAP, BOOK_WIDGET_FACTORIES, REPO_RAW_BASE } from '../data/book-registry.js';
import { CHECK_MAP, el, openCheckModal } from '../utils/dom.js';
import { renderBookChapter } from '../utils/render-book-md.js';

const PARTS = ['Overview', 'Part I · General Theory', 'Part II · Case Studies'];

export function renderBookView({ navigate, subRoute }) {
  const activeSlug = BOOK_CHAPTER_MAP.has(subRoute) ? subRoute : 'preface';
  const activeIdx = BOOK_CHAPTERS.findIndex((c) => c.slug === activeSlug);
  const chapter = BOOK_CHAPTERS[activeIdx] || BOOK_CHAPTERS[0];
  const prevChapter = activeIdx > 0 ? BOOK_CHAPTERS[activeIdx - 1] : null;
  const nextChapter = activeIdx < BOOK_CHAPTERS.length - 1 ? BOOK_CHAPTERS[activeIdx + 1] : null;

  const frag = document.createDocumentFragment();

  // Thin reading progress bar pinned under topbar
  const progressFill = el('div', { class: 'book-progress-fill', style: 'width: 0%;' });
  const progressBar = el('div', { class: 'book-progress-bar', 'aria-hidden': 'true' }, progressFill);
  frag.appendChild(progressBar);

  // Mobile compact chapter picker
  const mobileSelect = el(
    'select',
    {
      class: 'book-mobile-select',
      'aria-label': 'Jump to chapter',
      onChange: () => navigate('book', `book:${mobileSelect.value}`),
    },
    PARTS.map((partName) =>
      el(
        'optgroup',
        { label: partName },
        BOOK_CHAPTERS.filter((c) => c.part === partName).map((c) =>
          el('option', { value: c.slug, selected: c.slug === chapter.slug }, `${c.label} · ${c.title}`)
        )
      )
    )
  );
  frag.appendChild(
    el('div', { class: 'book-mobile-bar' }, [
      el('span', { class: 'book-mobile-bar-label' }, `${activeIdx + 1}/${BOOK_CHAPTERS.length}`),
      mobileSelect,
    ])
  );

  // Desktop sticky TOC sidebar
  const sidebarNav = el('nav', { class: 'book-sidebar', 'aria-label': 'Book table of contents' });
  sidebarNav.appendChild(
    el('div', { class: 'book-sidebar-head' }, [
      el('span', { class: 'book-sidebar-kicker' }, 'Book · Single Source of Truth'),
      el('span', { class: 'book-sidebar-count' }, `${activeIdx + 1} / ${BOOK_CHAPTERS.length}`),
    ])
  );

  for (const partName of PARTS) {
    const group = el('div', { class: 'book-toc-group' });
    group.appendChild(el('div', { class: 'book-toc-part' }, partName));
    for (const c of BOOK_CHAPTERS.filter((x) => x.part === partName)) {
      const isAct = c.slug === chapter.slug;
      group.appendChild(
        el(
          'button',
          {
            type: 'button',
            class: `book-toc-link ${isAct ? 'is-active' : ''}`,
            onClick: () => navigate('book', `book:${c.slug}`),
          },
          [
            el('span', { class: 'book-toc-num' }, c.label),
            el('span', { class: 'book-toc-title' }, c.title),
          ]
        )
      );
    }
    sidebarNav.appendChild(group);
  }

  // Render chapter Markdown into DOM + mount live widgets
  const { element: proseEl } = renderBookChapter(chapter.md, {
    widgetFactories: BOOK_WIDGET_FACTORIES,
    checkMap: CHECK_MAP,
    onCheckClick: (id) => openCheckModal(id),
  });

  // Chapter metadata eyebrow + GitHub raw Markdown link
  const metaRow = el('div', { class: 'book-chapter-meta' }, [
    el('span', { class: 'pill pill-blue' }, `${chapter.part} · ${chapter.label}`),
    el('span', { class: 'book-meta-item' }, `~${chapter.mins} min read`),
    el(
      'a',
      {
        class: 'book-meta-link',
        href: `${REPO_RAW_BASE}/${chapter.file}`,
        target: '_blank',
        rel: 'noopener noreferrer',
      },
      `book/${chapter.file} ↗`
    ),
  ]);

  // Prev / Next chapter pager
  const pager = el('div', { class: 'book-pager' }, [
    prevChapter
      ? el(
          'button',
          { type: 'button', class: 'book-pager-btn is-prev', onClick: () => navigate('book', `book:${prevChapter.slug}`) },
          [
            el('span', { class: 'book-pager-dir' }, '← Previous'),
            el('span', { class: 'book-pager-title' }, `${prevChapter.label} · ${prevChapter.title}`),
          ]
        )
      : el('div', {}),
    nextChapter
      ? el(
          'button',
          { type: 'button', class: 'book-pager-btn is-next', onClick: () => navigate('book', `book:${nextChapter.slug}`) },
          [
            el('span', { class: 'book-pager-dir' }, 'Next →'),
            el('span', { class: 'book-pager-title' }, `${nextChapter.label} · ${nextChapter.title}`),
          ]
        )
      : el(
          'button',
          { type: 'button', class: 'book-pager-btn is-next', onClick: () => navigate('labs') },
          [
            el('span', { class: 'book-pager-dir' }, 'Continue →'),
            el('span', { class: 'book-pager-title' }, 'Open all 7 Interactive Dissection Labs'),
          ]
        ),
  ]);

  const article = el('article', { class: 'book-article' }, [metaRow, proseEl, pager]);
  const layout = el('div', { class: 'container book-layout' }, [sidebarNav, article]);
  frag.appendChild(layout);

  // Attach scroll progress listener (cleaned automatically if article is detached)
  const onScroll = () => {
    if (!document.body.contains(progressFill)) {
      window.removeEventListener('scroll', onScroll);
      return;
    }
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(100, (window.scrollY / maxScroll) * 100));
    progressFill.style.width = `${pct.toFixed(1)}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  requestAnimationFrame(onScroll);

  return frag;
}
