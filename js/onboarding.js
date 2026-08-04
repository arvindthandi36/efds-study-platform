/* ============================================================
   onboarding.js — diagnostic onboarding.
   Step 1: self-assessment of each major prerequisite (6 levels).
   Step 2: optional short diagnostic test with mistake-pattern
           tagging. A single wrong answer never overrides your
           self-assessment on its own — results are shown as
           SUGGESTIONS you choose to apply.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};
  var esc = function (s) { return EFDS.esc(s); };

  /* Major prerequisites assessed at onboarding (a subset of the
     full plan — the rest can be set in the plan editor). */
  var MAJOR = ['algebra', 'functions-graphs', 'limits', 'differentiation', 'chain-rule',
    'optimisation', 'definite-integration', 'substitution', 'integration-by-parts',
    'multivariable-calculus', 'partial-derivatives', 'linear-algebra',
    'probability', 'statistics', 'python', 'data-analysis'];

  /* Short diagnostic — every question tagged with topic + patterns.
     All answers verified by hand. */
  var DIAG = {
    id: 'onboarding-diagnostic', title: 'Short diagnostic (12 questions, ~20 min)',
    questions: [
      { topic: 'algebra', type: 'mc',
        q: 'Solve \\(2x - 3(1 - x) = 12\\).',
        choices: ['\\(x = 3\\)', '\\(x = 1.8\\)', '\\(x = -3\\)', '\\(x = 9/5\\) after dropping the bracket'],
        answer: 0, patterns: [null, 'algebra-slip', 'sign-error', 'algebra-slip'],
        explain: 'Expand carefully: \\(2x - 3 + 3x = 12\\) so \\(5x = 15\\), giving \\(x = 3\\). The distributed minus sign is the usual trap.' },
      { topic: 'algebra', type: 'mc',
        q: 'For which values of \\(x\\) is \\(-2x > 6\\)?',
        choices: ['\\(x < -3\\)', '\\(x > -3\\)', '\\(x > 3\\)', '\\(x < 3\\)'],
        answer: 0, patterns: [null, 'inequality-direction', 'inequality-direction', 'sign-error'],
        explain: 'Dividing both sides by \\(-2\\) flips the inequality: \\(x < -3\\).' },
      { topic: 'functions-graphs', type: 'mc',
        q: 'If \\(f(x) = e^{x}\\) and \\(g(x) = \\ln x\\), what is \\(f(g(5))\\)?',
        choices: ['5', '\\(e^{5}\\)', '\\(\\ln 5\\)', '1'],
        answer: 0, patterns: [null, 'notation-misread', 'notation-misread', null],
        explain: '\\(e^{\\ln 5} = 5\\): the exponential and natural logarithm are inverse functions.' },
      { topic: 'limits', type: 'mc',
        q: 'Evaluate \\(\\lim_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}\\).',
        choices: ['4', '0', 'Does not exist', '2'],
        answer: 0, patterns: [null, 'algebra-slip', 'conditions-ignored', 'algebra-slip'],
        explain: 'Factor: \\(\\frac{(x-2)(x+2)}{x-2} = x + 2 \\to 4\\). The removable hole does not stop the limit existing.' },
      { topic: 'differentiation', type: 'mc',
        q: 'Differentiate \\(y = x^2 e^{x}\\).',
        choices: ['\\(2x e^{x} + x^2 e^{x}\\)', '\\(2x e^{x}\\)', '\\(x^2 e^{x}\\)', '\\(2x + e^{x}\\)'],
        answer: 0, patterns: [null, 'missing-chain-factor', null, 'notation-misread'],
        explain: 'Product rule: \\((uv)\' = u\'v + uv\' = 2x e^x + x^2 e^x\\).' },
      { topic: 'chain-rule', type: 'mc',
        q: 'Differentiate \\(y = \\sin(3x^2)\\).',
        choices: ['\\(6x \\cos(3x^2)\\)', '\\(\\cos(3x^2)\\)', '\\(6x \\sin(3x^2)\\)', '\\(3x^2 \\cos(3x^2)\\)'],
        answer: 0, patterns: [null, 'missing-chain-factor', 'deriv-integral-confusion', 'missing-chain-factor'],
        explain: 'Outer derivative \\(\\cos(3x^2)\\) times inner derivative \\(6x\\).' },
      { topic: 'optimisation', type: 'numeric',
        q: 'A firm’s profit is \\(\\pi(q) = 120q - 2q^2\\). At what output \\(q\\) is profit maximised?',
        answer: 30, tolerance: 0.01, pattern: 'algebra-slip',
        explain: '\\(\\pi\'(q) = 120 - 4q = 0\\) gives \\(q = 30\\); \\(\\pi\'\'(q) = -4 < 0\\) confirms a maximum.' },
      { topic: 'definite-integration', type: 'numeric',
        q: 'Evaluate \\(\\int_0^3 (2x + 1)\\,dx\\).',
        answer: 12, tolerance: 0.01, pattern: 'wrong-limits',
        explain: 'Antiderivative \\(x^2 + x\\); at 3: \\(9 + 3 = 12\\); at 0: 0. Answer 12.' },
      { topic: 'substitution', type: 'numeric',
        q: 'Evaluate \\(\\int_0^1 2x\\,e^{x^2}\\,dx\\). (Give 4 decimal places; \\(e \\approx 2.71828\\).)',
        answer: 1.7183, tolerance: 0.001, pattern: 'wrong-limits',
        explain: 'Substitute \\(u = x^2\\), \\(du = 2x\\,dx\\); limits become 0 to 1: \\(\\int_0^1 e^u du = e - 1 \\approx 1.7183\\).' },
      { topic: 'probability', type: 'mc',
        q: 'Two fair coins are tossed. Given that at least one shows heads, what is the probability both show heads?',
        choices: ['1/3', '1/2', '1/4', '2/3'],
        answer: 0, patterns: [null, 'probability-misinterpretation', 'probability-misinterpretation', 'probability-misinterpretation'],
        explain: 'Conditioning on {HH, HT, TH} (equally likely), only HH is favourable: 1/3.' },
      { topic: 'linear-algebra', type: 'numeric',
        q: 'For \\(A = \\begin{pmatrix} 2 & 1 \\\\ 3 & 4 \\end{pmatrix}\\), what is \\(\\det A\\)?',
        answer: 5, tolerance: 0.001, pattern: 'sign-error',
        explain: '\\(\\det A = (2)(4) - (1)(3) = 8 - 3 = 5\\).' },
      { topic: 'python', type: 'mc',
        q: 'What does this Python print?<pre><code>xs = [1, 2, 3, 4]\nprint(sum(x**2 for x in xs if x % 2 == 0))</code></pre>',
        choices: ['20', '30', '4', '16'],
        answer: 0, patterns: [null, 'code-syntax', 'code-syntax', 'code-syntax'],
        explain: 'Even elements are 2 and 4; \\(2^2 + 4^2 = 4 + 16 = 20\\).' }
    ]
  };

  function render() {
    var root = document.getElementById('onboarding-root');
    if (!root) return;
    var plan = EFDS.plan.get();

    var html = '<h2>Step 1 — how do you currently rate each prerequisite?</h2>' +
      '<p class="muted prose">Be honest rather than optimistic — recommendations only work if the picture is true. “Currently studying” is a perfectly good answer; it is what the companion is designed around.</p>' +
      '<div class="card">';
    MAJOR.forEach(function (tid) {
      var t = plan.topics.filter(function (x) { return x.id === tid; })[0];
      if (!t) return;
      html += '<div class="ob-topic"><div class="obn">' + esc(t.name) + '</div>' +
        '<select data-ob="' + tid + '" aria-label="Self-assessment for ' + esc(t.name) + '">' +
        '<option value=""' + (t.status == null ? ' selected' : '') + '>—</option>' +
        EFDS.STATUS_LABELS.map(function (s, i) {
          return '<option value="' + i + '"' + (t.status === i ? ' selected' : '') + '>' + esc(s) + '</option>';
        }).join('') + '</select></div>';
    });
    html += '<div style="margin-top:14px"><button class="btn" id="ob-save">Save self-assessment</button> <span class="small muted" id="ob-saved"></span></div></div>';

    html += '<h2>Step 2 — optional short diagnostic</h2>' +
      '<p class="muted prose">Twelve questions across algebra, calculus, probability, linear algebra and Python. A single wrong answer never marks a topic as unknown — afterwards you will see <em>suggestions</em> which you can apply selectively. Wrong answers also seed your mistake-pattern log, which powers targeted revision.</p>' +
      '<div id="ob-quiz"></div><div id="ob-suggest"></div>';

    root.innerHTML = html;

    document.getElementById('ob-save').addEventListener('click', function () {
      var plan = EFDS.plan.get();
      root.querySelectorAll('[data-ob]').forEach(function (sel) {
        var t = plan.topics.filter(function (x) { return x.id === sel.dataset.ob; })[0];
        if (t) t.status = sel.value === '' ? null : parseInt(sel.value, 10);
      });
      EFDS.plan.save(plan);
      EFDS.store.set('onboarded', true);
      document.getElementById('ob-saved').textContent = 'Saved ✓ — recommendations across the site now use these levels.';
    });

    var quizEl = EFDS.quiz.inject(document.getElementById('ob-quiz'), DIAG, { subject: 'mathematics' });

    /* After submission, offer per-topic suggestions (never automatic). */
    var observer = new MutationObserver(function () {
      var result = quizEl.querySelector('.quiz-result');
      if (!result || document.getElementById('ob-apply')) return;
      var byTopic = {};
      DIAG.questions.forEach(function (q, i) {
        var qq = quizEl.querySelector('.qq[data-i="' + i + '"]');
        if (!qq) return;
        var ok = !!qq.querySelector('.feedback.ok');
        byTopic[q.topic] = byTopic[q.topic] || { right: 0, total: 0 };
        byTopic[q.topic].total++;
        if (ok) byTopic[q.topic].right++;
      });
      var sug = document.getElementById('ob-suggest');
      var rows = Object.keys(byTopic).map(function (tid) {
        var t = EFDS.plan.topic(tid);
        var r = byTopic[tid];
        var current = t && t.status != null ? EFDS.STATUS_LABELS[t.status] : 'Not assessed';
        var suggestion = null;
        if (r.right === r.total && (EFDS.plan.level(tid) < 3)) suggestion = 3;
        if (r.right === 0 && r.total >= 1 && EFDS.plan.level(tid) >= 4) suggestion = 2;
        return { tid: tid, name: t ? t.name : tid, right: r.right, total: r.total, current: current, suggestion: suggestion };
      });
      sug.innerHTML = '<div class="card" style="margin-top:16px"><h3>Suggestions from the diagnostic</h3>' +
        '<p class="small muted">Self-assessment and test evidence are combined conservatively — apply only what rings true. Nothing changes unless you tick it.</p>' +
        '<div class="table-wrap"><table><thead><tr><th>Topic</th><th>Diagnostic</th><th>Your rating</th><th>Suggestion</th><th>Apply</th></tr></thead><tbody>' +
        rows.map(function (r) {
          return '<tr><td>' + esc(r.name) + '</td><td>' + r.right + '/' + r.total + '</td><td>' + esc(r.current) + '</td>' +
            '<td>' + (r.suggestion != null ? esc(EFDS.STATUS_LABELS[r.suggestion]) : '<span class="muted">keep as is</span>') + '</td>' +
            '<td>' + (r.suggestion != null ? '<input type="checkbox" data-sug="' + r.tid + '" data-level="' + r.suggestion + '" aria-label="Apply suggestion for ' + esc(r.name) + '">' : '') + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
        '<button class="btn" id="ob-apply">Apply ticked suggestions</button></div>';
      document.getElementById('ob-apply').addEventListener('click', function () {
        var plan = EFDS.plan.get();
        sug.querySelectorAll('[data-sug]:checked').forEach(function (cb) {
          var t = plan.topics.filter(function (x) { return x.id === cb.dataset.sug; })[0];
          if (t) t.status = parseInt(cb.dataset.level, 10);
        });
        EFDS.plan.save(plan);
        EFDS.store.set('onboarded', true);
        sug.innerHTML += '<p class="info-banner">Applied. Your <a href="' + EFDS.href('dashboard.html') + '">dashboard</a> and <a href="' + EFDS.href('weekly.html') + '">weekly view</a> now reflect it.</p>';
      });
    });
    observer.observe(quizEl, { childList: true, subtree: true });
  }

  document.addEventListener('DOMContentLoaded', render);
})();
