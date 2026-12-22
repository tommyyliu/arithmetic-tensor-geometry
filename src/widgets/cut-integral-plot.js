import { cutIntegralVsCeiling } from '../utils/math.js';
import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createCutIntegralPlotWidget() {
  let currentD = 16;

  const card = el('div', { class: 'figure-card' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Why cut integrals fail on general sums of wires'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'On S = {0, 1, 2} (W = 2), T = E₁₂(d) ⊗ e₀ + e₀ ⊗ E₂₃(d) has rank d+1 across both cuts, pushing the cut integral 2 log₂(d+1) above the sum-rule ceiling log₂ d + 2.'
    )
  );

  const svg = svgEl('svg', {
    viewBox: '0 0 440 228',
    style: 'width: 100%; height: auto; display: block;',
    role: 'img',
    'aria-label': 'Collinear wire sum diagram and cut integral overshoot curve',
  });

  const slider = el('input', { type: 'range', min: '2', max: '64', value: String(currentD), 'aria-label': 'Wire label size d' });
  const dVal = el('span', { class: 'control-val' }, `d = ${currentD}`);
  const banner = el('div', { class: 'stat-banner is-warn' });

  slider.addEventListener('input', () => {
    currentD = Number(slider.value);
    update();
  });

  function update() {
    const W = 440;
    const H = 228;
    svg.innerHTML = '';

    // Top mini-schematic of {0, 1, 2} with T1 = E12(d) and T2 = E23(d)
    svg.appendChild(svgEl('rect', { x: 8, y: 6, width: W - 16, height: 48, rx: 6, fill: '#ffffff', stroke: '#dde3ef' }));
    const ptsX = [74, 220, 366];
    // Wires
    svg.appendChild(svgEl('line', { x1: ptsX[0], y1: 27, x2: ptsX[1], y2: 27, stroke: '#1428d4', 'stroke-width': 2.5 }));
    svg.appendChild(svgEl('line', { x1: ptsX[1], y1: 27, x2: ptsX[2], y2: 27, stroke: '#127a66', 'stroke-width': 2.5 }));
    // Cut dividers
    svg.appendChild(svgEl('line', { x1: 147, y1: 11, x2: 147, y2: 49, stroke: '#d94b2b', 'stroke-dasharray': '3 3', 'stroke-width': 1.5 }));
    svg.appendChild(svgEl('line', { x1: 293, y1: 11, x2: 293, y2: 49, stroke: '#d94b2b', 'stroke-dasharray': '3 3', 'stroke-width': 1.5 }));
    svg.appendChild(svgEl('text', { x: 147, y: 20, 'text-anchor': 'middle', fill: '#d94b2b', 'font-size': 10, 'font-weight': 600 }, `cut 1: rank ${currentD + 1}`));
    svg.appendChild(svgEl('text', { x: 293, y: 20, 'text-anchor': 'middle', fill: '#d94b2b', 'font-size': 10, 'font-weight': 600 }, `cut 2: rank ${currentD + 1}`));

    ['0', '1', '2'].forEach((lbl, i) => {
      svg.appendChild(svgEl('circle', { cx: ptsX[i], cy: 27, r: 4.5, fill: '#ffffff', stroke: '#141824', 'stroke-width': 1.8 }));
      svg.appendChild(svgEl('text', { x: ptsX[i], y: 45, 'text-anchor': 'middle', fill: '#4b556b', 'font-size': 11, 'font-family': 'JetBrains Mono, monospace' }, lbl));
    });

    // Bottom plot: d = 2..64
    const padL = 44;
    const padR = 16;
    const padT = 66;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxY = 14;
    const toX = (d) => padL + ((d - 2) / (64 - 2)) * plotW;
    const toY = (v) => padT + (1 - v / maxY) * plotH;

    for (let y = 0; y <= maxY; y += 3) {
      const py = toY(y);
      svg.appendChild(svgEl('line', { x1: padL, y1: py, x2: W - padR, y2: py, stroke: '#dce3ef' }));
      svg.appendChild(svgEl('text', { x: padL - 7, y: py + 4, 'text-anchor': 'end', fill: '#6b7488', 'font-size': 11, 'font-family': 'JetBrains Mono, monospace' }, String(y)));
    }
    for (const dTick of [2, 16, 32, 48, 64]) {
      const px = toX(dTick);
      svg.appendChild(svgEl('text', { x: px, y: H - padB + 15, 'text-anchor': 'middle', fill: '#6b7488', 'font-size': 11, 'font-family': 'JetBrains Mono, monospace' }, String(dTick)));
    }

    // Shaded overshoot area
    const poly = [];
    for (let d = 2; d <= 64; d++) {
      const v = cutIntegralVsCeiling(d);
      poly.push(`${toX(d).toFixed(1)},${toY(v.cutIntegral).toFixed(1)}`);
    }
    for (let d = 64; d >= 2; d--) {
      const v = cutIntegralVsCeiling(d);
      poly.push(`${toX(d).toFixed(1)},${toY(v.ceiling).toFixed(1)}`);
    }
    svg.appendChild(svgEl('polygon', { points: poly.join(' '), fill: 'rgba(217, 75, 43, 0.14)' }));

    const pSummand = [];
    const pCeiling = [];
    const pIntegral = [];
    for (let d = 2; d <= 64; d++) {
      const v = cutIntegralVsCeiling(d);
      const x = toX(d).toFixed(1);
      pSummand.push(`${d === 2 ? 'M' : 'L'}${x},${toY(v.summand).toFixed(1)}`);
      pCeiling.push(`${d === 2 ? 'M' : 'L'}${x},${toY(v.ceiling).toFixed(1)}`);
      pIntegral.push(`${d === 2 ? 'M' : 'L'}${x},${toY(v.cutIntegral).toFixed(1)}`);
    }
    svg.appendChild(svgEl('path', { d: pSummand.join(' '), fill: 'none', stroke: '#6b7488', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }));
    svg.appendChild(svgEl('path', { d: pCeiling.join(' '), fill: 'none', stroke: '#1428d4', 'stroke-width': 2.2 }));
    svg.appendChild(svgEl('path', { d: pIntegral.join(' '), fill: 'none', stroke: '#d94b2b', 'stroke-width': 2.2 }));

    const cur = cutIntegralVsCeiling(currentD);
    const cx = toX(currentD);
    svg.appendChild(svgEl('line', { x1: cx, y1: padT, x2: cx, y2: H - padB, stroke: '#141824', 'stroke-width': 1.2 }));
    svg.appendChild(svgEl('circle', { cx, cy: toY(cur.ceiling), r: 4, fill: '#1428d4' }));
    svg.appendChild(svgEl('circle', { cx, cy: toY(cur.cutIntegral), r: 4, fill: '#d94b2b' }));

    dVal.textContent = `d = ${currentD}`;
    banner.textContent = `At d = ${currentD}: cut integral (${cur.cutIntegral.toFixed(3)}) exceeds the true sum-rule ceiling (${cur.ceiling.toFixed(3)}) by +${cur.excess.toFixed(3)} bits because (d+1)² > 4d.`;
  }

  const legend = el('div', { class: 'plot-legend' }, [
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch', style: 'background:#d94b2b;' }), 'Cut integral: 2 log₂(d+1)']),
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch', style: 'background:#1428d4;' }), 'Sum-rule ceiling: log₂ d + 2']),
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch is-dashed', style: 'border-color:#6b7488;' }), 'Each wire: log₂ d']),
  ]);

  card.appendChild(legend);
  card.appendChild(svg);
  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Wire label size d'), dVal]), slider]),
    ])
  );
  card.appendChild(banner);
  card.appendChild(provenanceBar({ gradeLabel: 'Derived · Euclidean & App. A', gradeTone: 'teal', checks: ['C4'] }));

  update();
  return card;
}
