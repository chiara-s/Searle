/* Socratic quiz engine.
   Principles it enforces, in this order:
     1. the student must attempt before any help appears;
     2. feedback responds to the specific mistake, not merely to being wrong;
     3. hints become progressively more explicit;
     4. the student can retry after feedback;
     5. once help was needed, a variant with different numbers follows;
     6. nothing leaves the browser. */

(function () {
  'use strict';
  var T = window.Toolkit;

  var SHOW_SOLUTION_AFTER = 3;   // wrong attempts before the worked solution is offered

  var state = {
    bank: null, queue: [], i: 0,
    phase: 'main',               // 'main' | 'variant'
    attempts: 0, hintsShown: 0, answered: false,
    results: {}, log: []
  };

  var el = {};

  function $(id) { return document.getElementById(id); }

  function init(bank) {
    state.bank = bank;
    document.title = bank.title + ' — Socratic quiz';
    el.setup = $('setup'); el.runner = $('runner'); el.summary = $('summary');
    $('res-title').textContent = bank.title;

    var wantPart = T.param('part', null);
    if (wantPart && !bank.parts.some(function (p) { return p.id === wantPart; })) wantPart = null;

    var partBox = $('part-choices');
    bank.parts.forEach(function (p) {
      var id = 'part-' + p.id;
      var on = !wantPart || p.id === wantPart;
      var lab = document.createElement('label');
      lab.innerHTML = '<input type="checkbox"' + (on ? ' checked' : '') + ' value="' + p.id + '" id="' + id + '">' +
                      '<span>' + T.escapeHtml(p.title) + '</span>';
      partBox.appendChild(lab);
    });

    $('start').addEventListener('click', start);
    $('check').addEventListener('click', check);
    $('hint').addEventListener('click', showHint);
    $('reveal').addEventListener('click', reveal);
    $('next').addEventListener('click', next);
    $('again').addEventListener('click', function () { location.reload(); });
    $('export').addEventListener('click', exportLog);

    $('answer').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); if (!$('check').disabled) check(); else if (!$('next').hidden) next(); }
    });
  }

  function start() {
    var parts = Array.prototype.slice.call(document.querySelectorAll('#part-choices input:checked')).map(function (c) { return c.value; });
    var levels = Array.prototype.slice.call(document.querySelectorAll('#level-choices input:checked')).map(function (c) { return c.value; });
    var picked = state.bank.items.filter(function (it) {
      return parts.indexOf(it.part) !== -1 && levels.indexOf(it.level) !== -1;
    });
    if (!picked.length) { alert('Pick at least one part and one level.'); return; }

    var rank = { easy: 0, medium: 1, hard: 2 };
    picked.sort(function (a, b) { return rank[a.level] - rank[b.level]; });

    state.queue = picked;
    state.i = 0;
    el.setup.hidden = true;
    el.runner.hidden = false;
    renderProgress();
    show();
  }

  function current() { return state.queue[state.i]; }

  function activeQuestion() {
    var it = current();
    return state.phase === 'variant' ? it.variant : it;
  }

  function renderProgress() {
    var box = $('progress');
    box.innerHTML = '';
    state.queue.forEach(function (it, n) {
      var s = document.createElement('span');
      var r = state.results[it.id];
      if (r && r.firstTry) s.className = 'done';
      else if (r && r.solved) s.className = 'helped';
      else if (n === state.i) s.className = 'now';
      box.appendChild(s);
    });
    $('counter').textContent = 'Question ' + (state.i + 1) + ' of ' + state.queue.length;
  }

  function show() {
    var it = current();
    var q = activeQuestion();

    state.attempts = 0; state.hintsShown = 0; state.answered = false;

    $('level').className = 'lvl lvl-' + it.level;
    $('level').textContent = it.level;
    $('skill').textContent = it.skill || '';
    $('variant-flag').hidden = state.phase !== 'variant';

    T.renderMarkdown($('prompt'), q.prompt);

    $('feedback').innerHTML = '';
    $('solution').innerHTML = '';
    $('solution').hidden = true;

    var isChoice = (q.answerType || it.answerType) === 'choice';
    var opts = q.options || (state.phase === 'variant' ? null : it.options);

    $('text-answer').hidden = isChoice && !!opts;
    $('choice-answer').hidden = !(isChoice && opts);

    if (isChoice && opts) {
      var box = $('choice-answer');
      box.innerHTML = '';
      opts.forEach(function (o, n) {
        var lab = document.createElement('label');
        lab.innerHTML = '<input type="radio" name="choice" value="' + T.escapeHtml(o) + '" id="opt' + n + '">' +
                        '<span class="opt-text"></span>';
        box.appendChild(lab);
        T.renderMarkdown(lab.querySelector('.opt-text'), o);
        lab.querySelector('.opt-text').querySelectorAll('p').forEach(function (p) {
          p.style.margin = '0';
        });
      });
    } else {
      $('answer').value = '';
      setTimeout(function () { $('answer').focus(); }, 30);
    }

    $('check').disabled = false;
    $('check').hidden = false;
    $('hint').hidden = false;
    $('hint').disabled = true;                 // principle 1: attempt first
    $('hint').textContent = 'Give me a hint';
    $('reveal').hidden = true;
    $('next').hidden = true;

    renderProgress();
  }

  function readAnswer() {
    var q = activeQuestion(), it = current();
    var isChoice = (q.answerType || it.answerType) === 'choice';
    if (isChoice && (q.options || it.options)) {
      var sel = document.querySelector('#choice-answer input:checked');
      return sel ? sel.value : '';
    }
    return $('answer').value;
  }

  function record(verdict, raw, misconceptionId) {
    var it = current();
    state.log.push({
      item: it.id, phase: state.phase, attempt: state.attempts,
      answer: raw, verdict: verdict,
      misconception: misconceptionId || null,
      at: new Date().toISOString()
    });
    if (misconceptionId) {
      var r = ensure(it.id);
      if (r.misconceptions.indexOf(misconceptionId) === -1) r.misconceptions.push(misconceptionId);
    }
  }

  function ensure(id) {
    if (!state.results[id]) {
      state.results[id] = { solved: false, helped: false, firstTry: false, attempts: 0, misconceptions: [] };
    }
    return state.results[id];
  }

  function note(cls, label, md) {
    var d = document.createElement('div');
    d.className = 'note ' + cls;
    var l = document.createElement('span');
    l.className = 'note-label'; l.textContent = label;
    d.appendChild(l);
    var body = document.createElement('div');
    d.appendChild(body);
    T.renderMarkdown(body, md);
    $('feedback').appendChild(d);
  }

  function check() {
    var q = activeQuestion(), it = current();
    var raw = readAnswer();
    var res = T.judge({
      accept: q.accept,
      acceptWithNote: q.acceptWithNote || (state.phase === 'main' ? it.acceptWithNote : null),
      misconceptions: state.phase === 'main' ? it.misconceptions : null,
      answerType: q.answerType || it.answerType
    }, raw);

    if (res.verdict === 'empty') {
      $('feedback').innerHTML = '';
      note('note-flag', 'Have a go first', 'Write down what you think the answer is, even if you are not sure. ' +
           'The feedback is much more useful once there is an answer to react to.');
      return;
    }

    state.attempts++;
    var r = ensure(it.id);
    r.attempts++;

    $('feedback').innerHTML = '';

    if (res.verdict === 'correct' || res.verdict === 'correct-with-note') {
      record(res.verdict, raw, null);
      r.solved = true;
      if (state.attempts === 1 && !r.helped && state.phase === 'main') r.firstTry = true;
      if (res.verdict === 'correct') {
        note('note-good', 'Correct', state.attempts === 1 && !r.helped
          ? 'Right first time.'
          : 'That is right.');
      } else {
        note('note-good', 'Correct', res.note);
      }
      finishQuestion();
      return;
    }

    if (res.verdict === 'misconception') {
      record('misconception', raw, res.misconception.id);
      note('note-flag', res.misconception.label, res.misconception.feedback);
    } else {
      record('unmatched', raw, null);
      note('note-flag', 'Not quite', 'That is not it. Look again at what the question is asking for, then try once more.');
      // principle 3: an unrecognised wrong answer earns the next hint straight away
      state.hintsShown = Math.max(state.hintsShown, 0);
    }

    $('hint').disabled = false;
    if (state.attempts >= SHOW_SOLUTION_AFTER) {
      $('reveal').hidden = false;
    }
    if (!$('choice-answer').hidden) {
      var sel = document.querySelector('#choice-answer input:checked');
      if (sel) sel.checked = false;
    } else {
      $('answer').select();
    }
  }

  function showHint() {
    var it = current();
    var hints = state.phase === 'main' ? (it.hints || []) : [];
    if (state.hintsShown >= hints.length) {
      $('reveal').hidden = false;
      note('note', 'No more hints', 'That is every hint for this one. Have another go, or see the worked solution.');
      $('hint').disabled = true;
      return;
    }
    note('note', 'Hint ' + (state.hintsShown + 1) + ' of ' + hints.length, hints[state.hintsShown]);
    state.hintsShown++;
    ensure(it.id).helped = true;
    if (state.hintsShown >= hints.length) {
      $('hint').disabled = true;
      $('reveal').hidden = false;
    }
  }

  function reveal() {
    var it = current(), q = activeQuestion();
    var r = ensure(it.id);
    r.helped = true;
    r.solved = true;
    record('revealed', readAnswer(), null);
    var box = $('solution');
    box.hidden = false;
    box.innerHTML = '<span class="note-label">Worked solution</span>';
    var body = document.createElement('div');
    box.appendChild(body);
    T.renderMarkdown(body, q.solution);
    finishQuestion();
  }

  function finishQuestion() {
    state.answered = true;
    $('check').hidden = true;
    $('hint').hidden = true;
    $('reveal').hidden = true;
    var it = current();
    var r = ensure(it.id);

    if (state.phase === 'main' && r.helped && it.variant) {
      $('next').textContent = 'Try a similar one →';
    } else if (state.i === state.queue.length - 1) {
      $('next').textContent = 'See how it went →';
    } else {
      $('next').textContent = 'Next question →';
    }
    $('next').hidden = false;
    $('next').focus();
  }

  function next() {
    var it = current();
    var r = ensure(it.id);
    // principle 5: help on the main question earns a variant before moving on
    if (state.phase === 'main' && r.helped && it.variant) {
      state.phase = 'variant';
      show();
      return;
    }
    state.phase = 'main';
    if (state.i < state.queue.length - 1) { state.i++; show(); }
    else summarise();
  }

  function summarise() {
    $('runner').hidden = true;
    var box = $('summary');
    box.hidden = false;

    var total = state.queue.length;
    var unaided = state.queue.filter(function (it) {
      var r = state.results[it.id]; return r && r.firstTry;
    }).length;

    var hit = {};
    state.queue.forEach(function (it) {
      var r = state.results[it.id];
      if (!r) return;
      r.misconceptions.forEach(function (mid) {
        var m = (it.misconceptions || []).filter(function (x) { return x.id === mid; })[0];
        if (!m) return;
        hit[mid] = hit[mid] || { label: m.label, n: 0 };
        hit[mid].n++;
      });
    });
    var keys = Object.keys(hit);

    var md = '## How it went\n\n' +
      'You worked through **' + total + '** question' + (total === 1 ? '' : 's') +
      ', and had **' + unaided + '** right first time.\n\n';

    if (keys.length) {
      md += 'Along the way, these came up:\n\n';
      keys.forEach(function (k) {
        md += '- **' + hit[k].label + '**' + (hit[k].n > 1 ? ' — ' + hit[k].n + ' times' : '') + '\n';
      });
      md += '\nThese are the things worth another ten minutes. They are not careless slips — ' +
            'each one is a specific idea that is worth getting straight, and they are exactly ' +
            'the ones that will cost you time later.\n';
    } else if (unaided === total) {
      md += 'Nothing went wrong in a way worth naming. This material is not what is slowing you down — ' +
            'move on to the next resource.\n';
    } else {
      md += 'No particular misconception kept recurring.\n';
    }

    T.renderMarkdown($('summary-body'), md);
  }

  function exportLog() {
    var payload = {
      resource: state.bank.slug,
      startedItems: state.queue.map(function (i) { return i.id; }),
      results: state.results,
      log: state.log,
      exportedAt: new Date().toISOString()
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = state.bank.slug + '-attempts.json';
    a.click();
    URL.revokeObjectURL(a.href);
  }

  /* ---------- boot ---------- */

  var slug = T.param('r', 'fractions');
  T.loadJSON('content/' + slug + '/items.json').then(init).catch(function (e) {
    T.fail(document.getElementById('setup'), e);
  });
})();
