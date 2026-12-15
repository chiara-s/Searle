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

  global.Toolkit = {
    escapeHtml: escapeHtml,
    renderMarkdown: renderMarkdown,
    typesetMath: typesetMath,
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
