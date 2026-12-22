import { laurentTruncateLagrange } from '../utils/math.js';
import { el, provenanceBar } from '../utils/dom.js';

export function createTransferToyLabWidget() {
  let bCut = 1;
  let coeffs = [3, -2, 5, 1, -4, 2, 1]; // exponents -3, -2, -1, 0, 1, 2, 3
  let aNum = 3;
  let bNum = 5;
  let qExp = 6;

  const card = el('div', { class: 'figure-card-white' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Lab 4 · Lemma 16.2 Laurent truncation & ℚ(√2) trace live'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'Replace base 2 in a rounded certificate polynomial by a formal variable z: W(z) = ∑_{e=−3}^{3} c_e z^e. Watch truncation below z^{−b} recover identically from 7 full evaluations W(x_k)!'
    )
  );

  const bVal = el('span', { class: 'control-val' }, `b = ${bCut}`);
  const bSlider = el('input', { type: 'range', min: '0', max: '3', step: '1', value: String(bCut), 'aria-label': 'Truncation denominator cutoff b' });

  const coeffWrap = el('div', { class: 'controls-row' });
  const coeffInputs = coeffs.map((val, idx) => {
    const e = idx - 3;
    const inp = el('input', {
      type: 'number',
      value: String(val),
      min: '-9',
      max: '9',
      style: 'width: 100%; text-align: center;',
      'aria-label': `Coefficient of z^${e}`,
    });
    inp.addEventListener('input', () => {
      const num = Number(inp.value);
      if (Number.isFinite(num)) {
        coeffs[idx] = Math.max(-9, Math.min(9, Math.round(num)));
        update();
      }
    });
    return el('div', { style: 'flex: 1 1 56px; min-width: 0;' }, [
      el('div', { style: 'font-family:var(--font-mono); font-size:0.7rem; color:var(--ink-soft); text-align:center;' }, `z^${e}`),
      inp,
    ]);
  });
  coeffInputs.forEach((n) => coeffWrap.appendChild(n));

  const readouts = el('div', { class: 'controls-row' });
  const weightsBox = el('div', { class: 'table-wrap', style: 'margin: 0.65rem 0;' });

  // Q(sqrt(2)) trace strip
  const qVal = el('span', { class: 'control-val' }, `q = ${qExp}`);
  const qSlider = el('input', { type: 'range', min: '1', max: '10', value: String(qExp), 'aria-label': 'Trace divisibility q' });
  const traceBanner = el('div', { class: 'stat-banner is-ok' });

  function update() {
    bVal.textContent = `b = ${bCut}`;
    qVal.textContent = `q = ${qExp}`;

    const res = laurentTruncateLagrange(coeffs, 3, bCut);

    readouts.innerHTML = '';
    for (const [lbl, val, tone] of [
      ['Full W(2) (denom 2³)', res.fullAt2.toFixed(4), 'var(--ink)'],
      [`Truncated Z₀ (denom 2^${bCut})`, res.truncatedAt2.toFixed(4), 'var(--accent)'],
      ['7-node Lagrange ∑λ_k W(x_k)', res.reconstructed.toFixed(4), 'var(--teal)'],
      ['Discarded tail |W(2)−Z₀|', res.tailError.toFixed(4), 'var(--coral)'],
    ]) {
      readouts.appendChild(
        el('div', { style: 'flex:1 1 130px; background:var(--bg-alt); border:1px solid var(--border); border-radius:6px; padding:0.45rem 0.6rem;' }, [
          el('div', { style: 'font-size:0.72rem; color:var(--ink-soft);' }, lbl),
          el('div', { style: `font-family:var(--font-mono); font-size:0.88rem; font-weight:700; color:${tone};` }, val),
        ])
      );
    }

    weightsBox.innerHTML = '';
    weightsBox.appendChild(
      el('table', {}, [
        el('thead', {}, [
          el('tr', {}, [
            el('th', {}, 'Node x_k'),
            ...res.nodes.map((x) => el('th', { style: 'text-align:right;' }, `x=${x}`)),
          ]),
        ]),
        el('tbody', {}, [
          el('tr', {}, [
            el('td', { style: 'font-family:var(--font-mono); font-size:0.78rem; font-weight:600;' }, 'λ_k'),
            ...res.weights.map((w) => el('td', { style: 'font-family:var(--font-mono); font-size:0.76rem; text-align:right;' }, w.toFixed(3))),
          ]),
        ]),
      ])
    );

    const xi = Math.pow(2, qExp);
    const traceVal = Math.round(xi * (aNum + bNum * Math.SQRT2) + xi * (aNum - bNum * Math.SQRT2));
    traceBanner.textContent = `ℚ(√2) trace check: with x = ${aNum} + ${bNum}√2 and ξ = 2^${qExp} = ${xi}, Tr(ξx) = 2^{${qExp}+1}·${aNum} = ${traceVal} ≡ 0 (mod 2^${qExp}). Every √2 term cancels identically!`;
  }

  bSlider.addEventListener('input', () => {
    bCut = Number(bSlider.value);
    update();
  });
  qSlider.addEventListener('input', () => {
    qExp = Number(qSlider.value);
    update();
  });

  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Denominator cutoff b (keeps exponents ≥ −b)'), bVal]), bSlider]),
    ])
  );
  card.appendChild(coeffWrap);
  card.appendChild(readouts);
  card.appendChild(weightsBox);
  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'ℚ(√2) multiplier exponent q (ξ = 2^q)'), qVal]), qSlider]),
    ])
  );
  card.appendChild(traceBanner);
  card.appendChild(provenanceBar({ gradeLabel: 'Derived · ATG Lem 16.2 & Thm 16.5', gradeTone: 'teal', checks: ['C22', 'C15'] }));

  update();
  return card;
}
