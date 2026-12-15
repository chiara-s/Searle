/* Renders content/<slug>/guide.md.
   One source file, several student-facing documents:
     guide.html?r=fractions                     the whole guide
     guide.html?r=fractions&part=simplifying    just that part, with its own practice
   The parts are marked in the Markdown with <!--part:id--> ... <!--parts-end-->. */

(function () {
  'use strict';
  var T = window.Toolkit;
  var slug = T.param('r', 'fractions');
  var wanted = T.param('part', null);
  var body = document.getElementById('guide-body');
  var bank;

  T.loadJSON('content/' + slug + '/items.json').then(function (b) {
    bank = b;
    return T.loadText('content/' + slug + '/guide.md');
  }).then(function (md) {
    body.innerHTML = '';
    var doc = split(md);
    var part = wanted ? doc.parts.filter(function (p) { return p.id === wanted; })[0] : null;
    if (wanted && !part) wanted = null;
    partSwitcher(doc, part);
    if (part) renderPart(doc, part); else renderWhole(doc);
  }).catch(function (e) { T.fail(body, e); });

  /* ---------- split the one source into its pieces ---------- */

  function split(md) {
    var endIdx = md.indexOf('<!--parts-end-->');
    var head = endIdx === -1 ? md : md.slice(0, endIdx);
    var tail = endIdx === -1 ? '' : md.slice(endIdx + '<!--parts-end-->'.length);

    var re = /<!--part:([a-z0-9-]+)-->/g, marks = [], m;
    while ((m = re.exec(head)) !== null) marks.push({ id: m[1], at: m.index, len: m[0].length });

    var intro = marks.length ? head.slice(0, marks[0].at) : head;
    var parts = marks.map(function (mk, i) {
      var from = mk.at + mk.len;
      var to = i + 1 < marks.length ? marks[i + 1].at : head.length;
      var meta = (bank.parts || []).filter(function (p) { return p.id === mk.id; })[0] || {};
      return { id: mk.id, title: meta.title || mk.id, vocab: meta.vocab, md: head.slice(from, to) };
    });
    return { intro: intro, parts: parts, tail: tail };
  }

  function clean(md) {
    return md.replace(/<!--part:[a-z0-9-]+-->/g, '').replace(/<!--parts-end-->/g, '');
  }

  /* A part's source ends with the "---" that separates it from the next part. */
  function trimRule(md) { return md.replace(/\n-{3,}\s*$/, '\n'); }

  function minutes(md) {
    var n = md.replace(/\$[^$]*\$/g, '').split(/\s+/).length;
    return Math.max(2, Math.round(n / 190));
  }

  function add(md, into) {
    var d = document.createElement('div');
    (into || body).appendChild(d);
    T.renderMarkdown(d, md);
    return d;
  }

  /* ---------- part switcher ---------- */

  function partSwitcher(doc, current) {
    if (doc.parts.length < 2) return;
    var nav = document.createElement('nav');
    nav.className = 'partbar';
    nav.setAttribute('aria-label', 'Parts of this guide');
    var html = '<a href="guide.html?r=' + slug + '"' + (current ? '' : ' class="on"') + '>All</a>';
    doc.parts.forEach(function (p, i) {
      html += '<a href="guide.html?r=' + slug + '&part=' + p.id + '"' +
              (current && current.id === p.id ? ' class="on"' : '') + '>' +
              '<b>' + (i + 1) + '</b>' + T.escapeHtml(p.title) + '</a>';
    });
    nav.innerHTML = html;
    body.appendChild(nav);
  }

  /* ---------- the whole guide ---------- */

  function renderWhole(doc) {
    document.title = bank.title + ' — The Economist’s Toolkit';
    links(null);
    add(clean(doc.intro));
    doc.parts.forEach(function (p) {
      var d = add(clean(p.md));
      T.markTerms(d, p.vocab);
      vocabBox(p, d);
    });
    add(clean(doc.tail));
    practice(bank.items.filter(function (i) { return i.inGuide; }), null);
    whereNext(null);
  }

  /* ---------- one part on its own ---------- */

  function renderPart(doc, part) {
    var n = doc.parts.indexOf(part);
    document.title = part.title + ' — ' + bank.title;
    links(part);

    var crumb = document.createElement('p');
    crumb.className = 'meta crumb';
    crumb.innerHTML = '<a href="guide.html?r=' + slug + '">' + T.escapeHtml(bank.title) + '</a>' +
                      ' &middot; part ' + (n + 1) + ' of ' + doc.parts.length +
                      ' &middot; about ' + minutes(part.md) + ' min';
    body.appendChild(crumb);

    var h1 = document.createElement('h1');
    h1.textContent = part.title;
    h1.style.marginTop = '.2rem';
    body.appendChild(h1);

    var d = add(trimRule(clean(part.md)).replace(/^##[^\n]*\n/m, ''));
    T.markTerms(d, part.vocab);
    vocabBox(part, body);

    practice(bank.items.filter(function (i) { return i.inGuide && i.part === part.id; }), part);

    var nav = document.createElement('div');
    nav.className = 'btn-row';
    if (n > 0) {
      nav.innerHTML += '<a class="btn btn-quiet" href="guide.html?r=' + slug + '&part=' +
                       doc.parts[n - 1].id + '">&larr; ' + T.escapeHtml(doc.parts[n - 1].title) + '</a>';
    }
    if (n < doc.parts.length - 1) {
      nav.innerHTML += '<a class="btn" href="guide.html?r=' + slug + '&part=' +
                       doc.parts[n + 1].id + '">' + T.escapeHtml(doc.parts[n + 1].title) + ' &rarr;</a>';
    }
    body.appendChild(nav);

    whereNext(part);
  }

  /* ---------- shared bits ---------- */

  function vocabBox(part, into) {
    if (!part.vocab || !part.vocab.length) return;
    var box = document.createElement('aside');
    box.className = 'vocab';
    var html = '<h3>New words from this part</h3><dl>';
    part.vocab.forEach(function (v) {
      html += '<dt>' + T.escapeHtml(v.term) + '</dt><dd>' + T.escapeHtml(v.def) + '</dd>';
    });
    box.innerHTML = html + '</dl>';
    into.appendChild(box);
  }

  function links(part) {
    var q = part ? '&part=' + part.id : '';
    document.getElementById('res-links').innerHTML =
      '<a class="btn" href="quiz.html?r=' + slug + q + '">Test yourself</a>' +
      '<a class="btn btn-ghost" href="exercises.html?r=' + slug + q + '">More practice</a>' +
      '<a class="btn btn-quiet" href="solutions.html?r=' + slug + q + '">Worked solutions</a>';
  }

  function practice(items, part) {
    if (!items.length) return;
    body.appendChild(document.createElement('hr'));
    var h = document.createElement('h2');
    h.textContent = 'Have a go';
    body.appendChild(h);
    add('Try these before you open anything. The useful bit is not the answer — it is ' +
        'noticing which step made you pause.');

    items.forEach(function (it, n) {
      var card = document.createElement('div');
      card.className = 'qblock';
      card.innerHTML = '<div><span class="qnum">Question ' + (n + 1) + '</span>' +
                       '<span class="lvl lvl-' + it.level + '">' + it.level + '</span></div>';
      var q = document.createElement('div');
      card.appendChild(q);
      T.renderMarkdown(q, it.prompt);

      var d = document.createElement('details');
      d.className = 'soln';
      d.innerHTML = '<summary>Show me how it is done</summary>';
      var db = document.createElement('div');
      db.className = 'soln-body';
      d.appendChild(db);
      d.addEventListener('toggle', function () {
        if (!d.open || db.dataset.filled) return;
        T.renderMarkdown(db, it.solution);
        db.dataset.filled = '1';
      });
      card.appendChild(d);
      body.appendChild(card);
    });
  }

  function whereNext(part) {
    var q = part ? '&part=' + part.id : '';
    var scope = part ? 'this part' : 'the whole guide';
    add('### Where next\n\n' +
        'Those felt fine? Go and get **[more practice](exercises.html?r=' + slug + q + ')** — ' +
        'the full set for ' + scope + ', harder questions included, with a ' +
        '[solutions sheet](solutions.html?r=' + slug + q + ') kept separately so you are not ' +
        'tempted.\n\nAny of them felt shaky? **[Test yourself](quiz.html?r=' + slug + q + ')** ' +
        'instead. It takes one question at a time and answers the mistake you actually made, ' +
        'which beats re-reading a solution when you already know what it says.\n\n' +
        'And if something here simply has not clicked, say so rather than working around it ' +
        '— in class, or in office hours. That is genuinely what the time is for.');
  }
})();
