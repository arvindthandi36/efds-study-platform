/* ============================================================
   weekly.js — the weekly companion view.
   Shows a realistic parallel week: main-plan topics first,
   then a SMALL companion selection with workload arithmetic.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};
  var esc = function (s) { return EFDS.esc(s); };
  var href = function (u) { return EFDS.href(u); };

  function lessonRow(rec, tag) {
    if (!rec) return '';
    var L = rec.lesson;
    return '<div class="card flat" style="margin:10px 0"><div class="badge-row">' +
      '<span class="badge ' + (tag === 'stretch' ? 'stretch' : tag === 'applied' ? 'nearly' : 'ready') + '">' +
      (tag === 'reinforce' ? 'Reinforce here' : tag === 'applied' ? 'Apply now' : 'Optional stretch') + '</span>' +
      (L.estMinutes ? '<span class="badge locked">~' + L.estMinutes + ' min</span>' : '') + '</div>' +
      '<h3 style="font-size:15.5px;margin:6px 0 4px"><a href="' + href(L.url || '#') + '">' + esc(L.title) + '</a></h3>' +
      '<p class="small muted" style="margin:0">' + esc(rec.reason || '') + '</p></div>';
  }

  function render() {
    var root = document.getElementById('weekly-root');
    if (!root) return;
    var plan = EFDS.engine.weeklyPlan();
    var settings = EFDS.settings.get();
    var html = '';

    if (plan.paused) {
      html += '<div class="info-banner">The EFDS companion is paused — your main plan continues untouched. <a href="' + href('settings.html') + '">Unpause in Settings</a> when you want companion suggestions again.</div>';
      root.innerHTML = html;
      return;
    }

    html += '<h2>1 · Main plan (your priority)</h2>';
    if (plan.mainPlan.length) {
      html += '<div class="card">' + plan.mainPlan.map(function (t) {
        return '<p style="margin:7px 0"><strong>' + esc(t.name) + '</strong>' +
          (t.status != null ? ' <span class="small muted">— ' + esc(EFDS.STATUS_LABELS[t.status]) + '</span>' : '') +
          '</p>';
      }).join('') +
        '<p class="small muted">From <a href="' + href('plan.html') + '">your study plan</a>. The companion items below exist to serve these topics, not the other way round.</p></div>';
    } else {
      html += '<p class="muted">No topics marked “Currently studying”. Update <a href="' + href('plan.html') + '">your plan</a> and this view will organise itself around it.</p>';
    }

    if (plan.revisionOnly) {
      html += '<div class="info-banner">Revision-only mode is on — no new companion lessons this week. The revision queue is on the <a href="' + href('dashboard.html') + '">dashboard</a>.</div>';
    } else {
      html += '<h2>2 · EFDS reinforcement</h2>';
      html += plan.reinforcement.length ? plan.reinforcement.map(function (r) { return lessonRow(r, 'reinforce'); }).join('')
        : '<p class="muted">Nothing suitable is unlocked this week — that usually means the main plan should simply continue.</p>';

      html += '<h2>3 · Applied practice</h2>';
      html += plan.applied.length ? plan.applied.map(function (r) { return lessonRow(r, 'applied'); }).join('')
        : '<p class="muted">No applied lesson recommended yet.</p>';

      html += '<h2>4 · Interview card of the week</h2>';
      if (plan.interview) {
        html += '<div class="card flat" style="margin:10px 0"><div class="badge-row"><span class="badge purple stretch">~10 min</span></div>' +
          '<h3 style="font-size:15.5px;margin:6px 0 4px"><a href="' + href('interview-prep.html') + '#' + plan.interview.card.id + '">' +
          esc(plan.interview.card.title) + '</a></h3>' +
          '<p class="small muted" style="margin:0">' + esc(plan.interview.reason || 'Prerequisites met — practise saying it out loud.') + '</p></div>';
      } else {
        html += '<p class="muted">No card is fully unlocked yet.</p>';
      }

      html += '<h2>5 · Optional stretch</h2>';
      if (plan.stretch) {
        html += lessonRow(plan.stretch, 'stretch') +
          '<p class="small muted">Genuinely optional. Skipping it costs nothing.</p>';
      } else {
        html += '<p class="muted">' + (settings.stretchEnabled ? 'No stretch item this week.' : 'Stretch content is switched off in Settings.') + '</p>';
      }
    }

    var cap = settings.maxCompanionMinutesPerDay * settings.studyDays.length;
    html += '<h2>Workload check</h2><div class="card"><div class="stat-tiles">' +
      '<div class="stat-tile"><div class="sv">' + Math.round(plan.mainPlanMinutes / 60) + ' h</div><div class="sl">Main plan</div></div>' +
      '<div class="stat-tile"><div class="sv">' + plan.companionMinutes + ' m</div><div class="sl">Companion total</div></div>' +
      '<div class="stat-tile"><div class="sv">' + cap + ' m</div><div class="sl">Companion budget</div></div>' +
      '</div>';
    (plan.warnings || []).forEach(function (w) { html += '<div class="warn-banner small">' + esc(w) + '</div>'; });
    if (!(plan.warnings || []).length) html += '<p class="small muted">This selection fits your limits (' + settings.maxCompanionLessonsPerWeek + ' substantial companion lessons per week, ' + settings.maxCompanionMinutesPerDay + ' min/day across ' + settings.studyDays.join(', ') + ').</p>';
    html += '</div>';

    root.innerHTML = html;
  }

  document.addEventListener('DOMContentLoaded', render);
  document.addEventListener('efds:change', function () {
    if (document.getElementById('weekly-root')) render();
  });
})();
