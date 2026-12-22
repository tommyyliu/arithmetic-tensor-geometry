import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createCrossingRigidityWidget() {
  let pExp = 2.0;
  let shiftEta = 0.25;
  let tLen = 1.0;
  let uLen = 1.0;

  const card = el('div', { class: 'figure-card' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Why crossing wires force the ℓ² Euclidean norm'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'Left: vertex operators split two crossing wires across orthogonal cuts. Right: the induced dual parallelogram bound holds across all directions iff p = 2.'
    )
  );

  const svg = svgEl('svg', {
    viewBox: '0 0 440 215',
    style: 'width: 100%; height: auto; display: block;',
    role: 'img',
    'aria-label': 'Crossing wires diagram paired with l^p unit dual ball and parallelogram check',
  });

  const pVal = el('span', { class: 'control-val' }, 'p = 2.00');
  const pSlider = el('input', { type: 'range', min: '1.0', max: '4.0', step: '0.05', value: '2.0', 'aria-label': 'Norm exponent p' });
  const etaVal = el('span', { class: 'control-val' }, 'η = 0.25');
  const etaSlider = el('input', { type: 'range', min: '0', max: '0.85', step: '0.05', value: '0.25', 'aria-label': 'Shift eta' });

  const presetRow = el('div', { class: 'controls-row' });
  for (const [label, val] of [['ℓ¹ (diamond)', 1.0], ['ℓ² (Euclidean)', 2.0], ['ℓ³ (squircle)', 3.0]]) {
    presetRow.appendChild(
      el(
        'button',
        {
          type: 'button',
          class: 'btn',
          onClick: () => {
            pExp = val;
            pSlider.value = String(val);
            update();
          },
        },
        label
      )
    );
  }

  const banner = el('div', { class: 'stat-banner' });

  pSlider.addEventListener('input', () => {
    pExp = Number(pSlider.value);
    update();
  });
  etaSlider.addEventListener('input', () => {
    shiftEta = Number(etaSlider.value);
    update();
  });

  const dualNorm = (x, y, p) => {
    if (p <= 1.0001) return Math.max(Math.abs(x), Math.abs(y));
    const q = p / (p - 1);
    return Math.pow(Math.pow(Math.abs(x), q) + Math.pow(Math.abs(y), q), 1 / q);
  };

  function update() {
    svg.innerHTML = '';

    // Left Panel: Crossing wires schematic (0..205)
    svg.appendChild(svgEl('rect', { x: 6, y: 6, width: 202, height: 202, rx: 8, fill: '#ffffff', stroke: '#dde3ef' }));
    svg.appendChild(svgEl('text', { x: 18, y: 25, fill: '#141824', 'font-size': 12, 'font-weight': 600 }, 'Crossing cuts (Thm 4.1)'));

    const lx = 107;
    const ly = 110;
    const rad = 52;
    // Cut lines
    svg.appendChild(svgEl('line', { x1: lx - 72, y1: ly, x2: lx + 72, y2: ly, stroke: '#cbd5e6', 'stroke-dasharray': '4 3' }));
    svg.appendChild(svgEl('line', { x1: lx, y1: ly - 68, x2: lx, y2: ly + 68, stroke: '#cbd5e6', 'stroke-dasharray': '4 3' }));
    svg.appendChild(svgEl('text', { x: lx + 42, y: ly - 5, fill: '#6b7488', 'font-size': 11 }, 'cut 1'));
    svg.appendChild(svgEl('text', { x: lx + 4, y: ly - 52, fill: '#6b7488', 'font-size': 11 }, 'cut 2'));

    // Wires X and Y
    svg.appendChild(svgEl('line', { x1: lx - rad, y1: ly - 24, x2: lx + rad, y2: ly + 24, stroke: '#1428d4', 'stroke-width': 2.3 }));
    svg.appendChild(svgEl('line', { x1: lx - rad, y1: ly + 24, x2: lx + rad, y2: ly - 24, stroke: '#d94b2b', 'stroke-width': 2.3 }));

    const nodes = [
      { x: lx - rad, y: ly - 24, label: 'X₊', col: '#1428d4' },
      { x: lx + rad, y: ly + 24, label: 'X₋', col: '#1428d4' },
      { x: lx - rad, y: ly + 24, label: 'Y₊', col: '#d94b2b' },
      { x: lx + rad, y: ly - 24, label: 'Y₋', col: '#d94b2b' },
    ];
    for (const nd of nodes) {
      svg.appendChild(svgEl('circle', { cx: nd.x, cy: nd.y, r: 5, fill: '#ffffff', stroke: nd.col, 'stroke-width': 2 }));
      svg.appendChild(svgEl('text', { x: nd.x, y: nd.y + (nd.y < ly ? -10 : 16), 'text-anchor': 'middle', fill: '#141824', 'font-size': 11, 'font-weight': 600 }, nd.label));
    }

    const S = tLen * tLen + uLen * uLen;
    const ePlus = Math.sqrt(S * (1 + shiftEta));
    const eMinus = Math.sqrt(S * (1 - shiftEta));
    svg.appendChild(svgEl('text', { x: 16, y: 186, fill: '#4b556b', 'font-size': 11, 'font-family': 'JetBrains Mono, monospace' }, `E₊=${ePlus.toFixed(2)}  E₋=${eMinus.toFixed(2)}`));
    svg.appendChild(svgEl('text', { x: 16, y: 200, fill: '#127a66', 'font-size': 11, 'font-family': 'JetBrains Mono, monospace' }, `avg=${((ePlus + eMinus) / 2).toFixed(3)} ≤ ${Math.sqrt(S).toFixed(3)}`));

    // Right Panel: Dual l^p unit ball & worst test vectors (220..434)
    svg.appendChild(svgEl('rect', { x: 218, y: 6, width: 216, height: 202, rx: 8, fill: '#ffffff', stroke: '#dde3ef' }));
    svg.appendChild(svgEl('text', { x: 230, y: 25, fill: '#141824', 'font-size': 12, 'font-weight': 600 }, `Dual ℓ^p ball (p = ${pExp.toFixed(2)})`));

    const rx = 326;
    const ry = 124;
    const rScale = 40;

    // Sample dual unit ball boundary
    const ballPts = [];
    for (let k = 0; k <= 120; k++) {
      const ang = (k / 120) * 2 * Math.PI;
      const ux = Math.cos(ang);
      const uy = Math.sin(ang);
      const n = dualNorm(ux, uy, pExp);
      ballPts.push(`${(rx + (ux / n) * rScale).toFixed(1)},${(ry - (uy / n) * rScale).toFixed(1)}`);
    }
    const isL2 = Math.abs(pExp - 2) < 0.03;
    svg.appendChild(
      svgEl('polygon', {
        points: ballPts.join(' '),
        fill: isL2 ? 'rgba(18, 122, 102, 0.14)' : 'rgba(217, 75, 43, 0.13)',
        stroke: isL2 ? '#127a66' : '#d94b2b',
        'stroke-width': 2,
      })
    );

    // Find worst angle pair (f, g) on unit dual sphere
    let worstExcess = -Infinity;
    let bestF = [1, 0];
    let bestG = [0, 1];
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI;
      const b = a + Math.PI / 4;
      const f0 = [Math.cos(a), Math.sin(a)];
      const g0 = [Math.cos(b), Math.sin(b)];
      const nf = dualNorm(f0[0], f0[1], pExp);
      const ng = dualNorm(g0[0], g0[1], pExp);
      const f = [f0[0] / nf, f0[1] / nf];
      const g = [g0[0] / ng, g0[1] / ng];
      const lhs =
        dualNorm(tLen * f[0] + uLen * g[0], tLen * f[1] + uLen * g[1], pExp) ** 2 +
        dualNorm(tLen * f[0] - uLen * g[0], tLen * f[1] - uLen * g[1], pExp) ** 2;
      const rhs = 2 * S;
      if (lhs - rhs > worstExcess) {
        worstExcess = lhs - rhs;
        bestF = f;
        bestG = g;
      }
    }

    // Draw f, g, and diagonals f+g, f-g
    const drawVec = (vec, color, dash = '') => {
      svg.appendChild(
        svgEl('line', {
          x1: rx,
          y1: ry,
          x2: rx + vec[0] * rScale,
          y2: ry - vec[1] * rScale,
          stroke: color,
          'stroke-width': 1.8,
          'stroke-dasharray': dash,
        })
      );
    };
    drawVec(bestF, '#1428d4');
    drawVec(bestG, '#1428d4');
    drawVec([bestF[0] + bestG[0], bestF[1] + bestG[1]], isL2 ? '#127a66' : '#d94b2b', '4 3');
    drawVec([bestF[0] - bestG[0], bestF[1] - bestG[1]], isL2 ? '#127a66' : '#d94b2b', '4 3');

    pVal.textContent = `p = ${pExp.toFixed(2)}`;
    etaVal.textContent = `η = ${shiftEta.toFixed(2)}`;

    if (worstExcess <= 1e-4) {
      banner.className = 'stat-banner is-ok';
      banner.textContent = `Parallelogram bound passes: worst excess = ${Math.max(0, worstExcess).toFixed(4)}. Only the Euclidean ball (p = 2) avoids breaking the crossing identity.`;
    } else {
      banner.className = 'stat-banner is-warn';
      banner.textContent = `Violates crossing bound at p = ${pExp.toFixed(2)}: ‖tf+ug‖*² + ‖tf−ug‖*² exceeds 2(t²+u²) by +${worstExcess.toFixed(3)}.`;
    }
  }

  card.appendChild(svg);
  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Norm exponent p'), pVal]), pSlider]),
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Shift η'), etaVal]), etaSlider]),
    ])
  );
  card.appendChild(presetRow);
  card.appendChild(banner);
  card.appendChild(provenanceBar({ gradeLabel: 'Derived · Euclidean §4.2', gradeTone: 'teal', checks: ['C5', 'C10', 'C14'] }));

  update();
  return card;
}
