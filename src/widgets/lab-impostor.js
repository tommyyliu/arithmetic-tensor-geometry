import { impostor2x2 } from '../utils/math.js';
import { el, provenanceBar } from '../utils/dom.js';

export function createImpostorLabWidget() {
  let q = 4;
  let k = 1;

  const card = el('div', { class: 'figure-card-white' });
  card.appendChild(el('div', { class: 'figure-title' }, 'Lab 1 · Try to beat b = q on the 2×2 rank-1 impostor'));
  card.appendChild(
    el(
      'div',
      { class: 'figure-caption' },
      'Write I₂ = Z + G + L with Z = [[1, s], [r, 1]], r = k·2^q ∈ 2^qℤ, and det(Z) = 1 − rs = 0. Can you shrink the binary denominator b below q?'
    )
  );

  const qVal = el('span', { class: 'control-val' }, `q = ${q}`);
  const qSlider = el('input', { type: 'range', min: '1', max: '10', value: String(q), 'aria-label': 'Divisibility exponent q' });
  const kVal = el('span', { class: 'control-val' }, `k = ${k}`);
  const kSlider = el('input', { type: 'range', min: '1', max: '8', value: String(k), 'aria-label': 'Integer multiplier k' });

  const eqHost = el('div', { style: 'overflow-x: auto; padding: 0.65rem; background: var(--bg-alt); border: 1px solid var(--border); border-radius: 8px; margin: 0.65rem 0;' });
  const banner = el('div', { class: 'stat-banner' });

  const fmtMat = (title, tone, cells) =>
    el('div', { style: 'display: flex; flex-direction: column; align-items: center; gap: 0.25rem;' }, [
      el('div', { style: `font-family: var(--font-mono); font-size: 0.72rem; font-weight: 600; color: ${tone};` }, title),
      el(
        'div',
        {
          style:
            'display: grid; grid-template-columns: repeat(2, minmax(56px, auto)); gap: 0.2rem 0.5rem; padding: 0.4rem 0.65rem; border-left: 2px solid var(--ink); border-right: 2px solid var(--ink); border-radius: 4px; background: #fff; font-family: var(--font-mono); font-size: 0.8rem; text-align: center;',
        },
        cells.map((c) => el('span', {}, c))
      ),
    ]);

  function update() {
    const res = impostor2x2({ q, k });
    qVal.textContent = `q = ${q}`;
    kVal.textContent = `k = ${k}`;

    eqHost.innerHTML = '';
    eqHost.appendChild(
      el('div', { style: 'display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.6rem;' }, [
        fmtMat('I₂ (rank 2)', 'var(--ink)', ['1', '0', '0', '1']),
        el('span', { style: 'font-family: var(--font-mono); font-weight: 700;' }, '='),
        fmtMat('Z (rank 1)', 'var(--accent)', ['1', `1/${res.r}`, String(res.r), '1']),
        el('span', { style: 'font-family: var(--font-mono); font-weight: 700;' }, '+'),
        fmtMat(`G ∈ 2^${q}ℤ`, 'var(--teal)', ['0', '0', `−${res.r}`, '0']),
        el('span', { style: 'font-family: var(--font-mono); font-weight: 700;' }, '+'),
        fmtMat(`L (‖L‖_F=${res.s.toFixed(4)})`, 'var(--coral)', ['0', `−1/${res.r}`, '0', '0']),
      ])
    );

    if (res.isDyadic) {
      banner.className = 'stat-banner is-warn';
      banner.textContent = `det(Z) = 0 forces s = 1/${res.r} = 2^{−${res.minB}}, so minimum denominator b = ${res.minB} ≥ q (${q}). At b = ${res.minB}, Theorem 2.1 drops to R ≥ ${res.cutBound.toFixed(3)} (< 1), so rank 1 slips through!`;
    } else {
      banner.className = 'stat-banner is-ok';
      banner.textContent = `k = ${k} contains an odd prime factor, so s = 1/(${k}·2^${q}) is NOT even a dyadic rational (b = ∞)! No finite b ∈ ℕ allows Z ∈ 2⁻ᵇℤ.`;
    }
  }

  qSlider.addEventListener('input', () => {
    q = Number(qSlider.value);
    update();
  });
  kSlider.addEventListener('input', () => {
    k = Number(kSlider.value);
    update();
  });

  card.appendChild(
    el('div', { class: 'controls-row' }, [
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Divisibility power q'), qVal]), qSlider]),
      el('div', { class: 'control-group' }, [el('div', { class: 'control-label' }, [el('span', {}, 'Integer multiple k in r = k·2^q'), kVal]), kSlider]),
    ])
  );
  card.appendChild(eqHost);
  card.appendChild(banner);
  card.appendChild(provenanceBar({ gradeLabel: 'Derived · det Z = 0', gradeTone: 'teal', checks: ['C19'] }));

  update();
  return card;
}
