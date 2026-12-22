import { fineTwoErrorParams, twoErrorSingleCutBound } from '../utils/math.js';
import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createTwoErrorExplorerWidget() {
  let state = { r: 6, q: 10, b: 50, eps: 0.000891 };
  let activePreset = 'tight';

  const card = el('div', { class: 'figure-card' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Two-error bound explorer: Theorem 2.1 & Theorem 8.1'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'Inspect how denominator digits b, divisibility q, and relative norm error ε squeeze the single-cut rank floor (curve) and the modular simplex budget θ = 1 − α − β.'
    )
  );

  const presets = {
    tight: { label: 'Tightness example', r: 6, q: 10, b: 50, eps: 0.000891 },
    ignoreB: { label: 'Same, ignoring b', r: 6, q: 10, b: 0, eps: 0.000891 },
    cong: { label: 'Congruence only', r: 6, q: 1, b: 0, eps: 0 },
  };

  const presetRow = el('div', { class: 'controls-row' });
  const presetBtns = new Map();

  const mkInput = (label, key, step, min, max) => {
    const inp = el('input', {
      type: 'number',
      value: String(state[key]),
      step: String(step),
      min: String(min),
      max: String(max),
      'aria-label': label,
      style: 'width: 100%;',
    });
    inp.addEventListener('input', () => {
      const v = Number(inp.value);
      if (Number.isFinite(v)) {
        state[key] = Math.max(min, Math.min(max, v));
        activePreset = null;
        update();
      }
    });
    return { wrap: el('div', { class: 'control-group', style: 'flex: 1 1 95px;' }, [el('span', { class: 'control-label' }, label), inp]), inp };
  };

  const inR = mkInput('Cut rank r', 'r', 1, 1, 64);
  const inQ = mkInput('Divisibility q', 'q', 1, 1, 100);
  const inB = mkInput('Denom digits b', 'b', 1, 0, 200);
  const inEps = mkInput('Norm error ε', 'eps', 0.001, 0, 0.99);

  for (const [k, spec] of Object.entries(presets)) {
    const btn = el(
      'button',
      {
        type: 'button',
        class: `btn ${k === activePreset ? 'is-active' : ''}`,
        onClick: () => {
          activePreset = k;
          state = { r: spec.r, q: spec.q, b: spec.b, eps: spec.eps };
          inR.inp.value = String(state.r);
          inQ.inp.value = String(state.q);
          inB.inp.value = String(state.b);
          inEps.inp.value = String(state.eps);
          update();
        },
      },
      spec.label
    );
    presetBtns.set(k, btn);
    presetRow.appendChild(btn);
  }

  const svg = svgEl('svg', {
    viewBox: '0 0 440 165',
    style: 'width: 100%; height: auto; display: block;',
    role: 'img',
    'aria-label': 'Sensitivity of single-cut rank lower bound to relative norm error epsilon',
  });

  const simplexWrap = el('div', { style: 'margin-top: 0.65rem;' });
  const banner = el('div', { class: 'stat-banner' });

  function update() {
    for (const [k, btn] of presetBtns.entries()) {
      btn.classList.toggle('is-active', k === activePreset);
    }

    const W = 440;
    const H = 165;
    const padL = 44;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxEps = 0.25;

    const toX = (e) => padL + (Math.min(e, maxEps) / maxEps) * plotW;
    const toY = (ratio) => padT + (1 - ratio) * plotH;

    svg.innerHTML = '';
    for (const y of [0, 0.25, 0.5, 0.75, 1.0]) {
      const py = toY(y);
      svg.appendChild(svgEl('line', { x1: padL, y1: py, x2: W - padR, y2: py, stroke: '#dce3ef' }));
      svg.appendChild(svgEl('text', { x: padL - 6, y: py + 4, 'text-anchor': 'end', fill: '#6b7488', 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, y.toFixed(2)));
    }
    for (const eTick of [0, 0.05, 0.1, 0.15, 0.2, 0.25]) {
      const px = toX(eTick);
      svg.appendChild(svgEl('text', { x: px, y: H - padB + 14, 'text-anchor': 'middle', fill: '#6b7488', 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, eTick.toFixed(2)));
    }
    svg.appendChild(svgEl('text', { x: padL + plotW / 2, y: H - 3, 'text-anchor': 'middle', fill: '#4b556b', 'font-size': 10 }, 'relative norm error ε (shown up to 0.25)'));

    // Curve: R_bound(eps) / r
    const curvePts = [];
    for (let i = 0; i <= 100; i++) {
      const e = (i / 100) * maxEps;
      const ratio = twoErrorSingleCutBound({ r: 1, q: state.q, b: state.b, eps: e });
      curvePts.push(`${i === 0 ? 'M' : 'L'}${toX(e).toFixed(1)},${toY(ratio).toFixed(1)}`);
    }
    svg.appendChild(svgEl('path', { d: curvePts.join(' '), fill: 'none', stroke: '#1428d4', 'stroke-width': 2.2 }));

    const curBound = twoErrorSingleCutBound(state);
    const curRatio = state.r > 0 ? curBound / state.r : 0;
    const cx = toX(state.eps);
    const cy = toY(curRatio);
    svg.appendChild(svgEl('line', { x1: cx, y1: padT, x2: cx, y2: H - padB, stroke: '#d94b2b', 'stroke-dasharray': '3 3' }));
    svg.appendChild(svgEl('circle', { cx, cy, r: 4.5, fill: '#d94b2b' }));
    svg.appendChild(svgEl('text', { x: padL + 8, y: padT + 14, fill: '#1428d4', 'font-size': 11, 'font-weight': 600 }, `Rank floor R ≥ ${curBound.toFixed(6)} (ceil ${Math.ceil(curBound - 1e-12)} of r = ${state.r})`));

    // Fine bound simplex budget (Thm 8.1)
    const fine = fineTwoErrorParams({ eps: state.eps, B: state.b, Q: state.q });
    const aPct = Math.min(100, Math.max(0, fine.alpha * 100));
    const bPct = Math.min(100 - aPct, Math.max(0, fine.beta * 100));
    const tPct = Math.max(0, 100 - aPct - bPct);

    simplexWrap.innerHTML = '';
    simplexWrap.appendChild(
      el('div', { style: 'font-size: 0.78rem; color: var(--ink-muted); margin-bottom: 0.25rem; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.4rem;' }, [
        el('span', {}, 'Thm 8.1 budget (α + β + θ = 1):'),
        el('span', { style: 'font-family: var(--font-mono); font-size: 0.76rem;' }, `α=${fine.alpha.toFixed(3)} · β=${fine.beta.toFixed(3)} · θ=${fine.theta.toFixed(3)}`),
      ])
    );
    simplexWrap.appendChild(
      el('div', { style: 'height: 10px; border-radius: 999px; overflow: hidden; display: flex; background: #e6ebf5;' }, [
        el('div', { style: `width: ${tPct.toFixed(1)}%; background: var(--teal);`, title: `θ = ${fine.theta.toFixed(4)}` }),
        el('div', { style: `width: ${aPct.toFixed(1)}%; background: var(--coral);`, title: `α = ${fine.alpha.toFixed(4)}` }),
        el('div', { style: `width: ${bPct.toFixed(1)}%; background: var(--accent);`, title: `β = ${fine.beta.toFixed(4)}` }),
      ])
    );

    if (curBound > 0 && fine.theta > 0) {
      banner.className = 'stat-banner is-ok';
      banner.textContent = `Single cut forces R ≥ ${curBound.toFixed(6)} (integer rank ≥ ${Math.ceil(curBound - 1e-12)}). Fine modular budget θ = ${fine.theta.toFixed(3)} > 0, entropy h = ${fine.entropyBits.toFixed(3)} bits.`;
    } else {
      banner.className = 'stat-banner is-warn';
      banner.textContent = `Budget exhausted (θ = ${fine.theta.toFixed(3)} ≤ 0 or rank bound ≤ 0): increase divisibility q or tighten norm error ε.`;
    }
  }

  card.appendChild(presetRow);
  card.appendChild(el('div', { class: 'controls-row' }, [inR.wrap, inQ.wrap, inB.wrap, inEps.wrap]));
  card.appendChild(svg);
  card.appendChild(simplexWrap);
  card.appendChild(banner);
  card.appendChild(provenanceBar({ gradeLabel: 'Derived · ATG §§2, 8', gradeTone: 'teal', checks: ['C6', 'C7'] }));

  update();
  return card;
}
