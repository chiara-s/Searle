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
    body.innerHTML = '';                       // drop the "Loading..." placeholder
    var doc = split(md);
    var part = wanted ? doc.parts.filter(function (p) { return p.id === wanted; })[0] : null;
    if (wanted && !part) { wanted = null; }           // unknown part: fall back to the whole guide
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
      return { id: mk.id, title: meta.title || mk.id, md: head.slice(from, to) };
    });
    return { intro: intro, parts: parts, tail: tail };
  }

  function clean(md) {
    return md.replace(/<!--part:[a-z0-9-]+-->/g, '').replace(/<!--parts-end-->/g, '');
  }

  /* A part's source ends with the "---" that separates it from the next part.
     In a single-part document that rule is a stray, and it doubles up with the
     one introduced before the practice questions. */
  function trimRule(md) { return md.replace(/\n-{3,}\s*$/, '\n'); }

  function add(md) {
    var d = document.createElement('div');
    body.appendChild(d);
    T.renderMarkdown(d, md);
    return d;
  }

  /* ---------- the whole guide ---------- */

  function renderWhole(doc) {
    document.title = bank.title + ' — The Economist’s Toolkit';
    links(null);
    add(clean(doc.intro));
    doc.parts.forEach(function (p) { add(clean(p.md)); });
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
    crumb.className = 'meta';
    crumb.innerHTML = '<a href="guide.html?r=' + slug + '">' + T.escapeHtml(bank.title) + '</a>' +
                      ' &middot; part ' + (n + 1) + ' of ' + doc.parts.length;
    body.appendChild(crumb);

    var h1 = document.createElement('h1');
    h1.textContent = part.title;
    h1.style.marginTop = '.2rem';
    body.appendChild(h1);

    // The part opens with its own "## N. Title" in the source; the <h1> above replaces it.
    add(trimRule(clean(part.md)).replace(/^##[^\n]*\n/m, ''));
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

    add('---\n\nThe rules, the key takeaways and the course mapping are at the end of the ' +
        '[full guide](guide.html?r=' + slug + '), which has all three parts on one page.');
    whereNext(part);
  }

  /* ---------- shared bits ---------- */

  function links(part) {
    var q = part ? '&part=' + part.id : '';
    document.getElementById('res-links').innerHTML =
      '<a class="btn" href="quiz.html?r=' + slug + q + '">Socratic quiz</a>' +
      '<a class="btn btn-ghost" href="exercises.html?r=' + slug + q + '">More practice</a>' +
      '<a class="btn btn-quiet" href="solutions.html?r=' + slug + q + '">Worked solutions</a>';
  }

  function practice(items, part) {
    if (!items.length) return;
    body.appendChild(document.createElement('hr'));
    var h = document.createElement('h2');
    h.textContent = 'Practice Questions';
    body.appendChild(h);
    add('A few questions to check that the ideas above have landed. Have a go before opening the ' +
        'solution — the point is not the answer, it is noticing which step you hesitated on.');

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
      d.innerHTML = '<summary>Show the worked solution</summary>';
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
    add('### Where to go next\n\n' +
        'If those felt comfortable, go to **[more practice](exercises.html?r=' + slug + q + ')** — ' +
        'the full set for ' + scope + ', with harder questions and a ' +
        '[separate solutions sheet](solutions.html?r=' + slug + q + ').\n\n' +
        'If any of them felt shaky, try the **[Socratic quiz](quiz.html?r=' + slug + q + ')** instead. ' +
        'It asks one question at a time and responds to the particular mistake you made, which is ' +
        'more useful than reading a solution when you already know the answer.\n\n' +
        'And if something here does not click, that is worth saying out loud rather than working ' +
        'around — ask in class or in office hours.');
  }
})();
