/* ============================================================
   plan.js — editor for the current study plan.
   Add / remove / reorder topics, set status & confidence,
   log mistakes, notes, link topics to EFDS modules, flag
   revision priority, mark ready-for-application.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};
  var esc = function (s) { return EFDS.esc(s); };

  var SUBJECTS = ['mathematics', 'probability', 'statistics', 'econometrics', 'programming', 'data-science', 'quant-finance', 'economics', 'finance', 'other'];

  function render() {
    var root = document.getElementById('plan-root');
    if (!root) return;
    var plan = EFDS.plan.get();
    var topics = plan.topics.slice().sort(function (a, b) { return a.order - b.order; });

    var html = '<div class="card flat" style="margin-bottom:16px"><div class="field-row">' +
      '<div class="field"><label for="pf-subject">Filter by subject</label><select id="pf-subject"><option value="">All</option>' +
      SUBJECTS.map(function (s) { return '<option>' + s + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="pf-status">Filter by status</label><select id="pf-status"><option value="">All</option>' +
      '<option value="unassessed">Not assessed</option>' +
      EFDS.STATUS_LABELS.map(function (s, i) { return '<option value="' + i + '">' + esc(s) + '</option>'; }).join('') + '</select></div>' +
      '<button class="btn" id="pf-add">＋ Add topic</button>' +
      '<button class="btn secondary" id="pf-reset">Reset plan to default…</button>' +
      '</div></div><div id="plan-list"></div>';

    root.innerHTML = html;
    paintList();

    document.getElementById('pf-subject').addEventListener('input', paintList);
    document.getElementById('pf-status').addEventListener('input', paintList);
    document.getElementById('pf-add').addEventListener('click', addTopic);
    document.getElementById('pf-reset').addEventListener('click', function () {
      if (confirm('Replace your edited plan with the default seed plan? Statuses, notes and mistakes stored on plan topics will be lost (EFDS lesson progress is kept).')) {
        EFDS.plan.resetToDefault();
        render();
      }
    });

    function paintList() {
      var fs = document.getElementById('pf-subject').value;
      var fst = document.getElementById('pf-status').value;
      var list = document.getElementById('plan-list');
      var plan = EFDS.plan.get();
      var topics = plan.topics.slice().sort(function (a, b) { return a.order - b.order; });
      list.innerHTML = topics.filter(function (t) {
        if (fs && t.subject !== fs) return false;
        if (fst === 'unassessed' && t.status != null) return false;
        if (fst !== '' && fst !== 'unassessed' && t.status !== parseInt(fst, 10)) return false;
        return true;
      }).map(function (t, idx) { return topicRow(t); }).join('') || '<p class="muted">No topics match.</p>';
      bindRows();
    }

    function topicRow(t) {
      var conf = t.confidence == null ? -1 : t.confidence;
      var dots = '';
      for (var i = 1; i <= 5; i++) {
        dots += '<button class="' + (conf >= i ? 'on' : '') + '" data-conf="' + i + '" data-id="' + t.id + '" aria-label="Confidence ' + i + ' of 5"></button>';
      }
      var efdsLinks = (t.relatedEfds || []).map(function (mid) {
        var m = EFDS.moduleById(mid);
        return m ? '<a href="' + EFDS.href(m.url) + '">' + esc(m.shortTitle || m.title) + '</a>' : esc(mid);
      }).join(', ');
      return '<div class="plan-row" draggable="true" data-id="' + t.id + '">' +
        '<span class="ph" title="Drag to reorder" aria-hidden="true">⠿</span>' +
        '<div class="pt"><div class="pn">' + esc(t.name) + (t.readyForApplication ? ' <span class="badge ready">Ready for application</span>' : '') +
        (t.revisionPriority && t.revisionPriority !== 'none' ? ' <span class="badge nearly">revise: ' + esc(t.revisionPriority) + '</span>' : '') + '</div>' +
        '<div class="pm">' + esc(t.subject) +
        (t.prereqs && t.prereqs.length ? ' · after: ' + t.prereqs.map(function (p) { var pt = EFDS.plan.topic(p); return esc(pt ? pt.name : p); }).join(', ') : '') +
        (efdsLinks ? ' · EFDS: ' + efdsLinks : '') +
        (t.notes ? ' · 🗒️' : '') + (t.mistakes && t.mistakes.length ? ' · ' + t.mistakes.length + ' mistakes logged' : '') +
        '</div></div>' +
        '<span class="conf-dots" title="Confidence">' + dots + '</span>' +
        '<select class="status-sel" data-id="' + t.id + '" aria-label="Status for ' + esc(t.name) + '">' +
        '<option value=""' + (t.status == null ? ' selected' : '') + '>Not assessed</option>' +
        EFDS.STATUS_LABELS.map(function (s, i) {
          return '<option value="' + i + '"' + (t.status === i ? ' selected' : '') + '>' + esc(s) + '</option>';
        }).join('') + '</select>' +
        '<button class="icon-btn" data-edit="' + t.id + '" aria-label="Edit ' + esc(t.name) + '">✏️</button>' +
        '<button class="icon-btn" data-del="' + t.id + '" aria-label="Remove ' + esc(t.name) + '">🗑️</button>' +
        '</div>';
    }

    var dragId = null;
    function bindRows() {
      var list = document.getElementById('plan-list');
      list.querySelectorAll('.status-sel').forEach(function (sel) {
        sel.addEventListener('change', function () {
          mutate(sel.dataset.id, function (t) {
            t.status = sel.value === '' ? null : parseInt(sel.value, 10);
            var today = new Date().toISOString().slice(0, 10);
            if (t.status === 1 && !t.dateStarted) t.dateStarted = today;
            if (t.status >= 4 && !t.dateCompleted) t.dateCompleted = today;
            if (t.status != null && t.status < 4) t.dateCompleted = null;
          });
        });
      });
      list.querySelectorAll('.conf-dots button').forEach(function (b) {
        b.addEventListener('click', function () {
          mutate(b.dataset.id, function (t) {
            var v = parseInt(b.dataset.conf, 10);
            t.confidence = (t.confidence === v) ? null : v;
          });
          paintList();
        });
      });
      list.querySelectorAll('[data-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var t = EFDS.plan.topic(b.dataset.del);
          if (confirm('Remove “' + t.name + '” from your plan?')) {
            var plan = EFDS.plan.get();
            plan.topics = plan.topics.filter(function (x) { return x.id !== b.dataset.del; });
            EFDS.plan.save(plan);
            paintList();
          }
        });
      });
      list.querySelectorAll('[data-edit]').forEach(function (b) {
        b.addEventListener('click', function () { openEditor(b.dataset.edit); });
      });
      /* drag to reorder */
      list.querySelectorAll('.plan-row').forEach(function (row) {
        row.addEventListener('dragstart', function () { dragId = row.dataset.id; row.classList.add('dragging'); });
        row.addEventListener('dragend', function () { row.classList.remove('dragging'); dragId = null; });
        row.addEventListener('dragover', function (e) { e.preventDefault(); });
        row.addEventListener('drop', function (e) {
          e.preventDefault();
          if (!dragId || dragId === row.dataset.id) return;
          reorder(dragId, row.dataset.id);
          paintList();
        });
      });
    }

    function mutate(id, fn) {
      var plan = EFDS.plan.get();
      var t = plan.topics.filter(function (x) { return x.id === id; })[0];
      if (!t) return;
      fn(t);
      EFDS.plan.save(plan);
    }

    function reorder(movedId, targetId) {
      var plan = EFDS.plan.get();
      var sorted = plan.topics.slice().sort(function (a, b) { return a.order - b.order; });
      var ids = sorted.map(function (t) { return t.id; });
      ids.splice(ids.indexOf(movedId), 1);
      ids.splice(ids.indexOf(targetId), 0, movedId);
      ids.forEach(function (id, i) {
        plan.topics.filter(function (t) { return t.id === id; })[0].order = (i + 1) * 10;
      });
      EFDS.plan.save(plan);
    }

    function addTopic() {
      var name = prompt('Topic name (e.g. “Taylor series”):');
      if (!name) return;
      var id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      var plan = EFDS.plan.get();
      if (plan.topics.some(function (t) { return t.id === id; })) { alert('A topic with this name already exists.'); return; }
      var maxOrder = plan.topics.reduce(function (a, t) { return Math.max(a, t.order); }, 0);
      plan.topics.push({
        id: id, name: name, subject: 'mathematics', order: maxOrder + 10, prereqs: [],
        status: null, confidence: null, dateStarted: null, dateCompleted: null,
        scores: [], notes: '', mistakes: [], revisionPriority: 'none',
        relatedEfds: [], relatedProjects: [], relatedInterview: [], readyForApplication: false
      });
      EFDS.plan.save(plan);
      paintList();
      openEditor(id);
    }

    function openEditor(id) {
      var t = EFDS.plan.topic(id);
      if (!t) return;
      var panel = document.getElementById('side-panel');
      if (!panel) {
        panel = document.createElement('div');
        panel.id = 'side-panel';
        panel.setAttribute('role', 'dialog');
        document.body.appendChild(panel);
      }
      var modOptions = EFDS.modulesAll().map(function (m) {
        return '<option value="' + m.id + '"' + ((t.relatedEfds || []).indexOf(m.id) !== -1 ? ' selected' : '') + '>' +
          esc(m.sectionTitle + ' — ' + m.title) + '</option>';
      }).join('');
      panel.innerHTML = '<button class="icon-btn" style="float:right" id="pe-close" aria-label="Close">✕</button>' +
        '<h3>' + esc(t.name) + '</h3>' +
        '<div class="field"><label for="pe-subject">Subject</label><select id="pe-subject">' +
        SUBJECTS.map(function (s) { return '<option' + (t.subject === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="pe-rev">Revision priority</label><select id="pe-rev">' +
        ['none', 'low', 'medium', 'high'].map(function (s) { return '<option' + (t.revisionPriority === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label><input type="checkbox" id="pe-app"' + (t.readyForApplication ? ' checked' : '') + '> Ready for application (EFDS lessons may build on it)</label></div>' +
        '<div class="field"><label for="pe-efds">Linked EFDS modules (⌘/Ctrl-click to multi-select)</label><select id="pe-efds" multiple size="6">' + modOptions + '</select></div>' +
        '<div class="field"><label for="pe-notes">Notes</label><textarea id="pe-notes" rows="4">' + esc(t.notes || '') + '</textarea></div>' +
        '<div class="field"><label for="pe-mist">Log a mistake</label>' +
        '<select id="pe-mist-pattern"><option value="">— pattern (optional) —</option>' +
        (EFDS.mistakePatterns || []).map(function (p) { return '<option value="' + p.id + '">' + esc(p.name) + '</option>'; }).join('') + '</select>' +
        '<textarea id="pe-mist" rows="2" placeholder="What went wrong?"></textarea>' +
        '<button class="btn small secondary" id="pe-mist-add">Add to mistake log</button></div>' +
        (t.mistakes && t.mistakes.length ? '<h4>Logged mistakes</h4>' + t.mistakes.map(function (m) {
          return '<p class="small muted" style="margin:4px 0">' + esc(m.date || '') + ' — ' + esc(m.note || m.pattern || '') + '</p>';
        }).join('') : '');
      panel.classList.add('open');
      document.getElementById('pe-close').addEventListener('click', function () { panel.classList.remove('open'); paintList(); });
      document.getElementById('pe-subject').addEventListener('change', function (e) { mutate(id, function (t) { t.subject = e.target.value; }); });
      document.getElementById('pe-rev').addEventListener('change', function (e) { mutate(id, function (t) { t.revisionPriority = e.target.value; }); });
      document.getElementById('pe-app').addEventListener('change', function (e) { mutate(id, function (t) { t.readyForApplication = e.target.checked; }); });
      document.getElementById('pe-efds').addEventListener('change', function (e) {
        var vals = Array.prototype.slice.call(e.target.selectedOptions).map(function (o) { return o.value; });
        mutate(id, function (t) { t.relatedEfds = vals; });
      });
      document.getElementById('pe-notes').addEventListener('input', function (e) { mutate(id, function (t) { t.notes = e.target.value; }); });
      document.getElementById('pe-mist-add').addEventListener('click', function () {
        var note = document.getElementById('pe-mist').value.trim();
        var pattern = document.getElementById('pe-mist-pattern').value || null;
        if (!note && !pattern) return;
        mutate(id, function (t) {
          t.mistakes.push({ date: new Date().toISOString().slice(0, 10), pattern: pattern, note: note });
        });
        if (pattern) EFDS.mistakes.log({ pattern: pattern, source: 'plan:' + id, note: note });
        openEditor(id);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', render);
})();
