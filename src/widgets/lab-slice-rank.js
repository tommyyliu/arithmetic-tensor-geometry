import { sliceRankBoundStats } from '../utils/math.js';
import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createSliceRankLabWidget() {
  let eps = 0.004;
  let b = 2;
  let q = 60;

  const card = el('div', { class: 'figure-card-white' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Lab 5 · Capstone slice-rank bound: naive d^{1/3} vs. d^{1/2 − 9t/2}'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'Expanding M_ℓ in the standard basis at C gives Z_A = ∑ u_ℓ ⊗ (M_ℓ e_j) ⊗ e_j: C never needs ℓ! That drops the coefficient of log₂ r from 3/2 to 1.'
    )
  );

  // Wire layout schematic SVG
  const wireSvg = svgEl('svg', {
    viewBox: '0 0 460 66',
    style: 'width: 100%; height: auto; display: block; margin-bottom: 0.55rem;',
    role: 'img',
    'aria-label': 'Wire layout schematic for Z_A: wire of size s from A to B, wire of size d from B to C',
  });
  wireSvg.appendChild(svgEl('rect', { x: 4, y: 4, width: 452, height: 58, rx: 7, fill: '#f0f4fb', stroke: '#dde3ef' }));
  wireSvg.appendChild(svgEl('line', { x1: 78, y1: 30, x2: 230, y2: 30, stroke: '#d94b2b', 'stroke-width': 3 }));
  wireSvg.appendChild(svgEl('line', { x1: 230, y1: 30, x2: 382, y2: 30, stroke: '#1428d4', 'stroke-width': 3 }));
  wireSvg.appendChild(svgEl('text', { x: 154, y: 21, 'text-anchor': 'middle', fill: '#d94b2b', 'font-size': 11, 'font-weight': 600 }, 'ℓ ∈ [s]  (cost log₂ s)'));
  wireSvg.appendChild(svgEl('text', { x: 306, y: 21, 'text-anchor': 'middle', fill: '#1428d4', 'font-size': 11, 'font-weight': 600 }, 'j ∈ [d]  (cost log₂ d)'));
  for (const [cx, name, sub] of [[78, 'A', 'u_ℓ'], [230, 'B', 'M_ℓ e_j'], [382, 'C', 'e_j only!']]) {
    wireSvg.appendChild(svgEl('circle', { cx, cy: 30, r: 6, fill: '#fff', stroke: '#141824', 'stroke-width': 2 }));
    wireSvg.appendChild(svgEl('text', { x: cx, y: 51, 'text-anchor': 'middle', fill: '#141824', 'font-size': 11, 'font-weight': 700 }, `${name}: ${sub}`));
  }

  const legend = el('div', { class: 'plot-legend' }, [
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch', style: 'background:#1428d4;' }), 'Sharpened: (1/27) d^{1/2−9t/2}']),
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch is-dashed', style: 'border-color:#6b7488;' }), 'Naive: (1/3) d^{(1−3t)/3}']),
  ]);

  const plotSvg = svgEl('svg', {
    viewBox: '0 0 460 190',
    style: 'width: 100%; height: auto; display: block;',
    role: 'img',
    'aria-label': 'Log-log plot comparing sharpened and naive arithmetic slice-rank lower bounds',
  });

  const eVal = el('span', { class: 'control-val' }, `ε = ${eps.toFixed(3)}`);
  const eSlider = el('input', { type: 'range', min: '0', max: '0.08', step: '0.002', value: String(eps), 'aria-label': 'Normalized norm error epsilon' });
  const bVal = el('span', { class: 'control-val' }, `b = ${b}`);
  const bSlider = el('input', { type: 'range', min: '0', max: '20', step: '1', value: String(b), 'aria-label': 'Denominator bits b' });
  const qVal = el('span', { class: 'control-val' }, `q = ${q}`);
  const qSlider = el('input', { type: 'range', min: '10', max: '120', step: '2', value: String(q), 'aria-label': 'Divisibility bits q' });
  const banner = el('div', { class: 'stat-banner' });

  function update() {
    eVal.textContent = `ε = ${eps.toFixed(3)}`;
    bVal.textContent = `b = ${b}`;
    qVal.textContent = `q = ${q}`;

    const W = 460;
    const H = 190;
    const padL = 48;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxLogD = 7; // d up to 10^7
    const minLogD = 2; // d from 10^2
    const maxY = 4; // 10^4

    const toX = (ld) => padL + ((ld - minLogD) / (maxLogD - minLogD)) * plotW;
    const toY = (lv) => padT + (1 - Math.max(0, Math.min(maxY, lv)) / maxY) * plotH;

    plotSvg.innerHTML = '';
    for (let y = 0; y <= maxY; y++) {
      const py = toY(y);
      plotSvg.appendChild(svgEl('line', { x1: padL, y1: py, x2: W - padR, y2: py, stroke: '#dce3ef' }));
      plotSvg.appendChild(svgEl('text', { x: padL - 6, y: py + 4, 'text-anchor': 'end', fill: '#6b7488', 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, `10^${y}`));
    }
    for (let ld = minLogD; ld <= maxLogD; ld++) {
      const px = toX(ld);
      plotSvg.appendChild(svgEl('text', { x: px, y: H - padB + 14, 'text-anchor': 'middle', fill: '#6b7488', 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, `10^${ld}`));
    }
    plotSvg.appendChild(svgEl('text', { x: padL + plotW / 2, y: H - 3, 'text-anchor': 'middle', fill: '#4b556b', 'font-size': 10 }, 'alphabet size d (log scale)'));

    const pSharp = [];
    const pNaive = [];
    for (let i = 0; i <= 60; i++) {
      const ld = minLogD + (i / 60) * (maxLogD - minLogD);
      const d = Math.pow(10, ld);
      const st = sliceRankBoundStats({ d, eps, b, q });
      const x = toX(ld).toFixed(1);
      const ls = st.sharpBound > 1 ? Math.log10(st.sharpBound) : 0;
      const ln = st.naiveBound > 1 ? Math.log10(st.naiveBound) : 0;
      pSharp.push(`${i === 0 ? 'M' : 'L'}${x},${toY(ls).toFixed(1)}`);
      pNaive.push(`${i === 0 ? 'M' : 'L'}${x},${toY(ln).toFixed(1)}`);
    }
    plotSvg.appendChild(svgEl('path', { d: pNaive.join(' '), fill: 'none', stroke: '#6b7488', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }));
    plotSvg.appendChild(svgEl('path', { d: pSharp.join(' '), fill: 'none', stroke: '#1428d4', 'stroke-width': 2.4 }));

    const st6 = sliceRankBoundStats({ d: 1_000_000, eps, b, q });
    if (st6.expSharp > 0) {
      banner.className = 'stat-banner is-ok';
      banner.textContent = `t = ${st6.t.toFixed(4)} → sharpened exponent 1/2 − 9t/2 = ${st6.expSharp.toFixed(3)} (naive: ${st6.expNaive.toFixed(3)}). At d = 10⁶: sr(Z) ≥ ${st6.sharpBound.toFixed(1)} vs. naive ${st6.naiveBound.toFixed(1)}.`;
    } else {
      banner.className = 'stat-banner is-warn';
      banner.textContent = `t = ${st6.t.toFixed(4)} ≥ 1/9: error budget consumes the whole exponent (1/2 − 9t/2 = ${st6.expSharp.toFixed(3)} ≤ 0). Shrink ε or increase q relative to b.`;
    }
  }

  eSlider.addEventListener('input', () => { eps = Number(eSlider.value); update(); });
  bSlider.addEventListener('input', () => { b = Number(bSlider.value); update(); });
  qSlider.addEventListener('input', () => { q = Number(qSlider.value); update(); });

  card.appendChild(wireSvg);
  card.appendChild(legend);
  card.appendChild(plotSvg);
  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Norm error ε'), eVal]), eSlider]),
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Denom b'), bVal]), bSlider]),
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Divisibility q'), qVal]), qSlider]),
    ])
  );
  card.appendChild(banner);
  card.appendChild(provenanceBar({ gradeLabel: 'Derived · Capstone', gradeTone: 'teal', checks: ['C23', 'C2'] }));

  update();
  return card;
}
