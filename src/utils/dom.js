import manifest from '../data/checks-manifest.json';

export const CHECK_MAP = new Map(manifest.checks.map((c) => [c.id, c]));
export const CHECK_MANIFEST = manifest;

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class' || k === 'className') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else if (k === 'dataset' && typeof v === 'object') {
      for (const [dk, dv] of Object.entries(v)) node.dataset[dk] = dv;
    } else {
      node.setAttribute(k, v === true ? '' : String(v));
    }
  }
  const arr = Array.isArray(children) ? children : [children];
  for (const child of arr) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      node.appendChild(document.createTextNode(String(child)));
    } else {
      node.appendChild(child);
    }
  }
  return node;
}

export function svgEl(tag, attrs = {}, children = []) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    node.setAttribute(k, String(v));
  }
  const arr = Array.isArray(children) ? children : [children];
  for (const child of arr) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      node.appendChild(document.createTextNode(String(child)));
    } else {
      node.appendChild(child);
    }
  }
  return node;
}

let openCheckHandler = null;
export function setOpenCheckHandler(fn) {
  openCheckHandler = fn;
}

export function openCheckModal(checkId) {
  if (openCheckHandler) openCheckHandler(checkId);
}

/**
 * Interactive provenance pill bar (e.g. grade badge + clickable C# check pills).
 */
export function provenanceBar({ gradeLabel, gradeTone = 'neutral', checks = [], source = '' }) {
  const row = el('div', { class: 'provenance-row' });
  if (gradeLabel) {
    row.appendChild(el('span', { class: `pill pill-${gradeTone}` }, gradeLabel));
  }
  for (const id of checks) {
    const chk = CHECK_MAP.get(id);
    const label = chk ? `${chk.passed ? '✓' : '✗'} ${id}` : id;
    row.appendChild(
      el(
        'button',
        {
          type: 'button',
          class: `pill pill-check ${chk?.passed ? 'is-pass' : 'is-fail'}`,
          title: chk ? `${chk.title} — click to inspect live verification` : id,
          onClick: () => openCheckModal(id),
        },
        label
      )
    );
  }
  if (source) {
    row.appendChild(el('span', { class: 'provenance-source' }, source));
  }
  return row;
}

/**
 * Creates a collapsible "Under the hood / Outside reading" drawer so advanced proofs
 * or prerequisites never interrupt the primary narrative.
 */
export function disclosureBlock({ title, tag = 'Under the hood', bodyHtml, checks = [] }) {
  const details = el('details', { class: 'disclosure' });
  const summary = el('summary', { class: 'disclosure-summary' }, [
    el('span', { class: 'disclosure-tag' }, tag),
    el('span', { class: 'disclosure-title' }, title),
  ]);
  details.appendChild(summary);
  const inner = el('div', { class: 'disclosure-body' });
  if (typeof bodyHtml === 'string') {
    inner.innerHTML = bodyHtml;
  } else if (bodyHtml) {
    inner.appendChild(bodyHtml);
  }
  if (checks.length > 0) {
    inner.appendChild(provenanceBar({ checks }));
  }
  details.appendChild(inner);
  return details;
}
