/* ============================================================
   engine.js — the parallel-plan engine.

   Maps the user's EXISTING main plan (data/current-plan.js,
   edited copy in localStorage) onto EFDS content. Produces:
     - readiness statuses:  locked | nearly | ready | completed
                            (+ stretch flag → "optional stretch")
     - recommendation slots: reinforce / apply / interview / stretch
     - weekly companion plan
     - workload estimates and warnings (no guilt language)
     - targeted revision queue from mistake patterns
     - separate progress measures (never merged)

   Requirement format used by lessons, modules, projects, cards:
     required:    [{ topic: 'substitution', level: 3 }, ...]
     recommended: [{ topic: 'integration-by-parts', level: 2 }, ...]
   Levels refer to EFDS.STATUS_LABELS (0–5). Unassessed = 0.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};
  var Engine = EFDS.engine = {};

  function planTopicName(id) {
    var t = EFDS.plan.topic(id);
    return t ? t.name : id;
  }
  function levelLabel(n) {
    return (EFDS.STATUS_LABELS && EFDS.STATUS_LABELS[n]) || ('level ' + n);
  }

  /* ---------------- prerequisite evaluation ---------------- */
  /* Returns {met, nearly, missing:[{topic,name,need,have}], gap} */
  Engine.evalReqs = function (reqs) {
    reqs = reqs || [];
    var missing = [], gap = 0;
    reqs.forEach(function (r) {
      var have = EFDS.plan.level(r.topic);
      var need = (r.level == null ? 3 : r.level);
      if (have < need) {
        missing.push({ topic: r.topic, name: planTopicName(r.topic), need: need, have: have });
        gap += (need - have);
      }
    });
    var nearly = false;
    if (missing.length && !(missing.length === 0)) {
      // "nearly ready": at most one missing requirement, and you are
      // already within one level of it or actively studying it.
      if (missing.length === 1) {
        var m = missing[0];
        var t = EFDS.plan.topic(m.topic);
        nearly = (m.need - m.have <= 1) || (t && t.status === 1);
      }
    }
    return { met: missing.length === 0, nearly: nearly, missing: missing, gap: gap };
  };

  /* ---------------- item status ---------------- */
  /* item: any object with required[] (and optional stretch flag). */
  Engine.statusOf = function (item, doneCheck) {
    if (doneCheck && doneCheck(item)) return 'completed';
    var ev = Engine.evalReqs(item.required);
    if (ev.met) return 'ready';
    if (ev.nearly) return 'nearly';
    return 'locked';
  };

  Engine.lessonStatus = function (L) {
    return Engine.statusOf(L, function (l) { return EFDS.progress.isLessonDone(l.id); });
  };
  Engine.moduleStatus = function (m) {
    var mc = EFDS.progress.moduleCompletion(m.id);
    if (mc && mc.total > 0 && mc.done === mc.total) return 'completed';
    var ev = Engine.evalReqs(m.required);
    if (ev.met) return 'ready';
    if (ev.nearly) return 'nearly';
    return 'locked';
  };
  Engine.projectStatus = function (p) {
    return Engine.statusOf(p, function (x) { return !!Engine.projectsDone()[x.id]; });
  };
  Engine.cardStatus = function (c) {
    return Engine.statusOf(c, function (x) { return !!Engine.cardsMastered()[x.id]; });
  };

  Engine.STATUS_LABEL = {
    ready: 'Ready', nearly: 'Nearly ready', locked: 'Not ready yet', completed: 'Completed'
  };

  /* ---------------- human-readable reasons ---------------- */
  Engine.reasonFor = function (item) {
    var bits = [];
    var applies = item.appliesTopics || [];
    applies.forEach(function (tid) {
      var t = EFDS.plan.topic(tid);
      if (!t) return;
      if (t.status === 1) bits.push('You are currently studying ' + t.name.toLowerCase() + ' — this applies it directly.');
      else if (t.status >= 3) bits.push('You have already built ' + t.name.toLowerCase() + ' (' + levelLabel(t.status).toLowerCase() + '); this puts it to work.');
    });
    var ev = Engine.evalReqs(item.required);
    if (!ev.met) {
      ev.missing.forEach(function (m) {
        bits.push(m.name + ' needs to reach “' + levelLabel(m.need) + '” first (currently “' + levelLabel(m.have) + '”).');
      });
    }
    if (!bits.length && ev.met) bits.push('All prerequisites from your main plan are in place.');
    return bits.join(' ');
  };

  /* ---------------- extra progress stores ---------------- */
  Engine.cardsMastered = function () { return EFDS.store.get('interviewMastered', {}); };
  Engine.setCardMastered = function (id, on) {
    var m = Engine.cardsMastered();
    if (on) m[id] = new Date().toISOString().slice(0, 10); else delete m[id];
    EFDS.store.set('interviewMastered', m);
  };
  Engine.projectsDone = function () { return EFDS.store.get('projectsDone', {}); };
  Engine.setProjectDone = function (id, on) {
    var m = Engine.projectsDone();
    if (on) m[id] = new Date().toISOString().slice(0, 10); else delete m[id];
    EFDS.store.set('projectsDone', m);
  };

  /* ---------------- separate progress systems ---------------- */
  Engine.mainPlanProgress = function () {
    var topics = EFDS.plan.get().topics.slice().sort(function (a, b) { return a.order - b.order; });
    var assessed = topics.filter(function (t) { return t.status !== null && t.status !== undefined; });
    var solid = topics.filter(function (t) { return (t.status || 0) >= 4; });
    var studying = topics.filter(function (t) { return t.status === 1; });
    var current = studying.length ? studying[0] : null;
    var lastDone = null;
    for (var i = topics.length - 1; i >= 0; i--) {
      if ((topics[i].status || 0) >= 4) { lastDone = topics[i]; break; }
    }
    var next = null;
    for (var j = 0; j < topics.length; j++) {
      var s = topics[j].status;
      if (s === null || s === undefined || s === 0) { next = topics[j]; break; }
    }
    var confVals = topics.filter(function (t) { return t.confidence != null; }).map(function (t) { return t.confidence; });
    var unresolved = EFDS.mistakes.all().filter(function (m) { return !m.resolved; });
    return {
      total: topics.length,
      assessed: assessed.length,
      solid: solid.length,
      pct: topics.length ? Math.round(100 * solid.length / topics.length) : 0,
      current: current, lastDone: lastDone, next: next,
      studyingCount: studying.length,
      avgConfidence: confVals.length ? (confVals.reduce(function (a, b) { return a + b; }, 0) / confVals.length) : null,
      unresolvedMistakes: unresolved.length,
      highRevision: topics.filter(function (t) { return t.revisionPriority === 'high'; })
    };
  };

  Engine.efdsProgress = function () {
    var lessons = EFDS.lessonsAll();
    var doneLessons = lessons.filter(function (L) { return EFDS.progress.isLessonDone(L.id); });
    var mods = EFDS.modulesAll().filter(function (m) { return m.sectionId !== 'foundation'; });
    var explored = mods.filter(function (m) {
      var mc = EFDS.progress.moduleCompletion(m.id);
      return mc && mc.done > 0;
    });
    var quizzes = EFDS.progress.quizzes();
    var qids = Object.keys(quizzes);
    var avgBest = qids.length ? Math.round(qids.reduce(function (a, k) { return a + quizzes[k].best; }, 0) / qids.length) : null;
    return {
      lessonsDone: doneLessons.length, lessonsTotal: lessons.length,
      modulesExplored: explored.length, modulesTotal: mods.length,
      quizzesTaken: qids.length, avgQuizBest: avgBest,
      projectsDone: Object.keys(Engine.projectsDone()).length,
      cardsMastered: Object.keys(Engine.cardsMastered()).length
    };
  };

  Engine.appliedProgress = function () {
    var domains = ['economics', 'finance', 'statistics', 'data-science', 'programming'];
    var out = {};
    domains.forEach(function (d) { out[d] = { done: 0, total: 0 }; });
    EFDS.lessonsAll().forEach(function (L) {
      if (L.type !== 'application') return;
      (L.domains || []).forEach(function (d) {
        if (!out[d]) out[d] = { done: 0, total: 0 };
        out[d].total++;
        if (EFDS.progress.isLessonDone(L.id)) out[d].done++;
      });
    });
    return out;
  };

  Engine.interviewReadiness = function () {
    var cards = EFDS.interviewCards || [];
    var mastered = Engine.cardsMastered();
    var ready = cards.filter(function (c) { return Engine.cardStatus(c) === 'ready'; });
    return {
      total: cards.length,
      mastered: Object.keys(mastered).length,
      readyNow: ready.length,
      pct: cards.length ? Math.round(100 * Object.keys(mastered).length / cards.length) : 0
    };
  };

  Engine.projectReadiness = function () {
    var projects = EFDS.projects || [];
    var done = Engine.projectsDone();
    var ready = projects.filter(function (p) { return Engine.projectStatus(p) === 'ready'; });
    return {
      total: projects.length,
      done: Object.keys(done).length,
      readyNow: ready.length,
      pct: projects.length ? Math.round(100 * Object.keys(done).length / projects.length) : 0
    };
  };

  /* ---------------- readiness map ---------------- */
  Engine.readinessMap = function () {
    var groups = { ready: [], nearly: [], locked: [], stretch: [], completed: [] };
    EFDS.lessonsAll().forEach(function (L) {
      var st = Engine.lessonStatus(L);
      var entry = { kind: 'lesson', id: L.id, title: L.title, url: L.url, est: L.estMinutes, status: st, stretch: !!L.stretch };
      if (st === 'completed') groups.completed.push(entry);
      else if (L.stretch && st === 'ready') groups.stretch.push(entry);
      else groups[st].push(entry);
    });
    (EFDS.projects || []).forEach(function (p) {
      var st = Engine.projectStatus(p);
      var entry = { kind: 'project', id: p.id, title: p.title, url: 'projects.html#' + p.id, status: st, stretch: false };
      if (st === 'completed') groups.completed.push(entry);
      else groups[st].push(entry);
    });
    return groups;
  };

  /* ---------------- recommendations ---------------- */
  function scoreLesson(L, st) {
    var s = 0;
    if (st === 'ready') s += 3;
    if (st === 'nearly') s += 1;
    (L.appliesTopics || []).forEach(function (tid) {
      var t = EFDS.plan.topic(tid);
      if (!t) return;
      if (t.status === 1) s += 4;            // applies what you're studying NOW
      else if ((t.status || 0) >= 3) s += 1; // consolidates something recent
    });
    if (L.type === 'reinforcement') s += 1;
    if (L.type === 'extension') s -= 1;
    if ((L.estMinutes || 60) <= 30) s += 1;  // small first — protects the main plan
    return s;
  }

  Engine.recommendations = function () {
    var settings = EFDS.settings.get();
    var out = { reinforce: null, apply: null, interview: null, stretch: null, warnings: [], paused: false, revisionOnly: false };
    var main = Engine.mainPlanProgress();

    if (settings.paused) {
      out.paused = true;
      out.warnings.push('EFDS companion is paused. Your main plan continues as normal; unpause in Settings when you want recommendations again.');
      return out;
    }
    if (settings.revisionOnly || settings.examPeriod) {
      out.revisionOnly = true;
      out.warnings.push(settings.examPeriod
        ? 'Exam-period mode is on: only revision of material you have already met is recommended.'
        : 'Revision-only mode is on: no new companion lessons will be recommended.');
      return out;
    }

    var candidates = EFDS.lessonsAll().map(function (L) {
      var st = Engine.lessonStatus(L);
      return { L: L, st: st, score: scoreLesson(L, st) };
    }).filter(function (c) {
      return c.st !== 'completed' && c.st !== 'locked';
    }).sort(function (a, b) { return b.score - a.score; });

    function pick(pred) {
      for (var i = 0; i < candidates.length; i++) {
        var c = candidates[i];
        if (pred(c.L, c.st)) {
          return { lesson: c.L, status: c.st, reason: Engine.reasonFor(c.L) };
        }
      }
      return null;
    }

    out.reinforce = pick(function (L) { return L.type === 'reinforcement' && !L.stretch; });
    out.apply = pick(function (L) {
      return L.type === 'application' && !L.stretch &&
        (!out.reinforce || L.id !== out.reinforce.lesson.id);
    });

    var cards = (EFDS.interviewCards || []).filter(function (c) {
      return Engine.cardStatus(c) === 'ready';
    });
    if (cards.length) {
      var c0 = cards[0];
      out.interview = { card: c0, reason: Engine.reasonFor(c0) };
    }

    if (settings.stretchEnabled) {
      var st = pick(function (L, s) { return (L.stretch || L.type === 'extension') && s === 'ready'; });
      if (st) out.stretch = st;
    }

    // ---- workload protection ----
    var mins = 0;
    [out.reinforce, out.apply, out.stretch].forEach(function (r) {
      if (r) mins += (r.lesson.estMinutes || 45);
    });
    if (out.interview) mins += 10;
    out.estimatedMinutes = mins;
    var weeklyCap = settings.maxCompanionMinutesPerDay * settings.studyDays.length;
    if (settings.lightDay) {
      out.warnings.push('Light-day setting is on: consider only the interview card today (about 10 minutes).');
    }
    if (mins > weeklyCap) {
      out.warnings.push('Following every recommendation would add roughly ' + Math.round(mins / 15) * 15 +
        ' minutes this week, above your companion budget of ' + weeklyCap +
        ' minutes. The stretch item is the natural one to drop.');
    }
    if (main.studyingCount >= 3) {
      out.warnings.push('You have ' + main.studyingCount + ' main-plan topics in progress. Finishing one of those before adding companion lessons will make the recommendations sharper.');
      out.stretch = null;
    }
    if (main.highRevision.length) {
      out.warnings.push('Your plan flags ' + main.highRevision.map(function (t) { return t.name.toLowerCase(); }).join(', ') +
        ' for high-priority revision — the revision queue below comes first.');
    }
    return out;
  };

  /* ---------------- weekly companion plan ---------------- */
  Engine.weeklyPlan = function () {
    var settings = EFDS.settings.get();
    var recs = Engine.recommendations();
    var main = Engine.mainPlanProgress();
    var topics = EFDS.plan.get().topics.slice().sort(function (a, b) { return a.order - b.order; });
    var mainThisWeek = topics.filter(function (t) { return t.status === 1; }).slice(0, 3);
    if (!mainThisWeek.length && main.next) mainThisWeek = [main.next];

    var reinforcement = [];
    if (recs.reinforce) reinforcement.push(recs.reinforce);
    // one extra reinforcement only if the cap allows
    if (settings.maxCompanionLessonsPerWeek > 1 && recs.apply) {
      // apply slot already counts as the second substantial lesson
    }
    var plan = {
      mainPlan: mainThisWeek,
      reinforcement: reinforcement.slice(0, Math.max(1, settings.maxCompanionLessonsPerWeek - 1)),
      applied: recs.apply ? [recs.apply] : [],
      interview: recs.interview || null,
      stretch: (settings.stretchEnabled && recs.stretch) ? recs.stretch : null,
      warnings: recs.warnings.slice(),
      paused: recs.paused, revisionOnly: recs.revisionOnly
    };
    var mins = 0;
    plan.reinforcement.concat(plan.applied).forEach(function (r) { mins += (r.lesson.estMinutes || 45); });
    if (plan.stretch) mins += (plan.stretch.lesson.estMinutes || 45);
    if (plan.interview) mins += 10;
    plan.companionMinutes = mins;
    plan.mainPlanMinutes = settings.mainPlanMinutesPerWeek;
    plan.totalMinutes = mins + settings.mainPlanMinutesPerWeek;
    var weeklyCap = settings.maxCompanionMinutesPerDay * settings.studyDays.length;
    if (mins > weeklyCap) {
      plan.warnings.push('This week’s companion selection is about ' + mins + ' minutes against a budget of ' +
        weeklyCap + ' minutes. Drop the stretch item or move a lesson to next week — the main plan comes first.');
    }
    return plan;
  };

  /* ---------------- targeted revision ---------------- */
  Engine.revisionQueue = function () {
    var out = [];
    var counts = EFDS.mistakes.countsByPattern();
    var patterns = EFDS.mistakePatterns || [];
    patterns.forEach(function (p) {
      var n = counts[p.id] || 0;
      if (n >= 2) {
        out.push({
          kind: 'pattern', pattern: p, count: n,
          title: p.name,
          reason: 'Logged ' + n + ' times. ' + p.advice,
          topics: p.revisionTopics || []
        });
      }
    });
    EFDS.plan.get().topics.forEach(function (t) {
      if (t.revisionPriority === 'high' || t.revisionPriority === 'medium') {
        out.push({
          kind: 'topic', title: t.name,
          reason: 'Flagged ' + t.revisionPriority + '-priority for revision in your plan' + (t.notes ? ' — ' + t.notes : '.'),
          topics: [t.id], priority: t.revisionPriority
        });
      }
    });
    var quizzes = EFDS.progress.quizzes();
    Object.keys(quizzes).forEach(function (qid) {
      var q = quizzes[qid];
      if (q.best < 60 && q.moduleId) {
        var m = EFDS.moduleById(q.moduleId);
        out.push({
          kind: 'quiz', title: (m ? m.title : q.moduleId) + ' quiz',
          reason: 'Best score so far ' + q.best + '% — worth a focused revisit before moving on.',
          url: m ? m.url : null, topics: []
        });
      }
    });
    out.sort(function (a, b) {
      var pa = a.priority === 'high' ? 0 : (a.kind === 'pattern' ? 1 : 2);
      var pb = b.priority === 'high' ? 0 : (b.kind === 'pattern' ? 1 : 2);
      return pa - pb;
    });
    return out;
  };

  /* strongest / weakest by module quiz performance + completion */
  Engine.strongestWeakest = function () {
    var quizzes = EFDS.progress.quizzes();
    var byModule = {};
    Object.keys(quizzes).forEach(function (qid) {
      var q = quizzes[qid];
      if (!q.moduleId) return;
      byModule[q.moduleId] = byModule[q.moduleId] || [];
      byModule[q.moduleId].push(q.best);
    });
    var rows = Object.keys(byModule).map(function (mid) {
      var arr = byModule[mid];
      var avg = Math.round(arr.reduce(function (a, b) { return a + b; }, 0) / arr.length);
      var m = EFDS.moduleById(mid);
      return { moduleId: mid, title: m ? m.title : mid, url: m ? m.url : null, avg: avg, n: arr.length };
    }).sort(function (a, b) { return b.avg - a.avg; });
    return { strongest: rows.slice(0, 3), weakest: rows.slice(-3).reverse().filter(function (r) { return r.avg < 100; }) };
  };
})();
