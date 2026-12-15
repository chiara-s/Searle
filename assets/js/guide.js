/* Renders content/<slug>/guide.md into the page. */
(function () {
  'use strict';
  var T = window.Toolkit;
  var slug = T.param('r', 'fractions');
  var body = document.getElementById('guide-body');

  T.loadJSON('content/' + slug + '/items.json').then(function (bank) {
    document.title = bank.title + ' — The Economist’s Toolkit';
    document.getElementById('res-links').innerHTML =
      '<a class="btn" href="quiz.html?r=' + slug + '">Socratic quiz</a>' +
      '<a class="btn btn-ghost" href="exercises.html?r=' + slug + '">Practice exercises</a>' +
      '<a class="btn btn-quiet" href="solutions.html?r=' + slug + '">Worked solutions</a>';
    return T.loadText('content/' + slug + '/guide.md');
  }).then(function (md) {
    T.renderMarkdown(body, md);
  }).catch(function (e) { T.fail(body, e); });
})();
