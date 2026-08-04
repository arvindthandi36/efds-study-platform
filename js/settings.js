/* ============================================================
   settings.js — workload protection & study constraints UI.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};

  function render() {
    var root = document.getElementById('settings-root');
    if (!root) return;
    var s = EFDS.settings.get();
    var DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    root.innerHTML =
      '<div class="card"><h3>Companion workload limits</h3>' +
      '<p class="small muted">These caps protect your main plan. The weekly view and recommendations respect them; nothing here creates pressure to do more.</p>' +
      '<div class="field-row">' +
      '<div class="field"><label for="st-mins">Max companion minutes per study day</label><input type="number" id="st-mins" min="0" max="240" value="' + s.maxCompanionMinutesPerDay + '"></div>' +
      '<div class="field"><label for="st-lessons">Max substantial companion lessons per week</label><input type="number" id="st-lessons" min="0" max="7" value="' + s.maxCompanionLessonsPerWeek + '"></div>' +
      '<div class="field"><label for="st-main">Planned main-plan minutes per week</label><input type="number" id="st-main" min="0" max="3000" step="30" value="' + s.mainPlanMinutesPerWeek + '"></div>' +
      '</div>' +
      '<div class="field"><label>Preferred study days</label><div style="display:flex;gap:12px;flex-wrap:wrap">' +
      DAYS.map(function (d) {
        return '<label><input type="checkbox" data-day="' + d + '"' + (s.studyDays.indexOf(d) !== -1 ? ' checked' : '') + '> ' + d + '</label>';
      }).join('') + '</div></div></div>' +

      '<div class="card" style="margin-top:16px"><h3>Modes</h3>' +
      [['lightDay', 'Light-day setting', 'Today only: suggest just the ~10-minute interview card.'],
       ['examPeriod', 'Exam-period setting', 'Revision of familiar material only; no new companion lessons.'],
       ['paused', 'Pause EFDS companion', 'Stops all companion recommendations. Your data is untouched.'],
       ['revisionOnly', 'Revision-only mode', 'Recommendations come exclusively from your revision queue.'],
       ['stretchEnabled', 'Show optional stretch content', 'Untick to hide stretch suggestions entirely.']
      ].map(function (row) {
        return '<div class="field"><label><input type="checkbox" id="st-' + row[0] + '"' + (s[row[0]] ? ' checked' : '') + '> <strong>' + row[1] + '</strong> — <span class="muted">' + row[2] + '</span></label></div>';
      }).join('') + '</div>' +

      '<div class="card" style="margin-top:16px"><h3>Appearance</h3>' +
      '<p><button class="btn secondary" id="st-theme">Toggle dark / light mode</button> <span class="small muted">Also available from the 🌙 button in the top bar.</span></p></div>' +
      '<p class="small muted" id="st-status" role="status" style="margin-top:12px"></p>';

    function save() {
      var days = [];
      root.querySelectorAll('[data-day]').forEach(function (cb) { if (cb.checked) days.push(cb.dataset.day); });
      EFDS.settings.set({
        maxCompanionMinutesPerDay: parseInt(document.getElementById('st-mins').value, 10) || 0,
        maxCompanionLessonsPerWeek: parseInt(document.getElementById('st-lessons').value, 10) || 0,
        mainPlanMinutesPerWeek: parseInt(document.getElementById('st-main').value, 10) || 0,
        studyDays: days,
        lightDay: document.getElementById('st-lightDay').checked,
        examPeriod: document.getElementById('st-examPeriod').checked,
        paused: document.getElementById('st-paused').checked,
        revisionOnly: document.getElementById('st-revisionOnly').checked,
        stretchEnabled: document.getElementById('st-stretchEnabled').checked
      });
      document.getElementById('st-status').textContent = 'Saved ✓ — the dashboard and weekly view now use these settings.';
    }
    root.querySelectorAll('input').forEach(function (el) { el.addEventListener('change', save); });
    document.getElementById('st-theme').addEventListener('click', EFDS.theme.toggle);
  }

  document.addEventListener('DOMContentLoaded', render);
})();
