/* Renders the exercises page and the solutions page from the same item bank.
   The page sets window.SHOW_SOLUTIONS to choose which. */
(function () {
  'use strict';
  var T = window.Toolkit;
  var slug = T.param('r', 'fractions');
  var wantPart = T.param('part', null);
  var q = '';
  var withSolutions = !!window.SHOW_SOLUTIONS;
  var body = document.getElementById('list');

  var LEVELS = [
    { id: 'easy', title: 'Easy', blurb: 'Apply one technique correctly, and understand why it works.' },
    { id: 'medium', title: 'Medium', blurb: 'Combine techniques, or apply one in a familiar economic context.' },
    { id: 'hard', title: 'Hard', blurb: 'Decide which method to use, work it through, and interpret the result.' }
  ];

  /* The misconception catalogue is shared across nuggets: the same errors recur, and a
     per-nugget copy would drift. A nugget may still add or override entries locally. */
  Promise.all([
    T.loadJSON('content/' + slug + '/items.json'),
    T.loadJSON('content/research.json').catch(function () { return { research: {} }; })
  ]).then(function (both) {
    var bank = both[0];
    bank.research = Object.assign({}, both[1].research || {}, bank.research || {});
    var what = withSolutions ? 'Worked solutions' : 'Practice exercises';
    var meta = wantPart ? (bank.parts || []).filter(function (x) { return x.id === wantPart; })[0] : null;
    if (wantPart && !meta) wantPart = null;
    q = wantPart ? '&part=' + wantPart : '';

    document.title = bank.title + ' — ' + what;
    document.getElementById('res-title').textContent = meta ? meta.title : bank.title;
    document.getElementById('res-what').textContent = meta ? bank.title + ' · ' + what : what;
    document.getElementById('res-links').innerHTML =
      '<a class="btn btn-ghost" href="guide.html?r=' + slug + q + '">Back to the guide</a>' +
      (withSolutions
        ? '<a class="btn btn-quiet" href="exercises.html?r=' + slug + q + '">Questions only</a>'
        : '<a class="btn btn-quiet" href="solutions.html?r=' + slug + q + '">Worked solutions</a>') +
      '<a class="btn" href="quiz.html?r=' + slug + q + '">Socratic quiz</a>' +
      (wantPart ? '<a class="btn btn-quiet" href="' + (withSolutions ? 'solutions' : 'exercises') +
                  '.html?r=' + slug + '">All parts</a>' : '');

    if (wantPart) {
      bank = { title: bank.title, parts: bank.parts, research: bank.research,
               items: bank.items.filter(function (i) { return i.part === wantPart; }) };
    }

    var n = 0;
    LEVELS.forEach(function (lv) {
      var items = bank.items.filter(function (i) { return i.level === lv.id; });
      if (!items.length) return;

      var h = document.createElement('h2');
      h.textContent = lv.title;
      body.appendChild(h);

      var b = document.createElement('p');
      b.className = 'lede'; b.style.fontSize = '.97rem'; b.textContent = lv.blurb;
      body.appendChild(b);

      items.forEach(function (it) {
        n++;
        var card = document.createElement('div');
        card.className = 'qblock';
        card.id = it.id;

        var head = document.createElement('div');
        head.innerHTML = '<span class="qnum">Question ' + n + '</span> ' +
                         '<span class="qskill">' + T.escapeHtml(it.skill || '') + '</span>';
        card.appendChild(head);

        var p = document.createElement('div');
        card.appendChild(p);
        T.renderMarkdown(p, it.prompt);

        if (withSolutions) {
          var sol = document.createElement('div');
          sol.className = 'note';
          sol.innerHTML = '<span class="note-label">Solution</span>';
          var sb = document.createElement('div');
          sol.appendChild(sb);
          T.renderMarkdown(sb, it.solution);
          card.appendChild(sol);

          if (it.misconceptions && it.misconceptions.length) {
          card.appendChild(pitfalls(it, bank));
        }

        if (it.variant) {
            var d = document.createElement('details');
            d.className = 'soln';
            d.innerHTML = '<summary>One more like it</summary>';
            var db = document.createElement('div');
            db.className = 'soln-body';
            d.appendChild(db);
            T.renderMarkdown(db, '**' + it.variant.prompt + '**\n\n' + it.variant.solution);
            card.appendChild(d);
          }
        }
        body.appendChild(card);
      });
    });

    if (!withSolutions) {
      var end = document.createElement('div');
      end.className = 'note';
      end.innerHTML = '<span class="note-label">When you are done</span>';
      var eb = document.createElement('div');
      end.appendChild(eb);
      T.renderMarkdown(eb,
        'Check your work against the [worked solutions](solutions.html?r=' + slug + q + '). ' +
        'Every question is worked in full, including the easy ones, because the method matters ' +
        'more than the answer.\n\nIf you would rather be asked one question at a time, with help ' +
        'that responds to the particular mistake you made, use the ' +
        '[Socratic quiz](quiz.html?r=' + slug + q + ') instead.');
      body.appendChild(end);
    }
    if (withSolutions) references(bank);
  }).catch(function (e) { T.fail(body, e); });

  /* ---------- what usually goes wrong, and whether anyone has studied it ---------- */

  var refSeen = [];      // ordered list of citations actually used on this page

  function refNumber(cite, url) {
    for (var i = 0; i < refSeen.length; i++) if (refSeen[i].cite === cite) return i + 1;
    refSeen.push({ cite: cite, url: url });
    return refSeen.length;
  }

  function pitfalls(it, bank) {
    var research = bank.research || {};
    var d = document.createElement('details');
    d.className = 'soln pitfalls';
    d.innerHTML = '<summary>What usually goes wrong here</summary>';
    var box = document.createElement('div');
    box.className = 'soln-body';

    var list = document.createElement('ul');
    list.className = 'pit-list';

    it.misconceptions.forEach(function (mc) {
      var r = research[mc.research] || {};
      var li = document.createElement('li');

      var head = '<span class="pit-label">' + T.escapeHtml(mc.label) + '</span>';
      if (r.evidence === 'documented' || r.evidence === 'thin') {
        head += '<span class="ev ev-' + r.evidence + '">' +
                (r.evidence === 'documented' ? 'in the literature' : 'reported, little data') +
                '</span>';
      }
      li.innerHTML = head;

      if (r.name && r.evidence !== 'practice') {
        var nm = document.createElement('p');
        nm.className = 'pit-name';
        nm.innerHTML = 'Known as <strong>' + T.escapeHtml(r.name) + '</strong>' +
          (r.sources || []).map(function (sc) {
            return '<sup class="refmark">' + refNumber(sc.cite, sc.url) + '</sup>';
          }).join('') + '.';
        li.appendChild(nm);
      }

      var why = document.createElement('p');
      why.className = 'pit-why';
      li.appendChild(why);
      T.renderMarkdown(why, r.note || mc.feedback);

      list.appendChild(li);
    });

    box.appendChild(list);
    d.appendChild(box);
    return d;
  }

  function references(bank) {
    if (!refSeen.length) return;
    var wrap = document.createElement('section');
    wrap.className = 'prose refs';
    var h = document.createElement('h2');
    h.textContent = 'References';
    wrap.appendChild(h);

    var p0 = document.createElement('p');
    p0.className = 'lede';
    p0.style.fontSize = '.95rem';
    p0.textContent = 'The mistakes flagged above are not all equally well established. ' +
      'These are the sources behind the ones that are.';
    wrap.appendChild(p0);

    var ol = document.createElement('ol');
    ol.className = 'ref-list';
    refSeen.forEach(function (r) {
      var li = document.createElement('li');
      li.innerHTML = r.url
        ? '<a href="' + r.url + '" rel="noopener">' + T.escapeHtml(r.cite) + '</a>'
        : T.escapeHtml(r.cite);
      ol.appendChild(li);
    });
    wrap.appendChild(ol);

    var note = document.createElement('p');
    note.className = 'meta';
    note.style.textTransform = 'none';
    note.style.letterSpacing = '0';
    note.innerHTML = 'Mistakes without a reference are ones we see in marking rather than ' +
      'ones the research literature has named. See ' +
      '<a href="https://github.com/chiara-s/Searle/blob/main/docs/misconceptions.md">the full note</a> ' +
      'on where each of these comes from.';
    wrap.appendChild(note);

    body.appendChild(wrap);
  }
})();
