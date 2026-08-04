/* ============================================================
   dashboard.js — renders dashboard.html.
   Five SEPARATE progress systems (never merged), current
   position in the main plan, companion recommendations,
   readiness map, workload summary, revision queue,
   export / import / reset.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};
  var esc = function (s) { return EFDS.esc(s); };
  var href = function (u) { return EFDS.href(u); };

  function bar(label, pct, cls, valueText) {
    return '<div class="progress-row"><div class="pl">' + esc(label) + '</div>' +
      '<div class="progressbar ' + (cls || '') + '"><span style="width:' + Math.max(0, Math.min(100, pct)) + '%"></span></div>' +
      '<div class="pv">' + (valueText || (pct + '%')) + '</div></div>';
  }
  function readinessBadge(st) {
    var map = { ready: 'ready', nearly: 'nearly', locked: 'locked', completed: 'completed' };
    var lbl = { ready: 'Ready', nearly: 'Nearly ready', locked: 'Locked', completed: 'Completed' };
    return '<span class="badge ' + map[st] + '">' + lbl[st] + '</span>';
  }

  function render() {
    var root = document.getElementById('dash-root');
    if (!root) return;
    var E = EFDS.engine;
    var main = E.mainPlanProgress();
    var efds = E.efdsProgress();
    var applied = E.appliedProgress();
    var iv = E.interviewReadiness();
    var pr = E.projectReadiness();
    var recs = E.recommendations();
    var weekly = E.weeklyPlan();
    var settings = EFDS.settings.get();
    var html = '';

    /* ---- current position ---- */
    html += '<h2>Current position — main plan</h2><div class="grid cols-2">';
    html += '<div class="card"><h3>Where you are</h3>' +
      '<p><strong>Currently studying:</strong> ' + (main.current ? esc(main.current.name) : '<span class="muted">nothing marked — set a topic to “Currently studying” in <a href="' + href('plan.html') + '">your plan</a></span>') + '</p>' +
      '<p><strong>Most recently solid:</strong> ' + (main.lastDone ? esc(main.lastDone.name) : '<span class="muted">—</span>') + '</p>' +
      '<p><strong>Next in sequence:</strong> ' + (main.next ? esc(main.next.name) : '<span class="muted">—</span>') + '</p>' +
      (main.avgConfidence != null ? '<p><strong>Average confidence:</strong> ' + main.avgConfidence.toFixed(1) + ' / 5</p>' : '') +
      (main.unresolvedMistakes ? '<p><strong>Logged mistakes to review:</strong> ' + main.unresolvedMistakes + '</p>' : '') +
      '</div>';

    /* ---- companion recommendation ---- */
    html += '<div class="card"><h3>EFDS companion — today</h3>';
    if (recs.paused) {
      html += '<p class="muted">Companion paused. <a href="' + href('settings.html') + '">Unpause in Settings</a>.</p>';
    } else if (recs.revisionOnly) {
      html += '<p class="muted">Revision-only mode. See the revision queue below.</p>';
    } else {
      function slot(label, rec, isCard) {
        if (!rec) return '<p class="small muted">' + label + ': nothing suitable right now.</p>';
        if (isCard) {
          return '<p><strong>' + label + ':</strong> <a href="' + href('interview-prep.html') + '#' + rec.card.id + '">' +
            esc(rec.card.title) + '</a><br><span class="small muted">' + esc(rec.reason || '') + '</span></p>';
        }
        return '<p><strong>' + label + ':</strong> <a href="' + href(rec.lesson.url || '#') + '">' + esc(rec.lesson.title) + '</a>' +
          (rec.lesson.estMinutes ? ' <span class="small muted">(~' + rec.lesson.estMinutes + ' min)</span>' : '') +
          '<br><span class="small muted">' + esc(rec.reason || '') + '</span></p>';
      }
      html += slot('Reinforce', recs.reinforce) + slot('Apply', recs.apply) +
        slot('Interview card', recs.interview, true) +
        (recs.stretch ? slot('Optional stretch', recs.stretch) : '<p class="small muted">Optional stretch: none suggested this week.</p>');
    }
    (recs.warnings || []).forEach(function (w) { html += '<div class="warn-banner small">' + esc(w) + '</div>'; });
    html += '</div></div>';

    /* ---- five progress systems ---- */
    html += '<h2>Progress — kept separate on purpose</h2><div class="card">' +
      bar('Main plan', main.pct, 'teal', main.solid + ' / ' + main.total) +
      bar('EFDS reinforcement', efds.lessonsTotal ? Math.round(100 * efds.lessonsDone / efds.lessonsTotal) : 0, '', efds.lessonsDone + ' / ' + efds.lessonsTotal) +
      (function () {
        var done = 0, tot = 0;
        Object.keys(applied).forEach(function (k) { done += applied[k].done; tot += applied[k].total; });
        return bar('Applied quant', tot ? Math.round(100 * done / tot) : 0, 'amber', done + ' / ' + tot);
      })() +
      bar('Interview readiness', iv.pct, 'purple', iv.mastered + ' / ' + iv.total) +
      bar('Project readiness', pr.total ? Math.round(100 * pr.readyNow / pr.total) : 0, 'green', pr.readyNow + ' ready') +
      '<p class="small muted" style="margin-top:10px">These five measures answer different questions, so they are never merged into a single percentage.</p></div>';

    /* ---- applied breakdown + quiz performance ---- */
    html += '<div class="grid cols-2">';
    html += '<div class="card"><h3>Mathematics applied, by domain</h3>';
    Object.keys(applied).forEach(function (d) {
      var a = applied[d];
      if (!a.total) return;
      var s = (EFDS.subjects || []).filter(function (x) { return x.id === d; })[0];
      html += bar(s ? s.title : d, Math.round(100 * a.done / a.total), 'amber', a.done + ' / ' + a.total);
    });
    html += '</div>';

    var sw = E.strongestWeakest();
    html += '<div class="card"><h3>Quiz performance</h3>' +
      (efds.quizzesTaken ? '<p>' + efds.quizzesTaken + ' quizzes attempted · average best score <strong>' + efds.avgQuizBest + '%</strong></p>' : '<p class="muted">No quizzes attempted yet.</p>');
    if (sw.strongest.length) {
      html += '<p class="small"><strong>Strongest:</strong> ' + sw.strongest.map(function (r) {
        return (r.url ? '<a href="' + href(r.url) + '">' : '') + esc(r.title) + (r.url ? '</a>' : '') + ' (' + r.avg + '%)';
      }).join(' · ') + '</p>';
    }
    if (sw.weakest.length) {
      html += '<p class="small"><strong>Needs attention:</strong> ' + sw.weakest.map(function (r) {
        return (r.url ? '<a href="' + href(r.url) + '">' : '') + esc(r.title) + (r.url ? '</a>' : '') + ' (' + r.avg + '%)';
      }).join(' · ') + '</p>';
    }
    html += '</div></div>';

    /* ---- readiness map ---- */
    var rm = E.readinessMap();
    html += '<h2>Readiness map</h2><div class="grid cols-4">';
    [['ready', 'Ready now'], ['nearly', 'Nearly ready'], ['stretch', 'Optional stretch'], ['locked', 'Locked']].forEach(function (pair) {
      var list = rm[pair[0]] || [];
      html += '<div class="card flat"><h3 style="font-size:14px">' + pair[1] + ' <span class="muted">(' + list.length + ')</span></h3>';
      html += list.slice(0, 8).map(function (e) {
        return '<div class="small" style="margin:5px 0"><a href="' + href(e.url) + '">' + esc(e.title) + '</a>' +
          (e.est ? ' <span class="muted">· ' + e.est + 'm</span>' : '') + '</div>';
      }).join('') || '<p class="small muted">Nothing here yet.</p>';
      if (list.length > 8) html += '<p class="small muted">+ ' + (list.length - 8) + ' more</p>';
      html += '</div>';
    });
    html += '</div>';

    /* ---- workload ---- */
    var cap = settings.maxCompanionMinutesPerDay * settings.studyDays.length;
    html += '<h2>Workload this week</h2><div class="card">' +
      '<div class="stat-tiles">' +
      '<div class="stat-tile"><div class="sv">' + Math.round(weekly.mainPlanMinutes / 60) + ' h</div><div class="sl">Main plan (planned)</div></div>' +
      '<div class="stat-tile"><div class="sv">' + weekly.companionMinutes + ' min</div><div class="sl">EFDS companion</div></div>' +
      '<div class="stat-tile"><div class="sv">' + cap + ' min</div><div class="sl">Companion budget</div></div>' +
      '<div class="stat-tile"><div class="sv">' + Math.round(weekly.totalMinutes / 60) + ' h</div><div class="sl">Total estimated</div></div>' +
      '</div>' +
      (weekly.companionMinutes > cap ? '<div class="warn-banner">Companion selection exceeds your budget — trim it on the <a href="' + href('weekly.html') + '">weekly view</a>. The main plan always takes priority.</div>' : '<p class="small muted">Within budget. Adjust limits in <a href="' + href('settings.html') + '">Settings</a>.</p>') +
      '</div>';

    /* ---- revision queue ---- */
    var rq = E.revisionQueue();
    html += '<h2>Targeted revision</h2>';
    if (rq.length) {
      html += '<div class="card">' + rq.slice(0, 6).map(function (r) {
        var links = (r.topics || []).map(function (tid) {
          var m = EFDS.modulesAll().filter(function (mm) { return (mm.planTopics || []).indexOf(tid) !== -1; })[0];
          return m ? '<a href="' + href(m.url) + '">' + esc(m.title) + '</a>' : null;
        }).filter(Boolean);
        return '<p style="margin:9px 0"><strong>' + esc(r.title) + '</strong> — <span class="small">' + esc(r.reason) + '</span>' +
          (links.length ? '<br><span class="small">Revise with: ' + links.join(' · ') + '</span>' : '') +
          (r.url ? '<br><span class="small"><a href="' + href(r.url) + '">Go to module →</a></span>' : '') + '</p>';
      }).join('') + '</div>';
    } else {
      html += '<p class="muted">Nothing queued. Mistakes logged in quizzes and topics you flag for revision will appear here.</p>';
    }

    /* ---- recent & bookmarks ---- */
    var recent = EFDS.recent.all();
    var bms = EFDS.bookmarks.all();
    html += '<div class="grid cols-2">';
    html += '<div class="card"><h3>Recently studied</h3>' +
      (recent.length ? recent.slice(0, 8).map(function (r) {
        return '<div class="small" style="margin:5px 0"><a href="' + href(r.id + '.html'.replace(/\.html\.html$/, '.html')) + '">' + esc(r.title) + '</a> <span class="muted">' + esc((r.ts || '').slice(0, 10)) + '</span></div>';
      }).join('') : '<p class="small muted">Lessons you open will appear here.</p>') + '</div>';
    html += '<div class="card"><h3>Bookmarks</h3>' +
      (bms.length ? bms.map(function (id) {
        return '<div class="small" style="margin:5px 0"><a href="' + href(id + '.html'.replace(/\.html\.html$/, '.html')) + '">' + esc(id) + '</a></div>';
      }).join('') : '<p class="small muted">Use the ☆ in the top bar to bookmark any page.</p>') + '</div>';
    html += '</div>';

    /* ---- data management ---- */
    html += '<h2>Your data</h2><div class="card"><div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button class="btn secondary" id="btn-export">Export progress (JSON)</button>' +
      '<label class="btn secondary" style="cursor:pointer">Import progress<input type="file" id="btn-import" accept="application/json" style="display:none"></label>' +
      '<button class="btn danger" id="btn-reset">Reset all progress…</button>' +
      '</div><p class="small muted" style="margin-top:10px">Everything is stored in this browser only. Export before switching devices.</p></div>';

    root.innerHTML = html;

    document.getElementById('btn-export').addEventListener('click', function () {
      var blob = new Blob([EFDS.exportAll()], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'efds-progress-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      URL.revokeObjectURL(a.href);
    });
    document.getElementById('btn-import').addEventListener('change', function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var n = EFDS.importAll(reader.result);
          alert('Imported ' + n + ' data keys. Reloading.');
          location.reload();
        } catch (err) { alert('Import failed: ' + err.message); }
      };
      reader.readAsText(f);
    });
    document.getElementById('btn-reset').addEventListener('click', function () {
      if (confirm('This clears ALL progress, plan edits, notes and bookmarks stored in this browser. Export first if you want a backup. Continue?')) {
        EFDS.resetAll();
        location.reload();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', render);
})();
