import { cwDecoyBounds } from '../utils/math.js';
import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createCwDecoyWidget() {
  let currentD = 40;

  const card = el('div', { class: 'figure-card' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Crossover plot: little Coppersmith–Winograd vs. Δ₃(d)'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'Every bipartition cut sees rank d on both tensors, yet decomposing U_d into 3 wires beats (3/2) log₂ d for all d ≥ 25.'
    )
  );

  const svg = svgEl('svg', {
    viewBox: '0 0 440 220',
    style: 'width: 100%; height: auto; display: block;',
    role: 'img',
    'aria-label': 'Plot comparing cut rank, shared label price, and Coppersmith-Winograd upper bound from d=3 to 64',
  });

  const slider = el('input', { type: 'range', min: '3', max: '64', value: String(currentD), 'aria-label': 'Alphabet size d' });
  const dVal = el('span', { class: 'control-val' }, `d = ${currentD}`);
  const banner = el('div', { class: 'stat-banner' });

  slider.addEventListener('input', () => {
    currentD = Number(slider.value);
    update();
  });

  function update() {
    const W = 440;
    const H = 220;
    const padL = 44;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxY = 10;

    const toX = (d) => padL + ((d - 3) / (64 - 3)) * plotW;
    const toY = (val) => padT + (1 - val / maxY) * plotH;

    svg.innerHTML = '';

    // Horizontal grid & Y axis labels
    for (let y = 0; y <= maxY; y += 2) {
      const py = toY(y);
      svg.appendChild(svgEl('line', { x1: padL, y1: py, x2: W - padR, y2: py, stroke: '#dce3ef', 'stroke-width': 1 }));
      svg.appendChild(svgEl('text', { x: padL - 7, y: py + 4, 'text-anchor': 'end', fill: '#6b7488', 'font-size': 11, 'font-family': 'JetBrains Mono, monospace' }, String(y)));
    }
    svg.appendChild(svgEl('text', { x: 12, y: padT + plotH / 2, transform: `rotate(-90 12 ${padT + plotH / 2})`, 'text-anchor': 'middle', fill: '#4b556b', 'font-size': 11 }, 'bits'));

    // X ticks
    for (const dTick of [3, 15, 25, 40, 55, 64]) {
      const px = toX(dTick);
      svg.appendChild(svgEl('line', { x1: px, y1: padT, x2: px, y2: H - padB, stroke: dTick === 25 ? 'rgba(217,75,43,0.3)' : '#edf1f8', 'stroke-dasharray': dTick === 25 ? '4 3' : '' }));
      svg.appendChild(svgEl('text', { x: px, y: H - padB + 15, 'text-anchor': 'middle', fill: dTick === 25 ? '#d94b2b' : '#6b7488', 'font-size': 11, 'font-family': 'JetBrains Mono, monospace', 'font-weight': dTick === 25 ? 700 : 400 }, String(dTick)));
    }
    svg.appendChild(svgEl('text', { x: padL + plotW / 2, y: H - 4, 'text-anchor': 'middle', fill: '#4b556b', 'font-size': 11 }, 'dimension d'));

    // Shade crossover region d >= 25
    const areaPts = [];
    for (let d = 25; d <= 64; d++) {
      const b = cwDecoyBounds(d);
      areaPts.push(`${toX(d).toFixed(1)},${toY(b.deltaPrice).toFixed(1)}`);
    }
    for (let d = 64; d >= 25; d--) {
      const b = cwDecoyBounds(d);
      areaPts.push(`${toX(d).toFixed(1)},${toY(b.cwUpper).toFixed(1)}`);
    }
    svg.appendChild(svgEl('polygon', { points: areaPts.join(' '), fill: 'rgba(217, 75, 43, 0.14)' }));

    // Curves: cutBits, deltaPrice, cwUpper
    const pathCut = [];
    const pathDelta = [];
    const pathCW = [];
    for (let d = 3; d <= 64; d++) {
      const b = cwDecoyBounds(d);
      const x = toX(d).toFixed(1);
      pathCut.push(`${d === 3 ? 'M' : 'L'}${x},${toY(b.cutBits).toFixed(1)}`);
      pathDelta.push(`${d === 3 ? 'M' : 'L'}${x},${toY(b.deltaPrice).toFixed(1)}`);
      pathCW.push(`${d === 3 ? 'M' : 'L'}${x},${toY(b.cwUpper).toFixed(1)}`);
    }

    svg.appendChild(svgEl('path', { d: pathCut.join(' '), fill: 'none', stroke: '#6b7488', 'stroke-width': 1.7, 'stroke-dasharray': '5 4' }));
    svg.appendChild(svgEl('path', { d: pathDelta.join(' '), fill: 'none', stroke: '#1428d4', 'stroke-width': 2.2 }));
    svg.appendChild(svgEl('path', { d: pathCW.join(' '), fill: 'none', stroke: '#d94b2b', 'stroke-width': 2.2 }));

    // Cursor at currentD
    const cur = cwDecoyBounds(currentD);
    const cx = toX(currentD);
    svg.appendChild(svgEl('line', { x1: cx, y1: padT, x2: cx, y2: H - padB, stroke: '#141824', 'stroke-width': 1.2 }));
    svg.appendChild(svgEl('circle', { cx, cy: toY(cur.cutBits), r: 3.5, fill: '#6b7488' }));
    svg.appendChild(svgEl('circle', { cx, cy: toY(cur.deltaPrice), r: 4.2, fill: '#1428d4' }));
    svg.appendChild(svgEl('circle', { cx, cy: toY(cur.cwUpper), r: 4.2, fill: '#d94b2b' }));

    dVal.textContent = `d = ${currentD}`;
    const diff = cur.deltaPrice - cur.cwUpper;
    if (diff > 0) {
      banner.className = 'stat-banner is-warn';
      banner.textContent = `At d = ${currentD}: every cut sees ${cur.cutBits.toFixed(3)} bits on both, yet U_d is cheaper than Δ(${currentD}) by at least ${diff.toFixed(3)} bits.`;
    } else {
      banner.className = 'stat-banner';
      banner.textContent = `At d = ${currentD}: every cut sees ${cur.cutBits.toFixed(3)} bits; the 3-term sum-rule bound (${cur.cwUpper.toFixed(3)}) stays above Δ(${currentD}) (${cur.deltaPrice.toFixed(3)}) until d = 25.`;
    }
  }

  const legend = el('div', { class: 'plot-legend' }, [
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch', style: 'background:#1428d4;' }), 'Price of Δ(d): (3/2) log₂ d']),
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch', style: 'background:#d94b2b;' }), 'Bound on U_d: log₂(d−1) + (3/2)log₂ 3']),
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch is-dashed', style: 'border-color:#6b7488;' }), 'Every cut (both): log₂ d']),
  ]);

  card.appendChild(legend);
  card.appendChild(svg);
  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group' }, [
        el('div', { class: 'control-label' }, [el('span', {}, 'Alphabet size d'), dVal]),
        slider,
      ]),
    ])
  );
  card.appendChild(banner);
  card.appendChild(provenanceBar({ gradeLabel: 'Derived · ATG §1.1', gradeTone: 'teal', checks: ['C2'] }));

  update();
  return card;
}
