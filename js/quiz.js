/* ============================================================
   quiz.js — shared quiz/assessment engine.

   Markup convention (used by static pages AND injected by
   renderers):

   <div class="quiz" data-module="fc-integration" data-subject="mathematics">
     <script type="application/json">{ ...quiz JSON... }</script>
   </div>

   Quiz JSON:
   {
     "id": "fc-integration-quiz-1",          // unique, required
     "title": "Quick check: substitution",
     "mode": "practice" | "exam",            // exam: timer + classification
     "timeLimitMin": 25,                     // exam mode only
     "questions": [
       { "type": "mc", "q": "…(may contain \\( \\) maths)…",
         "choices": ["…","…","…"], "answer": 1,
         "patterns": [null, null, "sign-error"],   // wrong-choice diagnosis, optional
         "explain": "…full reasoning…" },
       { "type": "numeric", "q": "…", "answer": 12.5, "tolerance": 0.01,
         "pattern": "wrong-limits", "explain": "…" }
     ]
   }

   Scores persist via EFDS.progress.saveQuiz. Wrong answers with a
   pattern tag are logged to the mistake log for targeted revision.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};

  function classify(pct) {
    if (pct >= 70) return { label: 'First-class level', cls: 'first' };
    if (pct >= 60) return { label: 'Upper-second level', cls: 'two-one' };
    if (pct >= 50) return { label: 'Lower-second level', cls: 'two-two' };
    if (pct >= 40) return { label: 'Third-class level', cls: 'third' };
    return { label: 'Further study recommended', cls: 'fail' };
  }
  EFDS.classify = classify;

  function fmtTime(s) {
    var m = Math.floor(Math.abs(s) / 60), r = Math.abs(s) % 60;
    return (s < 0 ? '−' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function renderQuiz(container) {
    var script = container.querySelector('script[type="application/json"]');
    if (!script) return;
    var cfg;
    try { cfg = JSON.parse(script.textContent); }
    catch (e) {
      container.innerHTML = '<div class="warn-banner">This quiz could not be loaded (malformed data). Please report it via the notes panel.</div>';
      console.warn('[EFDS] malformed quiz JSON in', container, e);
      return;
    }
    if (!cfg.id || !Array.isArray(cfg.questions) || !cfg.questions.length) return;

    var moduleId = container.dataset.module || cfg.moduleId || null;
    var subject = container.dataset.subject || cfg.subject || null;
    var exam = cfg.mode === 'exam';
    var saved = EFDS.progress.quizzes()[cfg.id];

    var html = '<div class="quiz-head"><h3>' + EFDS.esc(cfg.title || 'Quiz') + '</h3>' +
      '<div class="quiz-meta">' +
      (exam && cfg.timeLimitMin ? '<span>Suggested time: ' + cfg.timeLimitMin + ' min</span><span class="quiz-timer" data-t>–</span>' : '') +
      (saved ? '<span>Best: ' + saved.best + '%</span>' : '') +
      '</div></div><form class="quiz-body">';

    cfg.questions.forEach(function (q, i) {
      html += '<div class="qq" data-i="' + i + '"><div class="qtext"><span class="qnum">Q' + (i + 1) + '.</span>' + q.q + '</div>';
      if (q.type === 'numeric') {
        html += '<label class="choice">Answer: <input type="text" inputmode="decimal" class="numeric-in" name="q' + i + '" aria-label="Numeric answer for question ' + (i + 1) + '"></label>';
      } else {
        (q.choices || []).forEach(function (c, j) {
          html += '<label class="choice"><input type="radio" name="q' + i + '" value="' + j + '"><span>' + c + '</span></label>';
        });
      }
      html += '<div class="feedback-slot"></div></div>';
    });
    html += '<div class="quiz-result-slot"></div>' +
      '<div style="display:flex;gap:10px;margin-top:8px">' +
      '<button type="submit" class="btn">Submit answers</button>' +
      '<button type="button" class="btn secondary" data-retry style="display:none">Try again</button>' +
      (exam && cfg.timeLimitMin ? '<button type="button" class="btn secondary" data-start-timer>Start timer</button>' : '') +
      '</div></form>';

    container.innerHTML = html;
    var form = container.querySelector('form');
    var timerEl = container.querySelector('[data-t]');
    var timerId = null, remaining = (cfg.timeLimitMin || 0) * 60;

    var startBtn = container.querySelector('[data-start-timer]');
    if (startBtn) startBtn.addEventListener('click', function () {
      startBtn.style.display = 'none';
      timerEl.textContent = fmtTime(remaining);
      timerId = setInterval(function () {
        remaining--;
        timerEl.textContent = fmtTime(remaining);
        if (remaining < 0) timerEl.classList.add('over');
      }, 1000);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (timerId) { clearInterval(timerId); timerId = null; }
      var correct = 0;
      cfg.questions.forEach(function (q, i) {
        var qq = container.querySelector('.qq[data-i="' + i + '"]');
        var slot = qq.querySelector('.feedback-slot');
        var ok = false, given = null, pattern = null;
        if (q.type === 'numeric') {
          var raw = (form.elements['q' + i].value || '').trim().replace(',', '.');
          var val = parseFloat(raw);
          given = raw;
          var tol = (q.tolerance == null ? 1e-6 : q.tolerance);
          ok = raw !== '' && isFinite(val) && Math.abs(val - q.answer) <= tol;
          if (!ok) pattern = q.pattern || null;
        } else {
          var sel = form.querySelector('input[name="q' + i + '"]:checked');
          given = sel ? parseInt(sel.value, 10) : null;
          ok = given === q.answer;
          if (!ok && given !== null && q.patterns) pattern = q.patterns[given] || null;
        }
        if (ok) correct++;
        var fb = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' +
          (ok ? '✓ Correct.' : '✗ Not quite.' +
            (q.type === 'numeric' ? ' The answer is <strong>' + q.answer + '</strong>.'
              : (q.answer != null && q.choices ? ' The answer is: <strong>' + q.choices[q.answer] + '</strong>.' : ''))) +
          (q.explain ? '<div class="expl">' + q.explain + '</div>' : '');
        if (!ok && pattern && EFDS.mistakePatterns) {
          var p = EFDS.mistakePatterns.filter(function (x) { return x.id === pattern; })[0];
          if (p) fb += '<div class="expl"><strong>Pattern to watch:</strong> ' + EFDS.esc(p.name.toLowerCase()) + ' — ' + EFDS.esc(p.advice) + '</div>';
          EFDS.mistakes.log({ pattern: pattern, source: cfg.id, question: i + 1 });
        }
        fb += '</div>';
        slot.innerHTML = fb;
      });

      var pct = Math.round(100 * correct / cfg.questions.length);
      var resSlot = container.querySelector('.quiz-result-slot');
      var res = '<div class="quiz-result">Score: <strong>' + correct + ' / ' + cfg.questions.length +
        ' (' + pct + '%)</strong>';
      if (exam) {
        res += ' — <span class="cls">' + classify(pct).label + '</span>' +
          '<div class="small muted">Practice classification only — not an official Imperial grade boundary.</div>';
      }
      res += '</div>';
      resSlot.innerHTML = res;

      EFDS.progress.saveQuiz(cfg.id, { pct: pct, moduleId: moduleId, subject: subject });

      container.querySelector('[data-retry]').style.display = '';
      form.querySelector('[type="submit"]').disabled = true;
      EFDS.renderMath(container);
      resSlot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    container.querySelector('[data-retry]').addEventListener('click', function () {
      renderQuiz(recreate());
    });
    function recreate() {
      var fresh = document.createElement('div');
      fresh.className = container.className;
      if (moduleId) fresh.dataset.module = moduleId;
      if (subject) fresh.dataset.subject = subject;
      var s = document.createElement('script');
      s.type = 'application/json';
      s.textContent = JSON.stringify(cfg);
      fresh.appendChild(s);
      container.replaceWith(fresh);
      return fresh;
    }
    EFDS.renderMath(container);
  }

  EFDS.quiz = {
    init: function (root) {
      (root || document).querySelectorAll('.quiz').forEach(function (c) {
        if (!c.dataset.rendered) { c.dataset.rendered = '1'; renderQuiz(c); }
      });
    },
    /* inject a quiz from a JS object (used by data-driven pages) */
    inject: function (parent, quizObj, opts) {
      opts = opts || {};
      var div = document.createElement('div');
      div.className = 'quiz';
      if (opts.moduleId) div.dataset.module = opts.moduleId;
      if (opts.subject) div.dataset.subject = opts.subject;
      var s = document.createElement('script');
      s.type = 'application/json';
      s.textContent = JSON.stringify(quizObj);
      div.appendChild(s);
      parent.appendChild(div);
      div.dataset.rendered = '1';
      renderQuiz(div);
      return div;
    }
  };

  document.addEventListener('DOMContentLoaded', function () { EFDS.quiz.init(); });
})();
