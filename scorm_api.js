/* Envoltorio SCORM 1.2. Busca el objeto API del LMS en las ventanas padre (y en window.opener).
   Si no lo encuentra, el sitio funciona en modo independiente y guarda en localStorage. */
(function () {
  var api = null, alive = false, finished = false;

  function find(win) {
    var tries = 0;
    while (win && !win.API && win.parent && win.parent !== win && tries < 12) { tries++; win = win.parent; }
    return win && win.API ? win.API : null;
  }
  function locate() {
    try { api = find(window); } catch (e) { api = null; }
    if (!api) { try { if (window.opener) api = find(window.opener); } catch (e) { api = null; } }
    return api;
  }
  function call(name, a, b) {
    if (!alive || !api) return "";
    try { return String(b === undefined ? api[name](a) : api[name](a, b)); } catch (e) { return ""; }
  }

  window.SCORM = {
    get connected() { return alive; },
    init: function () {
      if (alive) return true;
      if (!locate()) return false;
      try { alive = String(api.LMSInitialize("")) === "true"; } catch (e) { alive = false; }
      if (alive) {
        var st = call("LMSGetValue", "cmi.core.lesson_status");
        if (st === "not attempted" || st === "") call("LMSSetValue", "cmi.core.lesson_status", "incomplete");
      }
      return alive;
    },
    get: function (k) { return call("LMSGetValue", k); },
    set: function (k, v) { return call("LMSSetValue", k, String(v)) === "true"; },
    commit: function () { return call("LMSCommit", "") === "true"; },
    finish: function () {
      if (!alive || finished) return;
      finished = true;
      call("LMSCommit", "");
      call("LMSFinish", "");
      alive = false;
    },
    error: function () {
      if (!api) return "sin LMS";
      try { var c = api.LMSGetLastError(); return c + " " + api.LMSGetErrorString(c); } catch (e) { return ""; }
    }
  };
})();
