import katex from 'katex';

const ADMONITION_META = {
  toy: { label: 'Anchor Toy', tone: 'blue' },
  principle: { label: 'Core Principle', tone: 'cobalt' },
  axisswap: { label: 'Axis-Swap', tone: 'teal' },
  exercise: { label: 'Break-This Exercise', tone: 'amber' },
  limit: { label: 'Conceptual Limit', tone: 'coral' },
  source: { label: 'In openai/math', tone: 'neutral' },
  reading: { label: 'Outside Reading', tone: 'neutral' },
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/\\\(|\\\)|`/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Pure structural validator usable in Node without a DOM.
 * Reports unbalanced `:::` fences, `[[C#]]` check references, and `[[WIDGET:...]]` IDs.
 */
export function inspectBookMarkdown(md) {
  const lines = String(md).split(/\r?\n/);
  const stack = [];
  const errors = [];
  let inCode = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('```')) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;

    if (/^:::\s*$/.test(line)) {
      if (stack.length === 0) {
        errors.push(`Line ${i + 1}: unexpected closing :::`);
      } else {
        stack.pop();
      }
      continue;
    }

    const openMatch = line.match(/^:::([a-z]+)(?:\s+(.*))?$/);
    if (openMatch) {
      const kind = openMatch[1];
      if (!['toy', 'principle', 'axisswap', 'exercise', 'hint', 'solution', 'limit', 'source', 'reading'].includes(kind)) {
        errors.push(`Line ${i + 1}: unknown admonition kind "${kind}"`);
      }
      stack.push({ kind, line: i + 1 });
    }
  }

  for (const unclosed of stack) {
    errors.push(`Line ${unclosed.line}: unclosed :::${unclosed.kind}`);
  }

  const checks = [...String(md).matchAll(/\[\[(C\d+)\]\]/g)].map((m) => m[1]);
  const widgets = [...String(md).matchAll(/\[\[WIDGET:([a-z0-9-]+)\]\]/g)].map((m) => m[1]);

  return { errors, checks: [...new Set(checks)], widgets: [...new Set(widgets)] };
}

/**
 * Render inline markdown safely while protecting inline code, KaTeX \(...\), and [[C#]] pills.
 */
export function renderInline(text, { checkMap } = {}) {
  const tokens = [];
  const stash = (html) => {
    const key = `\u0000T${tokens.length}\u0000`;
    tokens.push(html);
    return key;
  };

  let s = String(text);

  // 1. Inline code spans
  s = s.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${escapeHtml(code)}</code>`));

  // 2. Inline KaTeX \( ... \)
  s = s.replace(/\\\(([\s\S]*?)\\\)/g, (_, tex) => {
    let rendered;
    try {
      rendered = katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false, strict: false });
    } catch {
      rendered = `<code>${escapeHtml(tex)}</code>`;
    }
    return stash(rendered);
  });

  // 3. Executable check pills [[C#]]
  s = s.replace(/\[\[(C\d+)\]\]/g, (_, id) => {
    const chk = checkMap?.get(id);
    const passCls = chk ? (chk.passed ? 'is-pass' : 'is-fail') : 'is-pass';
    const mark = chk ? (chk.passed ? '✓' : '✗') : '✓';
    const title = chk ? escapeHtml(`${chk.title} — click to inspect live check`) : id;
    return stash(
      `<button type="button" class="pill pill-check ${passCls} book-check-pill" data-check-id="${escapeHtml(id)}" title="${title}">${mark} ${escapeHtml(id)}</button>`
    );
  });

  // 4. Escape remaining raw HTML before applying emphasis/links
  s = escapeHtml(s);

  // 5. Links [label](url)
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const safeUrl = /^(https?:|#|mailto:)/.test(url.trim()) ? url.trim() : '#';
    const external = /^https?:/.test(safeUrl) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${safeUrl}"${external}>${label}</a>`;
  });

  // 6. Bold / italic
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');

  // 7. Restore stashed tokens (single pass, reverse order handles nesting safely)
  s = s.replace(/\u0000T(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
  return s;
}

function renderDisplayMath(tex) {
  try {
    return `<div class="math-display book-math-display">${katex.renderToString(tex.trim(), {
      displayMode: true,
      throwOnError: false,
      strict: false,
    })}</div>`;
  } catch {
    return `<pre class="book-code"><code>${escapeHtml(tex)}</code></pre>`;
  }
}

/**
 * Parse a slice of lines into HTML strings plus widget placeholder markers.
 * Uses a simple recursive descent for ::: admonition blocks (supporting :::hint and :::solution inside :::exercise).
 */
function parseBlocks(lines, startIdx, stopAtFence, ctx) {
  const out = [];
  let i = startIdx;

  const isBlockBoundary = (line) => {
    const t = line.trim();
    return (
      t === '' ||
      t.startsWith('#') ||
      t.startsWith(':::') ||
      t.startsWith('```') ||
      t.startsWith('\\[') ||
      t.startsWith('>') ||
      /^---+$/.test(t) ||
      /^\[\[WIDGET:[a-z0-9-]+\]\]$/.test(t) ||
      /^\|.*\|$/.test(t) ||
      /^[-*]\s+/.test(t) ||
      /^\d+\.\s+/.test(t)
    );
  };

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (trimmed === '') {
      i++;
      continue;
    }

    if (stopAtFence && /^:::\s*$/.test(trimmed)) {
      return { html: out.join('\n'), nextIdx: i + 1 };
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buf.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      out.push(`<pre class="book-code" data-lang="${escapeHtml(lang)}"><code>${escapeHtml(buf.join('\n'))}</code></pre>`);
      continue;
    }

    // Standalone widget mount
    const widgetMatch = trimmed.match(/^\[\[WIDGET:([a-z0-9-]+)\]\]$/);
    if (widgetMatch) {
      const widgetId = widgetMatch[1];
      const slotId = `book-widget-${ctx.widgets.length}`;
      ctx.widgets.push({ slotId, widgetId });
      out.push(`<div class="book-widget-slot" data-widget-slot="${slotId}" data-widget-id="${escapeHtml(widgetId)}"></div>`);
      i++;
      continue;
    }

    // Admonition block :::kind Title
    const admonMatch = trimmed.match(/^:::([a-z]+)(?:\s+(.*))?$/);
    if (admonMatch) {
      const kind = admonMatch[1];
      const title = (admonMatch[2] || '').trim();
      const inner = parseBlocks(lines, i + 1, true, ctx);
      i = inner.nextIdx;

      if (kind === 'hint' || kind === 'solution') {
        const label = kind === 'hint' ? 'Hint' : 'Solution';
        out.push(
          `<details class="disclosure book-drawer book-drawer-${kind}"><summary class="disclosure-summary"><span class="disclosure-tag">${label}</span><span class="disclosure-title">${renderInline(title || `Show ${label.toLowerCase()}`, ctx)}</span></summary><div class="disclosure-body">${inner.html}</div></details>`
        );
      } else {
        const meta = ADMONITION_META[kind] || { label: kind, tone: 'neutral' };
        out.push(
          `<aside class="book-callout is-${meta.tone} is-kind-${kind}"><div class="book-callout-head"><span class="book-callout-badge">${escapeHtml(meta.label)}</span>${title ? `<span class="book-callout-title">${renderInline(title, ctx)}</span>` : ''}</div><div class="book-callout-body">${inner.html}</div></aside>`
        );
      }
      continue;
    }

    // Display math block \[ ... \]
    if (trimmed.startsWith('\\[')) {
      if (trimmed.includes('\\]') && trimmed.indexOf('\\]') > 1) {
        const tex = trimmed.slice(2, trimmed.indexOf('\\]'));
        out.push(renderDisplayMath(tex));
        i++;
      } else {
        const buf = [trimmed.slice(2)];
        i++;
        while (i < lines.length && !lines[i].includes('\\]')) {
          buf.push(lines[i]);
          i++;
        }
        if (i < lines.length) {
          const endLine = lines[i];
          const closePos = endLine.indexOf('\\]');
          buf.push(endLine.slice(0, closePos));
          i++;
        }
        out.push(renderDisplayMath(buf.join('\n')));
      }
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      out.push('<hr class="book-hr" />');
      i++;
      continue;
    }

    // Heading
    const hMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const content = hMatch[2].trim();
      const id = slugify(content);
      if (level >= 2) ctx.headings.push({ level, text: content.replace(/\\\(|\\\)|`/g, ''), id });
      out.push(`<h${level} id="${escapeHtml(id)}" class="book-h${level}">${renderInline(content, ctx)}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const buf = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        buf.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const inner = parseBlocks(buf, 0, false, ctx);
      out.push(`<blockquote class="book-quote">${inner.html}</blockquote>`);
      continue;
    }

    // Table
    if (/^\|.*\|$/.test(trimmed) && i + 1 < lines.length && /^\|[\s:|\-]+\|$/.test(lines[i + 1].trim())) {
      const splitRow = (row) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const headers = splitRow(trimmed);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\|.*\|$/.test(lines[i].trim())) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h, ctx)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${renderInline(c, ctx)}</td>`).join('')}</tr>`).join('')}</tbody>`;
      out.push(`<div class="table-wrap book-table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // Unordered or ordered list (with indented continuation lines attached to last item)
    if (/^[-*]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
      const isOrdered = /^\d+\.\s+/.test(trimmed);
      const tag = isOrdered ? 'ol' : 'ul';
      const itemRe = isOrdered ? /^\d+\.\s+(.*)$/ : /^[-*]\s+(.*)$/;
      const items = [];
      while (i < lines.length) {
        const cur = lines[i];
        const curT = cur.trim();
        if (curT === '') break;
        const m = curT.match(itemRe);
        if (m && !/^\s{2,}/.test(cur)) {
          items.push([m[1]]);
          i++;
        } else if (/^\s{2,}/.test(cur) && items.length > 0) {
          items[items.length - 1].push(cur.replace(/^\s{2,3}/, ''));
          i++;
        } else {
          break;
        }
      }
      const lis = items
        .map((chunks) => {
          if (chunks.length === 1) return `<li>${renderInline(chunks[0], ctx)}</li>`;
          const inner = parseBlocks(chunks, 0, false, ctx);
          return `<li>${inner.html}</li>`;
        })
        .join('\n');
      out.push(`<${tag} class="book-list">${lis}</${tag}>`);
      continue;
    }

    // Paragraph
    const pBuf = [trimmed];
    i++;
    while (i < lines.length && !isBlockBoundary(lines[i])) {
      pBuf.push(lines[i].trim());
      i++;
    }
    out.push(`<p class="book-p">${renderInline(pBuf.join(' '), ctx)}</p>`);
  }

  return { html: out.join('\n'), nextIdx: i };
}

/**
 * Render a full book Markdown file into a DOM container, mounting live widgets
 * and wiring clickable [[C#]] verification pills.
 */
export function renderBookChapter(md, { widgetFactories = {}, checkMap, onCheckClick } = {}) {
  const ctx = { checkMap, widgets: [], headings: [] };
  const lines = String(md).split(/\r?\n/);
  const { html } = parseBlocks(lines, 0, false, ctx);

  const container = document.createElement('div');
  container.className = 'book-prose';
  container.innerHTML = html;

  // Bind check pill modal triggers
  container.querySelectorAll('button[data-check-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-check-id');
      if (id && onCheckClick) onCheckClick(id);
    });
  });

  // Mount interactive widgets inline
  for (const { slotId, widgetId } of ctx.widgets) {
    const slot = container.querySelector(`[data-widget-slot="${slotId}"]`);
    const factory = widgetFactories[widgetId];
    if (!slot || !factory) continue;
    const widget = factory();
    if (widgetId === 'hero-geometry') {
      slot.classList.add('book-widget-cobalt');
    }
    slot.appendChild(widget);
  }

  return { element: container, headings: ctx.headings };
}
