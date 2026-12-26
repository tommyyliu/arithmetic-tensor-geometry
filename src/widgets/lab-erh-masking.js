import { erhBitIdentityPoly, erhMaskingRanks } from '../utils/math.js';
import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createErhMaskingLabWidget() {
  const qOptions = [2, 3, 5];
  let qIdx = 0;
  let q = qOptions[qIdx];
  let m = 2;
  let k = 2;

  const card = el('div', { class: 'figure-card-white' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Lab 6 · ERH masking-digit rank jump & bit-identity polynomial Pₖ(X)'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'Compare direct encoding c = v mod q against masked encoding c = (v − b) mod q for y = u + qᵐv, then inspect Pₖ(X) = ∑_{u=k}^{2k−1} C(2k−1, u) Xᵘ(1−X)^{2k−1−u}.'
    )
  );

  const qVal = el('span', { class: 'control-val' }, `q = ${q}`);
  const qSlider = el('input', { type: 'range', min: '0', max: '2', step: '1', value: String(qIdx), 'aria-label': 'Prime modulus q' });
  const mVal = el('span', { class: 'control-val' }, `m = ${m}`);
  const mSlider = el('input', { type: 'range', min: '1', max: '3', value: String(m), 'aria-label': 'Digit width m' });
  const kVal = el('span', { class: 'control-val' }, `k = ${k}`);
  const kSlider = el('input', { type: 'range', min: '2', max: '4', value: String(k), 'aria-label': 'Bit-identity order k' });

  const tableHost = el('div', { style: 'overflow-x: auto; margin: 0.65rem 0;' });
  const polyHost = el('div', { style: 'padding: 0.6rem 0.75rem; background: var(--bg-alt); border: 1px solid var(--border); border-radius: 8px; font-family: var(--font-mono); font-size: 0.78rem; margin-bottom: 0.65rem; overflow-x: auto;' });
  const plotLegend = el('div', { class: 'plot-legend' }, [
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch', style: 'background: var(--accent);' }), 'Pₖ(x)']),
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch is-dashed', style: 'border-color: var(--teal);' }), '1 − Pₖ(1−x) (coincides)']),
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch is-dashed', style: 'border-color: var(--coral);' }), 'xᵏ slope vanishes near 0']),
  ]);
  const svg = svgEl('svg', { viewBox: '0 0 420 155', class: 'plot-svg', role: 'img', 'aria-label': 'Plot of bit-identity polynomial P_k(x) on [0, 1]' });
  const banner = el('div', { class: 'stat-banner is-ok' });

  const exactDelta = 0.5 * (3 / Math.sqrt(10) - 2 / Math.sqrt(5));

  function formatPoly(coeffs) {
    const terms = [];
    for (let i = 0; i < coeffs.length; i++) {
      const c = coeffs[i];
      if (c === 0n) continue;
      const abs = c < 0n ? -c : c;
      const sign = terms.length === 0 ? (c < 0n ? '−' : '') : c < 0n ? ' − ' : ' + ';
      const varPart = i === 0 ? '' : i === 1 ? 'X' : `X^${i}`;
      terms.push(`${sign}${abs.toString()}${varPart}`);
    }
    return terms.join('') || '0';
  }

  function update() {
    q = qOptions[qIdx];
    const mr = erhMaskingRanks(q, m);
    qVal.textContent = `q = ${q} (prime)`;
    mVal.textContent = `m = ${m}`;
    kVal.textContent = `k = ${k}`;

    tableHost.innerHTML = '';
    const tbl = el('table', { class: 'data-table', style: 'margin:0; font-size:0.8rem;' }, [
      el('thead', {}, el('tr', {}, [
        el('th', {}, 'Encoding'),
        el('th', {}, 'rank(u)'),
        el('th', {}, 'rank(u, c)'),
        el('th', {}, 'rank(u, c, y)'),
        el('th', {}, 'Joint gain'),
      ])),
      el('tbody', {}, [
        el('tr', {}, [
          el('td', {}, 'Direct: c = v mod q'),
          el('td', { style: 'font-family:var(--font-mono);' }, `${mr.direct.u}`),
          el('td', { style: 'font-family:var(--font-mono);' }, `${mr.direct.uc}`),
          el('td', { style: 'font-family:var(--font-mono);' }, `${mr.direct.ucy}`),
          el('td', { style: 'font-family:var(--font-mono);' }, '+0 bits'),
        ]),
        el('tr', { style: 'background: rgba(15, 118, 110, 0.08);' }, [
          el('td', {}, el('strong', {}, 'Masked: c = (v − b) mod q')),
          el('td', { style: 'font-family:var(--font-mono);' }, `${mr.masked.u}`),
          el('td', { style: 'font-family:var(--font-mono);' }, `${mr.masked.uc}`),
          el('td', { style: 'font-family:var(--font-mono); font-weight:700; color:var(--teal);' }, `${mr.masked.ucy}`),
          el('td', { style: 'font-family:var(--font-mono); font-weight:700; color:var(--teal);' }, `+log₂(${q}) = +${mr.masked.gainBits.toFixed(3)} bits`),
        ]),
      ]),
    ]);
    tableHost.appendChild(tbl);

    const coeffs = erhBitIdentityPoly(k);
    polyHost.innerHTML = '';
    polyHost.appendChild(el('div', {}, `P_${k}(X) = ${formatPoly(coeffs)}`));
    polyHost.appendChild(el('div', { style: 'color:var(--muted); margin-top:0.2rem;' }, `Zero terms mod X^${k}: coeffs[0..${k - 1}] = [${coeffs.slice(0, k).join(', ')}]  ·  Symmetry: P_${k}(1−X) = 1 − P_${k}(X)`));

    // Draw SVG plot of P_k(x)
    svg.innerHTML = '';
    const padL = 42;
    const padR = 16;
    const padT = 14;
    const padB = 26;
    const W = 420 - padL - padR;
    const H = 155 - padT - padB;
    const sx = (x) => padL + x * W;
    const sy = (y) => padT + (1 - y) * H;

    // Grid & axes
    for (const v of [0, 0.5, 1]) {
      svg.appendChild(svgEl('line', { x1: padL, y1: sy(v), x2: padL + W, y2: sy(v), stroke: '#e2ded5', 'stroke-width': 1 }));
      svg.appendChild(svgEl('text', { x: padL - 6, y: sy(v) + 3.5, 'text-anchor': 'end', fill: '#6b7280', 'font-size': 10, 'font-family': 'var(--font-mono)' }, String(v)));
    }
    for (const x of [0, 0.25, 0.5, 0.75, 1]) {
      svg.appendChild(svgEl('text', { x: sx(x), y: padT + H + 15, 'text-anchor': 'middle', fill: '#6b7280', 'font-size': 10, 'font-family': 'var(--font-mono)' }, String(x)));
    }
    svg.appendChild(svgEl('line', { x1: padL, y1: padT + H, x2: padL + W, y2: padT + H, stroke: '#374151', 'stroke-width': 1.2 }));
    svg.appendChild(svgEl('line', { x1: padL, y1: padT, x2: padL, y2: padT + H, stroke: '#374151', 'stroke-width': 1.2 }));

    const evalP = (x) => coeffs.reduce((acc, c, i) => acc + Number(c) * Math.pow(x, i), 0);
    const pts = [];
    const ptsPow = [];
    for (let i = 0; i <= 80; i++) {
      const x = i / 80;
      pts.push(`${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(evalP(x)).toFixed(1)}`);
      ptsPow.push(`${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(Math.pow(x, k)).toFixed(1)}`);
    }
    svg.appendChild(svgEl('path', { d: ptsPow.join(' '), fill: 'none', stroke: 'var(--coral)', 'stroke-width': 1.4, 'stroke-dasharray': '4 3', opacity: 0.75 }));
    svg.appendChild(svgEl('path', { d: pts.join(' '), fill: 'none', stroke: 'var(--accent)', 'stroke-width': 2.5 }));
    svg.appendChild(svgEl('path', { d: pts.join(' '), fill: 'none', stroke: 'var(--teal)', 'stroke-width': 1.6, 'stroke-dasharray': '5 5' }));
    svg.appendChild(svgEl('circle', { cx: sx(0.5), cy: sy(0.5), r: 3.5, fill: 'var(--teal)' }));

    banner.textContent = `Masking lifts rank(u,c,y) from ${q}^{m+1}=${mr.direct.ucy} to ${q}^{m+2}=${mr.masked.ucy} (+${mr.masked.gainBits.toFixed(3)} bits). Note Thm 5.6’s opposing constant Δ = (3/√10 − 2/√5)/2 ≈ ${exactDelta.toFixed(6)}.`;
  }

  qSlider.addEventListener('input', () => {
    qIdx = Number(qSlider.value);
    update();
  });
  mSlider.addEventListener('input', () => {
    m = Number(mSlider.value);
    update();
  });
  kSlider.addEventListener('input', () => {
    k = Number(kSlider.value);
    update();
  });

  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Modulus q'), qVal]), qSlider]),
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Width m'), mVal]), mSlider]),
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Order k in Pₖ(X)'), kVal]), kSlider]),
    ])
  );
  card.appendChild(tableHost);
  card.appendChild(polyHost);
  card.appendChild(plotLegend);
  card.appendChild(svg);
  card.appendChild(banner);
  card.appendChild(provenanceBar({ gradeLabel: 'Derived · Thm 5.5/5.6', gradeTone: 'teal', checks: ['C26'] }));

  update();
  return card;
}
