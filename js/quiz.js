/* ============================================================
   quiz.js — shared question/assessment engine.

   DESIGN RULE (August 2026 answer-generation refactor):
   the learner must GENERATE an answer before seeing any answer,
   any option list, any mark scheme or any worked solution. There
   is no path through this engine that shows candidate answers
   first. Reveals are per question and always learner-initiated.

   Markup convention (used by static pages AND injected by
   renderers):

   <div class="quiz" data-module="fc-integration" data-subject="mathematics">
     <script type="application/json">{ ...quiz JSON... }</script>
   </div>

   Question JSON — every field except type/q is optional:
   {
     "type": "numeric" | "short" | "derivation" | "mc",
     "q":       "…question text (may contain \\( \\) maths)…",
     "marks":   4,                     // shown as [4 marks]; default 1
     "answer":  12.5,                  // numeric: the accepted value
     "tolerance": 0.01,                // numeric: exact-credit band
     "accept":  [12.5, 12.51],         // numeric: equivalent rounding paths
     "unit":    "%",                   // numeric: shown next to the input
     "hint":    "…nudge, never required…",
     "markScheme": "…M1/A1/E1 marking points (HTML)…",
     "solution":   "…full worked solution (HTML)…",
     "model":      "…model answer for prose questions (HTML)…",
     "explain":    "…legacy reasoning; used if solution/model absent…",
     "pattern":  "sign-error",         // mistake tag for a wrong attempt
     "choices":  [...], "answer": 1,   // LEGACY mc only — see below
     "patterns": [null, "sign-error"]  // LEGACY mc only
   }

   Question modes
   --------------
   numeric     auto-marked. Input is normalised (commas, %, £/$/€,
               spaces, ×10^n) before comparison. Exact credit inside
               `tolerance`; a wider "close" band reports a rounding
               discrepancy and offers self-marking rather than a
               silent fail. Tolerances are NOT globally widened —
               several were deliberately tightened during Stage B
               because a loose band graded the wrong method correct.
   short       written response, self-marked against a mark scheme
               and model answer.
   derivation  large working area, self-marked against method and
               accuracy marks plus a full worked derivation.
   mc          LEGACY FALLBACK ONLY, for items that genuinely depend
               on comparing listed alternatives. The learner writes
               their own answer first; the option list is revealed
               only afterwards, together with the key. Legacy items
               are counted separately in the conversion log and are
               NOT treated as converted.

   Scoring
   -------
   Marks-based. Numeric questions score automatically; prose and
   legacy questions are self-marked by the learner after the mark
   scheme is revealed. The quiz result reports marks earned out of
   marks available, plus how many questions were self-marked, so an
   auto-score is never confused with a graded one. Percentages are
   still written to progress for backward compatibility with data
   saved before this refactor.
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

  /* ---------- numeric answer handling ---------- */

  /* Normalise a learner's typed answer to a number.
     Accepts: "1,234.5"  "12.5%"  "£1,234"  "1.2e3"  "3 x 10^4"
              "−12.5" (unicode minus)  "1 234,5" (comma decimal)
     Returns NaN when nothing numeric can be read. */
  function parseAnswer(raw) {
    if (raw == null) return NaN;
    var s = String(raw).trim();
    if (!s) return NaN;
    s = s.replace(/[−‒–—]/g, '-');   // unicode minus/dashes
    s = s.replace(/[£$€]/g, '').replace(/\s/g, '');
    s = s.replace(/%$/, '');
    // scientific forms: 3x10^4, 3*10^4, 3e4
    var sci = s.match(/^(-?[\d.,]+)[x*×]10\^?(-?\d+)$/i);
    if (sci) {
      var mant = parseFloat(sci[1].replace(/,/g, ''));
      return isFinite(mant) ? mant * Math.pow(10, parseInt(sci[2], 10)) : NaN;
    }
    // thousands separators vs comma decimal:
    // "1,234.5" -> strip commas; "1234,5" -> comma is the decimal point
    if (s.indexOf('.') >= 0) s = s.replace(/,/g, '');
    else if ((s.match(/,/g) || []).length === 1 && /,\d{1,3}$/.test(s) && !/,\d{3}$/.test(s)) s = s.replace(',', '.');
    else s = s.replace(/,/g, '');
    var v = parseFloat(s);
    return isFinite(v) ? v : NaN;
  }
  EFDS.parseAnswer = parseAnswer;

  /* Exact-credit band: the author's tolerance, or a tight default. */
  function exactTol(q) {
    if (q.tolerance != null) return Math.abs(q.tolerance);
    var a = Math.abs(q.answer || 0);
    return a > 0 ? Math.max(1e-6, a * 1e-4) : 1e-6;
  }

  /* "Close" band: catches a different rounding path without silently
     awarding the mark. Deliberately modest (10x the author's band, or
     0.5% of the answer) so it cannot swallow a genuinely wrong method. */
  function closeTol(q) {
    var a = Math.abs(q.answer || 0);
    return Math.max(exactTol(q) * 10, a * 0.005);
  }

  function gradeNumeric(q, raw) {
    var val = parseAnswer(raw);
    if (!isFinite(val)) return { state: 'empty', value: NaN };
    var targets = [q.answer].concat(Array.isArray(q.accept) ? q.accept : []);
    var best = null;
    for (var i = 0; i < targets.length; i++) {
      var t = targets[i];
      if (typeof t !== 'number' || !isFinite(t)) continue;
      var d = Math.abs(val - t);
      if (best === null || d < best.d) best = { d: d, t: t };
    }
    if (!best) return { state: 'empty', value: val };
    var qq = { answer: best.t, tolerance: q.tolerance };
    if (best.d <= exactTol(qq)) return { state: 'correct', value: val, target: best.t };
    if (best.d <= closeTol(qq)) return { state: 'close', value: val, target: best.t, diff: best.d };
    return { state: 'wrong', value: val, target: best.t };
  }
  EFDS.gradeNumeric = gradeNumeric;

  /* ---------- helpers ---------- */

  /* Currency-style units read before the number ("£12.5"), everything else
     after it ("12.5 %", "12.5 years"). Without this, a question with
     unit "£" renders as "12.5 £". */
  function prefixUnit(u) { return /^[£$€]/.test(String(u || '')); }

  function withUnit(val, u) {
    if (!u) return String(val);
    return prefixUnit(u) ? EFDS.esc(u) + String(val) : String(val) + ' ' + EFDS.esc(u);
  }

  function marksOf(q) { return (typeof q.marks === 'number' && q.marks > 0) ? q.marks : 1; }
  function isAuto(q) { return q.type === 'numeric'; }
  function solutionOf(q) { return q.solution || q.explain || ''; }
  function modelOf(q) { return q.model || q.solution || q.explain || ''; }
  function markLabel(n) { return '[' + n + ' mark' + (n === 1 ? '' : 's') + ']'; }

  function typeLabel(q) {
    if (q.type === 'numeric') return 'Calculation — auto-marked';
    if (q.type === 'derivation') return 'Derivation — self-marked';
    if (q.type === 'short') return 'Written response — self-marked';
    return 'Legacy multiple choice — self-marked';
  }

  /* ---------- rendering ---------- */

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

    var totalMarks = cfg.questions.reduce(function (s, q) { return s + marksOf(q); }, 0);
    var autoCount = cfg.questions.filter(isAuto).length;
    var selfCount = cfg.questions.length - autoCount;

    /* per-question live state */
    var state = cfg.questions.map(function (q) {
      return { attempted: false, revealed: false, earned: null, auto: isAuto(q), max: marksOf(q) };
    });

    var html = '<div class="quiz-head"><h3>' + EFDS.esc(cfg.title || 'Questions') + '</h3>' +
      '<div class="quiz-meta">' +
      '<span>' + totalMarks + ' marks</span>' +
      (exam && cfg.timeLimitMin ? '<span>Suggested time: ' + cfg.timeLimitMin + ' min</span><span class="quiz-timer" data-t>–</span>' : '') +
      (saved ? '<span>Best: ' + saved.best + '%</span>' : '') +
      '</div></div>' +
      '<div class="quiz-intro small muted">Work each question out yourself first, then check or reveal. ' +
      (autoCount ? autoCount + ' auto-marked' : '') +
      (autoCount && selfCount ? ' · ' : '') +
      (selfCount ? selfCount + ' self-marked against a mark scheme' : '') +
      '.</div>' +
      '<form class="quiz-body">';

    cfg.questions.forEach(function (q, i) {
      var m = marksOf(q);
      var legacy = q.type !== 'numeric' && q.type !== 'short' && q.type !== 'derivation';
      html += '<div class="pq" data-i="' + i + '">' +
        '<div class="pq-head"><span class="qnum">Q' + (i + 1) + '</span>' +
        '<span class="qmarks">' + markLabel(m) + '</span>' +
        '<span class="qmode">' + typeLabel(q) + '</span></div>' +
        '<div class="qtext">' + q.q + '</div>';

      /* answer entry — always before any reveal */
      html += '<div class="pq-answer">';
      if (q.type === 'numeric') {
        html += '<label class="pq-label" for="' + cfg.id + '-a' + i + '">Your answer</label>' +
          '<div class="pq-numeric"><input type="text" inputmode="decimal" class="numeric-in" ' +
          'id="' + cfg.id + '-a' + i + '" name="q' + i + '" autocomplete="off" ' +
          'aria-label="Answer for question ' + (i + 1) + '">' +
          (q.unit ? '<span class="pq-unit">' + (prefixUnit(q.unit) ? EFDS.esc(q.unit) + ' (enter the number only)' : EFDS.esc(q.unit)) + '</span>' : '') + '</div>';
      } else {
        var rows = q.type === 'derivation' ? 10 : 5;
        html += '<label class="pq-label" for="' + cfg.id + '-a' + i + '">' +
          (q.type === 'derivation' ? 'Your working and answer' : 'Your answer') + '</label>' +
          '<textarea class="response-in" rows="' + rows + '" id="' + cfg.id + '-a' + i + '" ' +
          'name="q' + i + '" aria-label="Response for question ' + (i + 1) + '" ' +
          'placeholder="' + (q.type === 'derivation'
            ? 'Set out your derivation step by step — state each assumption and name the rule you use.'
            : 'Write your answer in full sentences, as you would in an exam.') + '"></textarea>';
      }
      html += '</div>';

      /* optional scratch pad (never required) */
      if (q.type === 'numeric') {
        html += '<details class="pq-scratch"><summary>Scratch working (optional, not marked)</summary>' +
          '<textarea class="scratch-in" rows="4" aria-label="Scratch working for question ' + (i + 1) + '"></textarea></details>';
      }

      /* actions */
      html += '<div class="pq-actions">';
      if (q.type === 'numeric') {
        html += '<button type="button" class="btn sm" data-act="check">Check answer</button>';
      }
      if (q.hint) html += '<button type="button" class="btn sm ghost" data-act="hint">Show hint</button>';
      if (q.markScheme) html += '<button type="button" class="btn sm secondary" data-act="ms">Reveal mark scheme</button>';
      html += '<button type="button" class="btn sm secondary" data-act="sol">' +
        (legacy ? 'Reveal answer' : (q.type === 'numeric' ? 'Reveal worked solution' : 'Reveal model answer')) +
        '</button>';
      html += '</div>';

      html += '<div class="pq-hint-slot"></div><div class="pq-feedback"></div>' +
        '<div class="pq-reveal"></div><div class="pq-selfmark"></div></div>';
    });

    html += '<div class="quiz-result-slot"></div>' +
      '<div class="quiz-foot">' +
      '<button type="submit" class="btn">Record result</button>' +
      '<button type="button" class="btn secondary" data-retry style="display:none">Start again</button>' +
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

    /* ----- per-question interactions ----- */

    function attemptText(i) {
      var el = form.elements['q' + i];
      return el ? (el.value || '').trim() : '';
    }

    function selfMarkUI(i, q) {
      var pq = container.querySelector('.pq[data-i="' + i + '"]');
      var slot = pq.querySelector('.pq-selfmark');
      var max = marksOf(q);
      var btns = '';
      for (var k = 0; k <= max; k++) {
        btns += '<button type="button" class="btn sm mark-btn" data-mark="' + k + '">' + k + '</button>';
      }
      slot.innerHTML = '<div class="selfmark-box"><span class="selfmark-label">Mark your answer honestly against the scheme — marks earned out of ' + max + ':</span>' +
        '<span class="selfmark-btns">' + btns + '</span>' +
        '<span class="selfmark-state" aria-live="polite"></span></div>';
      slot.querySelectorAll('.mark-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = parseInt(b.dataset.mark, 10);
          state[i].earned = v;
          slot.querySelectorAll('.mark-btn').forEach(function (x) { x.classList.remove('chosen'); });
          b.classList.add('chosen');
          slot.querySelector('.selfmark-state').textContent = 'Recorded: ' + v + '/' + max;
        });
      });
    }

    function reveal(i, q, what) {
      var pq = container.querySelector('.pq[data-i="' + i + '"]');
      var slot = pq.querySelector('.pq-reveal');
      var legacy = q.type !== 'numeric' && q.type !== 'short' && q.type !== 'derivation';
      state[i].attempted = state[i].attempted || attemptText(i) !== '';
      state[i].revealed = true;

      var block = '';
      if (what === 'ms' && q.markScheme) {
        if (!slot.querySelector('[data-block="ms"]')) {
          block = '<div class="reveal-block" data-block="ms"><h4>Mark scheme</h4><div>' + q.markScheme + '</div></div>';
        }
      } else if (what === 'sol') {
        if (!slot.querySelector('[data-block="sol"]')) {
          var body = '';
          if (legacy) {
            /* legacy fallback: the option list is shown ONLY here, after an attempt */
            body += '<p class="legacy-note">This is a legacy multiple-choice item kept because it turns on comparing the alternatives. ' +
              'Compare your own answer with the options below.</p><ol class="legacy-choices">';
            (q.choices || []).forEach(function (c, j) {
              body += '<li class="' + (j === q.answer ? 'is-key' : '') + '">' + c +
                (j === q.answer ? ' <strong>← correct</strong>' : '') + '</li>';
            });
            body += '</ol>';
            if (solutionOf(q)) body += '<div>' + solutionOf(q) + '</div>';
          } else if (q.type === 'numeric') {
            body += '<p><strong>Answer:</strong> ' + withUnit(q.answer, q.unit) +
              (q.tolerance != null ? ' <span class="muted">(accepted within ±' + q.tolerance + ')</span>' : '') + '</p>' +
              (solutionOf(q) ? '<div>' + solutionOf(q) + '</div>' : '');
          } else {
            body += (modelOf(q) ? '<div>' + modelOf(q) + '</div>' : '');
          }
          block = '<div class="reveal-block" data-block="sol"><h4>' +
            (legacy ? 'Answer' : q.type === 'numeric' ? 'Worked solution' : 'Model answer') +
            '</h4>' + body + '</div>';
        }
      }
      if (block) slot.insertAdjacentHTML('beforeend', block);

      /* self-marking becomes available once anything has been revealed */
      if (!isAuto(q) && !pq.querySelector('.selfmark-box')) selfMarkUI(i, q);
      EFDS.renderMath(pq);
    }

    container.querySelectorAll('.pq').forEach(function (pq) {
      var i = parseInt(pq.dataset.i, 10);
      var q = cfg.questions[i];
      pq.querySelectorAll('[data-act]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var act = btn.dataset.act;
          if (act === 'hint') {
            pq.querySelector('.pq-hint-slot').innerHTML = '<div class="pq-hint"><strong>Hint.</strong> ' + q.hint + '</div>';
            btn.disabled = true;
            EFDS.renderMath(pq);
            return;
          }
          if (act === 'check') {
            var raw = attemptText(i);
            var g = gradeNumeric(q, raw);
            var fb = pq.querySelector('.pq-feedback');
            if (g.state === 'empty') {
              fb.innerHTML = '<div class="feedback bad">Enter an answer before checking.</div>';
              return;
            }
            state[i].attempted = true;
            if (g.state === 'correct') {
              state[i].earned = marksOf(q);
              fb.innerHTML = '<div class="feedback ok">✓ Correct — ' + marksOf(q) + '/' + marksOf(q) + '.</div>';
            } else if (g.state === 'close') {
              fb.innerHTML = '<div class="feedback near">≈ Close. Your ' + g.value + ' differs from the accepted ' +
                g.target + ' by ' + (Math.round(g.diff * 1e6) / 1e6) +
                ' — almost always a different rounding path rather than a different method. ' +
                'Reveal the worked solution, compare your route, and mark yourself.</div>';
              if (!pq.querySelector('.selfmark-box')) selfMarkUI(i, q);
            } else {
              state[i].earned = 0;
              fb.innerHTML = '<div class="feedback bad">✗ Not the accepted answer. Try again, or reveal the worked solution.</div>';
              if (q.pattern && EFDS.mistakePatterns) {
                var p = EFDS.mistakePatterns.filter(function (x) { return x.id === q.pattern; })[0];
                if (p) fb.insertAdjacentHTML('beforeend', '<div class="expl"><strong>Pattern to watch:</strong> ' +
                  EFDS.esc(p.name.toLowerCase()) + ' — ' + EFDS.esc(p.advice) + '</div>');
                EFDS.mistakes.log({ pattern: q.pattern, source: cfg.id, question: i + 1 });
              }
            }
            EFDS.renderMath(pq);
            return;
          }
          reveal(i, q, act);
          btn.disabled = true;
        });
      });
    });

    /* ----- record result ----- */

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (timerId) { clearInterval(timerId); timerId = null; }

      var earned = 0, available = 0, unmarked = 0, attempted = 0, selfMarked = 0;
      cfg.questions.forEach(function (q, i) {
        var st = state[i];
        available += st.max;
        if (st.attempted || attemptText(i) !== '') attempted++;
        if (st.earned == null) unmarked++;
        else {
          earned += st.earned;
          if (!st.auto) selfMarked++;
        }
      });

      var pct = available ? Math.round(100 * earned / available) : 0;
      var resSlot = container.querySelector('.quiz-result-slot');
      var res = '<div class="quiz-result"><strong>' + earned + ' / ' + available + ' marks (' + pct + '%)</strong>' +
        '<div class="small muted">' + attempted + ' of ' + cfg.questions.length + ' attempted' +
        (selfMarked ? ' · ' + selfMarked + ' self-marked' : '') +
        (unmarked ? ' · ' + unmarked + ' not yet marked (counted as 0)' : '') + '</div>';
      if (exam) {
        res += '<div class="cls">' + classify(pct).label + '</div>' +
          '<div class="small muted">Practice classification only — not an official Imperial grade boundary. ' +
          'Self-marked questions are your own judgement, so treat this as a study signal rather than a grade.</div>';
      }
      res += '</div>';
      resSlot.innerHTML = res;

      EFDS.progress.saveQuiz(cfg.id, {
        pct: pct, moduleId: moduleId, subject: subject,
        earned: earned, available: available,
        attempted: attempted, selfMarked: selfMarked,
        questions: cfg.questions.length
      });

      container.querySelector('[data-retry]').style.display = '';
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
