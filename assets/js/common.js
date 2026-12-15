/* Shared helpers: markdown + maths rendering, answer normalisation, resource loading.
   No build step — this file is served as written. */

(function (global) {
  'use strict';

  /* ---------- markdown + maths ----------
     marked would treat underscores inside maths as emphasis (p_x p_y becomes italics),
     so the maths is lifted out before parsing and put back afterwards. */

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function protectMath(src) {
    var store = [];
    function stash(m) { store.push(m); return 'ZmathZ' + (store.length - 1) + 'Z'; }
    var s = src.replace(/\$\$([\s\S]+?)\$\$/g, stash);
    s = s.replace(/\$(?!\s)([^$\n]+?)(?<!\s)\$/g, stash);
    return { text: s, store: store };
  }

  function renderMarkdown(el, src) {
    if (src === undefined || src === null) { el.innerHTML = ''; return; }
    var p = protectMath(String(src));
    var html = global.marked.parse(p.text, { mangle: false, headerIds: false });
    html = html.replace(/ZmathZ(\d+)Z/g, function (_, i) { return escapeHtml(p.store[+i]); });
    el.innerHTML = html;
    typesetMath(el);
    decorate(el);
  }

  /* ---------- structure the rendered prose ----------
     Worked examples and step labels are written as ordinary Markdown, so that the
     source stays readable and portable. They are given structure here instead. */

  function decorate(root) {
    groupExamples(root);
    tagSteps(root);
  }

  function groupExamples(root) {
    var heads = Array.prototype.slice.call(root.querySelectorAll('h3'));
    heads.forEach(function (h) {
      if (!/^example\b/i.test(h.textContent.trim())) return;
      if (h.parentNode && h.parentNode.classList.contains('example')) return;

      var sec = document.createElement('section');
      sec.className = 'example';
      h.parentNode.insertBefore(sec, h);

      var node = h;
      while (node) {
        var next = node.nextSibling;
        sec.appendChild(node);
        node = next;
        if (node && node.nodeType === 1 && /^H[1-3]$/.test(node.tagName)) break;
        if (node && node.nodeType === 1 && node.tagName === 'HR') break;
      }
      // Split "Example 3: Cancel before you multiply" into a badge and a title.
      var m = h.textContent.match(/^Example\s+(\d+)\s*[:.]?\s*(.*)$/i);
      if (m) {
        h.innerHTML = '<span class="ex-badge">Example ' + m[1] + '</span>' +
                      '<span class="ex-title">' + escapeHtml(m[2]) + '</span>';
        h.classList.add('ex-head');
      }
    });
  }

  /* Highlight the first mention of each key term, the way the course handouts do.
     Only in ordinary prose: never inside maths, headings, links or code. */
  function markTerms(root, vocab) {
    if (!vocab || !vocab.length) return;
    var left = {};
    vocab.forEach(function (v) { left[v.term.toLowerCase()] = v; });

    var SKIP = { SCRIPT: 1, STYLE: 1, CODE: 1, A: 1, H1: 1, H2: 1, H3: 1, H4: 1, SUMMARY: 1 };
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        for (var p = n.parentNode; p && p !== root; p = p.parentNode) {
          if (p.nodeType !== 1) continue;
          if (SKIP[p.tagName]) return NodeFilter.FILTER_REJECT;
          if (p.classList && (p.classList.contains('katex') || p.classList.contains('term')))
            return NodeFilter.FILTER_REJECT;
        }
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });

    var texts = [], n;
    while ((n = walker.nextNode())) texts.push(n);

    texts.forEach(function (node) {
      Object.keys(left).forEach(function (key) {
        var v = left[key];
        if (!v || !node || node.nodeType !== 3 || !node.parentNode) return;

        var re = new RegExp('\\b(' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\b', 'i');
        var m = node.nodeValue.match(re);
        if (!m) return;

        var before = node.nodeValue.slice(0, m.index);
        var after = node.nodeValue.slice(m.index + m[0].length);

        var tid = 'termdef-' + key.replace(/\s+/g, '-');
        var span = document.createElement('button');
        span.className = 'term';
        span.type = 'button';
        span.setAttribute('aria-describedby', tid);
        span.appendChild(document.createTextNode(m[0]));
        var def = document.createElement('span');
        def.className = 'term-def';
        def.id = tid;
        def.setAttribute('role', 'tooltip');
        def.textContent = v.def;
        span.appendChild(def);

        var frag = document.createDocumentFragment();
        if (before) frag.appendChild(document.createTextNode(before));
        frag.appendChild(span);
        var tail = after ? document.createTextNode(after) : null;
        if (tail) frag.appendChild(tail);

        node.parentNode.replaceChild(frag, node);
        left[key] = null;
        node = tail;                 // keep scanning the remainder, or stop
      });
    });
    wireTerms(root);
  }

  /* One definition open at a time, and dismissable — hover alone is no use on a phone. */
  function wireTerms(root) {
    Array.prototype.slice.call(root.querySelectorAll('button.term')).forEach(function (btn) {
      if (btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = btn.getAttribute('aria-expanded') === 'true';
        closeTerms();
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      });
    });
  }

  function closeTerms() {
    Array.prototype.slice.call(document.querySelectorAll('button.term[aria-expanded="true"]'))
      .forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
  }

  document.addEventListener('click', closeTerms);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeTerms(); });

  function tagSteps(root) {
    Array.prototype.slice.call(root.querySelectorAll('p > strong:first-child')).forEach(function (s) {
      var t = s.textContent.trim();
      if (/^Step\s+\d+\s*[:.]/.test(t)) { s.parentNode.classList.add('step'); s.classList.add('step-label'); }
      else if (/^(Question|Setting up the problem)\s*[:.]/.test(t)) { s.parentNode.classList.add('qline'); }
    });
  }

  function typesetMath(el) {
    if (!global.renderMathInElement) return;
    global.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false,
      errorColor: '#a8530f'
    });
  }

  /* ---------- answers ---------- */

  function norm(s) {
    return String(s === undefined || s === null ? '' : s)
      .toLowerCase()
      .replace(/\$/g, '')
      .replace(/[−–—]/g, '-')
      .replace(/\s*\/\s*/g, '/')
      .replace(/\b(units?|of)\b/g, ' ')
      .replace(/[.,;!]+$/, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /** Parse "3/7", "-5/2", "2 1/2", "2.5" to a number, or null. */
  function parseNum(s) {
    var t = norm(s).replace(/\s*=\s*/, '');
    var m = t.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);        // mixed number
    if (m) {
      var whole = +m[1], sign = whole < 0 ? -1 : 1;
      return whole + sign * (+m[2] / +m[3]);
    }
    m = t.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/); // fraction
    if (m) { return +m[2] === 0 ? null : +m[1] / +m[2]; }
    m = t.match(/^-?\d+(?:\.\d+)?$/);                     // plain number
    if (m) return +t;
    return null;
  }

  function numericallyEqual(a, b) {
    var x = parseNum(a), y = parseNum(b);
    if (x === null || y === null) return false;
    return Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(x), Math.abs(y));
  }

  function listHas(list, value) {
    if (!list) return false;
    var v = norm(value);
    for (var i = 0; i < list.length; i++) if (norm(list[i]) === v) return true;
    return false;
  }

  /**
   * Judge a student's answer against an item.
   * Returns { verdict, note, misconception }
   *   verdict: 'correct' | 'correct-with-note' | 'misconception' | 'unmatched' | 'empty'
   */
  function judge(item, raw) {
    if (!norm(raw)) return { verdict: 'empty' };

    if (listHas(item.accept, raw)) return { verdict: 'correct' };

    var i, j;
    if (item.acceptWithNote) {
      for (i = 0; i < item.acceptWithNote.length; i++) {
        if (listHas(item.acceptWithNote[i].match, raw)) {
          return { verdict: 'correct-with-note', note: item.acceptWithNote[i].note };
        }
      }
    }

    if (item.misconceptions) {
      for (i = 0; i < item.misconceptions.length; i++) {
        if (listHas(item.misconceptions[i].match, raw)) {
          return { verdict: 'misconception', misconception: item.misconceptions[i] };
        }
      }
    }

    // Right value, unexpected form (e.g. 14/6 for 7/3, or 2.50 for 5/2).
    if (item.answerType !== 'choice' && item.accept) {
      for (j = 0; j < item.accept.length; j++) {
        if (numericallyEqual(raw, item.accept[j])) {
          return {
            verdict: 'correct-with-note',
            note: 'That is the right value. Write it in its simplest form — ' +
                  '`' + item.accept[0] + '` — so it is easier to use in the next step.'
          };
        }
      }
    }

    return { verdict: 'unmatched' };
  }

  /* ---------- loading ---------- */

  function param(name, fallback) {
    var v = new URLSearchParams(global.location.search).get(name);
    return v === null || v === '' ? fallback : v;
  }

  /** Works from the site root and from any subdirectory depth. */
  function basePath() {
    var parts = global.location.pathname.split('/');
    parts.pop();
    var depth = 0; // pages all live at the site root in this layout
    return parts.join('/') + (depth ? '' : '/');
  }

  function loadJSON(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('Could not load ' + url + ' (' + r.status + ')');
      return r.json();
    });
  }

  function loadText(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('Could not load ' + url + ' (' + r.status + ')');
      return r.text();
    });
  }

  function fail(el, err) {
    el.innerHTML = '<div class="note note-flag"><span class="note-label">Could not load</span>' +
      '<p>' + escapeHtml(String(err && err.message ? err.message : err)) + '</p>' +
      '<p>If you are opening this file directly from disk, the browser will block it. ' +
      'Serve the folder over http instead, for example with <code>python3 -m http.server</code>.</p></div>';
  }

  /* ---------- theme toggle ---------- */

  function initThemer() {
    var btn = document.getElementById('themer');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var root = document.documentElement;
      var now = root.getAttribute('data-theme');
      if (!now) {
        now = global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark' : 'light';
      }
      var next = now === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('tk-theme', next); } catch (e) { /* private mode */ }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemer);
  } else {
    initThemer();
  }

  global.Toolkit = {
    escapeHtml: escapeHtml,
    renderMarkdown: renderMarkdown,
    typesetMath: typesetMath,
    markTerms: markTerms,
    norm: norm,
    parseNum: parseNum,
    numericallyEqual: numericallyEqual,
    judge: judge,
    param: param,
    basePath: basePath,
    loadJSON: loadJSON,
    loadText: loadText,
    fail: fail
  };
})(window);
