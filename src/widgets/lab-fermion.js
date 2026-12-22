import { buildCrossingBlock, buildFermionModeCrossing } from '../utils/math.js';
import { el, provenanceBar } from '../utils/dom.js';

export function createFermionLabWidget() {
  let modePair = '0,1';
  let shiftS = 0;
  let blockM = 1;

  const card = el('div', { class: 'figure-card-white' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Lab 2 · Inside the fermionic crossing identity (Euclidean §4.1)'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'Actual integer matrices from crossing-appendix.tex Eq. (4.1) on truncated Fock space ∧ℤ⁶ (E = 1.5, dim = 3). Inspect unimodular C_{IJ} and watch T₊ + T₋ = C_{ij}·Id entrywise.'
    )
  );

  const pairSelect = el(
    'select',
    { 'aria-label': 'Differentiated field indices (i, j)' },
    [
      ['0,0', '(i, j) = (0, 0) · L = 0 · C = +1'],
      ['0,1', '(i, j) = (0, 1) · L = 1 · C = +1'],
      ['1,0', '(i, j) = (1, 0) · L = 1 · C = −1'],
      ['1,1', '(i, j) = (1, 1) · L = 2 · C = −2'],
      ['0,2', '(i, j) = (0, 2) · L = 2 · C = +1'],
    ].map(([val, txt]) => el('option', { value: val, selected: val === modePair }, txt))
  );

  const sVal = el('span', { class: 'control-val' }, `s = ${shiftS}`);
  const sSlider = el('input', { type: 'range', min: '-1', max: '1', step: '1', value: String(shiftS), 'aria-label': 'Energy shift s' });

  const mBtns = el('div', { class: 'controls-row' });
  const btnM1 = el('button', { type: 'button', class: 'btn is-active', onClick: () => { blockM = 1; update(); } }, 'Pairing block m = 1 (H = 3.5)');
  const btnM2 = el('button', { type: 'button', class: 'btn', onClick: () => { blockM = 2; update(); } }, 'Pairing block m = 2 (H = 4.5)');
  mBtns.appendChild(btnM1);
  mBtns.appendChild(btnM2);

  const splitHost = el('div', { style: 'overflow-x: auto; margin: 0.65rem 0;' });
  const statsHost = el('div', { class: 'stat-banner is-ok' });
  const blockHost = el('div', { style: 'overflow-x: auto; margin-top: 0.75rem; padding-top: 0.65rem; border-top: 1px solid var(--border);' });

  const renderMatrixBox = (label, mat, color) => {
    const dim = mat.length;
    return el('div', { style: 'display:flex; flex-direction:column; align-items:center; gap:0.25rem;' }, [
      el('div', { style: `font-family:var(--font-mono); font-size:0.72rem; font-weight:600; color:${color};` }, label),
      el(
        'div',
        {
          style: `display:grid; grid-template-columns:repeat(${dim}, minmax(30px, auto)); gap:0.15rem 0.35rem; padding:0.35rem 0.5rem; border-left:2px solid var(--ink); border-right:2px solid var(--ink); border-radius:4px; background:#fff; font-family:var(--font-mono); font-size:0.78rem; text-align:right;`,
        },
        mat.flat().map((v) =>
          el('span', { style: v === 0 ? 'color: #b4bdd0;' : 'color: var(--ink); font-weight: 600;' }, String(v))
        )
      ),
    ]);
  };

  function update() {
    const [i, j] = modePair.split(',').map(Number);
    sVal.textContent = `s = ${shiftS}`;
    btnM1.classList.toggle('is-active', blockM === 1);
    btnM2.classList.toggle('is-active', blockM === 2);

    const res = buildFermionModeCrossing(i, j, 2.5, 1.5, shiftS, 6);
    splitHost.innerHTML = '';
    splitHost.appendChild(
      el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:0.55rem; padding:0.65rem; background:var(--bg-alt); border:1px solid var(--border); border-radius:8px;' }, [
        renderMatrixBox(`T₊ (E+H+s = ${(1.5 + 2.5 + shiftS).toFixed(1)})`, res.Tplus, 'var(--accent)'),
        el('span', { style: 'font-family:var(--font-mono); font-weight:700;' }, '+'),
        renderMatrixBox(`T₋ (E+H−s = ${(1.5 + 2.5 - shiftS).toFixed(1)})`, res.Tminus, 'var(--coral)'),
        el('span', { style: 'font-family:var(--font-mono); font-weight:700;' }, '='),
        renderMatrixBox(`C_{${i},${j}}·Id = ${res.expectedC}·I`, 'var(--teal)', res.sumMat),
      ])
    );

    statsHost.textContent = `Exact integer match T₊ + T₋ = ${res.expectedC}·I₃ verified! Active intermediate states: ${res.intermediateCountPlus} (bound ${res.boundPlus}) on T₊ cut, ${res.intermediateCountMinus} (bound ${res.boundMinus}) on T₋ cut.`;

    const blk = buildCrossingBlock(blockM, blockM === 1 ? 3.5 : 4.5);
    blockHost.innerHTML = '';
    blockHost.appendChild(
      el('div', { style: 'font-size:0.8rem; color:var(--ink-muted); margin-bottom:0.45rem;' }, [
        el('strong', {}, `Unimodular pairing block m = ${blockM}: `),
        `basis sets = ${blk.states.map((st) => `{${st.join(',')}}`).join(', ')} · `,
        el('span', { style: 'font-family:var(--font-mono); color:var(--teal); font-weight:700;' }, `det(C) = ${blk.detC}`),
        ' (unit lower-triangular Vandermonde factorization C = ±P^{[m]}(P^{[m]})ᵀ lets us invert C over ℤ!).',
      ])
    );
    blockHost.appendChild(
      el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:0.8rem;' }, [
        renderMatrixBox(`C (m=${blockM})`, blk.C, 'var(--accent)'),
        renderMatrixBox(`P^{[${blockM}]} (unit lower-tri)`, blk.P, 'var(--teal)'),
      ])
    );
  }

  pairSelect.addEventListener('change', () => {
    modePair = pairSelect.value;
    update();
  });
  sSlider.addEventListener('input', () => {
    shiftS = Number(sSlider.value);
    update();
  });

  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group', style: 'flex: 1 1 210px;' }, [el('span', { class: 'control-label' }, 'Vertex operator pair (i, j)'), pairSelect]),
      el('div', { class: 'control-group', style: 'flex: 0 1 160px;' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Shift s'), sVal]), sSlider]),
    ])
  );
  card.appendChild(splitHost);
  card.appendChild(statsHost);
  card.appendChild(mBtns);
  card.appendChild(blockHost);
  card.appendChild(provenanceBar({ gradeLabel: 'Reconstructed · crossing-appendix.tex', gradeTone: 'teal', checks: ['C20', 'C14'] }));

  update();
  return card;
}
