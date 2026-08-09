/* ============================================================
   tests.js — in-browser self-tests for the engine, storage,
   validation and data integrity. Open tests.html and press
   “Run all tests”. Tests snapshot localStorage first and
   restore it afterwards, so running them never damages your
   real progress.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};
  var results = [];

  function t(name, fn) {
    try {
      fn();
      results.push({ name: name, ok: true });
    } catch (e) {
      results.push({ name: name, ok: false, err: String(e.message || e) });
    }
  }
  function eq(a, b, msg) {
    if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error((msg || 'not equal') + ': ' + JSON.stringify(a) + ' ≠ ' + JSON.stringify(b));
  }
  function ok(v, msg) { if (!v) throw new Error(msg || 'expected truthy'); }

  function snapshot() {
    var snap = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k.indexOf('efds:v1:') === 0) snap[k] = localStorage.getItem(k);
    }
    return snap;
  }
  function restore(snap) {
    Object.keys(localStorage).filter(function (k) { return k.indexOf('efds:v1:') === 0; })
      .forEach(function (k) { localStorage.removeItem(k); });
    Object.keys(snap).forEach(function (k) { localStorage.setItem(k, snap[k]); });
  }

  function setLevel(topicId, level) {
    var plan = EFDS.plan.get();
    var t0 = plan.topics.filter(function (x) { return x.id === topicId; })[0];
    if (t0) t0.status = level;
    EFDS.plan.save(plan);
  }

  function runAll() {
    results = [];
    var snap = snapshot();
    try {
      /* ---- storage ---- */
      t('storage: set/get round-trip', function () {
        EFDS.store.set('___t', { a: [1, 2], b: 'x' });
        eq(EFDS.store.get('___t', null), { a: [1, 2], b: 'x' });
        EFDS.store.remove('___t');
        eq(EFDS.store.get('___t', 'gone'), 'gone');
      });

      /* ---- data validation on shipped data ---- */
      t('data: shipped data validates with zero problems', function () {
        var problems = EFDS.validateData();
        if (problems.length) throw new Error(problems.length + ' problems, first: ' + problems[0]);
      });
      t('data: duplicate ids are detected', function () {
        var mods = EFDS.modulesAll();
        ok(mods.length > 10, 'expected modules loaded');
        var ids = {};
        mods.forEach(function (m) { ok(!ids[m.id], 'duplicate module id ' + m.id); ids[m.id] = 1; });
      });
      t('data: every module URL is under content/', function () {
        EFDS.modulesAll().forEach(function (m) {
          ok(/^content\//.test(m.url), m.id + ' has unexpected url ' + m.url);
        });
      });

      /* ---- plan editing ---- */
      t('plan: add, reorder, remove topic', function () {
        var plan = EFDS.plan.get();
        var n = plan.topics.length;
        plan.topics.push({ id: '___tmp', name: 'Tmp', subject: 'other', order: 9999, prereqs: [], status: null, confidence: null, dateStarted: null, dateCompleted: null, scores: [], notes: '', mistakes: [], revisionPriority: 'none', relatedEfds: [], relatedProjects: [], relatedInterview: [], readyForApplication: false });
        EFDS.plan.save(plan);
        eq(EFDS.plan.get().topics.length, n + 1, 'add failed');
        var p2 = EFDS.plan.get();
        p2.topics.filter(function (x) { return x.id === '___tmp'; })[0].order = 1;
        EFDS.plan.save(p2);
        var sorted = EFDS.plan.get().topics.slice().sort(function (a, b) { return a.order - b.order; });
        eq(sorted[0].id, '___tmp', 'reorder failed');
        var p3 = EFDS.plan.get();
        p3.topics = p3.topics.filter(function (x) { return x.id !== '___tmp'; });
        EFDS.plan.save(p3);
        eq(EFDS.plan.get().topics.length, n, 'remove failed');
      });

      /* ---- prerequisite resolution ---- */
      t('engine: evalReqs met / nearly / locked', function () {
        setLevel('substitution', 4);
        setLevel('chain-rule', 4);
        var ev = EFDS.engine.evalReqs([{ topic: 'substitution', level: 3 }]);
        ok(ev.met, 'should be met');
        setLevel('substitution', 2);
        ev = EFDS.engine.evalReqs([{ topic: 'substitution', level: 3 }]);
        ok(!ev.met && ev.nearly, 'one level short should be nearly');
        setLevel('substitution', 0);
        ev = EFDS.engine.evalReqs([{ topic: 'substitution', level: 3 }]);
        ok(!ev.met && !ev.nearly, 'three levels short should be locked');
        setLevel('substitution', 1);
        ev = EFDS.engine.evalReqs([{ topic: 'substitution', level: 3 }]);
        ok(ev.nearly, 'currently-studying should count as nearly');
      });
      t('engine: unassessed topics count as level 0 (locked, never unlocked)', function () {
        var plan = EFDS.plan.get();
        plan.topics.forEach(function (x) { x.status = null; });
        EFDS.plan.save(plan);
        var ev = EFDS.engine.evalReqs([{ topic: 'probability', level: 3 }, { topic: 'python', level: 3 }]);
        ok(!ev.met && !ev.nearly, 'two unassessed prereqs must lock');
      });

      /* ---- lesson unlocking + recommendations ---- */
      t('engine: recommendations respect paused mode', function () {
        EFDS.settings.set({ paused: true });
        var r = EFDS.engine.recommendations();
        ok(r.paused === true && !r.reinforce && !r.apply, 'paused must suppress recommendations');
        EFDS.settings.set({ paused: false });
      });
      t('engine: revision-only mode suppresses new lessons', function () {
        EFDS.settings.set({ revisionOnly: true });
        var r = EFDS.engine.recommendations();
        ok(r.revisionOnly === true && !r.reinforce, 'revisionOnly must suppress');
        EFDS.settings.set({ revisionOnly: false });
      });
      t('engine: weekly plan workload arithmetic', function () {
        EFDS.settings.set({ maxCompanionMinutesPerDay: 45, studyDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], mainPlanMinutesPerWeek: 420 });
        var w = EFDS.engine.weeklyPlan();
        eq(w.totalMinutes, w.companionMinutes + 420, 'total = companion + main');
        ok(w.companionMinutes >= 0, 'non-negative');
      });

      /* ---- mistakes & revision ---- */
      t('mistakes: logging and pattern counting', function () {
        EFDS.store.set('mistakes', []);
        EFDS.mistakes.log({ pattern: 'sign-error', source: 'test' });
        EFDS.mistakes.log({ pattern: 'sign-error', source: 'test' });
        eq(EFDS.mistakes.countsByPattern()['sign-error'], 2);
      });
      t('engine: revision queue picks up repeated patterns', function () {
        var q = EFDS.engine.revisionQueue();
        ok(q.some(function (r) { return r.kind === 'pattern' && r.pattern.id === 'sign-error'; }),
          'sign-error (logged twice) should be queued');
      });

      /* ---- quiz scoring ---- */
      t('quiz: classification bands', function () {
        eq(EFDS.classify(70).label, 'First-class level');
        eq(EFDS.classify(69).label, 'Upper-second level');
        eq(EFDS.classify(60).label, 'Upper-second level');
        eq(EFDS.classify(59).label, 'Lower-second level');
        eq(EFDS.classify(50).label, 'Lower-second level');
        eq(EFDS.classify(49).label, 'Third-class level');
        eq(EFDS.classify(39).label, 'Further study recommended');
      });
      /* helper: build a live quiz in a detached host */
      function mountQuiz(cfg) {
        var host = document.createElement('div');
        host.style.display = 'none';
        document.body.appendChild(host);
        var div = document.createElement('div');
        div.className = 'quiz';
        div.dataset.module = '___testmod';
        var s = document.createElement('script');
        s.type = 'application/json';
        s.textContent = JSON.stringify(cfg);
        div.appendChild(s);
        host.appendChild(div);
        EFDS.quiz.init(host);
        return { host: host, div: div, form: div.querySelector('form') };
      }

      t('quiz: marks-based scoring end-to-end (numeric auto + self-mark)', function () {
        var m = mountQuiz({
          id: '___testquiz', title: 'T',
          questions: [
            { type: 'numeric', q: 'B?', answer: 2.5, tolerance: 0.01, marks: 2 },
            { type: 'numeric', q: 'C?', answer: 10, tolerance: 0.01, marks: 2 },
            { type: 'short', q: 'Explain?', marks: 2, model: 'because' }
          ]
        });
        m.form.elements['q0'].value = '2.5';
        m.div.querySelector('.pq[data-i="0"] [data-act="check"]').click();   // 2/2
        m.form.elements['q1'].value = '99';
        m.div.querySelector('.pq[data-i="1"] [data-act="check"]').click();   // 0/2
        m.form.elements['q2'].value = 'my answer';
        m.div.querySelector('.pq[data-i="2"] [data-act="sol"]').click();     // reveal → self-mark
        m.div.querySelector('.pq[data-i="2"] .mark-btn[data-mark="1"]').click(); // 1/2
        m.form.dispatchEvent(new Event('submit', { cancelable: true }));
        var saved = EFDS.progress.quizzes()['___testquiz'];
        ok(saved, 'result saved');
        eq(saved.earned, 3, 'expected 3 marks earned');
        eq(saved.available, 6, 'expected 6 marks available');
        eq(saved.last, 50, 'expected 50%');
        eq(saved.selfMarked, 1, 'one self-marked question');
        m.host.remove();
      });

      t('quiz: no answer, option or solution is visible before an attempt', function () {
        var m = mountQuiz({
          id: '___testquiz2', title: 'T',
          questions: [
            { type: 'numeric', q: 'B?', answer: 42, marks: 1, solution: 'SECRETSOLUTION' },
            { type: 'mc', q: 'C?', choices: ['SECRETCHOICE', 'other'], answer: 0, explain: 'SECRETEXPL' }
          ]
        });
        var txt = m.div.textContent;
        ok(txt.indexOf('SECRETSOLUTION') === -1, 'solution hidden before reveal');
        ok(txt.indexOf('SECRETCHOICE') === -1, 'legacy options hidden before reveal');
        ok(txt.indexOf('SECRETEXPL') === -1, 'explanation hidden before reveal');
        ok(txt.indexOf('42') === -1, 'numeric answer not printed before reveal');
        ok(!m.div.querySelector('input[type="radio"]'), 'no radio options rendered anywhere');
        /* after an explicit reveal the legacy options appear, marked */
        m.div.querySelector('.pq[data-i="1"] [data-act="sol"]').click();
        ok(m.div.textContent.indexOf('SECRETCHOICE') !== -1, 'options shown after reveal');
        m.host.remove();
      });

      t('quiz: numeric input normalisation and the close-rounding band', function () {
        eq(EFDS.parseAnswer('1,234.5'), 1234.5, 'thousands separator');
        eq(EFDS.parseAnswer('12.5%'), 12.5, 'percent sign');
        eq(EFDS.parseAnswer('£1,000'), 1000, 'currency symbol');
        eq(EFDS.parseAnswer('−12.5'), -12.5, 'unicode minus');
        eq(EFDS.parseAnswer(' 3 '), 3, 'surrounding space');
        ok(isNaN(EFDS.parseAnswer('')), 'empty is not a number');
        var q = { answer: 10.7648, tolerance: 0.001 };
        eq(EFDS.gradeNumeric(q, '10.7648').state, 'correct', 'exact within tolerance');
        eq(EFDS.gradeNumeric(q, '10.76').state, 'close', 'rounding path flagged as close, not wrong');
        eq(EFDS.gradeNumeric(q, '9').state, 'wrong', 'genuinely wrong stays wrong');
        var qa = { answer: 5, tolerance: 0.01, accept: [4.99] };
        eq(EFDS.gradeNumeric(qa, '4.99').state, 'correct', 'accept list honoured');
      });

      t('quiz: progress records attempted/self-marked and preserves legacy pct', function () {
        var m = mountQuiz({
          id: '___testquiz3', title: 'T',
          questions: [{ type: 'numeric', q: 'B?', answer: 1, tolerance: 0.01, marks: 1 }]
        });
        m.form.elements['q0'].value = '1';
        m.div.querySelector('.pq[data-i="0"] [data-act="check"]').click();
        m.form.dispatchEvent(new Event('submit', { cancelable: true }));
        var saved = EFDS.progress.quizzes()['___testquiz3'];
        eq(saved.last, 100, 'pct still written for backward compatibility');
        eq(saved.attempted, 1, 'attempted recorded');
        ok(saved.best === 100, 'best maintained');
        ok(typeof saved.attempts === 'number', 'attempts counter preserved');
        m.host.remove();
      });
      t('quiz: malformed JSON shows a warning, not a crash', function () {
        var host = document.createElement('div');
        host.style.display = 'none';
        document.body.appendChild(host);
        host.innerHTML = '<div class="quiz"><script type="application/json">{not json]</' + 'script></div>';
        EFDS.quiz.init(host);
        ok(host.querySelector('.warn-banner'), 'warning expected');
        host.remove();
      });

      /* ---- progress persistence + export/import ---- */
      t('progress: topic completion persists and module % computes', function () {
        var mod = EFDS.modulesAll()[0];
        var tid = mod.id + '/' + mod.topics[0].slug;
        EFDS.progress.setTopicDone(tid, true);
        ok(EFDS.progress.isTopicDone(tid));
        var mc = EFDS.progress.moduleCompletion(mod.id);
        eq(mc.done, 1);
        EFDS.progress.setTopicDone(tid, false);
        eq(EFDS.progress.moduleCompletion(mod.id).done, 0);
      });
      t('export/import: round-trip preserves data', function () {
        EFDS.store.set('___round', 42);
        var dump = EFDS.exportAll();
        EFDS.store.set('___round', 0);
        EFDS.importAll(dump);
        eq(EFDS.store.get('___round', null), 42);
        EFDS.store.remove('___round');
      });
      t('import: malformed file throws a clean error', function () {
        var threw = false;
        try { EFDS.importAll('{"nope": true}'); } catch (e) { threw = true; }
        ok(threw, 'should reject non-export JSON');
      });

      /* ---- internal link integrity (data-level) ---- */
      t('links: mapping/project/interview cross-references resolve', function () {
        var projIds = {}, cardIds = {};
        (EFDS.projects || []).forEach(function (p) { projIds[p.id] = 1; });
        (EFDS.interviewCards || []).forEach(function (c) { cardIds[c.id] = 1; });
        (EFDS.mappings || []).forEach(function (m) {
          (m.applications || []).forEach(function (a) {
            if (a.project && (EFDS.projects || []).length) ok(projIds[a.project], 'mapping → unknown project ' + a.project);
            if (a.interviewCard && (EFDS.interviewCards || []).length) ok(cardIds[a.interviewCard], 'mapping → unknown card ' + a.interviewCard);
          });
        });
      });
    } finally {
      restore(snap);
      EFDS.plan.invalidate(); // drop cache so the restored plan is re-read
    }
    paint();
  }

  function paint() {
    var root = document.getElementById('tests-root');
    var passed = results.filter(function (r) { return r.ok; }).length;
    root.innerHTML = '<p><strong>' + passed + ' / ' + results.length + ' passed.</strong></p>' +
      '<div class="table-wrap"><table><thead><tr><th></th><th>Test</th><th>Detail</th></tr></thead><tbody>' +
      results.map(function (r) {
        return '<tr><td>' + (r.ok ? '✅' : '❌') + '</td><td>' + EFDS.esc(r.name) + '</td><td class="small muted">' + EFDS.esc(r.err || '') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('run-tests');
    if (btn) btn.addEventListener('click', runAll);
  });
})();
