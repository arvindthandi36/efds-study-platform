/* ============================================================
   pyrunner.js — optional in-browser Python runner (Pyodide).
   Coding lessons opt in with:

   <div class="pyrunner" data-setup="">   <!-- optional hidden setup code -->
     <textarea aria-label="Python code">print("hello")</textarea>
     <button class="btn small" data-run>Run ▸</button>
   </div>

   Pyodide (~12 MB) loads from the CDN only on the FIRST run
   click, so pages stay fast and the site works fully offline
   apart from this feature. Requires internet when used.
   ============================================================ */
(function () {
  'use strict';
  var EFDS = window.EFDS = window.EFDS || {};
  var pyodidePromise = null;

  function loadPyodide_() {
    if (pyodidePromise) return pyodidePromise;
    pyodidePromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js';
      s.onload = function () {
        window.loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/' })
          .then(resolve, reject);
      };
      s.onerror = function () { reject(new Error('Could not load Pyodide — check your internet connection.')); };
      document.head.appendChild(s);
    });
    return pyodidePromise;
  }

  function bind(runner) {
    var btn = runner.querySelector('[data-run]');
    var ta = runner.querySelector('textarea');
    if (!btn || !ta) return;
    var out = runner.querySelector('.py-out');
    if (!out) {
      out = document.createElement('div');
      out.className = 'py-out';
      out.style.display = 'none';
      out.setAttribute('aria-live', 'polite');
      runner.appendChild(out);
    }
    btn.addEventListener('click', function () {
      out.style.display = '';
      out.classList.remove('err');
      out.textContent = pyodidePromise ? 'Running…' : 'Loading Python runtime (first run only, ~10 s on a decent connection)…';
      btn.disabled = true;
      loadPyodide_().then(function (py) {
        var code = (runner.dataset.setup ? runner.dataset.setup + '\n' : '') + ta.value;
        return py.runPythonAsync(
          'import sys, io\n_efds_buf = io.StringIO()\nsys.stdout = _efds_buf\nsys.stderr = _efds_buf\n'
        ).then(function () {
          return py.runPythonAsync(code);
        }).then(function (ret) {
          return py.runPythonAsync('sys.stdout = sys.__stdout__\nsys.stderr = sys.__stderr__\n_efds_buf.getvalue()')
            .then(function (captured) {
              var text = captured || '';
              if (ret !== undefined && ret !== null && String(ret) !== 'undefined' && text.indexOf(String(ret)) === -1 && String(ret) !== '') {
                text += (text ? '\n' : '') + String(ret);
              }
              out.textContent = text || '(no output)';
            });
        }).catch(function (err) {
          return py.runPythonAsync('sys.stdout = sys.__stdout__\nsys.stderr = sys.__stderr__\n_efds_buf.getvalue()')
            .then(function (captured) {
              out.classList.add('err');
              out.textContent = (captured ? captured + '\n' : '') + String(err.message || err).split('\n').slice(-8).join('\n');
            });
        });
      }).catch(function (err) {
        out.classList.add('err');
        out.textContent = String(err.message || err);
      }).finally(function () { btn.disabled = false; });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.pyrunner').forEach(bind);
  });
  EFDS.bindPyRunners = function (root) {
    (root || document).querySelectorAll('.pyrunner').forEach(bind);
  };
})();
