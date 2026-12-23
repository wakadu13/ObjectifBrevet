/* Objectif Brevet — mini-rendu Markdown + formules KaTeX. */
(function (root) {
  'use strict';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function tex(src, display) {
    if (root.katex) {
      try {
        return root.katex.renderToString(src, { throwOnError: false, displayMode: display, strict: 'ignore' });
      } catch (e) { /* on retombe sur le texte brut */ }
    }
    return '<code>' + esc(src) + '</code>';
  }

  /* Texte en ligne : formules, gras, italique, code. */
  function inline(s) {
    // Formules, images et liens sont mis de côté pour que le gras puisse les englober.
    var maths = [];
    var t = String(s).replace(/!\[([^\]]*)\]\(([^\s)]+)(?:\s+"(\d+)x(\d+)")?\)/g, function (_, alt, src, w, hh) {
      maths.push('<img class="doc" loading="lazy" decoding="async" src="' + esc(src) + '" alt="' + esc(alt) + '"' + (w ? ' width="' + w + '" height="' + hh + '"' : '') + '>');
      return '\u0001' + (maths.length - 1) + '\u0002';
    }).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, function (_, txt, url) {
      maths.push('<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(txt) + '</a>');
      return '\u0001' + (maths.length - 1) + '\u0002';
    }).replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, function (m) {
      maths.push(m.slice(0, 2) === '$$' ? tex(m.slice(2, -2), true) : tex(m.slice(1, -1), false));
      return '\u0001' + (maths.length - 1) + '\u0002';
    });
    t = esc(t)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*(\S(?:.*?\S)??)\*\*/g, '<strong>$1</strong>')
      .replace(/__(\S(?:.*?\S)??)__/g, '<u>$1</u>')
      .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>');
    t = t.replace(/\n/g, '<br>');
    return t.replace(/\u0001(\d+)\u0002/g, function (_, i) { return maths[+i]; });
  }

  function isTableSep(line) { return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line); }
  function cells(line) {
    var t = line.trim().replace(/^\|/, '').replace(/\|$/, '');
    // Ne pas couper sur un « | » situé dans une formule.
    var out = [], cur = '', inMath = false;
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      if (ch === '$') inMath = !inMath;
      if (ch === '|' && !inMath) { out.push(cur.trim()); cur = ''; } else cur += ch;
    }
    out.push(cur.trim());
    return out;
  }

  function listItems(lines, start, ordered) {
    var re = ordered ? /^(\s*)\d+[.)]\s+(.*)$/ : /^(\s*)[-•]\s+(.*)$/;
    var any = /^(\s*)(?:[-•]|\d+[.)])\s+(.*)$/;
    var base = lines[start].match(re)[1].length;
    var items = [], i = start;
    while (i < lines.length) {
      var m = lines[i].match(any);
      if (!lines[i].trim() && i + 1 < lines.length && re.test(lines[i + 1]) && lines[i + 1].match(re)[1].length === base) { i++; continue; }
      if (!m) {
        // Ligne de continuation indentée d'un élément.
        if (items.length && /^\s+\S/.test(lines[i]) && lines[i].match(/^\s*/)[0].length > base) {
          items[items.length - 1].text += ' ' + lines[i].trim(); i++; continue;
        }
        break;
      }
      var indent = m[1].length;
      if (indent < base) break;
      if (indent > base) {
        var subOrdered = /^\s*\d+[.)]\s/.test(lines[i]);
        var sub = listItems(lines, i, subOrdered);
        if (items.length) items[items.length - 1].sub = (items[items.length - 1].sub || '') + sub.html;
        i = sub.next; continue;
      }
      if (!re.test(lines[i])) break;
      items.push({ text: m[2] });
      i++;
    }
    var tag = ordered ? 'ol' : 'ul';
    // Une liste numérotée coupée par un paragraphe ou une formule reprend à son vrai numéro.
    var first = ordered ? parseInt(lines[start].trim(), 10) : 1;
    var html = '<' + tag + (first > 1 ? ' start="' + first + '"' : '') + '>' + items.map(function (it) {
      return '<li>' + inline(it.text) + (it.sub || '') + '</li>';
    }).join('') + '</' + tag + '>';
    return { html: html, next: i };
  }

  function render(src) {
    if (!src) return '';
    var lines = String(src).replace(/\r/g, '').split('\n');
    var out = [], i = 0, para = [];
    function flush() { if (para.length) { out.push('<p>' + inline(para.join('\n')) + '</p>'); para = []; } }

    while (i < lines.length) {
      var line = lines[i];
      var t = line.trim();

      if (!t) { flush(); i++; continue; }

      if (/^<svg[\s>]/.test(t)) {
        flush();
        var svg = [];
        while (i < lines.length) { svg.push(lines[i]); if (/<\/svg>/.test(lines[i])) { i++; break; } i++; }
        out.push('<figure class="fig">' + svg.join('\n') + '</figure>');
        continue;
      }
      if (/^\$\$/.test(t)) {
        flush();
        var buf = [line];
        if (!/^\$\$[\s\S]+\$\$$/.test(t)) {
          i++;
          while (i < lines.length) { buf.push(lines[i]); if (/\$\$\s*$/.test(lines[i])) break; i++; }
        }
        i++;
        var body = buf.join('\n').trim().replace(/^\$\$/, '').replace(/\$\$$/, '');
        out.push('<div class="math-block">' + tex(body, true) + '</div>');
        continue;
      }
      var h = t.match(/^(#{2,4})\s+(.*)$/);
      if (h) { flush(); var lv = h[1].length + 1; out.push('<h' + lv + '>' + inline(h[2]) + '</h' + lv + '>'); i++; continue; }
      if (/^-{3,}$/.test(t)) { flush(); out.push('<hr>'); i++; continue; }
      if (/^>/.test(t)) {
        flush();
        var q = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) { q.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
        out.push('<blockquote>' + render(q.join('\n')) + '</blockquote>');
        continue;
      }
      if (t.indexOf('|') !== -1 && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        flush();
        var head = cells(line); i += 2;
        var rows = [];
        while (i < lines.length && lines[i].trim() && lines[i].indexOf('|') !== -1) { rows.push(cells(lines[i])); i++; }
        out.push('<div class="table-wrap"><table><thead><tr>' + head.map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + rows.map(function (r) {
            return '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>';
          }).join('') + '</tbody></table></div>');
        continue;
      }
      if (/^\s*[-•]\s+/.test(line)) { flush(); var ul = listItems(lines, i, false); out.push(ul.html); i = ul.next; continue; }
      if (/^\s*\d+[.)]\s+/.test(line)) { flush(); var ol = listItems(lines, i, true); out.push(ol.html); i = ol.next; continue; }

      para.push(t); i++;
    }
    flush();
    return out.join('\n');
  }

  root.MD = { render: render, inline: inline, esc: esc };
})(typeof window !== 'undefined' ? window : globalThis);
