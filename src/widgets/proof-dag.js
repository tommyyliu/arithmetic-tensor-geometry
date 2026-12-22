import { DAG_EDGES, DAG_NODES, GRADE_META } from '../data/dag.js';
import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createProofDagWidget() {
  let selectedId = 'fine_bound';
  let filter = 'all';

  const wrap = el('div');

  const filterBar = el('div', { class: 'controls-row', style: 'margin-bottom: 0.9rem;' });
  const filters = [
    ['all', 'All nodes'],
    ['Euclidean', 'Euclidean paper'],
    ['ATG', 'ATG paper'],
    ['Adelic', 'Adelic & Simultaneous'],
    ['lean', 'Has Lean coverage'],
    ['checks', 'Has live checks'],
  ];

  const filterBtns = new Map();
  for (const [key, label] of filters) {
    const btn = el(
      'button',
      {
        type: 'button',
        class: `btn ${key === filter ? 'is-active' : ''}`,
        onClick: () => {
          filter = key;
          render();
        },
      },
      label
    );
    filterBtns.set(key, btn);
    filterBar.appendChild(btn);
  }

  const layout = el('div', { class: 'dag-layout' });
  const canvasWrap = el('div', { class: 'dag-canvas-wrap' });
  const detailPanel = el('div', { class: 'dag-detail' });

  const svg = svgEl('svg', {
    viewBox: '0 0 980 390',
    style: 'width: 100%; min-width: 680px; height: auto; display: block;',
    role: 'img',
    'aria-label': 'Interactive dependency graph of theorems across the four papers',
  });
  canvasWrap.appendChild(svg);
  layout.appendChild(canvasWrap);
  layout.appendChild(detailPanel);

  wrap.appendChild(filterBar);
  wrap.appendChild(layout);

  const nodeMatchesFilter = (node) => {
    if (filter === 'all') return true;
    if (filter === 'Adelic') return node.paper === 'Adelic' || node.paper === 'Simultaneous';
    if (filter === 'lean') return node.lean && !node.lean.toLowerCase().startsWith('none');
    if (filter === 'checks') return node.checks.length > 0;
    return node.paper === filter;
  };

  function render() {
    for (const [k, btn] of filterBtns.entries()) {
      btn.classList.toggle('is-active', k === filter);
    }

    const W = 980;
    const H = 410;
    const colW = 136;
    const boxW = 118;
    const boxH = 66;
    const xPos = (col) => 16 + col * colW;
    const yPos = (row) => 38 + row * 124;

    svg.innerHTML = '';

    // Column headers
    const headers = ['Axioms', 'Rigidity', 'Flat Law', 'Two Errors', 'Transfer', 'Adelic / Aside', 'Targets'];
    headers.forEach((h, col) => {
      svg.appendChild(
        svgEl(
          'text',
          {
            x: xPos(col) + boxW / 2,
            y: 20,
            'text-anchor': 'middle',
            fill: '#6b7488',
            'font-size': 11,
            'font-family': 'JetBrains Mono, monospace',
            'font-weight': 600,
          },
          h
        )
      );
    });

    // Arrow marker
    const defs = svgEl('defs');
    for (const [id, fill] of [
      ['arrow-muted', '#b9c3d8'],
      ['arrow-active', '#1428d4'],
      ['arrow-out', '#d94b2b'],
    ]) {
      const m = svgEl('marker', {
        id,
        viewBox: '0 0 10 10',
        refX: '9',
        refY: '5',
        markerWidth: '6',
        markerHeight: '6',
        orient: 'auto',
      });
      m.appendChild(svgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill }));
      defs.appendChild(m);
    }
    svg.appendChild(defs);

    const nodeById = new Map(DAG_NODES.map((n) => [n.id, n]));

    // Draw edges
    for (const edge of DAG_EDGES) {
      const src = nodeById.get(edge.from);
      const dst = nodeById.get(edge.to);
      if (!src || !dst) continue;
      const x1 = xPos(src.col) + boxW;
      const y1 = yPos(src.row) + boxH / 2;
      const x2 = xPos(dst.col);
      const y2 = yPos(dst.row) + boxH / 2;
      const mx = (x1 + x2) / 2;

      const isIn = edge.to === selectedId;
      const isOut = edge.from === selectedId;
      const stroke = isIn ? '#1428d4' : isOut ? '#d94b2b' : '#cbd3e3';
      const marker = isIn ? 'url(#arrow-active)' : isOut ? 'url(#arrow-out)' : 'url(#arrow-muted)';

      svg.appendChild(
        svgEl('path', {
          d: `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`,
          fill: 'none',
          stroke,
          'stroke-width': isIn || isOut ? 2.1 : 1.25,
          'stroke-dasharray': edge.kind === 'adapted' ? '5 4' : '',
          'marker-end': marker,
          opacity: selectedId && !isIn && !isOut ? 0.55 : 1,
        })
      );
    }

    // Draw nodes
    for (const node of DAG_NODES) {
      const meta = GRADE_META[node.grade];
      const matches = nodeMatchesFilter(node);
      const isSel = node.id === selectedId;
      const x = xPos(node.col);
      const y = yPos(node.row);
      const hasLean = node.lean && !node.lean.toLowerCase().startsWith('none');

      const g = svgEl('g', {
        style: 'cursor: pointer;',
        opacity: matches ? 1 : 0.25,
        tabindex: '0',
        role: 'button',
        'aria-label': `Select ${node.title}`,
      });

      g.appendChild(
        svgEl('rect', {
          x,
          y,
          width: boxW,
          height: boxH,
          rx: 7,
          fill: isSel ? '#ffffff' : meta.bg,
          stroke: isSel ? '#1428d4' : node.checks.length ? '#127a66' : meta.color,
          'stroke-width': isSel ? 2.6 : 1.5,
          'stroke-dasharray': node.grade === 'downstream' ? '5 3' : '',
        })
      );

      // Small Lean indicator dot in top-right
      if (hasLean) {
        g.appendChild(svgEl('circle', { cx: x + boxW - 10, cy: y + 10, r: 4, fill: '#1428d4' }));
      }

      // Wrap title to 2 lines cleanly
      const words = node.title.split(' ');
      let line1 = '';
      let line2 = '';
      for (const w of words) {
        if ((line1 + ' ' + w).trim().length <= 16) line1 = (line1 + ' ' + w).trim();
        else line2 = (line2 + ' ' + w).trim();
      }

      g.appendChild(
        svgEl('text', { x: x + 8, y: y + 22, fill: '#141824', 'font-size': 11, 'font-weight': 600 }, line1)
      );
      if (line2) {
        g.appendChild(
          svgEl('text', { x: x + 8, y: y + 36, fill: '#141824', 'font-size': 11, 'font-weight': 600 }, line2.length > 17 ? line2.slice(0, 16) + '…' : line2)
        );
      }
      g.appendChild(
        svgEl('text', { x: x + 8, y: y + 55, fill: meta.color, 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, `${node.paper}${node.checks.length ? ` · ${node.checks.join(',')}` : ''}`)
      );

      const selectThis = () => {
        selectedId = node.id;
        render();
      };
      g.addEventListener('click', selectThis);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectThis();
        }
      });

      svg.appendChild(g);
    }

    // Detail panel
    const sel = nodeById.get(selectedId) || DAG_NODES[0];
    const meta = GRADE_META[sel.grade];
    const upstream = DAG_EDGES.filter((e) => e.to === sel.id).map((e) => nodeById.get(e.from)?.title).filter(Boolean);
    const downstream = DAG_EDGES.filter((e) => e.from === sel.id).map((e) => nodeById.get(e.to)?.title).filter(Boolean);

    detailPanel.innerHTML = '';
    detailPanel.appendChild(
      el('div', { style: 'display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.45rem;' }, [
        el('div', { style: 'display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap;' }, [
          el('span', { class: 'pill', style: `background: ${meta.bg}; color: ${meta.color}; border-color: ${meta.color}; font-weight: 600;` }, meta.label),
          el('h3', { style: 'font-size: 1.25rem; margin: 0;' }, sel.title),
        ]),
        el('span', { style: 'font-family: var(--font-mono); font-size: 0.76rem; color: var(--ink-soft);' }, sel.ref),
      ])
    );
    detailPanel.appendChild(
      el('div', { class: 'card-grid-2', style: 'margin-top: 0.55rem;' }, [
        el('div', {}, [
          el('p', { style: 'font-size: 0.92rem; margin-bottom: 0.45rem;' }, sel.statement),
          el('p', { style: 'font-size: 0.84rem; color: var(--ink-muted); margin-bottom: 0;' }, sel.note),
        ]),
        el('div', { style: 'font-size: 0.83rem; background: var(--bg-alt); border: 1px solid var(--border); border-radius: 8px; padding: 0.75rem 0.85rem; display: grid; gap: 0.35rem; align-content: start;' }, [
          el('div', {}, [el('strong', {}, 'Lean coverage: '), sel.lean]),
          el('div', {}, [el('strong', {}, 'Rests on: '), upstream.length ? upstream.join(', ') : 'Foundational axiom / input']),
          el('div', {}, [el('strong', {}, 'Feeds into: '), downstream.length ? downstream.join(', ') : 'Terminal target']),
          sel.checks.length > 0 ? provenanceBar({ checks: sel.checks }) : null,
        ]),
      ])
    );
  }

  render();
  return wrap;
}
