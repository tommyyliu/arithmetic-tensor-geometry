import { coveringBudgetBreakdown } from '../utils/math.js';
import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createCoveringBudgetWidget() {
  let g = 0.20;
  let mult = 1.0;

  const card = el('div', { class: 'figure-card' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Covering budget phase diagram (Theorem 16.4)'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'With ρQ = γ H_size / g⁴, the normalized trace-covering budget γ/(3g²) − 5 stays positive left of γ = 15g² (g < 1/√15 ≈ 0.258 at γ = 1).'
    )
  );

  const svg = svgEl('svg', {
    viewBox: '0 0 440 205',
    style: 'width: 100%; height: auto; display: block;',
    role: 'img',
    'aria-label': '2D phase diagram of gap g versus multiplier gamma showing the positive covering budget region',
  });

  const gVal = el('span', { class: 'control-val' }, g.toFixed(2));
  const gSlider = el('input', { type: 'range', min: '0.08', max: '0.45', step: '0.01', value: String(g), 'aria-label': 'Per-copy gap g' });
  const mVal = el('span', { class: 'control-val' }, `${mult.toFixed(2)}×`);
  const mSlider = el('input', { type: 'range', min: '0.25', max: '2.50', step: '0.05', value: String(mult), 'aria-label': 'Multiple gamma of H/g^4' });
  const breakdown = el('div', { class: 'controls-row' });
  const banner = el('div', { class: 'stat-banner' });

  gSlider.addEventListener('input', () => {
    g = Number(gSlider.value);
    update();
  });
  mSlider.addEventListener('input', () => {
    mult = Number(mSlider.value);
    update();
  });

  function update() {
    const W = 440;
    const H = 205;
    const padL = 46;
    const padR = 18;
    const padT = 18;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const minG = 0.08;
    const maxG = 0.45;
    const minM = 0.25;
    const maxM = 2.5;

    const toX = (gv) => padL + ((gv - minG) / (maxG - minG)) * plotW;
    const toY = (mv) => padT + (1 - (mv - minM) / (maxM - minM)) * plotH;

    svg.innerHTML = '';

    // Background coral (unviable) + teal viable polygon above gamma = 15 g^2
    svg.appendChild(svgEl('rect', { x: padL, y: padT, width: plotW, height: plotH, fill: 'rgba(217, 75, 43, 0.12)' }));
    const viablePts = [`${toX(minG).toFixed(1)},${toY(maxM).toFixed(1)}`];
    const boundary = [];
    for (let i = 0; i <= 80; i++) {
      const gv = minG + (i / 80) * (maxG - minG);
      const mv = Math.min(maxM, Math.max(minM, 15 * gv * gv));
      const x = toX(gv).toFixed(1);
      const y = toY(mv).toFixed(1);
      viablePts.push(`${x},${y}`);
      if (15 * gv * gv >= minM && 15 * gv * gv <= maxM) boundary.push(`${boundary.length === 0 ? 'M' : 'L'}${x},${y}`);
    }
    viablePts.push(`${toX(maxG).toFixed(1)},${toY(maxM).toFixed(1)}`);
    svg.appendChild(svgEl('polygon', { points: viablePts.join(' '), fill: 'rgba(18, 122, 102, 0.16)' }));

    // Grid & axes
    for (const mTick of [0.5, 1.0, 1.5, 2.0, 2.5]) {
      const py = toY(mTick);
      svg.appendChild(svgEl('line', { x1: padL, y1: py, x2: W - padR, y2: py, stroke: mTick === 1.0 ? 'rgba(20,40,212,0.3)' : '#dce3ef', 'stroke-dasharray': mTick === 1.0 ? '4 3' : '' }));
      svg.appendChild(svgEl('text', { x: padL - 6, y: py + 4, 'text-anchor': 'end', fill: '#6b7488', 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, mTick.toFixed(1)));
    }
    for (const gTick of [0.1, 0.2, 0.258, 0.3, 0.4]) {
      const px = toX(gTick);
      svg.appendChild(svgEl('text', { x: px, y: H - padB + 14, 'text-anchor': 'middle', fill: gTick === 0.258 ? '#127a66' : '#6b7488', 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, gTick === 0.258 ? '1/√15' : gTick.toFixed(1)));
    }
    svg.appendChild(svgEl('text', { x: padL + plotW / 2, y: H - 3, 'text-anchor': 'middle', fill: '#4b556b', 'font-size': 10 }, 'per-copy gap g'));
    svg.appendChild(svgEl('text', { x: 12, y: padT + plotH / 2, transform: `rotate(-90 12 ${padT + plotH / 2})`, 'text-anchor': 'middle', fill: '#4b556b', 'font-size': 10 }, 'γ = ρQ / (H/g⁴)'));

    // Boundary curve
    svg.appendChild(svgEl('path', { d: boundary.join(' '), fill: 'none', stroke: '#127a66', 'stroke-width': 2.2 }));
    svg.appendChild(svgEl('text', { x: toX(0.11), y: toY(2.15), fill: '#127a66', 'font-size': 11, 'font-weight': 600 }, 'Net > 0 (covering succeeds)'));
    svg.appendChild(svgEl('text', { x: toX(0.28), y: toY(0.55), fill: '#d94b2b', 'font-size': 11, 'font-weight': 600 }, 'Net ≤ 0 (too small)'));

    // Crosshair
    const cx = toX(g);
    const cy = toY(mult);
    const b = coveringBudgetBreakdown({ g, mult });
    const isOk = b.net > 0;
    svg.appendChild(svgEl('line', { x1: cx, y1: padT, x2: cx, y2: H - padB, stroke: '#141824', 'stroke-dasharray': '3 3', 'stroke-width': 1 }));
    svg.appendChild(svgEl('line', { x1: padL, y1: cy, x2: W - padR, y2: cy, stroke: '#141824', 'stroke-dasharray': '3 3', 'stroke-width': 1 }));
    svg.appendChild(svgEl('circle', { cx, cy, r: 5.5, fill: isOk ? '#127a66' : '#d94b2b', stroke: '#ffffff', 'stroke-width': 1.8 }));

    gVal.textContent = g.toFixed(2);
    mVal.textContent = `${mult.toFixed(2)}×`;

    breakdown.innerHTML = '';
    for (const [lbl, val, tone] of [
      ['Finite places', b.finite.toFixed(2), '#4b556b'],
      ['Other archimedean', b.otherArch.toFixed(2), '#4b556b'],
      ['Selected places', `+${b.selected.toFixed(2)}`, '#1428d4'],
      ['Net budget', `${b.net >= 0 ? '+' : ''}${b.net.toFixed(2)}`, isOk ? '#127a66' : '#d94b2b'],
    ]) {
      breakdown.appendChild(
        el('div', { style: 'flex: 1 1 90px; background: #ffffff; border: 1px solid var(--border); border-radius: 6px; padding: 0.4rem 0.55rem;' }, [
          el('div', { style: 'font-size: 0.72rem; color: var(--ink-soft);' }, lbl),
          el('div', { style: `font-family: var(--font-mono); font-size: 0.88rem; font-weight: 700; color: ${tone};` }, val),
        ])
      );
    }

    if (isOk) {
      banner.className = 'stat-banner is-ok';
      banner.textContent = `Covering succeeds (net = +${b.net.toFixed(2)}): g = ${g.toFixed(2)} is below the critical cutoff √(γ/15) = ${b.criticalG.toFixed(3)}.`;
    } else {
      banner.className = 'stat-banner is-warn';
      banner.textContent = `Budget insufficient (net = ${b.net.toFixed(2)}): raise γ above ${(15 * g * g).toFixed(2)} or shrink gap g below ${b.criticalG.toFixed(3)}.`;
    }
  }

  card.appendChild(svg);
  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Per-copy gap g'), gVal]), gSlider]),
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Multiplier γ of H_size/g⁴'), mVal]), mSlider]),
    ])
  );
  card.appendChild(breakdown);
  card.appendChild(banner);
  card.appendChild(provenanceBar({ gradeLabel: 'Followed · ATG §16.3', gradeTone: 'blue', checks: ['C11', 'C15', 'C16'] }));

  update();
  return card;
}
