/* ============================================================
   core.js — shell shared by every page.
   Responsibilities: storage, theme, sidebar/topbar/footer
   injection, current-plan access, EFDS lesson progress,
   bookmarks, notes, recent lessons, search overlay,
   copy-code buttons, export/import/reset, KaTeX re-render.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};
  var NS = 'efds:v1:';

  /* ---------------- storage ---------------- */
  var store = EFDS.store = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem(NS + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem(NS + key, JSON.stringify(value)); } catch (e) {}
      document.dispatchEvent(new CustomEvent('efds:change', { detail: { key: key } }));
    },
    remove: function (key) {
      try { localStorage.removeItem(NS + key); } catch (e) {}
    },
    allKeys: function () {
      var out = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(NS) === 0) out.push(k.slice(NS.length));
      }
      return out;
    }
  };

  /* ---------------- base path ----------------
     Computed from this script's own src ("../js/core.js" → "../"). */
  var base = '';
  (function () {
    var scripts = document.querySelectorAll('script[src]');
    for (var i = 0; i < scripts.length; i++) {
      var m = scripts[i].getAttribute('src').match(/^((?:\.\.\/)*)js\/core\.js$/);
      if (m) { base = m[1]; return; }
    }
  })();
  EFDS.base = base;
  function href(path) { return base + path; }
  EFDS.href = href;

  /* ---------------- tiny DOM helpers ---------------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function el(tag, attrs, html) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') node.className = attrs[k];
      else if (k.indexOf('on') === 0) node.addEventListener(k.slice(2), attrs[k]);
      else node.setAttribute(k, attrs[k]);
    });
    if (html != null) node.innerHTML = html;
    return node;
  }
  EFDS.esc = esc; EFDS.el = el;

  EFDS.renderMath = function (root) {
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(root || document.body, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '\\(', right: '\\)', display: false }
          ],
          throwOnError: false
        });
      } catch (e) {}
    }
  };

  /* ---------------- theme ---------------- */
  EFDS.theme = {
    current: function () { return document.documentElement.dataset.theme || 'light'; },
    toggle: function () {
      var next = EFDS.theme.current() === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      store.set('theme', next);
      var btn = document.getElementById('theme-btn');
      if (btn) btn.textContent = next === 'dark' ? '☀️' : '🌙';
    }
  };

  /* ---------------- current plan ---------------- */
  var planCache = null;
  EFDS.plan = {
    get: function () {
      if (planCache) return planCache;
      var saved = store.get('plan', null);
      if (saved && saved.topics && saved.topics.length) { planCache = saved; return saved; }
      planCache = JSON.parse(JSON.stringify(EFDS.defaultPlan || { topics: [] }));
      return planCache;
    },
    save: function (plan) {
      planCache = plan || planCache;
      store.set('plan', planCache);
    },
    topic: function (id) {
      var t = EFDS.plan.get().topics.filter(function (t) { return t.id === id; });
      return t.length ? t[0] : null;
    },
    /* effective mastery level 0–5; unassessed counts as 0 */
    level: function (id) {
      var t = EFDS.plan.topic(id);
      if (!t || t.status === null || t.status === undefined) return 0;
      return t.status;
    },
    assessed: function (id) {
      var t = EFDS.plan.topic(id);
      return !!t && t.status !== null && t.status !== undefined;
    },
    resetToDefault: function () {
      planCache = JSON.parse(JSON.stringify(EFDS.defaultPlan));
      store.set('plan', planCache);
    },
    invalidate: function () { planCache = null; }
  };

  /* ---------------- registries ---------------- */
  EFDS.modulesAll = function () {
    var out = [];
    var cur = EFDS.curriculum;
    if (cur && cur.sections) cur.sections.forEach(function (sec) {
      (sec.modules || []).forEach(function (m) {
        m.sectionId = sec.id; m.sectionTitle = sec.title;
        out.push(m);
      });
    });
    return out;
  };
  EFDS.moduleById = function (id) {
    var hit = EFDS.modulesAll().filter(function (m) { return m.id === id; });
    return hit.length ? hit[0] : null;
  };
  /* every registered lesson across all module data parts */
  EFDS.lessonsAll = function () {
    var out = [];
    var md = EFDS.moduleData || {};
    Object.keys(md).forEach(function (mid) {
      (md[mid].lessons || []).forEach(function (L) {
        L.moduleId = mid;
        out.push(L);
      });
    });
    return out;
  };
  EFDS.lessonById = function (id) {
    var hit = EFDS.lessonsAll().filter(function (L) { return L.id === id; });
    return hit.length ? hit[0] : null;
  };

  /* ---------------- EFDS progress (separate from plan) ---------------- */
  EFDS.progress = {
    lessons: function () { return store.get('lessons', {}); },
    isLessonDone: function (id) { return !!EFDS.progress.lessons()[id]; },
    setLessonDone: function (id, done) {
      var m = EFDS.progress.lessons();
      if (done) m[id] = new Date().toISOString().slice(0, 10);
      else delete m[id];
      store.set('lessons', m);
      recordActivity();
    },
    topics: function () { return store.get('topics', {}); },
    isTopicDone: function (id) { return !!EFDS.progress.topics()[id]; },
    setTopicDone: function (id, done) {
      var m = EFDS.progress.topics();
      if (done) m[id] = new Date().toISOString().slice(0, 10);
      else delete m[id];
      store.set('topics', m);
      recordActivity();
    },
    moduleCompletion: function (moduleId) {
      var mod = EFDS.moduleById(moduleId);
      if (!mod || !mod.topics || !mod.topics.length) return null;
      var done = 0, t = EFDS.progress.topics();
      mod.topics.forEach(function (tp) { if (t[moduleId + '/' + tp.slug]) done++; });
      return { done: done, total: mod.topics.length, pct: Math.round(100 * done / mod.topics.length) };
    },
    quizzes: function () { return store.get('quiz', {}); },
    /* Records a quiz result. `pct` is retained as the primary metric so that
       progress saved before the August 2026 answer-generation refactor keeps
       working unchanged. Marks-based fields are additive and optional:
         earned/available  marks scored out of marks offered
         attempted         questions the learner actually answered
         selfMarked        questions the learner marked themselves
       `mastered` distinguishes a genuinely completed attempt (everything
       attempted, at least 70% of marks) from a partial one, so the dashboard
       can tell "looked at" apart from "can do". */
    saveQuiz: function (id, result) {
      var q = EFDS.progress.quizzes();
      var prev = q[id] || { attempts: 0, best: 0 };
      var rec = {
        attempts: prev.attempts + 1,
        best: Math.max(prev.best, result.pct),
        last: result.pct,
        lastDate: new Date().toISOString().slice(0, 10),
        moduleId: result.moduleId || null,
        subject: result.subject || null
      };
      if (result.available != null) {
        rec.earned = result.earned;
        rec.available = result.available;
        rec.attempted = result.attempted;
        rec.selfMarked = result.selfMarked;
        rec.mastered = prev.mastered || (result.attempted === result.questions && result.pct >= 70) || false;
      } else if (prev.mastered) {
        rec.mastered = true;
      }
      q[id] = rec;
      store.set('quiz', q);
      recordActivity();
    }
  };

  /* activity days: used for workload view only — no streak pressure */
  function recordActivity() {
    var days = store.get('days', {});
    var today = new Date().toISOString().slice(0, 10);
    if (!days[today]) { days[today] = true; store.set('days', days); }
  }
  EFDS.recordActivity = recordActivity;

  /* mistake log (auto from quizzes + manual from plan editor) */
  EFDS.mistakes = {
    all: function () { return store.get('mistakes', []); },
    log: function (entry) {
      var m = EFDS.mistakes.all();
      m.push(Object.assign({ date: new Date().toISOString().slice(0, 10) }, entry));
      if (m.length > 400) m = m.slice(-400);
      store.set('mistakes', m);
    },
    countsByPattern: function () {
      var counts = {};
      EFDS.mistakes.all().forEach(function (m) {
        if (m.pattern) counts[m.pattern] = (counts[m.pattern] || 0) + 1;
      });
      return counts;
    }
  };

  /* bookmarks / notes / recent */
  EFDS.bookmarks = {
    all: function () { return store.get('bookmarks', []); },
    has: function (id) { return EFDS.bookmarks.all().indexOf(id) !== -1; },
    toggle: function (id) {
      var b = EFDS.bookmarks.all();
      var i = b.indexOf(id);
      if (i === -1) b.push(id); else b.splice(i, 1);
      store.set('bookmarks', b);
      return i === -1;
    }
  };
  EFDS.notes = {
    get: function (id) { return (store.get('notes', {}))[id] || ''; },
    set: function (id, text) {
      var n = store.get('notes', {});
      if (text) n[id] = text; else delete n[id];
      store.set('notes', n);
    },
    all: function () { return store.get('notes', {}); }
  };
  EFDS.recent = {
    all: function () { return store.get('recent', []); },
    push: function (id, title) {
      var r = EFDS.recent.all().filter(function (x) { return x.id !== id; });
      r.unshift({ id: id, title: title, ts: new Date().toISOString() });
      store.set('recent', r.slice(0, 12));
    }
  };

  /* ---------------- settings (incl. workload protection) ---------------- */
  var DEFAULT_SETTINGS = {
    maxCompanionMinutesPerDay: 45,
    maxCompanionLessonsPerWeek: 2,
    studyDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    lightDay: false,
    examPeriod: false,
    paused: false,
    revisionOnly: false,
    stretchEnabled: true,
    mainPlanMinutesPerWeek: 420
  };
  EFDS.settings = {
    get: function () { return Object.assign({}, DEFAULT_SETTINGS, store.get('settings', {})); },
    set: function (patch) {
      store.set('settings', Object.assign({}, store.get('settings', {}), patch));
    },
    defaults: DEFAULT_SETTINGS
  };

  /* ---------------- export / import / reset ---------------- */
  EFDS.exportAll = function () {
    var out = { exportedAt: new Date().toISOString(), version: 1, data: {} };
    store.allKeys().forEach(function (k) { out.data[k] = store.get(k, null); });
    return JSON.stringify(out, null, 2);
  };
  EFDS.importAll = function (json) {
    var parsed = JSON.parse(json); // throws on malformed input — caller handles
    if (!parsed || typeof parsed.data !== 'object') throw new Error('Not a valid EFDS export file.');
    Object.keys(parsed.data).forEach(function (k) { store.set(k, parsed.data[k]); });
    planCache = null;
    return Object.keys(parsed.data).length;
  };
  EFDS.resetAll = function () {
    store.allKeys().forEach(function (k) { store.remove(k); });
    planCache = null;
    document.dispatchEvent(new CustomEvent('efds:change', { detail: { key: '*' } }));
  };

  /* ================= UI injection ================= */

  var NAV = [
    { group: 'Overview', items: [
      { t: 'Dashboard', u: 'dashboard.html', i: '📊' },
      { t: 'This week', u: 'weekly.html', i: '🗓️' },
      { t: 'My study plan', u: 'plan.html', i: '🧭' }
    ]},
    { group: 'Programme', items: [
      { t: 'Curriculum map', u: 'curriculum.html', i: '🗺️' },
      { t: 'Applications map', u: 'mappings.html', i: '🔗' },
      { t: 'Foundation companion', u: 'foundation.html', i: '🧱', sec: 'foundation' },
      { t: 'Year 1', u: 'year1.html', i: '1️⃣', sec: 'year1' },
      { t: 'Year 2', u: 'year2.html', i: '2️⃣', sec: 'year2' },
      { t: 'Year 3 & electives', u: 'year3.html', i: '3️⃣', sec: 'year3' }
    ]},
    { group: 'Subjects', items: [] /* filled from EFDS.subjects */ },
    { group: 'Practice', items: [
      { t: 'Assessments', u: 'assessments.html', i: '📝' },
      { t: 'Projects', u: 'projects.html', i: '🚀' },
      { t: 'Flashcards & revision', u: 'flashcards.html', i: '🔁' },
      { t: 'Interview prep', u: 'interview-prep.html', i: '🎤' }
    ]},
    { group: 'Reference', items: [
      { t: 'Resource library', u: 'resources.html', i: '📚' },
      { t: 'Source register', u: 'sources.html', i: '🧾' },
      { t: 'Settings', u: 'settings.html', i: '⚙️' }
    ]}
  ];

  function currentPath() {
    var p = location.pathname.split('/').pop() || 'index.html';
    // include parent dirs relative to site root for content pages
    if (base) {
      var parts = location.pathname.split('/');
      var depth = (base.match(/\.\.\//g) || []).length;
      p = parts.slice(parts.length - 1 - depth).join('/');
    }
    return p;
  }

  function buildSidebar() {
    var sb = document.getElementById('sidebar');
    if (!sb) return;
    var here = currentPath();
    var html = '<a class="brand" href="' + href('index.html') + '">' +
      '<span class="brand-badge">EF</span>' +
      '<span><span class="brand-name">EFDS Companion</span><br>' +
      '<span class="brand-sub">Independent study platform</span></span></a>';

    NAV.forEach(function (g) {
      var items = g.items;
      if (g.group === 'Subjects') {
        items = (EFDS.subjects || []).map(function (s) {
          return { t: s.title, u: s.page, i: s.icon };
        });
      }
      html += '<div class="nav-group"><div class="nav-group-label">' + esc(g.group) + '</div>';
      items.forEach(function (it) {
        var active = here === it.u;
        if (it.sec && EFDS.curriculum) {
          var sec = (EFDS.curriculum.sections || []).filter(function (s) { return s.id === it.sec; })[0];
          var mods = sec ? (sec.modules || []) : [];
          var open = active || mods.some(function (m) { return here === m.url; });
          html += '<details class="nav-expand"' + (open ? ' open' : '') + '>' +
            '<summary><span class="nav-icon">' + it.i + '</span>' + esc(it.t) +
            '<span class="tw">▶</span></summary><div class="nav-sub">' +
            '<a class="nav-item' + (active ? ' active' : '') + '" href="' + href(it.u) + '">Overview</a>';
          mods.forEach(function (m) {
            var mc = EFDS.progress.moduleCompletion(m.id);
            html += '<a class="nav-item' + (here === m.url ? ' active' : '') + '" href="' + href(m.url) + '">' +
              esc(m.shortTitle || m.title) +
              (mc && mc.done ? '<span class="mini-pct">' + mc.pct + '%</span>' : '') + '</a>';
          });
          html += '</div></details>';
        } else {
          html += '<a class="nav-item' + (active ? ' active' : '') + '" href="' + href(it.u) + '">' +
            '<span class="nav-icon">' + it.i + '</span>' + esc(it.t) + '</a>';
        }
      });
      html += '</div>';
    });
    sb.innerHTML = html;
  }

  function buildTopbar() {
    var tb = document.getElementById('topbar');
    if (!tb) return;
    var body = document.body;
    var pageId = body.dataset.pageId || '';
    var title = body.dataset.pageTitle || document.title;
    var crumbs = '<a href="' + href('index.html') + '">Home</a>';
    (body.dataset.crumbs || '').split(';').forEach(function (c) {
      if (!c) return;
      var kv = c.split('|');
      crumbs += '<span class="sep">/</span><a href="' + href(kv[1] || '#') + '">' + esc(kv[0]) + '</a>';
    });
    crumbs += '<span class="sep">/</span><span class="here">' + esc(title) + '</span>';

    tb.innerHTML =
      '<button class="icon-btn hamburger" id="nav-toggle" aria-label="Open navigation">☰</button>' +
      '<nav class="crumbs" aria-label="Breadcrumb">' + crumbs + '</nav>' +
      '<div class="topbar-spacer"></div>' +
      '<button class="search-hint" id="search-btn" aria-label="Search">🔍 <span class="lbl">Search</span> <kbd>⌘K</kbd></button>' +
      (pageId ? '<button class="icon-btn" id="bookmark-btn" aria-label="Bookmark this page" aria-pressed="' + EFDS.bookmarks.has(pageId) + '">' + (EFDS.bookmarks.has(pageId) ? '★' : '☆') + '</button>' : '') +
      (pageId ? '<button class="icon-btn" id="notes-btn" aria-label="My notes for this page">🗒️</button>' : '') +
      '<button class="icon-btn" id="theme-btn" aria-label="Toggle dark mode">' + (EFDS.theme.current() === 'dark' ? '☀️' : '🌙') + '</button>';

    document.getElementById('theme-btn').addEventListener('click', EFDS.theme.toggle);
    document.getElementById('search-btn').addEventListener('click', openSearch);
    var nt = document.getElementById('nav-toggle');
    if (nt) nt.addEventListener('click', function () {
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('sidebar-backdrop').classList.toggle('show');
    });
    var bb = document.getElementById('bookmark-btn');
    if (bb) bb.addEventListener('click', function () {
      var on = EFDS.bookmarks.toggle(pageId);
      bb.textContent = on ? '★' : '☆';
      bb.setAttribute('aria-pressed', on);
    });
    var nb = document.getElementById('notes-btn');
    if (nb) nb.addEventListener('click', function () { openNotesPanel(pageId, title); });
  }

  function buildFooter() {
    var f = document.getElementById('site-footer');
    if (!f) return;
    f.innerHTML =
      '<p><strong>Disclaimer.</strong> This is an independent educational platform based on publicly available information about the Imperial College London BSc Economics, Finance and Data Science curriculum. It is not affiliated with, authorised by or endorsed by Imperial College London.</p>' +
      '<p>All lessons, examples, exercises and assessments are original material. Practice grade classifications are indicative only and are not official Imperial grade boundaries. ' +
      '<a href="' + href('sources.html') + '">Source register</a> · <a href="' + href('tests.html') + '">Self-tests</a></p>';
  }

  /* ---------------- notes panel ---------------- */
  function openNotesPanel(pageId, title) {
    var panel = document.getElementById('side-panel');
    if (!panel) {
      panel = el('div', { id: 'side-panel', role: 'dialog', 'aria-label': 'Notes' });
      document.body.appendChild(panel);
    }
    panel.innerHTML = '<button class="icon-btn" style="float:right" id="sp-close" aria-label="Close">✕</button>' +
      '<h3>Notes — ' + esc(title) + '</h3>' +
      '<p class="small muted">Saved automatically to this browser.</p>' +
      '<textarea id="sp-notes" rows="12" aria-label="Personal notes">' + esc(EFDS.notes.get(pageId)) + '</textarea>';
    panel.classList.add('open');
    document.getElementById('sp-close').addEventListener('click', function () { panel.classList.remove('open'); });
    document.getElementById('sp-notes').addEventListener('input', function (e) {
      EFDS.notes.set(pageId, e.target.value);
    });
  }

  /* ---------------- search ---------------- */
  function buildSearchIndex() {
    var idx = [];
    EFDS.modulesAll().forEach(function (m) {
      idx.push({
        title: m.title, url: m.url, type: m.sectionId === 'foundation' ? 'Foundation lesson' : 'Module',
        year: m.sectionId, subjects: m.subjects || [], difficulty: m.difficulty || '',
        text: (m.description || '') + ' ' + (m.topics || []).map(function (t) { return t.title; }).join(' ')
      });
    });
    EFDS.lessonsAll().forEach(function (L) {
      if (L.url) idx.push({
        title: L.title, url: L.url, type: 'Lesson',
        year: (EFDS.moduleById(L.moduleId) || {}).sectionId || '', subjects: L.domains || [],
        difficulty: L.difficulty || '', text: (L.summary || '')
      });
    });
    (EFDS.projects || []).forEach(function (p) {
      idx.push({ title: p.title, url: 'projects.html#' + p.id, type: 'Project', year: '', subjects: p.subjects || [], difficulty: p.difficulty || '', text: p.question || '' });
    });
    (EFDS.interviewCards || []).forEach(function (c) {
      idx.push({ title: c.title, url: 'interview-prep.html#' + c.id, type: 'Interview card', year: '', subjects: c.subjects || [], difficulty: '', text: c.plain || '' });
    });
    (EFDS.resources || []).forEach(function (r) {
      idx.push({ title: r.title, url: 'resources.html', type: 'Resource', year: '', subjects: r.subjects || [], difficulty: r.difficulty || '', text: (r.topics || []).join(' ') + ' ' + (r.why || '') });
    });
    return idx;
  }

  var searchIdx = null;
  function openSearch() {
    var ov = document.getElementById('search-overlay');
    if (!ov) {
      ov = el('div', { id: 'search-overlay', role: 'dialog', 'aria-label': 'Search' });
      ov.innerHTML = '<div class="search-panel">' +
        '<div class="s-in">🔍<input id="s-input" type="search" placeholder="Search lessons, modules, projects…" aria-label="Search query"></div>' +
        '<div class="search-filters">' +
        '<select id="s-year" aria-label="Filter by year"><option value="">Any year</option><option value="foundation">Foundation</option><option value="year1">Year 1</option><option value="year2">Year 2</option><option value="year3">Year 3</option></select>' +
        '<select id="s-subject" aria-label="Filter by subject"><option value="">Any subject</option>' +
        (EFDS.subjects || []).map(function (s) { return '<option value="' + s.id + '">' + esc(s.title) + '</option>'; }).join('') +
        '</select>' +
        '<select id="s-diff" aria-label="Filter by difficulty"><option value="">Any difficulty</option><option>foundation</option><option>introductory</option><option>intermediate</option><option>advanced</option></select>' +
        '</div><div class="search-results" id="s-results"></div></div>';
      document.body.appendChild(ov);
      ov.addEventListener('click', function (e) { if (e.target === ov) closeSearch(); });
      ['s-input', 's-year', 's-subject', 's-diff'].forEach(function (id) {
        document.getElementById(id).addEventListener('input', runSearch);
      });
      document.getElementById('s-input').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          var first = document.querySelector('#s-results a');
          if (first) first.click();
        }
      });
    }
    ov.classList.add('open');
    document.getElementById('s-input').value = '';
    runSearch();
    document.getElementById('s-input').focus();
  }
  function closeSearch() {
    var ov = document.getElementById('search-overlay');
    if (ov) ov.classList.remove('open');
  }
  function runSearch() {
    if (!searchIdx) searchIdx = buildSearchIndex();
    var q = document.getElementById('s-input').value.trim().toLowerCase();
    var fy = document.getElementById('s-year').value;
    var fs = document.getElementById('s-subject').value;
    var fd = document.getElementById('s-diff').value;
    var out = searchIdx.filter(function (e) {
      if (fy && e.year !== fy) return false;
      if (fs && (e.subjects || []).indexOf(fs) === -1) return false;
      if (fd && e.difficulty !== fd) return false;
      if (!q) return true;
      return (e.title + ' ' + e.text).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 40);
    var res = document.getElementById('s-results');
    if (!out.length) { res.innerHTML = '<div class="search-empty">No results. Try fewer filters or a shorter query.</div>'; return; }
    res.innerHTML = out.map(function (e) {
      return '<a href="' + href(e.url) + '"><span class="rt">' + esc(e.title) + '</span>' +
        '<div class="rm">' + esc(e.type) + (e.year ? ' · ' + esc(e.year) : '') +
        (e.difficulty ? ' · ' + esc(e.difficulty) : '') + '</div></a>';
    }).join('');
  }
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') {
      closeSearch();
      var sp = document.getElementById('side-panel');
      if (sp) sp.classList.remove('open');
    }
  });
  EFDS.openSearch = openSearch;

  /* ---------------- content enhancements ---------------- */
  function enhanceCodeBlocks() {
    document.querySelectorAll('pre').forEach(function (pre) {
      if (pre.querySelector('.copy-btn')) return;
      var btn = el('button', { class: 'copy-btn', 'aria-label': 'Copy code' }, 'Copy');
      btn.addEventListener('click', function () {
        var code = pre.querySelector('code');
        var text = code ? code.innerText : pre.innerText;
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = 'Copied ✓'; btn.classList.add('done');
          setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1600);
        });
      });
      pre.appendChild(btn);
    });
  }

  function bindTopicChecks() {
    var checks = document.querySelectorAll('input.topic-check[data-topic]');
    checks.forEach(function (cb) {
      cb.checked = EFDS.progress.isTopicDone(cb.dataset.topic);
      cb.addEventListener('change', function () {
        EFDS.progress.setTopicDone(cb.dataset.topic, cb.checked);
        refreshProgressBars();
      });
    });
  }

  function refreshProgressBars() {
    document.querySelectorAll('[data-progress-module]').forEach(function (bar) {
      var mc = EFDS.progress.moduleCompletion(bar.dataset.progressModule);
      if (!mc) return;
      var span = bar.querySelector('span') || bar.appendChild(document.createElement('span'));
      span.style.width = mc.pct + '%';
      var label = document.querySelector('[data-progress-label="' + bar.dataset.progressModule + '"]');
      if (label) label.textContent = mc.done + ' / ' + mc.total + ' topics · ' + mc.pct + '%';
    });
  }
  EFDS.refreshProgressBars = refreshProgressBars;

  function bindLessonCompleteButtons() {
    document.querySelectorAll('[data-lesson-complete]').forEach(function (btn) {
      var id = btn.dataset.lessonComplete;
      function paint() {
        var done = EFDS.progress.isLessonDone(id);
        btn.textContent = done ? '✓ Marked as completed' : 'Mark lesson as completed';
        btn.classList.toggle('secondary', done);
      }
      paint();
      btn.addEventListener('click', function () {
        EFDS.progress.setLessonDone(id, !EFDS.progress.isLessonDone(id));
        paint();
      });
    });
  }

  /* ---------------- lesson UX layer (depth upgrade) ---------------- */
  EFDS.studyMode = {
    get: function () { return store.get('studyMode', 'full'); },
    set: function (mode) {
      store.set('studyMode', mode === 'essentials' ? 'essentials' : 'full');
      document.documentElement.dataset.studyMode = EFDS.studyMode.get();
      document.querySelectorAll('.mode-toggle button').forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.mode === EFDS.studyMode.get());
      });
    }
  };

  function buildLessonUX() {
    var body = document.body;
    if (!('lessonToc' in body.dataset)) return;
    document.documentElement.dataset.studyMode = EFDS.studyMode.get();

    // mode toggle just under the h1
    var h1 = document.querySelector('#content h1');
    if (h1 && !document.querySelector('.mode-toggle')) {
      var mt = el('div', { class: 'mode-toggle', role: 'group', 'aria-label': 'Study mode' });
      [['full', 'Full study'], ['essentials', 'Essentials']].forEach(function (pair) {
        var b = el('button', { 'data-mode': pair[0], 'aria-pressed': String(EFDS.studyMode.get() === pair[0]) }, pair[1]);
        b.addEventListener('click', function () { EFDS.studyMode.set(pair[0]); });
        mt.appendChild(b);
      });
      var note = el('p', { class: 'essentials-note' },
        'Essentials mode: objectives, key definitions and formulas, one central worked example, common mistakes and the quiz. Switch to Full study for derivations, extra examples and applications.');
      h1.insertAdjacentElement('afterend', note);
      h1.insertAdjacentElement('afterend', mt);
    }

    // sticky contents rail from h2s
    var main = document.getElementById('content');
    var heads = Array.prototype.slice.call(main.querySelectorAll('h2'));
    if (heads.length >= 4 && !document.querySelector('.lesson-toc')) {
      heads.forEach(function (h, i) {
        if (!h.id) h.id = 'sec-' + (i + 1) + '-' + h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
      });
      var toc = el('nav', { class: 'lesson-toc', 'aria-label': 'Lesson contents' },
        '<div class="toc-title">Contents</div>' + heads.map(function (h) {
          return '<a href="#' + h.id + '">' + esc(h.textContent) + '</a>';
        }).join(''));
      var wrap = el('div', { class: 'lesson-layout' });
      var bodyCol = el('div', { class: 'lesson-body' });
      while (main.firstChild) bodyCol.appendChild(main.firstChild);
      wrap.appendChild(bodyCol);
      wrap.appendChild(toc);
      main.appendChild(wrap);
      // highlight current section
      var links = toc.querySelectorAll('a');
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
          }
        });
      }, { rootMargin: '-15% 0px -75% 0px' });
      heads.forEach(function (h) { obs.observe(h); });
    }
  }

  /* hub lesson rosters: <span data-lesson-state="lessonId"></span> gets a tick */
  function paintLessonStates() {
    document.querySelectorAll('[data-lesson-state]').forEach(function (elm) {
      var done = EFDS.progress.isLessonDone(elm.dataset.lessonState);
      elm.innerHTML = done ? '<span class="done-tick">✓ done</span>' : '<span class="muted small">not started</span>';
    });
  }
  EFDS.paintLessonStates = paintLessonStates;

  /* readiness banner for lesson/module pages:
     <div data-readiness-lesson="lessonId"></div> or
     <div data-readiness-module="moduleId"></div> */
  function paintReadinessBanners() {
    if (!EFDS.engine) return;
    var LBL = { ready: ['ready', '✅ Ready — the prerequisites from your plan are in place.'],
      nearly: ['nearly', '🟡 Nearly ready — one prerequisite is close but not settled yet.'],
      locked: ['locked', '🔒 Not ready yet — this builds on plan topics you have not covered. Reading ahead is allowed; being examined by it is not.'],
      completed: ['completed', '✓ Completed.'] };
    document.querySelectorAll('[data-readiness-lesson]').forEach(function (elm) {
      var L = EFDS.lessonById(elm.dataset.readinessLesson);
      if (!L) return;
      var st = EFDS.engine.lessonStatus(L);
      var reason = EFDS.engine.reasonFor(L);
      elm.className = 'readiness-banner ' + LBL[st][0];
      elm.innerHTML = '<span>' + LBL[st][1] + '</span>' + (reason ? '<span class="small muted">' + esc(reason) + '</span>' : '');
    });
    document.querySelectorAll('[data-readiness-module]').forEach(function (elm) {
      var m = EFDS.moduleById(elm.dataset.readinessModule);
      if (!m) return;
      var st = EFDS.engine.moduleStatus(m);
      var ev = EFDS.engine.evalReqs(m.required);
      var reason = ev.missing.map(function (x) {
        return x.name + ' needs “' + (EFDS.STATUS_LABELS[x.need] || x.need) + '” (currently “' + (EFDS.STATUS_LABELS[x.have] || x.have) + '”)';
      }).join('; ');
      elm.className = 'readiness-banner ' + LBL[st][0];
      elm.innerHTML = '<span>' + LBL[st][1] + '</span>' + (reason ? '<span class="small muted">' + esc(reason) + '</span>' : '');
    });
  }
  EFDS.paintReadinessBanners = paintReadinessBanners;

  /* ---------------- boot ---------------- */
  /* ---------------- official-topic coverage layer ----------------
     Loads data/coverage.js (the machine-readable map of what the PLATFORM
     substantively teaches) and paints it separately from learner progress.
     Learner ticks stay what they always were: personal study progress. */
  var COV_LABEL = {
    substantively_taught: ['taught', 'cov-taught', 'Substantively taught on this platform'],
    partially_taught: ['partial', 'cov-partial', 'Partially taught — see the lesson(s) for scope'],
    cross_module: ['taught elsewhere', 'cov-cross', 'Substantively taught in another module (linked lesson)'],
    uncovered: ['not yet taught', 'cov-uncovered', 'No platform lesson teaches this official topic yet'],
    enrichment: ['enrichment', 'cov-enrichment', 'Platform enrichment beyond the official topic list'],
    uncertain: ['uncertain', 'cov-uncertain', 'Official scope unclear or cohort-dependent']
  };
  function paintCoverage() {
    if (!EFDS.coverage) return;
    document.querySelectorAll('input.topic-check[data-topic]').forEach(function (cb) {
      var e = EFDS.coverage[cb.dataset.topic];
      if (!e || cb.parentNode.querySelector('.cov-badge')) return;
      var meta = COV_LABEL[e.status] || COV_LABEL.uncertain;
      var b = el('span', { class: 'cov-badge ' + meta[1], title: (e.note ? e.note + ' — ' : '') + meta[2] }, meta[0]);
      cb.parentNode.appendChild(b);
    });
    document.querySelectorAll('[data-progress-module]').forEach(function (bar) {
      var mid = bar.dataset.progressModule;
      var counts = {};
      Object.keys(EFDS.coverage).forEach(function (k) {
        if (k.indexOf(mid + '/') === 0) {
          var st = EFDS.coverage[k].status;
          counts[st] = (counts[st] || 0) + 1;
        }
      });
      var total = Object.keys(counts).reduce(function (a, k) { return a + counts[k]; }, 0);
      if (!total) return;
      var label = document.querySelector('[data-progress-label="' + mid + '"]');
      if (label && !label.dataset.covPainted) {
        label.dataset.covPainted = '1';
        var taught = (counts.substantively_taught || 0), part = (counts.partially_taught || 0),
            cross = (counts.cross_module || 0), unc = (counts.uncovered || 0);
        var line = el('span', { class: 'cov-line' },
          ' · platform coverage: ' + taught + ' taught' +
          (cross ? ', ' + cross + ' in other modules' : '') +
          (part ? ', ' + part + ' partial' : '') +
          (unc ? ', ' + unc + ' not yet taught' : ''));
        label.appendChild(line);
        var pre = label.firstChild;
        if (pre && pre.nodeType === 3) { pre.textContent = 'your ticks: ' + pre.textContent.trim() + ''; }
      }
    });
  }
  function loadCoverage() {
    if (EFDS.coverage) { paintCoverage(); return; }
    var tag = document.querySelector('script[src$="js/core.js"]');
    if (!tag) return;
    var src = tag.getAttribute('src').replace(/js\/core\.js$/, 'data/coverage.js');
    var sc = el('script', { src: src });
    sc.onload = paintCoverage;
    document.body.appendChild(sc);
  }

  /* ---------------- term-position banner ----------------
     Shows "You are here" on the hubs of the modules the learner is actually
     taking this term (data/term-position.js, hand-maintained). Display only:
     touches no progress, coverage or quiz state. */
  function paintTermPosition() {
    var tp = EFDS.termPosition;
    if (!tp || !tp.activeModules) return;
    var bar = document.querySelector('[data-progress-module]');
    if (!bar) return;
    var mid = bar.dataset.progressModule;
    if (tp.activeModules.indexOf(mid) < 0) return;
    if (document.querySelector('.term-position-banner')) return;
    var ptr = (tp.weekPointers[mid] || {})[tp.week];
    var root = (document.querySelector('script[src$="js/core.js"]').getAttribute('src') || '').replace(/js\/core\.js$/, '');
    var banner = el('div', { class: 'callout term-position-banner' });
    banner.appendChild(el('p', {},
      '<strong>You are here: ' + esc(tp.label) + '.</strong> This module is live this term.'));
    if (ptr) {
      var h = 'This week in the real course: ' + esc(ptr.topic) + ' ';
      if (ptr.lessonHref) h += '<a href="' + esc(root + ptr.lessonHref) + '">Start here</a>. ';
      if (ptr.note) h += '<span class="muted">' + esc(ptr.note) + '</span>';
      banner.appendChild(el('p', {}, h));
    }
    var main = document.querySelector('main') || document.body;
    var h1 = main.querySelector('h1');
    if (h1 && h1.nextSibling) { h1.parentNode.insertBefore(banner, h1.nextSibling); }
    else { main.insertBefore(banner, main.firstChild); }
  }
  function loadTermPosition() {
    if (EFDS.termPosition) { paintTermPosition(); return; }
    var tag = document.querySelector('script[src$="js/core.js"]');
    if (!tag) return;
    var src = tag.getAttribute('src').replace(/js\/core\.js$/, 'data/term-position.js');
    var sc = el('script', { src: src });
    sc.onload = paintTermPosition;
    sc.onerror = function () {};
    document.body.appendChild(sc);
  }

  document.addEventListener('DOMContentLoaded', function () {
    // skip link
    var skip = el('a', { class: 'skip-link', href: '#content' }, 'Skip to content');
    document.body.insertBefore(skip, document.body.firstChild);
    // backdrop for mobile nav
    if (!document.getElementById('sidebar-backdrop')) {
      var bd = el('div', { id: 'sidebar-backdrop' });
      bd.addEventListener('click', function () {
        document.getElementById('sidebar').classList.remove('open');
        bd.classList.remove('show');
      });
      document.body.appendChild(bd);
    }
    buildSidebar();
    buildTopbar();
    buildFooter();
    enhanceCodeBlocks();
    bindTopicChecks();
    refreshProgressBars();
    loadCoverage();
    loadTermPosition();
    bindLessonCompleteButtons();
    buildLessonUX();
    paintLessonStates();
    paintReadinessBanners();

    // record recent for content pages
    var body = document.body;
    if (body.dataset.pageId && /^(content|foundation|modules)\//.test(body.dataset.pageId)) {
      EFDS.recent.push(body.dataset.pageId, body.dataset.pageTitle || document.title);
    }
    // validation (js/validate.js registers this)
    if (EFDS.validateData) {
      var problems = EFDS.validateData();
      if (problems.length) console.warn('[EFDS] data validation issues:', problems);
    }
    // first-run: nudge towards onboarding (only a banner — never forced)
    var onboarded = store.get('onboarded', false);
    if (!onboarded && !/onboarding|index/.test(location.pathname.split('/').pop() || 'index.html')) {
      var mainEl = document.getElementById('content');
      if (mainEl && !document.getElementById('ob-banner')) {
        var b = el('div', { class: 'info-banner', id: 'ob-banner' },
          'New here? <a href="' + href('onboarding.html') + '">Run the 5-minute diagnostic</a> so recommendations reflect what you already know. Until then, everything except foundation content shows as locked.');
        mainEl.insertBefore(b, mainEl.firstChild);
      }
    }
  });
})();
