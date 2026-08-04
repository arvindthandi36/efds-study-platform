/* ============================================================
   render.js — renderers for data-driven pages.
   A page opts in via <body data-render="year" data-section="year1">
   etc. All renderers read the shared data files + engine.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};
  var esc = function (s) { return EFDS.esc(s); };
  var href = function (u) { return EFDS.href(u); };

  function badge(text, cls) { return '<span class="badge ' + cls + '">' + esc(text) + '</span>'; }
  function readinessBadge(st, stretch) {
    if (st === 'completed') return badge('Completed', 'completed');
    if (stretch && st === 'ready') return badge('Optional stretch', 'stretch');
    if (st === 'ready') return badge('Ready', 'ready');
    if (st === 'nearly') return badge('Nearly ready', 'nearly');
    return badge('Locked', 'locked');
  }
  function contentStatusBadge(cs) {
    if (!cs) return '';
    return badge('Content: ' + cs, 'status-' + cs);
  }
  function statusBadge(s) {
    if (!s) return '';
    return badge(s.charAt(0).toUpperCase() + s.slice(1), s);
  }

  function moduleCard(m) {
    var st = EFDS.engine.moduleStatus(m);
    var mc = EFDS.progress.moduleCompletion(m.id);
    var md = (EFDS.moduleData || {})[m.id] || {};
    var lessonCount = (md.lessons || []).length;
    var reqHtml = '';
    if (m.required && m.required.length) {
      var ev = EFDS.engine.evalReqs(m.required);
      reqHtml = '<div class="small muted" style="margin-top:6px">Needs: ' + m.required.map(function (r) {
        var t = EFDS.plan.topic(r.topic);
        var missing = ev.missing.some(function (x) { return x.topic === r.topic; });
        return '<span style="' + (missing ? '' : 'text-decoration:none') + '">' +
          (missing ? '🔒 ' : '✓ ') + esc(t ? t.name : r.topic) + '</span>';
      }).join(' · ') + '</div>';
    }
    return '<a class="card clickable" href="' + href(m.url) + '">' +
      '<div class="badge-row">' +
      (m.sectionId === 'foundation' ? badge(m.role || 'Support lesson', 'main-plan') : statusBadge(m.status)) +
      readinessBadge(st) +
      (m.difficulty ? badge(m.difficulty, 'diff-' + m.difficulty) : '') +
      contentStatusBadge(m.contentStatus) +
      '</div>' +
      '<h3 style="margin:6px 0 4px;font-size:16.5px">' + esc(m.title) + '</h3>' +
      '<p class="small muted" style="margin:4px 0 8px">' + esc(m.description || '').slice(0, 190) +
      ((m.description || '').length > 190 ? '…' : '') + '</p>' +
      '<div class="small muted">' +
      (m.term ? esc(m.term) + ' · ' : '') +
      (m.credits ? esc(m.credits) + ' · ' : '') +
      (lessonCount ? lessonCount + ' lessons · ' : '') +
      ((m.topics || []).length ? m.topics.length + ' topics' : '') +
      '</div>' +
      (mc ? '<div class="progressbar" style="margin-top:10px" data-progress-module="' + m.id + '"><span style="width:' + mc.pct + '%"></span></div>' : '') +
      reqHtml + '</a>';
  }
  EFDS.moduleCard = moduleCard;

  function section(id) {
    return ((EFDS.curriculum || {}).sections || []).filter(function (s) { return s.id === id; })[0];
  }

  /* ---------------- year hub ---------------- */
  function renderYear(root, sectionId) {
    var sec = section(sectionId);
    if (!sec) { root.innerHTML = '<div class="warn-banner">Curriculum data has not loaded. Serve the site from its folder (see README) and refresh.</div>'; return; }
    var html = '';
    if (sec.intro) html += '<p class="lead">' + sec.intro + '</p>';
    if (sec.basedOn) html += '<p class="small muted">Module structure based on: ' + sec.basedOn + ' — see the <a href="' + href('sources.html') + '">source register</a>.</p>';
    var groups = [
      { label: 'Core & compulsory', mods: sec.modules.filter(function (m) { return m.status !== 'elective'; }) },
      { label: 'Electives', mods: sec.modules.filter(function (m) { return m.status === 'elective'; }) }
    ];
    groups.forEach(function (g) {
      if (!g.mods.length) return;
      if (sectionId !== 'foundation') html += '<h2>' + g.label + '</h2>';
      html += '<div class="grid cols-2">' + g.mods.map(moduleCard).join('') + '</div>';
    });
    root.innerHTML = html;
  }

  /* ---------------- foundation hub ---------------- */
  function renderFoundation(root) {
    var sec = section('foundation');
    if (!sec) { root.innerHTML = '<div class="warn-banner">Curriculum data has not loaded.</div>'; return; }
    var roles = ['Core main-plan topic', 'Support lesson', 'Reinforcement lesson', 'EFDS application', 'Optional extension'];
    var html = '<div class="grid cols-2">' + sec.modules.map(moduleCard).join('') + '</div>' +
      '<h2>How the foundation companion works</h2><div class="prose">' +
      '<p>These pages do not restart your mathematics from zero. Each one is labelled with its role relative to your main plan:</p><ul>' +
      roles.map(function (r) { return '<li><strong>' + r + '</strong></li>'; }).join('') +
      '</ul><p>Reach for a foundation page when you want a second explanation, a universal checklist, extra worked examples, targeted error correction or revision questions — then return to your main sequence.</p></div>';
    root.innerHTML = html;
  }

  /* ---------------- subject page ---------------- */
  function renderSubject(root, subjectId) {
    var subj = (EFDS.subjects || []).filter(function (s) { return s.id === subjectId; })[0];
    if (!subj) return;
    var html = '<p class="lead">' + esc(subj.blurb) + '</p>';

    var mods = EFDS.modulesAll().filter(function (m) { return (m.subjects || []).indexOf(subjectId) !== -1; });
    var foundation = mods.filter(function (m) { return m.sectionId === 'foundation'; });
    var years = ['year1', 'year2', 'year3'];
    if (foundation.length) {
      html += '<h2>Foundation companion</h2><div class="grid cols-2">' + foundation.map(moduleCard).join('') + '</div>';
    }
    years.forEach(function (y) {
      var ym = mods.filter(function (m) { return m.sectionId === y; });
      if (!ym.length) return;
      html += '<h2>' + (section(y) || { title: y }).title + '</h2><div class="grid cols-2">' + ym.map(moduleCard).join('') + '</div>';
    });

    var lessons = EFDS.lessonsAll().filter(function (L) {
      return (L.domains || []).indexOf(subjectId) !== -1 && L.url;
    });
    if (lessons.length) {
      html += '<h2>Lessons in this subject</h2><div class="table-wrap"><table><thead><tr><th>Lesson</th><th>Type</th><th>Time</th><th>Status</th></tr></thead><tbody>';
      lessons.forEach(function (L) {
        var st = EFDS.engine.lessonStatus(L);
        html += '<tr><td><a href="' + href(L.url) + '">' + esc(L.title) + '</a></td>' +
          '<td>' + esc(L.type || '') + '</td><td>' + (L.estMinutes ? L.estMinutes + ' min' : '—') + '</td>' +
          '<td>' + readinessBadge(st, L.stretch) + '</td></tr>';
      });
      html += '</tbody></table></div>';
    }

    var res = (EFDS.resources || []).filter(function (r) { return (r.subjects || []).indexOf(subjectId) !== -1; }).slice(0, 8);
    if (res.length) {
      html += '<h2>Selected resources</h2><ul>' + res.map(function (r) {
        return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.title) + '</a> <span class="muted small">(' + esc(r.provider) + ')</span></li>';
      }).join('') + '</ul><p><a href="' + href('resources.html') + '">Full resource library →</a></p>';
    }
    var projs = (EFDS.projects || []).filter(function (p) { return (p.subjects || []).indexOf(subjectId) !== -1; });
    if (projs.length) {
      html += '<h2>Related projects</h2><ul>' + projs.map(function (p) {
        return '<li><a href="' + href('projects.html') + '#' + p.id + '">' + esc(p.title) + '</a> ' + readinessBadge(EFDS.engine.projectStatus(p)) + '</li>';
      }).join('') + '</ul>';
    }
    root.innerHTML = html;
  }

  /* ---------------- curriculum map ---------------- */
  function renderCurriculum(root) {
    var cur = EFDS.curriculum;
    if (!cur) { root.innerHTML = '<div class="warn-banner">Curriculum data has not loaded.</div>'; return; }
    var filterBar = '<div class="card flat" style="margin-bottom:18px"><div class="field-row">' +
      '<div class="field"><label for="cf-year">Year</label><select id="cf-year"><option value="">All</option>' +
      cur.sections.map(function (s) { return '<option value="' + s.id + '">' + esc(s.title) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="cf-subject">Subject</label><select id="cf-subject"><option value="">All</option>' +
      (EFDS.subjects || []).map(function (s) { return '<option value="' + s.id + '">' + esc(s.title) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="cf-status">Module status</label><select id="cf-status"><option value="">All</option><option value="core">Core</option><option value="compulsory">Compulsory</option><option value="elective">Elective</option></select></div>' +
      '<div class="field"><label for="cf-diff">Difficulty</label><select id="cf-diff"><option value="">All</option><option>foundation</option><option>introductory</option><option>intermediate</option><option>advanced</option></select></div>' +
      '<div class="field"><label for="cf-ready">Readiness</label><select id="cf-ready"><option value="">All</option><option value="ready">Ready</option><option value="nearly">Nearly ready</option><option value="locked">Locked</option><option value="completed">Completed</option></select></div>' +
      '</div></div><div id="cf-out"></div>';
    root.innerHTML = filterBar;

    function paint() {
      var fy = document.getElementById('cf-year').value;
      var fs = document.getElementById('cf-subject').value;
      var fst = document.getElementById('cf-status').value;
      var fd = document.getElementById('cf-diff').value;
      var fr = document.getElementById('cf-ready').value;
      var out = '';
      cur.sections.forEach(function (sec) {
        if (fy && sec.id !== fy) return;
        var mods = sec.modules.filter(function (m) {
          if (fs && (m.subjects || []).indexOf(fs) === -1) return false;
          if (fst && m.status !== fst) return false;
          if (fd && m.difficulty !== fd) return false;
          if (fr && EFDS.engine.moduleStatus(m) !== fr) return false;
          return true;
        });
        if (!mods.length) return;
        out += '<h2>' + esc(sec.title) + (sec.basedOn ? ' <span class="small muted" style="font-weight:400">· ' + sec.basedOn + '</span>' : '') + '</h2>' +
          '<div class="grid cols-2">' + mods.map(moduleCard).join('') + '</div>';
      });
      document.getElementById('cf-out').innerHTML = out || '<p class="muted">No modules match those filters.</p>';
    }
    ['cf-year', 'cf-subject', 'cf-status', 'cf-diff', 'cf-ready'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', paint);
    });
    paint();
  }

  /* ---------------- applications map ---------------- */
  function renderMappings(root) {
    var maps = EFDS.mappings || [];
    if (!maps.length) { root.innerHTML = '<div class="warn-banner">Mapping data has not loaded.</div>'; return; }
    var html = '';
    maps.forEach(function (m) {
      var t = EFDS.plan.topic(m.topic);
      var lvl = EFDS.plan.level(m.topic);
      html += '<div class="card" style="margin-bottom:16px" id="map-' + m.topic + '">' +
        '<h3 style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' + esc(t ? t.name : m.topic) +
        '<span class="small muted" style="font-weight:400">your level: ' + esc(EFDS.STATUS_LABELS[lvl] || '—') + '</span></h3>';
      (m.applications || []).forEach(function (a) {
        var ok = lvl >= (a.minLevel == null ? 3 : a.minLevel);
        html += '<div class="map-chain">' +
          '<span class="map-node src">' + esc(t ? t.name : m.topic) + '</span><span class="arrow">→</span>' +
          '<span class="map-node">' + esc(a.area) + '</span>' +
          (ok ? badge('Ready', 'ready') : badge('Needs level ' + (a.minLevel == null ? 3 : a.minLevel), 'locked')) +
          '</div><p class="small" style="margin:2px 0 10px">' + a.text +
          (a.example ? ' <em>Example: ' + a.example + '</em>' : '') +
          (a.url ? ' <a href="' + href(a.url) + '">Lesson →</a>' : '') +
          (a.project ? ' · <a href="' + href('projects.html#' + a.project) + '">Project</a>' : '') +
          (a.interviewCard ? ' · <a href="' + href('interview-prep.html#' + a.interviewCard) + '">Interview card</a>' : '') +
          '</p>';
      });
      html += '</div>';
    });
    root.innerHTML = html;
    EFDS.renderMath(root);
  }

  /* ---------------- resources ---------------- */
  function renderResources(root) {
    var res = EFDS.resources || [];
    if (!res.length) { root.innerHTML = '<div class="warn-banner">Resource data has not loaded.</div>'; return; }
    var html = '<div class="card flat" style="margin-bottom:18px"><div class="field-row">' +
      '<div class="field"><label for="rf-subject">Subject</label><select id="rf-subject"><option value="">All</option>' +
      (EFDS.subjects || []).map(function (s) { return '<option value="' + s.id + '">' + esc(s.title) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="rf-diff">Level</label><select id="rf-diff"><option value="">All</option><option>foundation</option><option>introductory</option><option>intermediate</option><option>advanced</option></select></div>' +
      '<div class="field"><label for="rf-ex">Exercises</label><select id="rf-ex"><option value="">Any</option><option value="yes">With exercises</option></select></div>' +
      '<div class="field"><label for="rf-role">Role</label><select id="rf-role"><option value="">Any</option><option value="main-plan">Main plan</option><option value="reinforcement">Reinforcement</option><option value="stretch">Optional extension</option></select></div>' +
      '</div></div><div id="rf-out"></div>';
    root.innerHTML = html;
    function paint() {
      var fs = document.getElementById('rf-subject').value;
      var fd = document.getElementById('rf-diff').value;
      var fe = document.getElementById('rf-ex').value;
      var fr = document.getElementById('rf-role').value;
      var list = res.filter(function (r) {
        if (fs && (r.subjects || []).indexOf(fs) === -1) return false;
        if (fd && r.difficulty !== fd) return false;
        if (fe === 'yes' && !r.hasExercises) return false;
        if (fr && r.role !== fr) return false;
        return true;
      });
      document.getElementById('rf-out').innerHTML = '<div class="grid cols-2">' + list.map(function (r) {
        return '<div class="card"><div class="badge-row">' +
          (r.difficulty ? badge(r.difficulty, 'diff-' + r.difficulty) : '') +
          (r.hasExercises ? badge('Exercises', 'ready') : '') +
          (r.role ? badge(r.role === 'main-plan' ? 'Main plan' : r.role === 'stretch' ? 'Optional extension' : 'Reinforcement', 'main-plan') : '') +
          '</div><h3 style="font-size:15.5px;margin:6px 0 2px"><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.title) + '</a></h3>' +
          '<div class="small muted">' + esc(r.provider) + (r.estStudyTime ? ' · ' + esc(r.estStudyTime) : '') + '</div>' +
          '<p class="small" style="margin:8px 0 4px">' + esc(r.why || '') + '</p>' +
          '<div class="small muted">Topics: ' + esc((r.topics || []).join(', ')) + '</div>' +
          (r.dateVerified ? '<div class="small muted">Link verified ' + esc(r.dateVerified) + '</div>' : '') +
          '</div>';
      }).join('') + '</div>' + (list.length ? '' : '<p class="muted">No resources match those filters.</p>');
    }
    ['rf-subject', 'rf-diff', 'rf-ex', 'rf-role'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', paint);
    });
    paint();
  }

  /* ---------------- projects ---------------- */
  function projectDetail(p) {
    var st = EFDS.engine.projectStatus(p);
    function list(title, arr, fmt) {
      if (!arr || !arr.length) return '';
      return '<h3>' + title + '</h3><ul>' + arr.map(fmt || function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    }
    var reqRows = (p.required || []).map(function (r) {
      var t = EFDS.plan.topic(r.topic);
      var have = EFDS.plan.level(r.topic);
      var ok = have >= (r.level == null ? 3 : r.level);
      return '<tr><td>' + esc(t ? t.name : r.topic) + '</td><td>' + esc(EFDS.STATUS_LABELS[r.level == null ? 3 : r.level]) + '</td>' +
        '<td>' + esc(EFDS.STATUS_LABELS[have] || 'Not assessed') + '</td><td>' + (ok ? '✓' : '🔒') + '</td></tr>';
    }).join('');
    var done = !!EFDS.engine.projectsDone()[p.id];
    return '<div class="card" style="margin-top:16px">' +
      '<div class="badge-row">' + readinessBadge(st) + (p.difficulty ? badge(p.difficulty, 'diff-' + p.difficulty) : '') +
      (p.estHours ? badge('~' + p.estHours + ' h', 'locked') : '') + '</div>' +
      '<h2 style="border:none;margin:8px 0 4px;padding:0">' + esc(p.title) + '</h2>' +
      '<p class="lead" style="font-size:15.5px">' + p.question + '</p>' +
      (st === 'locked' ? '<div class="warn-banner">This project stays locked until the prerequisites below are met — that is deliberate, not a bug. Meet them in your main plan first.</div>' : '') +
      '<h3>Prerequisites from your plan</h3><div class="table-wrap"><table><thead><tr><th>Topic</th><th>Needed</th><th>Your level</th><th></th></tr></thead><tbody>' + reqRows + '</tbody></table></div>' +
      list('Datasets (real, public)', p.datasets, function (d) {
        return '<li><a href="' + esc(d.url) + '" target="_blank" rel="noopener">' + esc(d.name) + '</a>' + (d.note ? ' — ' + esc(d.note) : '') + '</li>';
      }) +
      list('Milestones', p.milestones) +
      list('Mathematics used', p.maths) +
      list('Econometrics / statistics', p.econometrics) +
      list('Coding requirements', p.coding) +
      list('Deliverables', p.deliverables) +
      (p.rubric && p.rubric.length ?
        '<h3>Marking rubric</h3><div class="table-wrap"><table><thead><tr><th>Criterion</th><th>Weight</th><th>What excellent looks like</th></tr></thead><tbody>' +
        p.rubric.map(function (r) { return '<tr><td>' + esc(r.criterion) + '</td><td>' + esc(String(r.weight)) + '%</td><td>' + r.desc + '</td></tr>'; }).join('') +
        '</tbody></table></div>' : '') +
      list('Common errors', p.commonErrors) +
      list('Robustness checks', p.robustness) +
      list('Extension tasks', p.extensions) +
      list('Interview discussion points', p.interviewPoints) +
      (p.github && p.github.length ? '<h3>Suggested repository structure</h3><pre><code>' + esc(p.github.join('\n')) + '</code></pre>' : '') +
      '<button class="btn' + (done ? ' secondary' : '') + '" data-proj-done="' + p.id + '">' + (done ? '✓ Marked as completed' : 'Mark project as completed') + '</button>' +
      '</div>';
  }

  function renderProjects(root) {
    var projects = EFDS.projects || [];
    if (!projects.length) { root.innerHTML = '<div class="warn-banner">Project data has not loaded.</div>'; return; }
    function paint() {
      var sel = location.hash.replace('#', '');
      var chosen = projects.filter(function (p) { return p.id === sel; })[0];
      var html = '<div class="grid cols-3">' + projects.map(function (p) {
        var st = EFDS.engine.projectStatus(p);
        return '<a class="card clickable" href="#' + p.id + '"><div class="badge-row">' + readinessBadge(st) +
          (p.difficulty ? badge(p.difficulty, 'diff-' + p.difficulty) : '') + '</div>' +
          '<h3 style="font-size:15px;margin:6px 0 4px">' + esc(p.title) + '</h3>' +
          '<p class="small muted" style="margin:0">' + esc((p.blurb || p.question || '').replace(/<[^>]*>/g, '')).slice(0, 110) + '…</p></a>';
      }).join('') + '</div>';
      if (chosen) html += projectDetail(chosen);
      else html += '<p class="muted" style="margin-top:18px">Select a project to see its full brief, prerequisite map, rubric and repository structure.</p>';
      root.innerHTML = html;
      root.querySelectorAll('[data-proj-done]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.dataset.projDone;
          EFDS.engine.setProjectDone(id, !EFDS.engine.projectsDone()[id]);
          paint();
        });
      });
      EFDS.renderMath(root);
      if (chosen) {
        var det = root.querySelector('.card[style]');
      }
    }
    window.addEventListener('hashchange', paint);
    paint();
  }

  /* ---------------- interview prep ---------------- */
  function renderInterview(root) {
    var cards = EFDS.interviewCards || [];
    if (!cards.length) { root.innerHTML = '<div class="warn-banner">Interview data has not loaded.</div>'; return; }
    function paint() {
      var sel = location.hash.replace('#', '');
      var html = '<div class="grid cols-3">' + cards.map(function (c) {
        var st = EFDS.engine.cardStatus(c);
        var mastered = !!EFDS.engine.cardsMastered()[c.id];
        return '<a class="card clickable" href="#' + c.id + '" id="card-link-' + c.id + '">' +
          '<div class="badge-row">' + (mastered ? badge('Interview-ready', 'completed') : readinessBadge(st)) + '</div>' +
          '<h3 style="font-size:15px;margin:6px 0 2px">' + esc(c.title) + '</h3>' +
          '<p class="small muted" style="margin:0">' + esc(c.tenSecond || '') + '</p></a>';
      }).join('') + '</div>';
      var chosen = cards.filter(function (c) { return c.id === sel; })[0];
      if (chosen) {
        var c = chosen;
        var mastered = !!EFDS.engine.cardsMastered()[c.id];
        var planT = c.planTopic ? EFDS.plan.topic(c.planTopic) : null;
        function sec(t, body) { return body ? '<h3>' + t + '</h3><div class="prose">' + body + '</div>' : ''; }
        html += '<div class="card" style="margin-top:18px" id="' + c.id + '">' +
          '<h2 style="border:none;padding:0;margin:0 0 6px">' + esc(c.title) + '</h2>' +
          (planT ? '<div class="box connect"><div class="box-title">Main-plan connection</div>' +
            'Linked to <strong>' + esc(planT.name) + '</strong> in your plan (your level: ' +
            esc(EFDS.STATUS_LABELS[EFDS.plan.level(c.planTopic)]) + ').</div>' : '') +
          sec('Ten-second answer', '<p><em>' + c.tenSecond + '</em></p>') +
          sec('Plain-English explanation', c.plain) +
          sec('Technical explanation', c.technical) +
          sec('Simple example', c.example) +
          (c.assumptions && c.assumptions.length ? sec('Assumptions', '<ul><li>' + c.assumptions.join('</li><li>') + '</li></ul>') : '') +
          (c.limitations && c.limitations.length ? sec('Limitations', '<ul><li>' + c.limitations.join('</li><li>') + '</li></ul>') : '') +
          sec('Natural interview answer', c.natural) +
          (c.followUps && c.followUps.length ? sec('Likely follow-ups',
            c.followUps.map(function (f) {
              return '<details class="collapse"><summary>' + esc(f.q) + '</summary><div>' + f.a + '</div></details>';
            }).join('')) : '') +
          (c.mistakes && c.mistakes.length ? sec('Mistakes to avoid', '<ul><li>' + c.mistakes.join('</li><li>') + '</li></ul>') : '') +
          '<button class="btn' + (mastered ? ' secondary' : '') + '" data-card-master="' + c.id + '">' +
          (mastered ? '✓ Marked interview-ready' : 'I can explain this — mark interview-ready') + '</button></div>';
      }
      root.innerHTML = html;
      root.querySelectorAll('[data-card-master]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.dataset.cardMaster;
          EFDS.engine.setCardMastered(id, !EFDS.engine.cardsMastered()[id]);
          paint();
        });
      });
      EFDS.renderMath(root);
    }
    window.addEventListener('hashchange', paint);
    paint();
  }

  /* ---------------- assessments ---------------- */
  function renderAssessments(root) {
    var A = EFDS.assessments || {};
    var html = '';
    html += '<h2>Practice classifications</h2><div class="table-wrap"><table><thead><tr><th>Score</th><th>Indicative level</th></tr></thead><tbody>' +
      '<tr><td>70–100%</td><td>First-class level</td></tr><tr><td>60–69%</td><td>Upper-second level</td></tr>' +
      '<tr><td>50–59%</td><td>Lower-second level</td></tr><tr><td>40–49%</td><td>Third-class level</td></tr>' +
      '<tr><td>Below 40%</td><td>Further study recommended</td></tr></tbody></table></div>' +
      '<p class="small muted">These are practice classifications for self-calibration only — they are not official Imperial grade boundaries.</p>';

    function quizBlock(list, title, blurb) {
      if (!list || !list.length) return '';
      var h = '<h2>' + title + '</h2><p class="muted">' + blurb + '</p>';
      list.forEach(function (d, i) {
        h += '<details class="collapse" ' + '><summary>' + esc(d.title) +
          (d.estMinutes ? ' · ' + d.estMinutes + ' min' : '') + '</summary><div class="assessment-slot" data-kind="quiz" data-idx="' + i + '" data-list="' + title + '"></div></details>';
      });
      return h;
    }
    html += quizBlock(A.diagnostics, 'Diagnostic tests', 'Short tests that estimate where you are. Results update your plan levels only if you choose to apply them.');
    html += quizBlock(A.exams, 'Timed mock assessments', 'Exam-style, with suggested time limits and practice classifications.');

    function psEntry(ps) {
      var ev = EFDS.engine.evalReqs(ps.required);
      var mod = ps.moduleId ? EFDS.moduleById(ps.moduleId) : null;
      return '<details class="collapse" id="ps-' + esc(ps.id) + '"><summary>' + esc(ps.title) +
        ' <span class="badge-row" style="display:inline-flex;margin-left:8px">' +
        (ps.level ? badge(ps.level, ps.level === 'exam' ? 'diff-advanced' : ps.level === 'intermediate' ? 'diff-intermediate' : 'diff-foundation') : '') +
        (ps.marks ? badge(ps.marks + ' marks', 'locked') : '') +
        (ps.estMinutes ? badge('~' + ps.estMinutes + ' min', 'locked') : '') +
        (ev.met ? '' : badge('🔒 not ready yet', 'locked')) +
        '</span></summary><div>' +
        (mod ? '<p class="small muted">Belongs to <a href="' + href(mod.url) + '">' + esc(mod.title) + '</a>.</p>' : '') +
        (ev.met ? '' : '<div class="warn-banner">Prerequisites not yet met: ' + ev.missing.map(function (m) { return esc(m.name); }).join(', ') + '. You can read it, but it is not recommended yet.</div>') +
        '<div class="prose">' + (ps.brief || '') + (ps.questionsHtml || '') + '</div>' +
        (ps.markScheme ? '<details class="solution"><summary>Mark scheme</summary><div>' + ps.markScheme + '</div></details>' : '') +
        (ps.solutionsHtml ? '<details class="solution"><summary>Complete solutions</summary><div>' + ps.solutionsHtml + '</div></details>' : '') +
        (ps.commonErrors && ps.commonErrors.length ? '<h4>Common wrong turns</h4><ul><li>' + ps.commonErrors.join('</li><li>') + '</li></ul>' : '') +
        '</div></details>';
    }

    function problemSetBlock(sets) {
      if (!sets.length) return '';
      var subjectsPresent = {};
      sets.forEach(function (ps) { if (ps.subject) subjectsPresent[ps.subject] = true; });
      var h = '<h2 id="problem-sets">Problem sets & practice sheets</h2>' +
        '<p class="muted">' + sets.length + ' multi-part written sets with mark schemes and complete solutions. Foundation ladders run foundation → intermediate → exam standard; module sets mirror each module\'s coverage.</p>' +
        '<div class="field-row" style="margin-bottom:10px">' +
        '<div class="field"><label for="psf-subject">Subject</label><select id="psf-subject"><option value="">All</option>' +
        Object.keys(subjectsPresent).sort().map(function (s) {
          var sub = (EFDS.subjects || []).filter(function (x) { return x.id === s; })[0];
          return '<option value="' + s + '">' + esc(sub ? sub.title : s) + '</option>';
        }).join('') + '</select></div>' +
        '<div class="field"><label for="psf-level">Level</label><select id="psf-level"><option value="">All</option><option value="foundation">Foundation</option><option value="intermediate">Intermediate</option><option value="exam">Exam standard</option></select></div>' +
        '<div class="field"><label for="psf-ready">Readiness</label><select id="psf-ready"><option value="">All</option><option value="ready">Ready for me</option></select></div>' +
        '</div><div id="psf-out"></div>';
      /* painting handled after injection via paintProblemSets() */
      setTimeout(function () {
        function paintPS() {
          var fs = document.getElementById('psf-subject').value;
          var fl = document.getElementById('psf-level').value;
          var fr = document.getElementById('psf-ready').value;
          var list = sets.filter(function (ps) {
            if (fs && ps.subject !== fs) return false;
            if (fl && (ps.level || '') !== fl) return false;
            if (fr === 'ready' && !EFDS.engine.evalReqs(ps.required).met) return false;
            return true;
          });
          document.getElementById('psf-out').innerHTML =
            list.map(psEntry).join('') || '<p class="muted">No sets match those filters.</p>';
          EFDS.renderMath(document.getElementById('psf-out'));
          var target = location.hash && location.hash.indexOf('#ps-') === 0 ? document.getElementById(location.hash.slice(1)) : null;
          if (target) { target.open = true; target.scrollIntoView({ block: 'start' }); }
        }
        ['psf-subject', 'psf-level', 'psf-ready'].forEach(function (id) {
          var elx = document.getElementById(id);
          if (elx) elx.addEventListener('input', paintPS);
        });
        paintPS();
      }, 0);
      return h;
    }

    function briefBlock(list, title, blurb) {
      if (!list || !list.length) return '';
      var h = '<h2>' + title + '</h2><p class="muted">' + blurb + '</p>';
      list.forEach(function (ps) {
        var ev = EFDS.engine.evalReqs(ps.required);
        h += '<details class="collapse"><summary>' + esc(ps.title) +
          ' · ' + (ps.marks ? ps.marks + ' marks' : '') + (ps.estMinutes ? ' · ' + ps.estMinutes + ' min' : '') +
          (ev.met ? '' : ' 🔒') + '</summary><div>' +
          (ev.met ? '' : '<div class="warn-banner">Prerequisites not yet met: ' + ev.missing.map(function (m) { return esc(m.name); }).join(', ') + '. You can still read it, but it is not recommended yet.</div>') +
          '<div class="prose">' + (ps.brief || '') + (ps.questionsHtml || '') + '</div>' +
          (ps.markScheme ? '<details class="solution"><summary>Mark scheme</summary><div>' + ps.markScheme + '</div></details>' : '') +
          (ps.solutionsHtml ? '<details class="solution"><summary>Model answers / full solutions</summary><div>' + ps.solutionsHtml + '</div></details>' : '') +
          (ps.commonErrors && ps.commonErrors.length ? '<h4>Common wrong turns</h4><ul><li>' + ps.commonErrors.join('</li><li>') + '</li></ul>' : '') +
          '</div></details>';
      });
      return h;
    }
    html += problemSetBlock(A.problemSets || []);
    html += briefBlock(A.caseStudies, 'Finance case studies & data-analysis reports', 'Applied briefs marked against a rubric.');
    html += briefBlock(A.essays, 'Economics essays', 'Essay questions with marking guidance and model answers.');

    root.innerHTML = html;

    // inject quizzes into their slots when a details is opened (lazy)
    root.querySelectorAll('.assessment-slot').forEach(function (slot) {
      var listName = slot.dataset.list;
      var list = listName === 'Diagnostic tests' ? A.diagnostics : A.exams;
      var d = list[parseInt(slot.dataset.idx, 10)];
      var parentDetails = slot.closest('details');
      parentDetails.addEventListener('toggle', function () {
        if (parentDetails.open && !slot.dataset.done) {
          slot.dataset.done = '1';
          EFDS.quiz.inject(slot, d.quiz, { moduleId: d.moduleId, subject: d.subject });
        }
      });
    });
    EFDS.renderMath(root);
  }

  /* ---------------- dispatch ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    var body = document.body;
    var mode = body.dataset.render;
    if (!mode) return;
    var root = document.getElementById('render-root');
    if (!root) return;
    if (mode === 'year') renderYear(root, body.dataset.section);
    else if (mode === 'foundation') renderFoundation(root);
    else if (mode === 'subject') renderSubject(root, body.dataset.subject);
    else if (mode === 'curriculum') renderCurriculum(root);
    else if (mode === 'mappings') renderMappings(root);
    else if (mode === 'resources') renderResources(root);
    else if (mode === 'projects') renderProjects(root);
    else if (mode === 'interview') renderInterview(root);
    else if (mode === 'assessments') renderAssessments(root);
  });
})();
