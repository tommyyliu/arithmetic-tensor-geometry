import { integrateTriangularGrid, signedPermGram2 } from '../utils/math.js';
import { el, provenanceBar, svgEl } from '../utils/dom.js';

export function createGridSignsLabWidget() {
  let mod = 5;
  let signals = { h: [1, 4, 2], v: [3, 0, 4], upper: [2, 1, 3], lower: [0, 4, 1] };
  let matV = [[2, 1], [0, 1], [1, -3]];

  const card = el('div', { class: 'figure-card-white' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Lab 3 · Random signed permutations & Lean’s Grid.lean bypass'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'Top: average (VQ)*VQ over all 8 signed permutations (ATG §8.2). Bottom: live R = 3 triangular grid potential u(a,b), v(x,y) from Grid.lean:211–235.'
    )
  );

  // Part A: Signed Permutation Gram Averager
  const gramHost = el('div', { style: 'background:var(--bg-alt); border:1px solid var(--border); border-radius:8px; padding:0.7rem; margin-bottom:0.85rem;' });
  const gramPresetBar = el('div', { class: 'controls-row', style: 'margin-top:0;' });
  for (const [label, v] of [
    ['V = [[2,1],[0,1],[1,−3]]', [[2, 1], [0, 1], [1, -3]]],
    ['V = [[3,1],[0,1]]', [[3, 1], [0, 1]]],
    ['V = [[1,1],[1,1]] (rank 1!)', [[1, 1], [1, 1]]],
  ]) {
    gramPresetBar.appendChild(
      el('button', { type: 'button', class: 'btn', onClick: () => { matV = v; update(); } }, label)
    );
  }
  const gramOut = el('div', { style: 'font-family:var(--font-mono); font-size:0.82rem; display:flex; flex-wrap:wrap; gap:0.75rem; align-items:center;' });
  gramHost.appendChild(el('div', { style: 'font-size:0.8rem; font-weight:600; margin-bottom:0.35rem;' }, 'ATG §8.2 · Exact average over all 8 signed permutations Q:'));
  gramHost.appendChild(gramPresetBar);
  gramHost.appendChild(gramOut);

  // Part B: Grid.lean R=3 Parallelogram
  const modToggle = el('div', { class: 'controls-row' });
  const btnMod5 = el('button', { type: 'button', class: 'btn is-active', onClick: () => { mod = 5; update(); } }, 'Arithmetic mod 5');
  const btnZ = el('button', { type: 'button', class: 'btn', onClick: () => { mod = 0; update(); } }, 'Over ℤ');
  const btnRand = el(
    'button',
    {
      type: 'button',
      class: 'btn',
      onClick: () => {
        const pick = () => [0, 1, 2].map(() => Math.floor(Math.random() * 5));
        signals = { h: pick(), v: pick(), upper: pick(), lower: pick() };
        update();
      },
    },
    'Randomize path signals'
  );
  modToggle.appendChild(btnMod5);
  modToggle.appendChild(btnZ);
  modToggle.appendChild(btnRand);

  const svg = svgEl('svg', {
    viewBox: '0 0 460 220',
    style: 'width: 100%; height: auto; display: block;',
    role: 'img',
    'aria-label': 'R=3 triangular parallelogram grid showing exact up-minus-down discrete integration potentials',
  });
  const gridStatus = el('div', { class: 'stat-banner is-ok' });

  function update() {
    // Update Gram
    const g = signedPermGram2(matV);
    gramOut.innerHTML = '';
    gramOut.appendChild(el('span', {}, `‖V‖_F² = ${g.frobSq.toFixed(0)}`));
    gramOut.appendChild(el('span', {}, '→'));
    gramOut.appendChild(
      el(
        'span',
        { style: 'color:var(--teal); font-weight:700;' },
        `𝔼[(VQ)*VQ] = [[${g.avgGram[0][0].toFixed(2)}, ${g.avgGram[0][1].toFixed(2)}], [${g.avgGram[1][0].toFixed(2)}, ${g.avgGram[1][1].toFixed(2)}]] = ${g.expectedDiag.toFixed(2)}·I₂`
      )
    );

    // Update Grid.lean R=3
    btnMod5.classList.toggle('is-active', mod === 5);
    btnZ.classList.toggle('is-active', mod === 0);

    const R = 3;
    const res = integrateTriangularGrid(R, signals, mod);

    // Draw skewed lattice points (a, b) -> screen coords (origin bottom-left)
    const sx = (a, b) => 62 + a * 76 + b * 36;
    const sy = (a, b) => 192 - b * 54;

    svg.innerHTML = '';
    // Draw down triangles first (pale coral tint)
    for (let x = 0; x <= R; x++) {
      for (let y = 0; y <= R; y++) {
        // Check if incident to any up cell
        const incident =
          (x < R && y < R) ||
          (x >= 1 && y >= 1 && x - 1 < R && y - 1 < R) ||
          (x < R && y >= 1 && y - 1 < R);
        if (!incident) continue;
        // down corners: (x, y), (x, y+1), (x+1, y+1) shifted visually by -1 in y
        const p1 = [sx(x, y - 0.55), sy(x, y - 0.55)];
        const p2 = [sx(x, y + 0.45), sy(x, y + 0.45)];
        const p3 = [sx(x + 1, y + 0.45), sy(x + 1, y + 0.45)];
        svg.appendChild(
          svgEl('polygon', {
            points: `${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`,
            fill: 'rgba(217, 75, 43, 0.08)',
            stroke: 'rgba(217, 75, 43, 0.3)',
            'stroke-width': 1,
          })
        );
        const cx = (p1[0] + p2[0] + p3[0]) / 3;
        const cy = (p1[1] + p2[1] + p3[1]) / 3 + 4;
        svg.appendChild(
          svgEl('text', { x: cx, y: cy, 'text-anchor': 'middle', fill: '#b33b1d', 'font-size': 10, 'font-family': 'JetBrains Mono, monospace' }, String(res.down[x][y]))
        );
      }
    }

    // Draw up triangles (blue tint)
    for (let a = 0; a < R; a++) {
      for (let b = 0; b < R; b++) {
        // up corners: (a, b), (a+1, b), (a+1, b+1)
        const p1 = [sx(a, b), sy(a, b)];
        const p2 = [sx(a + 1, b), sy(a + 1, b)];
        const p3 = [sx(a + 1, b + 1), sy(a + 1, b + 1)];
        svg.appendChild(
          svgEl('polygon', {
            points: `${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`,
            fill: 'rgba(20, 40, 212, 0.12)',
            stroke: '#1428d4',
            'stroke-width': 1.4,
          })
        );
        const cx = (p1[0] + p2[0] + p3[0]) / 3;
        const cy = (p1[1] + p2[1] + p3[1]) / 3 + 4;
        svg.appendChild(
          svgEl('text', { x: cx, y: cy, 'text-anchor': 'middle', fill: '#1428d4', 'font-size': 11, 'font-weight': 700, 'font-family': 'JetBrains Mono, monospace' }, String(res.up[a][b]))
        );
      }
    }

    svg.appendChild(
      svgEl('text', { x: 10, y: 18, fill: '#4b556b', 'font-size': 11 }, `Signals · h=[${signals.h}] v=[${signals.v}] up=[${signals.upper}] lo=[${signals.lower}]`)
    );

    gridStatus.textContent = `Blue = up potentials u(a,b) (pinned u(0,0)=0), Coral = down potentials v(x,y). Verified u(c) − v(opp(c,s)) = w(line) on all ${res.edgeCount}/${res.edgeCount} edges (${mod ? 'mod 5' : 'over ℤ'}, max error = ${res.maxErr}).`;
  }

  card.appendChild(gramHost);
  card.appendChild(modToggle);
  card.appendChild(svg);
  card.appendChild(gridStatus);
  card.appendChild(provenanceBar({ gradeLabel: 'Derived · Grid.lean & ATG §8.2', gradeTone: 'teal', checks: ['C21'] }));

  update();
  return card;
}
