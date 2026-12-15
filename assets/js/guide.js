/* Renders content/<slug>/guide.md, then appends the short practice set
   (the items flagged inGuide) with solutions that reveal on click. */
(function () {
  'use strict';
  var T = window.Toolkit;
  var slug = T.param('r', 'fractions');
  var body = document.getElementById('guide-body');
  var bank;

  T.loadJSON('content/' + slug + '/items.json').then(function (b) {
    bank = b;
    document.title = bank.title + ' — The Economist’s Toolkit';
    document.getElementById('res-links').innerHTML =
      '<a class="btn" href="quiz.html?r=' + slug + '">Socratic quiz</a>' +
      '<a class="btn btn-ghost" href="exercises.html?r=' + slug + '">More practice</a>' +
      '<a class="btn btn-quiet" href="solutions.html?r=' + slug + '">Worked solutions</a>';
    return T.loadText('content/' + slug + '/guide.md');
  }).then(function (md) {
    T.renderMarkdown(body, md);
    appendPractice();
  }).catch(function (e) { T.fail(body, e); });

  function appendPractice() {
    var items = bank.items.filter(function (i) { return i.inGuide; });
    if (!items.length) return;

    var hr = document.createElement('hr');
    body.appendChild(hr);

    var h = document.createElement('h2');
    h.textContent = 'Practice Questions';
    body.appendChild(h);

    var intro = document.createElement('div');
    body.appendChild(intro);
    T.renderMarkdown(intro,
      'A few questions to check that the ideas above have landed. Have a go before opening the ' +
      'solution — the point is not the answer, it is noticing which step you hesitated on.');

    items.forEach(function (it, n) {
      var card = document.createElement('div');
      card.className = 'qblock';
      card.id = 'guide-' + it.id;

      var head = document.createElement('div');
      head.innerHTML = '<span class="qnum">Question ' + (n + 1) + '</span>' +
                       '<span class="lvl lvl-' + it.level + '">' + it.level + '</span>';
      card.appendChild(head);

      var q = document.createElement('div');
      card.appendChild(q);
      T.renderMarkdown(q, it.prompt);

      var d = document.createElement('details');
      d.className = 'soln';
      d.innerHTML = '<summary>Show the worked solution</summary>';
      var db = document.createElement('div');
      db.className = 'soln-body';
      d.appendChild(db);
      d.addEventListener('toggle', function once() {
        if (!d.open || db.dataset.filled) return;
        T.renderMarkdown(db, it.solution);
        db.dataset.filled = '1';
      });
      card.appendChild(d);
      body.appendChild(card);
    });

    var end = document.createElement('div');
    body.appendChild(end);
    T.renderMarkdown(end,
      '### Where to go next\n\n' +
      'If those felt comfortable, go straight to **[more practice](exercises.html?r=' + slug + ')** — ' +
      'the full set, with harder questions and a [separate solutions sheet](solutions.html?r=' + slug + ').\n\n' +
      'If any of them felt shaky, try the **[Socratic quiz](quiz.html?r=' + slug + ')** instead. It asks ' +
      'one question at a time and responds to the particular mistake you made, which is more useful ' +
      'than reading a solution you have already seen the answer to.\n\n' +
      'And if something here does not click, that is worth saying out loud rather than working ' +
      'around — ask in class or in office hours.');
  }
})();
