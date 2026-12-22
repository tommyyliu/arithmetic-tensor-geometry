import katex from 'katex';

/**
 * Renders inline \( ... \) and display \[ ... \] math expressions inside a container using KaTeX.
 * Uses strict text traversal without touching inputs, SVGs, or pre/code blocks.
 */
export function renderMathInElement(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'PRE' || tag === 'TEXTAREA') {
        return NodeFilter.FILTER_REJECT;
      }
      if (parent.closest('.katex') || parent.closest('svg')) return NodeFilter.FILTER_REJECT;
      const val = node.nodeValue;
      if (!val || (!val.includes('\\(') && !val.includes('\\['))) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const nodes = [];
  let cur;
  while ((cur = walker.nextNode())) nodes.push(cur);

  const pattern = /(\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\))/g;

  for (const textNode of nodes) {
    const text = textNode.nodeValue;
    pattern.lastIndex = 0;
    let lastIdx = 0;
    let match;
    const frag = document.createDocumentFragment();
    let changed = false;

    while ((match = pattern.exec(text)) !== null) {
      changed = true;
      if (match.index > lastIdx) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      const token = match[0];
      const isDisplay = token.startsWith('\\[');
      const tex = token.slice(2, -2).trim();
      const span = document.createElement(isDisplay ? 'div' : 'span');
      if (isDisplay) span.className = 'math-display';
      try {
        katex.render(tex, span, {
          displayMode: isDisplay,
          throwOnError: false,
          strict: false,
        });
      } catch {
        span.textContent = tex;
      }
      frag.appendChild(span);
      lastIdx = pattern.lastIndex;
    }
    if (changed) {
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      textNode.parentNode.replaceChild(frag, textNode);
    }
  }
}

export function texInline(tex) {
  const span = document.createElement('span');
  katex.render(tex, span, { displayMode: false, throwOnError: false, strict: false });
  return span;
}

export function texDisplay(tex) {
  const div = document.createElement('div');
  div.className = 'math-display';
  katex.render(tex, div, { displayMode: true, throwOnError: false, strict: false });
  return div;
}
