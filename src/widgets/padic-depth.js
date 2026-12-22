import { matrixAdelicDiagStats } from '../utils/math.js';
import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createPadicDepthWidget() {
  let p = 2;
  let m = 5;
  let lambda = 1.0;
  let unit = 'nats'; // 'nats' (source papers) or 'bits' (perelmanai/atg convention)

  const card = el('div', { class: 'figure-card' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Divisibility depth vs. rank mod p (Simultaneous §1)'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'For T = diag(1, pᵐ), rank mod p is always 1 when m ≥ 1, while finite scale λ measures how fast the p-adic loss approaches the ceiling. Toggle nats (papers) ↔ bits (base 2).'
    )
  );

  const unitRow = el('div', { class: 'controls-row', style: 'margin-top: 0;' });
  const btnNats = el('button', { type: 'button', class: 'btn is-active', onClick: () => { unit = 'nats'; update(); } }, 'Nats (ln · source papers)');
  const btnBits = el('button', { type: 'button', class: 'btn', onClick: () => { unit = 'bits'; update(); } }, 'Bits (log₂ · consistent units)');
  unitRow.appendChild(btnNats);
  unitRow.appendChild(btnBits);

  const legendEl = el('div', { class: 'plot-legend' });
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

  pSelect.addEventListener('change', () => { p = Number(pSelect.value); update(); });
  mSlider.addEventListener('input', () => { m = Number(mSlider.value); update(); });
  lSlider.addEventListener('input', () => { lambda = Number(lSlider.value); update(); });

  function update() {
    btnNats.classList.toggle('is-active', unit === 'nats');
    btnBits.classList.toggle('is-active', unit === 'bits');
    const factor = unit === 'bits' ? 1 / Math.LN2 : 1;
    const unitLabel = unit === 'bits' ? 'bits' : 'nats';

    const W = 440;
    const H = 198;
    const padL = 44;
    const padR = 16;
    const padT = 18;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxL = 6.0;
    const ceil = Math.LN2 * factor;
    const maxY = unit === 'bits' ? 1.25 : 0.90;

    const toX = (lv) => padL + (lv / maxL) * plotW;
    const toY = (v) => padT + (1 - v / maxY) * plotH;

    svg.innerHTML = '';
    const yTicks = unit === 'bits' ? [0, 0.25, 0.5, 0.75, 1.0] : [0, 0.2, 0.4, 0.6, Math.LN2];
    for (const y of yTicks) {
      const py = toY(y);
      const isCeil = Math.abs(y - ceil) < 1e-4;
      svg.appendChild(svgEl('line', { x1: padL, y1: py, x2: W - padR, y2: py, stroke: isCeil ? '#d94b2b' : '#dce3ef', 'stroke-dasharray': isCeil ? '5 4' : '' }));
      svg.appendChild(svgEl('text', { x: padL - 6, y: py + 4, 'text-anchor': 'end', fill: isCeil ? '#d94b2b' : '#6b7488', 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, isCeil ? (unit === 'bits' ? '1 bit' : 'ln 2') : y.toFixed(2).replace(/\.00$/, '')));
    }
    for (const lTick of [0, 1, 2, 3, 4, 5, 6]) {
      svg.appendChild(svgEl('text', { x: toX(lTick), y: H - padB + 14, 'text-anchor': 'middle', fill: '#6b7488', 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, String(lTick)));
    }
    svg.appendChild(svgEl('text', { x: padL + plotW / 2, y: H - 3, 'text-anchor': 'middle', fill: '#4b556b', 'font-size': 10 }, 'scale parameter λ'));

    const ptsCur = [];
    const ptsM1 = [];
    for (let i = 0; i <= 100; i++) {
      const lv = (i / 100) * maxL;
      const st = matrixAdelicDiagStats({ p, m, lambda: lv });
      const st1 = matrixAdelicDiagStats({ p, m: 1, lambda: lv });
      const x = toX(lv).toFixed(1);
      ptsCur.push(`${i === 0 ? 'M' : 'L'}${x},${toY(st.loss * factor).toFixed(1)}`);
      ptsM1.push(`${i === 0 ? 'M' : 'L'}${x},${toY(st1.loss * factor).toFixed(1)}`);
    }
    if (m !== 1) {
      svg.appendChild(svgEl('path', { d: ptsM1.join(' '), fill: 'none', stroke: '#9aa6bf', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
    }
    svg.appendChild(svgEl('path', { d: ptsCur.join(' '), fill: 'none', stroke: '#1428d4', 'stroke-width': 2.3 }));

    const cur = matrixAdelicDiagStats({ p, m, lambda });
    const cx = toX(lambda);
    const cy = toY(cur.loss * factor);
    svg.appendChild(svgEl('line', { x1: cx, y1: padT, x2: cx, y2: H - padB, stroke: '#141824', 'stroke-dasharray': '3 3' }));
    svg.appendChild(svgEl('circle', { cx, cy, r: 4.5, fill: '#1428d4', stroke: '#ffffff', 'stroke-width': 1.5 }));

    mVal.textContent = `m = ${m}`;
    lVal.textContent = `λ = ${lambda.toFixed(1)}`;

    legendEl.innerHTML = '';
    legendEl.appendChild(el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch', style: 'background:#1428d4;' }), `Loss for diag(1, ${p}^${m}) (${unitLabel})`]));
    legendEl.appendChild(el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch is-dashed', style: 'border-color:#d94b2b;' }), `Ceiling ${unit === 'bits' ? '1 bit' : 'ln 2'} (rank mod p = 1)`]));
    if (m !== 1) {
      legendEl.appendChild(el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch is-dashed', style: 'border-color:#9aa6bf;' }), 'Baseline m = 1']));
    }

    statsRow.innerHTML = '';
    for (const [lbl, val] of [
      [`Loss at p (${unitLabel})`, `${(cur.loss * factor).toFixed(3)} / ${ceil.toFixed(3)}`],
      ['Sharper bound', `${(cur.sharperBound * factor).toFixed(3)} ${unitLabel}`],
      ['Paper bound', `${(cur.paperBound * factor).toFixed(3)} ${unitLabel}`],
    ]) {
      statsRow.appendChild(
        el('div', { style: 'flex: 1 1 110px; background: #ffffff; border: 1px solid var(--border); border-radius: 6px; padding: 0.42rem 0.55rem;' }, [
          el('div', { style: 'font-size: 0.72rem; color: var(--ink-soft);' }, lbl),
          el('div', { style: 'font-family: var(--font-mono); font-size: 0.84rem; font-weight: 600;' }, val),
        ])
      );
    }
  }

  card.appendChild(unitRow);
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
