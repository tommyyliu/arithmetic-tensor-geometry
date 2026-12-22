import { matrixAdelicDiagStats } from '../utils/math.js';
import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createPadicDepthWidget() {
  let p = 2;
  let m = 5;
  let lambda = 1.0;

  const card = el('div', { class: 'figure-card' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Divisibility depth vs. rank mod p (Simultaneous §1)'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'For T = diag(1, pᵐ) (nats!), rank mod p is always 1 when m ≥ 1, while finite scale λ measures how fast the p-adic loss approaches the ln 2 ceiling.'
    )
  );

  const svg = svgEl('svg', {
    viewBox: '0 0 440 198',
    style: 'width: 100%; height: auto; display: block;',
    role: 'img',
    'aria-label': 'Plot of p-adic loss versus scale lambda for diag(1, p^m)',
  });

  const pSelect = el(
    'select',
    { 'aria-label': 'Prime p' },
    [2, 3, 5, 7].map((pr) => el('option', { value: String(pr), selected: pr === p }, `p = ${pr}`))
  );
  const mVal = el('span', { class: 'control-val' }, `m = ${m}`);
  const mSlider = el('input', { type: 'range', min: '1', max: '8', value: String(m), 'aria-label': 'Exponent m' });
  const lVal = el('span', { class: 'control-val' }, `λ = ${lambda.toFixed(1)}`);
  const lSlider = el('input', { type: 'range', min: '0.1', max: '6.0', step: '0.1', value: String(lambda), 'aria-label': 'Scale lambda' });

  const statsRow = el('div', { class: 'controls-row' });

  pSelect.addEventListener('change', () => {
    p = Number(pSelect.value);
    update();
  });
  mSlider.addEventListener('input', () => {
    m = Number(mSlider.value);
    update();
  });
  lSlider.addEventListener('input', () => {
    lambda = Number(lSlider.value);
    update();
  });

  function update() {
    const W = 440;
    const H = 198;
    const padL = 44;
    const padR = 16;
    const padT = 18;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxL = 6.0;
    const ceil = Math.LN2;
    const maxY = 0.90;

    const toX = (lv) => padL + (lv / maxL) * plotW;
    const toY = (v) => padT + (1 - v / maxY) * plotH;

    svg.innerHTML = '';
    for (const y of [0, 0.2, 0.4, 0.6, ceil]) {
      const py = toY(y);
      const isCeil = Math.abs(y - ceil) < 1e-4;
      svg.appendChild(svgEl('line', { x1: padL, y1: py, x2: W - padR, y2: py, stroke: isCeil ? '#d94b2b' : '#dce3ef', 'stroke-dasharray': isCeil ? '5 4' : '' }));
      svg.appendChild(svgEl('text', { x: padL - 6, y: py + 4, 'text-anchor': 'end', fill: isCeil ? '#d94b2b' : '#6b7488', 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, isCeil ? 'ln 2' : y.toFixed(1)));
    }
    for (const lTick of [0, 1, 2, 3, 4, 5, 6]) {
      svg.appendChild(svgEl('text', { x: toX(lTick), y: H - padB + 14, 'text-anchor': 'middle', fill: '#6b7488', 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, String(lTick)));
    }
    svg.appendChild(svgEl('text', { x: padL + plotW / 2, y: H - 3, 'text-anchor': 'middle', fill: '#4b556b', 'font-size': 10 }, 'scale parameter λ'));

    // Curve for current (p, m) and faint comparison m=1 curve
    const ptsCur = [];
    const ptsM1 = [];
    for (let i = 0; i <= 100; i++) {
      const lv = (i / 100) * maxL;
      const st = matrixAdelicDiagStats({ p, m, lambda: lv });
      const st1 = matrixAdelicDiagStats({ p, m: 1, lambda: lv });
      const x = toX(lv).toFixed(1);
      ptsCur.push(`${i === 0 ? 'M' : 'L'}${x},${toY(st.loss).toFixed(1)}`);
      ptsM1.push(`${i === 0 ? 'M' : 'L'}${x},${toY(st1.loss).toFixed(1)}`);
    }
    if (m !== 1) {
      svg.appendChild(svgEl('path', { d: ptsM1.join(' '), fill: 'none', stroke: '#9aa6bf', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
    }
    svg.appendChild(svgEl('path', { d: ptsCur.join(' '), fill: 'none', stroke: '#1428d4', 'stroke-width': 2.3 }));

    const cur = matrixAdelicDiagStats({ p, m, lambda });
    const cx = toX(lambda);
    const cy = toY(cur.loss);
    svg.appendChild(svgEl('line', { x1: cx, y1: padT, x2: cx, y2: H - padB, stroke: '#141824', 'stroke-dasharray': '3 3' }));
    svg.appendChild(svgEl('circle', { cx, cy, r: 4.5, fill: '#1428d4', stroke: '#ffffff', 'stroke-width': 1.5 }));

    mVal.textContent = `m = ${m}`;
    lVal.textContent = `λ = ${lambda.toFixed(1)}`;

    legendEl.innerHTML = '';
    legendEl.appendChild(el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch', style: 'background:#1428d4;' }), `Loss for diag(1, ${p}^${m}) (nats)`]));
    legendEl.appendChild(el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch is-dashed', style: 'border-color:#d94b2b;' }), 'Ceiling ln 2 (rank mod p = 1)']));
    if (m !== 1) {
      legendEl.appendChild(el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch is-dashed', style: 'border-color:#9aa6bf;' }), 'Baseline m = 1']));
    }

    statsRow.innerHTML = '';
    for (const [lbl, val] of [
      ['Loss at p', `${cur.loss.toFixed(3)} / ${cur.ceiling.toFixed(3)}`],
      ['Sharper bound', `${cur.sharperBound.toFixed(3)} nats`],
      ['Paper bound', `${cur.paperBound.toFixed(3)} nats`],
    ]) {
      statsRow.appendChild(
        el('div', { style: 'flex: 1 1 110px; background: #ffffff; border: 1px solid var(--border); border-radius: 6px; padding: 0.42rem 0.55rem;' }, [
          el('div', { style: 'font-size: 0.72rem; color: var(--ink-soft);' }, lbl),
          el('div', { style: 'font-family: var(--font-mono); font-size: 0.84rem; font-weight: 600;' }, val),
        ])
      );
    }
  }

  const legendEl = el('div', { class: 'plot-legend' });
  card.appendChild(legendEl);
  card.appendChild(svg);
  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group', style: 'flex: 0 1 100px;' }, [el('span', { class: 'control-label' }, 'Prime p'), pSelect]),
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Exponent m'), mVal]), mSlider]),
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Scale λ'), lVal]), lSlider]),
    ])
  );
  card.appendChild(statsRow);
  card.appendChild(provenanceBar({ gradeLabel: 'Derived · Simultaneous §1', gradeTone: 'teal', checks: ['C9'] }));

  update();
  return card;
}
