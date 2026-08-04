/* ============================================================
   validate.js — data validation before rendering.
   Called by core.js on DOMContentLoaded; issues are logged to
   the console and surfaced on tests.html. Never blocks the UI.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};

  EFDS.validateData = function () {
    var problems = [];
    function dup(list, what) {
      var seen = {};
      list.forEach(function (id) {
        if (seen[id]) problems.push('Duplicate ' + what + ' id: ' + id);
        seen[id] = true;
      });
      return seen;
    }

    /* plan topics */
    var plan = EFDS.plan ? EFDS.plan.get() : (EFDS.defaultPlan || { topics: [] });
    var planIds = dup(plan.topics.map(function (t) { return t.id; }), 'plan topic');
    plan.topics.forEach(function (t) {
      (t.prereqs || []).forEach(function (p) {
        if (!planIds[p]) problems.push('Plan topic "' + t.id + '" references unknown prereq "' + p + '"');
      });
      if (t.status != null && (t.status < 0 || t.status > 5)) problems.push('Plan topic "' + t.id + '" has out-of-range status ' + t.status);
    });

    /* curriculum modules */
    var mods = EFDS.modulesAll ? EFDS.modulesAll() : [];
    var modIds = dup(mods.map(function (m) { return m.id; }), 'module');
    mods.forEach(function (m) {
      if (!m.title) problems.push('Module "' + m.id + '" missing title');
      if (!m.url) problems.push('Module "' + m.id + '" missing url');
      (m.required || []).forEach(function (r) {
        if (!planIds[r.topic]) problems.push('Module "' + m.id + '" requires unknown plan topic "' + r.topic + '"');
      });
      (m.topics || []).forEach(function (t) {
        if (!t.slug || !t.title) problems.push('Module "' + m.id + '" has a topic without slug/title');
      });
      var slugSeen = {};
      (m.topics || []).forEach(function (t) {
        if (slugSeen[t.slug]) problems.push('Module "' + m.id + '" duplicate topic slug "' + t.slug + '"');
        slugSeen[t.slug] = true;
      });
    });

    /* lessons */
    var lessons = EFDS.lessonsAll ? EFDS.lessonsAll() : [];
    dup(lessons.map(function (L) { return L.id; }), 'lesson');
    lessons.forEach(function (L) {
      if (!L.title) problems.push('Lesson "' + L.id + '" missing title');
      (L.required || []).concat(L.recommended || []).forEach(function (r) {
        if (!planIds[r.topic]) problems.push('Lesson "' + L.id + '" references unknown plan topic "' + r.topic + '"');
      });
      if (L.moduleId && !modIds[L.moduleId]) problems.push('Lesson "' + L.id + '" belongs to unknown module "' + L.moduleId + '"');
    });

    /* projects, interview cards, resources, mappings */
    dup((EFDS.projects || []).map(function (p) { return p.id; }), 'project');
    (EFDS.projects || []).forEach(function (p) {
      (p.required || []).forEach(function (r) {
        if (!planIds[r.topic]) problems.push('Project "' + p.id + '" requires unknown plan topic "' + r.topic + '"');
      });
    });
    dup((EFDS.interviewCards || []).map(function (c) { return c.id; }), 'interview card');
    (EFDS.interviewCards || []).forEach(function (c) {
      (c.required || []).forEach(function (r) {
        if (!planIds[r.topic]) problems.push('Interview card "' + c.id + '" requires unknown plan topic "' + r.topic + '"');
      });
    });
    (EFDS.resources || []).forEach(function (r, i) {
      if (!r.url || !/^https?:\/\//.test(r.url)) problems.push('Resource #' + i + ' ("' + (r.title || '?') + '") has no valid URL');
    });
    (EFDS.mappings || []).forEach(function (m) {
      if (!planIds[m.topic]) problems.push('Mapping references unknown plan topic "' + m.topic + '"');
    });

    return problems;
  };
})();
