import {
  convexHull,
  diameter2D,
  meanWidth2D,
  steinerTree,
  stripProjection,
} from '../utils/math.js';
import { el, svgEl } from '../utils/dom.js';

const PRESETS = {
  triangle: {
    label: 'Unit triangle',
    pts: [
      { id: 'A', x: -0.5, y: -Math.sqrt(3) / 6 },
      { id: 'B', x: 0.5, y: -Math.sqrt(3) / 6 },
      { id: 'C', x: 0.0, y: Math.sqrt(3) / 3 },
    ],
  },
  flat: {
    label: 'Flat triangle',
    pts: [
      { id: 'A', x: -0.75, y: -0.18 },
      { id: 'B', x: 0.75, y: -0.18 },
      { id: 'C', x: 0.0, y: 0.25 },
    ],
  },
  collinear: {
    label: 'Three in a line',
    pts: [
      { id: 'A', x: -0.7, y: 0.0 },
      { id: 'B', x: 0.0, y: 0.0 },
      { id: 'C', x: 0.7, y: 0.0 },
    ],
  },
  square: {
    label: 'Square',
    pts: [
      { id: 'A', x: -0.5, y: -0.5 },
      { id: 'B', x: 0.5, y: -0.5 },
      { id: 'C', x: 0.5, y: 0.5 },
      { id: 'D', x: -0.5, y: 0.5 },
    ],
  },
};

const LABELS = ['A', 'B', 'C', 'D', 'E', 'F'];

export function createHeroGeometryWidget() {
  let points = PRESETS.triangle.pts.map((p) => ({ ...p }));
  let activePreset = 'triangle';
  let thetaDeg = 90;
  let draggingIdx = -1;
  let selectedIdx = 0;

  const W = 440;
  const H = 228;
  const SCALE = 116;
  const CX = W / 2;
  const CY = H / 2 + 6;

  const toScreen = (p) => ({ x: CX + p.x * SCALE, y: CY - p.y * SCALE });
  const toWorld = (sx, sy) => ({
    x: Math.max(-1.6, Math.min(1.6, (sx - CX) / SCALE)),
    y: Math.max(-0.85, Math.min(0.85, (CY - sy) / SCALE)),
  });

  const root = el('div', { class: 'hero-figure' });
  const svg = svgEl('svg', {
    viewBox: `0 0 ${W} ${H}`,
    style: 'width: 100%; height: auto; display: block; touch-action: none; user-select: none;',
    role: 'img',
    'aria-label': 'Interactive 2D Euclidean point placement and rotating mean-width strip',
  });

  const gaugeList = el('div', { class: 'gauge-list' });
  const thetaVal = el('span', { class: 'control-val' }, '90°');
  const thetaSlider = el('input', {
    type: 'range',
    min: '0',
    max: '180',
    value: '90',
    'aria-label': 'Strip direction angle in degrees',
  });

  const presetBar = el('div', { class: 'controls-row' });
  const presetBtns = new Map();
  for (const [key, spec] of Object.entries(PRESETS)) {
    const btn = el(
      'button',
      {
        type: 'button',
        class: `btn ${key === activePreset ? 'is-active' : ''}`,
        onClick: () => {
          activePreset = key;
          points = spec.pts.map((p) => ({ ...p }));
          selectedIdx = 0;
          update();
        },
      },
      spec.label
    );
    presetBtns.set(key, btn);
    presetBar.appendChild(btn);
  }

  const addBtn = el(
    'button',
    {
      type: 'button',
      class: 'btn',
      onClick: () => {
        if (points.length >= LABELS.length) return;
        const idx = points.length;
        const angle = (idx * 2 * Math.PI) / (idx + 1);
        points.push({
          id: LABELS[idx],
          x: 0.45 * Math.cos(angle),
          y: 0.45 * Math.sin(angle),
        });
        activePreset = null;
        selectedIdx = idx;
        update();
      },
    },
    '+ Point'
  );

  const removeBtn = el(
    'button',
    {
      type: 'button',
      class: 'btn',
      onClick: () => {
        if (points.length <= 2) return;
        points.pop();
        activePreset = null;
        selectedIdx = Math.min(selectedIdx, points.length - 1);
        update();
      },
    },
    '− Point'
  );

  presetBar.appendChild(addBtn);
  presetBar.appendChild(removeBtn);

  const caption = el(
    'div',
    { style: 'font-size: 0.77rem; color: var(--ink-on-cobalt-muted); margin-top: 0.25rem;' },
    'Drag points (or click a point & use arrow keys). Mean width = π/2 × average strip width = ½ hull perimeter.'
  );

  thetaSlider.addEventListener('input', () => {
    thetaDeg = Number(thetaSlider.value);
    update();
  });

  function pointerToSvg(e) {
    const rect = svg.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * W,
      y: ((e.clientY - rect.top) / rect.height) * H,
    };
  }

  svg.addEventListener('pointermove', (e) => {
    if (draggingIdx < 0) return;
    const { x, y } = pointerToSvg(e);
    const w = toWorld(x, y);
    points[draggingIdx].x = w.x;
    points[draggingIdx].y = w.y;
    activePreset = null;
    update();
  });

  const endDrag = () => {
    draggingIdx = -1;
  };
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointerleave', endDrag);

  function renderGauge(label, val, maxVal, isCoral) {
    const pct = maxVal > 0 ? Math.min(100, (val / maxVal) * 100) : 0;
    return el('div', { class: 'gauge-row' }, [
      el('span', { style: isCoral ? 'font-weight: 600; color: #ffffff;' : 'color: var(--ink-on-cobalt-muted);' }, label),
      el('div', { class: 'gauge-track' }, [
        el('div', {
          class: `gauge-fill ${isCoral ? 'is-coral' : ''}`,
          style: `width: ${pct.toFixed(1)}%`,
        }),
      ]),
      el('span', { class: 'gauge-num', style: isCoral ? 'font-weight: 700; color: #ffffff;' : 'color: var(--ink-on-cobalt-muted);' }, val.toFixed(3)),
    ]);
  }

  function update() {
    for (const [k, btn] of presetBtns.entries()) {
      btn.classList.toggle('is-active', k === activePreset);
    }
    addBtn.disabled = points.length >= LABELS.length;
    removeBtn.disabled = points.length <= 2;

    const theta = (thetaDeg * Math.PI) / 180;
    thetaVal.textContent = `${thetaDeg}°`;

    const hull = convexHull(points);
    const diam = diameter2D(points);
    const mw = meanWidth2D(points);
    const st = steinerTree(points);
    const strip = stripProjection(points, theta);

    // Draw SVG
    svg.innerHTML = '';

    // Subtle coordinate grid
    for (let gx = -1.5; gx <= 1.5; gx += 0.5) {
      const sx = CX + gx * SCALE;
      svg.appendChild(svgEl('line', { x1: sx, y1: 8, x2: sx, y2: H - 8, stroke: 'rgba(255,255,255,0.08)', 'stroke-width': 1 }));
    }
    for (let gy = -0.5; gy <= 0.5; gy += 0.5) {
      const sy = CY - gy * SCALE;
      svg.appendChild(svgEl('line', { x1: 8, y1: sy, x2: W - 8, y2: sy, stroke: 'rgba(255,255,255,0.08)', 'stroke-width': 1 }));
    }

    // Rotating strip band perpendicular to (ux, uy)
    const tx = -strip.uy;
    const ty = strip.ux;
    const span = 500;
    const pMinCenter = toScreen({ x: strip.minProj * strip.ux, y: strip.minProj * strip.uy });
    const pMaxCenter = toScreen({ x: strip.maxProj * strip.ux, y: strip.maxProj * strip.uy });

    const b1x = pMinCenter.x - tx * span;
    const b1y = pMinCenter.y + ty * span;
    const b2x = pMinCenter.x + tx * span;
    const b2y = pMinCenter.y - ty * span;
    const b3x = pMaxCenter.x + tx * span;
    const b3y = pMaxCenter.y - ty * span;
    const b4x = pMaxCenter.x - tx * span;
    const b4y = pMaxCenter.y + ty * span;

    svg.appendChild(
      svgEl('polygon', {
        points: `${b1x},${b1y} ${b2x},${b2y} ${b3x},${b3y} ${b4x},${b4y}`,
        fill: 'rgba(255, 121, 89, 0.16)',
      })
    );
    svg.appendChild(svgEl('line', { x1: b1x, y1: b1y, x2: b2x, y2: b2y, stroke: '#ff7959', 'stroke-width': 1.4 }));
    svg.appendChild(svgEl('line', { x1: b4x, y1: b4y, x2: b3x, y2: b3y, stroke: '#ff7959', 'stroke-width': 1.4 }));

    // Strip width annotation near left edge
    const midStripX = (pMinCenter.x + pMaxCenter.x) / 2 - 118;
    const midStripY = (pMinCenter.y + pMaxCenter.y) / 2;
    svg.appendChild(
      svgEl(
        'text',
        {
          x: Math.max(18, Math.min(W - 95, midStripX)),
          y: Math.max(22, Math.min(H - 14, midStripY + 4)),
          fill: '#ff9b82',
          'font-size': 12,
          'font-family': 'JetBrains Mono, monospace',
          'font-weight': 600,
        },
        `strip ${strip.width.toFixed(3)}`
      )
    );

    // Convex hull boundary
    if (hull.length >= 2) {
      const hullPts = hull.map((p) => {
        const s = toScreen(p);
        return `${s.x},${s.y}`;
      });
      svg.appendChild(
        svgEl('polygon', {
          points: hullPts.join(' '),
          fill: 'rgba(255, 255, 255, 0.08)',
          stroke: 'rgba(255, 255, 255, 0.85)',
          'stroke-width': 1.7,
        })
      );
    }

    // Steiner tree dashed wires & hubs
    for (const [a, b] of st.edges) {
      const sa = toScreen(a);
      const sb = toScreen(b);
      svg.appendChild(
        svgEl('line', {
          x1: sa.x,
          y1: sa.y,
          x2: sb.x,
          y2: sb.y,
          stroke: 'rgba(255, 255, 255, 0.65)',
          'stroke-width': 1.4,
          'stroke-dasharray': '4 3',
        })
      );
    }
    for (const hub of st.hubs) {
      const sh = toScreen(hub);
      svg.appendChild(svgEl('circle', { cx: sh.x, cy: sh.y, r: 3.4, fill: '#ffffff' }));
    }

    // Draggable terminal points
    points.forEach((p, idx) => {
      const s = toScreen(p);
      const g = svgEl('g', {
        style: 'cursor: grab;',
        tabindex: '0',
        role: 'slider',
        'aria-label': `Point ${p.id} position`,
      });
      const ring = svgEl('circle', {
        cx: s.x,
        cy: s.y,
        r: idx === selectedIdx ? 10 : 8,
        fill: 'transparent',
        stroke: idx === selectedIdx ? 'rgba(255,121,89,0.75)' : 'transparent',
        'stroke-width': 2,
      });
      const dot = svgEl('circle', {
        cx: s.x,
        cy: s.y,
        r: 5.5,
        fill: '#ffffff',
        stroke: '#1428d4',
        'stroke-width': 2,
      });
      const label = svgEl(
        'text',
        {
          x: s.x,
          y: s.y - 11,
          'text-anchor': 'middle',
          fill: '#ffffff',
          'font-size': 12,
          'font-weight': 700,
        },
        p.id
      );

      g.appendChild(ring);
      g.appendChild(dot);
      g.appendChild(label);

      g.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        draggingIdx = idx;
        selectedIdx = idx;
        g.focus();
        update();
      });
      g.addEventListener('keydown', (e) => {
        const step = e.shiftKey ? 0.1 : 0.03;
        if (e.key === 'ArrowLeft') points[idx].x = Math.max(-1.6, points[idx].x - step);
        else if (e.key === 'ArrowRight') points[idx].x = Math.min(1.6, points[idx].x + step);
        else if (e.key === 'ArrowUp') points[idx].y = Math.min(0.85, points[idx].y + step);
        else if (e.key === 'ArrowDown') points[idx].y = Math.max(-0.85, points[idx].y - step);
        else return;
        e.preventDefault();
        activePreset = null;
        selectedIdx = idx;
        update();
      });

      svg.appendChild(g);
    });

    // Update gauges
    const maxBar = Math.max(2.0, st.length * 1.05);
    gaugeList.innerHTML = '';
    gaugeList.appendChild(renderGauge('Lower: diameter', diam, maxBar, false));
    gaugeList.appendChild(renderGauge('Price: mean width', mw, maxBar, true));
    gaugeList.appendChild(renderGauge('Upper: Steiner tree', st.length, maxBar, false));
  }

  root.appendChild(svg);
  root.appendChild(gaugeList);
  root.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group' }, [
        el('div', { class: 'control-label' }, [
          el('span', {}, 'Strip angle θ'),
          thetaVal,
        ]),
        thetaSlider,
      ]),
    ])
  );
  root.appendChild(presetBar);
  root.appendChild(caption);

  update();
  return root;
}
