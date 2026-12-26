import { abcSharpnessTriple, placewiseChoiceStats } from '../utils/math.js';
import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createAbcPlacewiseLabWidget() {
  let sigma = 4;
  let w = 2;
  let j = 3;

  const card = el('div', { class: 'figure-card-white' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Lab 7 · abc placewise-choice loss & 1 + (3^{2ʲ} − 1) = 3^{2ʲ} sharpness'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'Explore abc/main.tex Proposition prices:menu (α = σ/(2(σ+20)), loss = w·ln(3/(2^α − 1)) nats, where 2^α = e^{α ln 2} is dimensionless and uniform in [K:ℚ] and menu size) and the LTE sharpness family.'
    )
  );

  const sigmaVal = el('span', { class: 'control-val' }, `σ = ${sigma}`);
  const sigmaSlider = el('input', { type: 'range', min: '0.5', max: '20', step: '0.5', value: String(sigma), 'aria-label': 'Placewise saving sigma' });
  const wVal = el('span', { class: 'control-val' }, `w = ${w.toFixed(1)}`);
  const wSlider = el('input', { type: 'range', min: '0.5', max: '4', step: '0.5', value: String(w), 'aria-label': 'Point-set width w' });
  const jVal = el('span', { class: 'control-val' }, `j = ${j}`);
  const jSlider = el('input', { type: 'range', min: '1', max: '5', step: '1', value: String(j), 'aria-label': 'Sharpness index j' });

  const plotLegend = el('div', { class: 'plot-legend' }, [
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch', style: 'background: var(--accent);' }), 'Loss w·ln(3/(2^α−1)) (nats)']),
    el('span', { class: 'plot-legend-item' }, [el('span', { class: 'plot-swatch', style: 'background: var(--coral); height: 7px; width: 7px; border-radius: 999px;' }), 'Selected (σ, loss)']),
  ]);
  const svg = svgEl('svg', { viewBox: '0 0 420 165', class: 'plot-svg', role: 'img', 'aria-label': 'Placewise choice loss curve versus saving sigma' });
  const sharpnessHost = el('div', { style: 'padding: 0.65rem 0.8rem; background: var(--bg-alt); border: 1px solid var(--border); border-radius: 8px; margin: 0.65rem 0; font-family: var(--font-mono); font-size: 0.78rem;' });
  const banner = el('div', { class: 'stat-banner is-ok' });

  function update() {
    const st = placewiseChoiceStats({ sigma, w });
    const tr = abcSharpnessTriple(j);

    sigmaVal.textContent = `σ = ${sigma.toFixed(1)}`;
    wVal.textContent = `w = ${w.toFixed(1)}`;
    jVal.textContent = `j = ${j}`;

    svg.innerHTML = '';
    const padL = 46;
    const padR = 16;
    const padT = 14;
    const padB = 26;
    const W = 420 - padL - padR;
    const H = 165 - padT - padB;
    const maxSigma = 20;
    const maxLoss = Math.max(20, placewiseChoiceStats({ sigma: 0.5, w }).lossNats * 1.05);
    const sx = (s) => padL + (s / maxSigma) * W;
    const sy = (y) => padT + (1 - Math.min(y, maxLoss) / maxLoss) * H;

    for (let i = 0; i <= 4; i++) {
      const yTick = (i / 4) * maxLoss;
      svg.appendChild(svgEl('line', { x1: padL, y1: sy(yTick), x2: padL + W, y2: sy(yTick), stroke: '#e2ded5', 'stroke-width': 1 }));
      svg.appendChild(svgEl('text', { x: padL - 6, y: sy(yTick) + 3.5, 'text-anchor': 'end', fill: '#6b7280', 'font-size': 10, 'font-family': 'var(--font-mono)' }, yTick.toFixed(0)));
    }
    for (const sTick of [0, 5, 10, 15, 20]) {
      svg.appendChild(svgEl('text', { x: sx(sTick), y: padT + H + 15, 'text-anchor': 'middle', fill: '#6b7280', 'font-size': 10, 'font-family': 'var(--font-mono)' }, String(sTick)));
    }
    svg.appendChild(svgEl('line', { x1: padL, y1: padT + H, x2: padL + W, y2: padT + H, stroke: '#374151', 'stroke-width': 1.2 }));
    svg.appendChild(svgEl('line', { x1: padL, y1: padT, x2: padL, y2: padT + H, stroke: '#374151', 'stroke-width': 1.2 }));

    const dParts = [];
    for (let i = 0; i <= 78; i++) {
      const s = 0.5 + (i / 78) * (maxSigma - 0.5);
      const y = placewiseChoiceStats({ sigma: s, w }).lossNats;
      dParts.push(`${i === 0 ? 'M' : 'L'}${sx(s).toFixed(1)},${sy(y).toFixed(1)}`);
    }
    svg.appendChild(svgEl('path', { d: dParts.join(' '), fill: 'none', stroke: 'var(--accent)', 'stroke-width': 2.5 }));
    svg.appendChild(svgEl('line', { x1: sx(sigma), y1: padT + H, x2: sx(sigma), y2: sy(st.lossNats), stroke: 'var(--coral)', 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }));
    svg.appendChild(svgEl('circle', { cx: sx(sigma), cy: sy(st.lossNats), r: 4.5, fill: 'var(--coral)' }));

    const bDisplay = j <= 2 ? `3^${tr.exp} − 1 = ${3 ** tr.exp - 1}` : `3^${tr.exp} − 1 (exp = ${tr.exp})`;
    sharpnessHost.innerHTML = '';
    sharpnessHost.appendChild(el('div', {}, `Triple: a = 1,  b = ${bDisplay},  c = 3^${tr.exp}`));
    sharpnessHost.appendChild(
      el('div', { style: 'color:var(--muted); margin-top:0.2rem;' }, `Exact LTE valuation: v₂(b) = ${tr.v2} (= j+2)  ·  c / rad(abc) ≥ 2^${j + 1}/3 = ${tr.ratioLower.toFixed(3)}`)
    );

    banner.textContent = `At σ = ${sigma.toFixed(1)}, w = ${w.toFixed(1)}: α = ${st.alpha.toFixed(4)}, required h₀ > ${st.minH0.toFixed(3)}, placewise loss = ${st.lossNats.toFixed(3)} nats. Loss stays bounded uniformly in |K:ℚ| and menu size.`;
  }

  sigmaSlider.addEventListener('input', () => {
    sigma = Number(sigmaSlider.value);
    update();
  });
  wSlider.addEventListener('input', () => {
    w = Number(wSlider.value);
    update();
  });
  jSlider.addEventListener('input', () => {
    j = Number(jSlider.value);
    update();
  });

  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Local saving σ'), sigmaVal]), sigmaSlider]),
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Width w'), wVal]), wSlider]),
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Sharpness j'), jVal]), jSlider]),
    ])
  );
  card.appendChild(plotLegend);
  card.appendChild(svg);
  card.appendChild(sharpnessHost);
  card.appendChild(banner);
  card.appendChild(provenanceBar({ gradeLabel: 'Derived · prices:menu', gradeTone: 'teal', checks: ['C25'] }));

  update();
  return card;
}
