/* ============================================================
   flashcards.js — flashcards, formula-revision mode and the
   random-question generator. Decks come from module data parts
   (EFDS.moduleData[*].flashcards / .questions).
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};
  var esc = function (s) { return EFDS.esc(s); };

  function allCards() {
    var out = [];
    var md = EFDS.moduleData || {};
    Object.keys(md).forEach(function (mid) {
      (md[mid].flashcards || []).forEach(function (c) {
        out.push(Object.assign({ moduleId: mid }, c));
      });
    });
    return out;
  }
  function allQuestions() {
    var out = [];
    var md = EFDS.moduleData || {};
    Object.keys(md).forEach(function (mid) {
      (md[mid].questions || []).forEach(function (q) {
        out.push(Object.assign({ moduleId: mid }, q));
      });
    });
    return out;
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function render() {
    var root = document.getElementById('flash-root');
    if (!root) return;
    var cards = allCards();
    var questions = allQuestions();

    var subjects = {};
    cards.forEach(function (c) { (c.subjects || [c.subject]).forEach(function (s) { if (s) subjects[s] = true; }); });

    var html = '<div class="card flat" style="margin-bottom:16px"><div class="field-row">' +
      '<div class="field"><label for="ff-mode">Mode</label><select id="ff-mode">' +
      '<option value="cards">Flashcards</option><option value="formula">Formula revision</option><option value="random">Random questions</option>' +
      '</select></div>' +
      '<div class="field"><label for="ff-subject">Subject</label><select id="ff-subject"><option value="">All</option>' +
      Object.keys(subjects).sort().map(function (s) {
        var sub = (EFDS.subjects || []).filter(function (x) { return x.id === s; })[0];
        return '<option value="' + s + '">' + esc(sub ? sub.title : s) + '</option>';
      }).join('') + '</select></div>' +
      '<button class="btn secondary" id="ff-shuffle">Shuffle</button>' +
      '</div></div><div id="ff-count" class="small muted" style="margin-bottom:10px"></div><div id="ff-out"></div>';
    root.innerHTML = html;

    var deck = [], pos = 0;

    function currentPool() {
      var mode = document.getElementById('ff-mode').value;
      var subj = document.getElementById('ff-subject').value;
      if (mode === 'random') {
        return questions.filter(function (q) { return !subj || q.subject === subj || (q.subjects || []).indexOf(subj) !== -1; });
      }
      return cards.filter(function (c) {
        if (mode === 'formula' && c.type !== 'formula') return false;
        if (subj && c.subject !== subj && (c.subjects || []).indexOf(subj) === -1) return false;
        return true;
      });
    }

    function paint() {
      var mode = document.getElementById('ff-mode').value;
      var out = document.getElementById('ff-out');
      document.getElementById('ff-count').textContent = deck.length ? ('Item ' + (pos + 1) + ' of ' + deck.length) : '';
      if (!deck.length) {
        out.innerHTML = '<p class="muted">Nothing in this deck yet — decks fill up as module content is added. Try “All” subjects.</p>';
        return;
      }
      var item = deck[pos % deck.length];
      if (mode === 'random') {
        out.innerHTML = '<div class="card"><div class="badge-row">' +
          (item.subject ? '<span class="badge main-plan">' + esc(item.subject) + '</span>' : '') +
          (item.moduleId ? '<span class="badge locked">' + esc(item.moduleId) + '</span>' : '') + '</div>' +
          '<p style="font-size:16.5px;font-weight:600">' + item.q + '</p>' +
          (item.choices ? '<ul>' + item.choices.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' : '') +
          '<details class="solution"><summary>Show answer</summary><div>' +
          (item.choices && item.answer != null ? '<p><strong>' + item.choices[item.answer] + '</strong></p>' :
            item.answer != null ? '<p><strong>' + esc(String(item.answer)) + '</strong></p>' : '') +
          (item.explain ? '<p>' + item.explain + '</p>' : '') + '</div></details>' +
          '<div style="display:flex;gap:10px;margin-top:12px">' +
          '<button class="btn secondary" id="ff-prev">← Previous</button>' +
          '<button class="btn" id="ff-next">Next →</button></div></div>';
      } else {
        out.innerHTML = '<div class="flashcard" id="ff-card" tabindex="0" role="button" aria-label="Flashcard — press space or click to flip">' +
          '<div class="fc-inner"><div class="fc-face front"><div>' + item.front + '</div></div>' +
          '<div class="fc-face back"><div>' + item.back + '</div></div></div></div>' +
          '<div style="display:flex;gap:10px;margin-top:14px;justify-content:center">' +
          '<button class="btn secondary" id="ff-prev">← Previous</button>' +
          '<button class="btn secondary" id="ff-flip">Flip</button>' +
          '<button class="btn" id="ff-next">Next →</button></div>';
        var cardEl = document.getElementById('ff-card');
        function flip() { cardEl.classList.toggle('flipped'); }
        cardEl.addEventListener('click', flip);
        cardEl.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
        document.getElementById('ff-flip').addEventListener('click', flip);
      }
      document.getElementById('ff-next').addEventListener('click', function () { pos = (pos + 1) % deck.length; paint(); });
      document.getElementById('ff-prev').addEventListener('click', function () { pos = (pos - 1 + deck.length) % deck.length; paint(); });
      EFDS.renderMath(out);
    }

    function rebuild() { deck = shuffle(currentPool()); pos = 0; paint(); }
    document.getElementById('ff-mode').addEventListener('input', rebuild);
    document.getElementById('ff-subject').addEventListener('input', rebuild);
    document.getElementById('ff-shuffle').addEventListener('click', rebuild);
    rebuild();
  }

  document.addEventListener('DOMContentLoaded', render);
})();
