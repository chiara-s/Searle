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

  T.loadJSON('content/' + slug + '/items.json').then(function (bank) {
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
      bank = { title: bank.title, parts: bank.parts,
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
  }).catch(function (e) { T.fail(body, e); });
})();
