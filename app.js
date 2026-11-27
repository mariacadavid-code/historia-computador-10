/* Historia del computador · 10° · SER School
   Sitio de una sola página. Guarda el avance en localStorage y, dentro de un LMS, en SCORM 1.2. */
(function () {
  "use strict";
  var CFG = window.HC_CONFIG, D = window.HC_DATA, F = window.HC_FOTOS || {};
  var ST = D.estaciones, P = CFG.puntos;
  var KEY = "hc10-progreso-v1";

  /* ---------- Utilidades ---------- */
  function h(tag, attrs) {
    var el = document.createElement(tag), kids = Array.prototype.slice.call(arguments, 2);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    add(el, kids);
    return el;
  }
  function add(el, kids) {
    kids.forEach(function (c) {
      if (c == null || c === false) return;
      if (Array.isArray(c)) add(el, c);
      else el.appendChild(typeof c === "object" ? c : document.createTextNode(String(c)));
    });
  }
  function icon(id, cls) { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("class", "ic " + (cls || "")); s.setAttribute("aria-hidden", "true"); var u = document.createElementNS("http://www.w3.org/2000/svg", "use"); u.setAttribute("href", "#" + id); s.appendChild(u); return s; }
  function $(s, r) { return (r || document).querySelector(s); }
  function fmt(n) { return Number(n).toLocaleString("es-CO"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function titleHTML(t) { var w = t.split(" "); var last = w.pop(); return esc(w.join(" ")) + ' <span class="serif">' + esc(last) + "</span>"; }
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var params = new URLSearchParams(location.search);
  function teacherMode() { return params.get("teacher") === "1" || lsGet("hc10-teacher") === "1"; }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- Estado ---------- */
  function blank() { return { r: "0000000", v: "0000000", vq: ST.map(function (s) { return s.video.preguntas.map(function () { return 0; }); }), q: ST.map(function () { return -1; }), f: -1, c: [], b: [] }; }
  function normalize(s) {
    var b = blank();
    if (!s || typeof s !== "object") return b;
    ["r", "v"].forEach(function (k) { if (typeof s[k] === "string" && s[k].length === 7) b[k] = s[k]; });
    if (Array.isArray(s.vq)) b.vq = b.vq.map(function (a, i) { return Array.isArray(s.vq[i]) ? a.map(function (x, j) { return s.vq[i][j] | 0; }) : a; });
    if (Array.isArray(s.q)) b.q = b.q.map(function (x, i) { return typeof s.q[i] === "number" ? s.q[i] : -1; });
    if (typeof s.f === "number") b.f = s.f;
    if (Array.isArray(s.c)) b.c = s.c.slice(0, 20);
    if (Array.isArray(s.b)) b.b = s.b.slice(0, 20);
    return b;
  }
  var S = blank();
  var startTime = Date.now();

  function load() {
    var fromLms = null, fromLs = null;
    if (SCORM.init()) { try { var sd = SCORM.get("cmi.suspend_data"); if (sd) fromLms = JSON.parse(sd); } catch (e) {} }
    try { var raw = lsGet(KEY); if (raw) fromLs = JSON.parse(raw); } catch (e) {}
    S = normalize(fromLms || fromLs);
  }
  function save() {
    lsSet(KEY, JSON.stringify(S));
    if (SCORM.connected) {
      var data = JSON.stringify(S);
      if (data.length <= 4096) SCORM.set("cmi.suspend_data", data);
      var pct = Math.round(points() / maxPoints() * 100);
      SCORM.set("cmi.core.score.min", 0); SCORM.set("cmi.core.score.max", 100); SCORM.set("cmi.core.score.raw", pct);
      SCORM.set("cmi.core.lesson_status", allDone() ? (pct >= CFG.notaAprobacion ? "passed" : "completed") : "incomplete");
      SCORM.commit();
    }
    paintPoints();
  }
  function sessionTime() {
    var s = Math.round((Date.now() - startTime) / 1000), hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
    function p(n, l) { n = String(n); while (n.length < l) n = "0" + n; return n; }
    return p(hh, 4) + ":" + p(mm, 2) + ":" + p(ss, 2);
  }
  window.addEventListener("pagehide", function () { if (SCORM.connected) { SCORM.set("cmi.core.session_time", sessionTime()); SCORM.set("cmi.core.exit", allDone() ? "" : "suspend"); SCORM.finish(); } });

  /* ---------- Puntos y progreso ---------- */
  function vqPts(i) { return S.vq[i].filter(function (x) { return x === 1; }).length * P.preguntaVideo; }
  function stationPts(i) { return (S.r[i] === "1" ? P.lectura : 0) + (S.v[i] === "1" ? P.video : 0) + vqPts(i) + Math.max(0, S.q[i]) * P.preguntaQuiz; }
  function finalPts() { return S.f < 0 ? 0 : Math.round(P.quizFinal * S.f / D.final.length); }
  function points() { var t = 0; for (var i = 0; i < ST.length; i++) t += stationPts(i); return t + finalPts(); }
  function maxPoints() { var t = 0; ST.forEach(function (s) { t += P.lectura + P.video + s.video.preguntas.length * P.preguntaVideo + s.quiz.length * P.preguntaQuiz; }); return t + P.quizFinal; }
  function stationDone(i) { return S.r[i] === "1" && S.v[i] === "1" && S.q[i] >= 0; }
  function unlocked(i) { return i === 0 || (S.r[i - 1] === "1" && S.q[i - 1] >= 0); }
  function finalUnlocked() { return S.q.every(function (x) { return x >= 0; }); }
  function allDone() { return ST.every(function (_, i) { return stationDone(i); }) && S.f >= 0; }
  function doneCount() { return ST.filter(function (_, i) { return stationDone(i); }).length; }
  function currentStation() { for (var i = 0; i < ST.length; i++) if (!stationDone(i) && unlocked(i)) return i; return -1; }
  function setBit(k, i) { S[k] = S[k].slice(0, i) + "1" + S[k].slice(i + 1); }
  function badgeEarned(id) {
    if (id === "historiador") return allDone();
    var st = ST.filter(function (s) { return s.insignia === id; })[0];
    return st ? stationDone(st.n - 1) : false;
  }
  function checkBadges() {
    D.insignias.forEach(function (b) {
      if (badgeEarned(b.id) && S.b.indexOf(b.id) < 0) {
        S.b.push(b.id); save();
        setTimeout(function () { toast("¡Insignia nueva: " + b.nombre + "!", "win", 4200); confetti(); }, 600);
      }
    });
  }
  function award(n, msg) {
    save(); checkBadges();
    if (n > 0) { toast("+" + n + " puntos · " + msg, "win"); var p = $("#pts"); if (p) { p.classList.remove("bump"); void p.offsetWidth; p.classList.add("bump"); } }
  }

  /* ---------- Toast, confeti, Honti ---------- */
  var toastTimer;
  function toast(msg, kind, ms) {
    var t = $("#toast"); t.textContent = msg; t.className = "show " + (kind || "");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.className = ""; }, ms || 2800);
  }
  function confetti() {
    if (reduced) return;
    var c = $("#confetti"), x = c.getContext("2d"), W = c.width = innerWidth, H = c.height = innerHeight;
    var cols = ["#CCEF3A", "#26588A", "#3f9bb8", "#8fc1ff", "#344151"], ps = [];
    for (var i = 0; i < 130; i++) ps.push({ x: W / 2 + (Math.random() - .5) * 200, y: H * .35, vx: (Math.random() - .5) * 12, vy: -Math.random() * 12 - 4, s: 5 + Math.random() * 6, r: Math.random() * 6, c: cols[i % cols.length] });
    var f = 0;
    (function tick() {
      x.clearRect(0, 0, W, H);
      ps.forEach(function (p) { p.vy += .35; p.x += p.vx; p.y += p.vy; p.r += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
      if (++f < 120) requestAnimationFrame(tick); else x.clearRect(0, 0, W, H);
    })();
  }
  var MOOD = { hola: "", celebra: "✨", piensa: "❓" };
  function buddy(text, mood) {
    var moodEl = h("span", { class: "mood", "aria-hidden": "true" }, MOOD[mood || "hola"]);
    var bubble = h("div", { class: "bubble", "aria-live": "polite" }, text);
    var el = h("div", { class: "buddy" }, h("div", { class: "mascot" }, h("img", { src: "img/honti.webp", alt: "Honti, el perro del colegio", draggable: "false" }), moodEl), bubble);
    return { el: el, say: function (t, m, jump) { bubble.textContent = t; moodEl.textContent = MOOD[m || "hola"]; if (jump) { el.classList.remove("jump"); void el.offsetWidth; el.classList.add("jump"); } } };
  }

  /* ---------- Barra superior ---------- */
  var TABS = [["inicio", "Inicio"], ["ruta", "Ruta"], ["videos", "Videos"], ["galeria", "Galería"], ["quiz", "Quiz"], ["premios", "Premios"], ["docente", "Panel docente"]];
  function paintPoints() { var b = $("#pts b"); if (b) b.textContent = fmt(points()); }
  function paintNav(tab) {
    document.querySelectorAll(".nav-link").forEach(function (a) { var on = a.dataset.tab === tab; a.classList.toggle("active", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  }
  function buildTopbar() {
    var nav = $("#nav");
    TABS.forEach(function (t) { nav.appendChild(h("a", { class: "nav-link", href: "#/" + t[0], "data-tab": t[0] }, t[1])); });
    $("#theme").addEventListener("click", function () {
      var dark = document.documentElement.dataset.theme !== "dark";
      document.documentElement.dataset.theme = dark ? "dark" : "light"; lsSet("hc10-tema", dark ? "dark" : "light");
    });
    paintPoints();
  }

  /* ---------- Fotos ---------- */
  function commonsUrl(f, w) { return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f.replace(/^File:/, "")) + "?width=" + (w || 900); }
  function photo(p) {
    var meta = F[p.f] || {};
    var img = h("img", { src: meta.src || commonsUrl(p.f), alt: p.alt, loading: "lazy" });
    var btn = h("button", { class: "zoom", type: "button", "aria-label": "Ampliar foto: " + p.alt, onclick: function () { lightbox(img.src, p); } }, img);
    var triedRemote = false;
    img.addEventListener("error", function () {
      if (!triedRemote && meta.src) { triedRemote = true; img.src = commonsUrl(p.f); return; }
      img.remove(); btn.disabled = true;
      btn.appendChild(h("span", { class: "photo-fail" }, h("span", {}, h("b", {}, p.f.replace(/^File:/, "")), h("br"), h("a", { href: "https://commons.wikimedia.org/w/index.php?search=" + encodeURIComponent(p.f.replace(/^File:/, "")), target: "_blank", rel: "noopener" }, "Buscar en Commons"))));
    });
    return h("figure", { class: "photo" }, btn, h("figcaption", {}, p.c, h("small", {}, (meta.autor || "Autor por verificar") + " · " + (meta.licencia || "licencia por verificar"))));
  }
  function lightbox(src, p) {
    var prev = document.activeElement;
    var close = function () { box.remove(); document.removeEventListener("keydown", onKey); if (prev) prev.focus(); };
    var onKey = function (e) { if (e.key === "Escape") close(); };
    var cbtn = h("button", { class: "btn btn-lime btn-sm", type: "button", onclick: close }, "Cerrar ✕");
    var box = h("div", { class: "lightbox", role: "dialog", "aria-modal": "true", "aria-label": p.c, onclick: function (e) { if (e.target === box) close(); } }, cbtn, h("img", { src: src, alt: p.alt }), h("p", {}, p.c));
    document.body.appendChild(box); document.addEventListener("keydown", onKey); cbtn.focus();
  }

  /* ---------- Preguntas (quiz y video) ---------- */
  var LET = "ABCD";
  // Pregunta de una sola respuesta (quiz): al elegir se bloquea y se muestra la explicación.
  function quizQuestion(q, i, onAnswer) {
    var fb = h("div", { class: "feedback", hidden: true, "aria-live": "polite" });
    var buttons = q.o.map(function (o, j) {
      return h("button", { class: "opt", type: "button", onclick: function () {
        buttons.forEach(function (b) { b.disabled = true; });
        buttons[q.ok].classList.add("right");
        var good = j === q.ok;
        if (!good) buttons[j].classList.add("wrong");
        fb.hidden = false; fb.className = "feedback " + (good ? "ok" : "hint");
        fb.textContent = (good ? "¡Correcto! " : "La respuesta es la " + LET[q.ok] + ". ") + q.exp;
        onAnswer(good);
      } }, h("span", { class: "letter" }, LET[j]), h("span", {}, o));
    });
    return h("div", { class: "q" }, h("h4", {}, (i + 1) + ". " + q.p), h("div", { class: "opts" }, buttons), fb);
  }
  // Pregunta con reintento y pista (videos): no penaliza, pero solo suma si acierta al primer intento.
  function retryQuestion(q, onDone) {
    var tries = 0;
    var fb = h("div", { class: "feedback", hidden: true, "aria-live": "polite" });
    var cont = h("button", { class: "btn btn-dark", type: "button", hidden: true }, "Continuar");
    var buttons = q.o.map(function (o, j) {
      return h("button", { class: "opt", type: "button", onclick: function () {
        tries++;
        if (j === q.ok) {
          buttons.forEach(function (b) { b.disabled = true; }); buttons[j].classList.add("right");
          fb.hidden = false; fb.className = "feedback ok"; fb.textContent = (tries === 1 ? "¡Correcto al primer intento! +" + P.preguntaVideo + " puntos. " : "¡Bien! ") + q.exp;
          cont.hidden = false; cont.focus();
          cont.onclick = function () { onDone(tries === 1); };
        } else {
          buttons[j].classList.add("wrong"); buttons[j].disabled = true;
          fb.hidden = false; fb.className = "feedback hint"; fb.textContent = "Casi. Pista: " + q.pista;
        }
      } }, h("span", { class: "letter" }, LET[j]), h("span", {}, o));
    });
    return h("div", { class: "q" }, h("p", { class: "eyebrow" }, "Pregunta del video"), h("h4", {}, q.p), h("div", { class: "opts" }, buttons), fb, h("div", { class: "row", style: { marginTop: "12px" } }, cont));
  }

  /* ---------- Reproductor de YouTube con pausas ---------- */
  var ytReady = null, activePlayer = null;
  function loadYT() {
    if (ytReady) return ytReady;
    ytReady = new Promise(function (res, rej) {
      if (window.YT && window.YT.Player) return res(window.YT);
      var to = setTimeout(function () { rej(new Error("timeout")); }, 9000);
      window.onYouTubeIframeAPIReady = function () { clearTimeout(to); res(window.YT); };
      var s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.async = true;
      s.onerror = function () { clearTimeout(to); rej(new Error("no carga")); };
      document.head.appendChild(s);
    });
    ytReady.catch(function () { ytReady = null; });
    return ytReady;
  }
  function stopPlayer() { if (activePlayer) { clearInterval(activePlayer.timer); try { activePlayer.p.destroy(); } catch (e) {} activePlayer = null; } }

  function videoBlock(i) {
    var st = ST[i], vc = CFG.videos[st.n] || {}, qs = st.video.preguntas, pauses = vc.pausas || [];
    var yurl = "https://www.youtube.com/watch?v=" + vc.id;
    var wrap = h("div", { class: "player-wrap" }, h("div", { id: "yt-" + st.n }));
    var status = h("div", { class: "vq-list" });
    var below = h("div");
    function paintStatus() {
      status.innerHTML = "";
      qs.forEach(function (_, j) { var v = S.vq[i][j]; status.appendChild(h("span", { class: v === 1 ? "ok" : "" }, "Pregunta " + (j + 1) + ": " + (v === 1 ? "✔ +" + P.preguntaVideo : v === 2 ? "respondida" : "pendiente"))); });
      status.appendChild(h("span", { class: S.v[i] === "1" ? "ok" : "" }, S.v[i] === "1" ? "Video visto ✔ +" + P.video : "Video: sin terminar"));
    }
    function answer(j, first) { if (!S.vq[i][j]) { S.vq[i][j] = first ? 1 : 2; award(first ? P.preguntaVideo : 0, "pregunta del video"); } paintStatus(); }
    function markSeen() {
      if (S.v[i] === "1") return;
      if (S.vq[i].some(function (x) { return !x; })) return;
      setBit("v", i); award(P.video, "video completo"); paintStatus(); confetti();
    }

    function fallback(reason) {
      stopPlayer();
      wrap.innerHTML = "";
      var thumb = h("img", { src: "https://i.ytimg.com/vi/" + vc.id + "/hqdefault.jpg", alt: "", onerror: function () { thumb.remove(); } });
      wrap.appendChild(h("div", { class: "video-fallback" }, thumb,
        h("p", { style: { margin: 0, fontWeight: 700 } }, reason || "El video no se puede reproducir aquí."),
        h("div", { class: "row", style: { justifyContent: "center" } },
          h("a", { class: "btn btn-lime", href: yurl, target: "_blank", rel: "noopener", onclick: function () { seenBtn.disabled = false; } }, icon("i-ext"), "Abrir en YouTube"),
          seenBtn)));
    }
    var seenBtn = h("button", { class: "btn", type: "button", disabled: true, onclick: function () { askAll(); } }, icon("i-check"), "Marcar como visto");
    function askAll() {
      below.innerHTML = "";
      var pend = qs.map(function (q, j) { return j; }).filter(function (j) { return !S.vq[i][j]; });
      if (!pend.length) { markSeen(); return; }
      var k = 0;
      (function next() {
        if (k >= pend.length) { below.innerHTML = ""; markSeen(); return; }
        var j = pend[k++];
        below.innerHTML = "";
        below.appendChild(h("div", { class: "card", style: { marginTop: "14px" } }, retryQuestion(qs[j], function (first) { answer(j, first); next(); })));
      })();
    }

    function start() {
      loadYT().then(function (YT) {
        if (!document.body.contains(wrap)) return;
        var overlayOn = false, clock = null, times = [];
        var p = new YT.Player("yt-" + st.n, {
          videoId: vc.id, width: "100%", height: "100%",
          playerVars: { rel: 0, modestbranding: 1, playsinline: 1, hl: "es", cc_lang_pref: "es", origin: location.origin && location.origin !== "null" ? location.origin : undefined },
          events: {
            onReady: function () {
              activePlayer = { p: p, timer: setInterval(tick, 250) };
              if (teacherMode()) {
                clock = h("span", {}, "0 s");
                wrap.appendChild(h("div", { class: "teacher-clock", title: "Modo docente" }, "⏱ ", clock, h("button", { type: "button", onclick: function () { var t = Math.floor(p.getCurrentTime()); try { navigator.clipboard.writeText(String(t)); toast("Copiado: " + t + " s"); } catch (e) { toast(t + " s"); } } }, "copiar")));
              }
            },
            onStateChange: function (e) { if (e.data === 0) { if (S.vq[i].some(function (x) { return !x; })) askAll(); else markSeen(); } },
            onError: function (e) { fallback(e.data === 101 || e.data === 150 ? "El dueño del video no permite verlo dentro de otros sitios." : "El video no está disponible en este momento."); }
          }
        });
        function tick() {
          var t, d;
          try { t = p.getCurrentTime(); d = p.getDuration(); } catch (e) { return; }
          if (clock) clock.textContent = Math.floor(t) + " s / " + Math.floor(d || 0) + " s";
          if (!d) return;
          times = pauses.map(function (x) { return x < 1 ? x * d : x; });
          if (!overlayOn) {
            for (var j = 0; j < qs.length; j++) if (!S.vq[i][j] && times[j] != null && t >= times[j]) { show(j); break; }
          }
          if (t >= d * .97 && S.vq[i].every(function (x) { return x; })) markSeen();
        }
        function show(j) {
          overlayOn = true; try { p.pauseVideo(); } catch (e) {}
          var ov = h("div", { class: "overlay" }, h("div", { class: "card" }, retryQuestion(qs[j], function (first) { answer(j, first); ov.remove(); overlayOn = false; try { p.playVideo(); } catch (e) {} })));
          wrap.appendChild(ov);
          var b = ov.querySelector(".opt"); if (b) b.focus();
        }
      }).catch(function () { fallback("No se pudo cargar YouTube desde este sitio."); });
    }

    paintStatus();
    setTimeout(start, 0);
    return h("div", {}, wrap, status, below,
      h("p", { class: "muted", style: { fontSize: ".8rem", marginTop: "8px" } }, "Video: «" + st.video.titulo + "», canal " + st.video.canal + ". El video se pausa para hacerte " + qs.length + " preguntas. ",
        h("a", { href: yurl, target: "_blank", rel: "noopener" }, "Abrir en YouTube")));
  }

  /* ---------- Vistas ---------- */
  function vInicio() {
    var hb = buddy("¡Hola! Soy Honti. Vamos a viajar desde las máquinas que llenaban una sala hasta el celular de tu bolsillo.", "hola");
    var cur = currentStation();
    var answers = {
      "¿Qué hago primero?": cur >= 0 ? "Entra a la estación " + (cur + 1) + ": " + ST[cur].titulo + ". Lee, mira el video y haz el quiz." : "¡Ya recorriste todas las estaciones! Ve al quiz final.",
      "¿Cómo gano puntos?": "Lees una estación (+" + P.lectura + "), ves el video (+" + P.video + "), aciertas preguntas del video (+" + P.preguntaVideo + " cada una) y respondes los quices.",
      "¿Qué premios hay?": "Los premios se desbloquean con puntos. Mira la pestaña Premios: los puntos nunca se gastan."
    };
    var sugg = h("div", { class: "sugg" }, Object.keys(answers).map(function (k) { return h("button", { class: "btn btn-sm", type: "button", onclick: function () { hb.say(answers[k], "piensa", true); } }, k); }));
    var name = studentName();
    var dc = doneCount();
    function goal(title, sub, val, max) {
      return h("div", { class: "card goal" }, h("p", { class: "eyebrow" }, sub), h("h3", { style: { margin: 0 } }, title),
        h("div", { class: "bar", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": Math.min(val, max), "aria-label": title }, h("i", { style: { width: Math.min(100, val / max * 100) + "%" } })),
        h("div", { class: "meta" }, h("span", {}, Math.min(val, max) + " de " + max), h("span", {}, val >= max ? "¡Logrado!" : "")));
    }
    var c0 = cur >= 0 ? cur : 6;
    var shortVal = (S.r[c0] === "1" ? 1 : 0) + (S.v[c0] === "1" ? 1 : 0) + (S.q[c0] >= 0 ? 1 : 0);
    return h("section", { class: "view" },
      h("div", { class: "hero" },
        h("div", {},
          h("span", { class: "chip" }, icon("i-chip"), "Historia del computador · Grado 10°"),
          h("h1", { style: { marginTop: "16px" }, html: 'De una sala entera a tu <span class="serif">bolsillo</span>' }),
          h("p", { class: "lead" }, (name ? name + ", r" : "R") + "ecorre 7 estaciones: de Ada Lovelace y Alan Turing a los gigantes de válvulas, el transistor, el PC y el celular. Cada estación tiene fotos reales, un video con preguntas y un quiz."),
          h("div", { class: "row", style: { marginTop: "18px" } },
            h("a", { class: "btn btn-dark", href: cur >= 0 ? "#/estacion/" + (cur + 1) : "#/quiz" }, icon("i-route"), cur > 0 ? "Seguir la ruta" : cur === 0 ? "Empezar la ruta" : "Ir al quiz final"),
            h("a", { class: "btn btn-lime", href: "#/videos" }, icon("i-play"), "Ver videos"))),
        h("div", { class: "buddy-box" }, hb.el, sugg)),
      h("h2", { class: "section-title" }, "Tus metas"),
      h("div", { class: "grid g3" },
        goal(cur >= 0 ? "Termina la estación " + (c0 + 1) : "Todas las estaciones", "Corto plazo · hoy", cur >= 0 ? shortVal : 3, 3),
        goal("Completa 4 estaciones", "Mediano plazo · esta semana", dc, 4),
        goal("Gana la insignia Historiador", "Largo plazo · el periodo", dc + (S.f >= 0 ? 1 : 0), 8)),
      h("h2", { class: "section-title" }, "Cómo funciona"),
      h("div", { class: "grid g3" },
        h("div", { class: "card" }, h("span", { class: "moment m-act" }, "1 · Activación"), h("p", {}, "Empiezas cada estación con una pregunta para pensar.")),
        h("div", { class: "card" }, h("span", { class: "moment m-con" }, "2 · Construcción"), h("p", {}, "Lees un texto corto, miras las fotos y el video con preguntas.")),
        h("div", { class: "card" }, h("span", { class: "moment m-cons" }, "3 · Consolidación"), h("p", {}, "Respondes el quiz y haces la tarea en tu cuaderno."))));
  }

  function vRuta() {
    var cur = currentStation();
    var nodes = ST.map(function (s, i) {
      var cls = stationDone(i) ? "done" : !unlocked(i) ? "locked" : i === cur ? "current" : "";
      var inner = [h("span", { class: "dot" }, stationDone(i) ? icon("i-check") : !unlocked(i) ? icon("i-lock") : String(s.n)),
        h("span", { class: "info" }, h("b", {}, s.titulo), h("span", {}, s.corto + " · " + stationPts(i) + " pts")),
        h("span", { class: "tag" }, s.fecha)];
      return unlocked(i) ? h("a", { class: "node " + cls, href: "#/estacion/" + s.n }, inner) : h("div", { class: "node " + cls, "aria-disabled": "true", title: "Termina la lectura y el quiz de la estación anterior" }, inner);
    });
    var fin = finalUnlocked();
    nodes.push((fin ? function (x) { return h("a", { class: "node final", href: "#/quiz" }, x); } : function (x) { return h("div", { class: "node final locked" }, x); })(
      [h("span", { class: "dot" }, icon("i-trophy")), h("span", { class: "info" }, h("b", {}, "Quiz final y línea de tiempo"), h("span", {}, "10 preguntas · hasta " + P.quizFinal + " pts")), h("span", { class: "tag" }, "Meta")]));
    return h("section", { class: "view" },
      h("p", { class: "eyebrow" }, "Ruta"), h("h1", { html: 'Siete estaciones, una <span class="serif">historia</span>' }),
      h("p", { class: "lead" }, "Cada estación se abre cuando lees la anterior y respondes su quiz. Todos hacen el mismo recorrido."),
      h("div", { class: "card", style: { marginTop: "18px" } }, h("div", { class: "route" }, nodes)));
  }

  function vEstacion(n, focus) {
    var i = n - 1, s = ST[i];
    if (!s) return vRuta();
    if (!unlocked(i)) { toast("Primero termina la estación " + (i) + "."); location.hash = "#/ruta"; return h("div"); }
    var hb = buddy(s.activacion, "piensa");
    var readBtn = h("button", { class: "btn " + (S.r[i] === "1" ? "" : "btn-dark"), type: "button", disabled: S.r[i] === "1", onclick: function () {
      setBit("r", i); readBtn.disabled = true; readBtn.className = "btn"; readBtn.lastChild.textContent = "Lectura registrada ✔";
      award(P.lectura, "lectura"); hb.say("¡Muy bien! Ahora mira el video: se pausa para hacerte preguntas.", "celebra", true);
    } }, icon("i-book"), S.r[i] === "1" ? "Lectura registrada ✔" : "Ya leí la estación (+" + P.lectura + ")");

    // Quiz de la estación
    var quizBox = h("div");
    function renderQuiz() {
      quizBox.innerHTML = "";
      var answered = 0, right = 0;
      var result = h("div", { "aria-live": "polite" });
      s.quiz.forEach(function (q, j) {
        quizBox.appendChild(quizQuestion(q, j, function (good) {
          answered++; if (good) right++;
          if (answered === s.quiz.length) {
            var prev = Math.max(0, S.q[i]), gain = Math.max(0, right - prev) * P.preguntaQuiz;
            S.q[i] = Math.max(S.q[i], right);
            award(gain, "quiz de la estación");
            if (right === s.quiz.length) { confetti(); hb.say("¡Perfecto! Tienes las " + right + " correctas.", "celebra", true); }
            else hb.say("Tienes " + right + " de " + s.quiz.length + ". Puedes repetir el quiz: se guarda tu mejor resultado.", "hola", true);
            result.appendChild(h("div", { class: "row", style: { marginTop: "6px" } },
              h("span", { class: "score-big" }, right + "/" + s.quiz.length),
              h("button", { class: "btn btn-sm", type: "button", onclick: renderQuiz }, "Repetir quiz"),
              i < ST.length - 1 ? h("a", { class: "btn btn-dark btn-sm", href: "#/estacion/" + (n + 1) }, "Siguiente estación →") : h("a", { class: "btn btn-lime btn-sm", href: "#/quiz" }, "Ir al quiz final →")));
          }
        }));
      });
      quizBox.appendChild(result);
      if (S.q[i] >= 0) quizBox.insertBefore(h("p", { class: "chip ok" }, "Tu mejor resultado: " + S.q[i] + "/" + s.quiz.length), quizBox.firstChild);
    }
    renderQuiz();

    var calc = null;
    if (n === 7) {
      var inp = h("input", { type: "number", min: "1", value: "100000000000", id: "ops", inputmode: "numeric" });
      var out = h("p", { class: "score-big", "aria-live": "polite", style: { margin: "8px 0 0", fontSize: "1.8rem" } });
      var calcRun = function () { var v = Math.max(0, Number(inp.value) || 0); out.textContent = "≈ " + fmt(Math.round(v / 5000)) + " ENIAC"; };
      inp.addEventListener("input", calcRun); calcRun();
      calc = h("div", { class: "card", style: { background: "var(--lime-soft)" } }, h("h3", {}, "¿Cuántos ENIAC caben en un celular?"),
        h("p", {}, "El ENIAC hacía unas 5.000 sumas por segundo. Un celular actual hace del orden de cien mil millones de operaciones por segundo (es un estimado: cambia según el modelo)."),
        h("label", { class: "field", for: "ops" }, "Operaciones por segundo del celular", inp), out,
        h("p", { class: "muted", style: { fontSize: ".8rem", marginTop: "6px" } }, "Cuenta: operaciones del celular ÷ 5.000."));
    }

    var vid = h("div", { id: "video" }, videoBlock(i));
    var view = h("section", { class: "view" },
      h("p", { class: "eyebrow" }, h("a", { href: "#/ruta" }, "← Ruta"), " · Estación " + n + " de 7"),
      h("span", { class: "chip soft mono" }, icon(s.icono), s.fecha),
      h("h1", { style: { marginTop: "12px" }, html: titleHTML(s.titulo) }),

      h("div", { class: "section-title" }, h("span", { class: "moment m-act", style: { margin: 0 } }, "Activación")),
      h("div", { class: "card" }, hb.el, s.clave ? h("p", { class: "key-q", style: { marginTop: "14px" } }, "Pregunta clave: " + s.clave) : null),

      h("div", { class: "section-title" }, h("span", { class: "moment m-con", style: { margin: 0 } }, "Construcción")),
      h("div", { class: "card text-block" }, s.texto.map(function (t) { return h("p", {}, t); }),
        h("div", { class: "facts" }, s.datos.map(function (d) { return h("div", { class: "fact" }, h("b", {}, d[0]), h("span", {}, d[1])); }))),
      h("h3", { style: { margin: "22px 0 10px" } }, "Fotos de la época"),
      h("div", { class: "photos" }, s.fotos.map(photo)),
      h("div", { class: "row", style: { margin: "18px 0" } }, readBtn),
      calc,
      h("h3", { style: { margin: "22px 0 10px" } }, "Video con preguntas"),
      vid,

      h("div", { class: "section-title" }, h("span", { class: "moment m-cons", style: { margin: 0 } }, "Consolidación")),
      h("div", { class: "card" }, h("h3", {}, "Quiz de la estación"), h("p", { class: "muted" }, "3 preguntas · +" + P.preguntaQuiz + " puntos por cada acierto."), quizBox),
      h("div", { class: "card notebook" }, icon("i-book"), h("div", {}, h("b", {}, "En tu cuaderno"), h("p", { style: { margin: "4px 0 0" } }, s.cuaderno))),

      h("div", { class: "station-nav" },
        n > 1 ? h("a", { class: "btn", href: "#/estacion/" + (n - 1) }, "← Estación " + (n - 1)) : h("span"),
        n < 7 ? h("a", { class: "btn btn-dark", href: "#/estacion/" + (n + 1) }, "Estación " + (n + 1) + " →") : h("a", { class: "btn btn-lime", href: "#/quiz" }, "Quiz final →")));
    if (focus === "video") setTimeout(function () { vid.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); }, 80);
    return view;
  }

  function vVideos() {
    return h("section", { class: "view" },
      h("p", { class: "eyebrow" }, "Videos"), h("h1", { html: 'Mira, pausa y <span class="serif">responde</span>' }),
      h("p", { class: "lead" }, "Cada video se detiene para hacerte una pregunta. Si aciertas al primer intento ganas +" + P.preguntaVideo + "; si fallas, recibes una pista y vuelves a intentar."),
      h("div", { class: "vlist", style: { marginTop: "18px" } }, ST.map(function (s, i) {
        var vc = CFG.videos[s.n] || {}, open = unlocked(i);
        var th = h("img", { src: "https://i.ytimg.com/vi/" + vc.id + "/mqdefault.jpg", alt: "", loading: "lazy", onerror: function () { th.remove(); } });
        var inner = [h("div", { class: "thumb" }, th, h("span", { class: "play" }, icon(open ? "i-play" : "i-lock"))),
          h("div", {}, h("p", { class: "eyebrow", style: { margin: 0 } }, "Estación " + s.n + " · " + s.titulo), h("b", {}, s.video.titulo), h("p", { class: "muted", style: { margin: "2px 0 6px", fontSize: ".82rem" } }, s.video.canal),
            h("span", { class: "chip " + (S.v[i] === "1" ? "ok" : "soft") }, S.v[i] === "1" ? "Visto ✔" : open ? s.video.preguntas.length + " preguntas" : "Bloqueado"))];
        return open ? h("a", { class: "card vcard", href: "#/estacion/" + s.n + "/video" }, inner) : h("div", { class: "card vcard", style: { opacity: .5 } }, inner);
      })));
  }

  function vGaleria(filter) {
    var f = filter || "todas";
    var all = [];
    ST.forEach(function (s) { s.fotos.forEach(function (p) { all.push({ p: p, s: s.n }); }); });
    var grid = h("div", { class: "photos" });
    var btns = [["todas", "Todas"]].concat(ST.map(function (s) { return [String(s.n), s.n + " · " + s.titulo]; })).map(function (b) {
      return h("button", { class: "btn btn-sm", type: "button", "aria-pressed": String(f === b[0]), onclick: function () { f = b[0]; btns.forEach(function (x, k) { x.setAttribute("aria-pressed", String(k === 0 ? f === "todas" : f === String(k))); }); paint(); } }, b[1]);
    });
    function paint() { grid.innerHTML = ""; all.filter(function (x) { return f === "todas" || String(x.s) === f; }).forEach(function (x) { grid.appendChild(photo(x.p)); }); }
    paint();
    return h("section", { class: "view" },
      h("p", { class: "eyebrow" }, "Galería"), h("h1", { html: 'Fotos <span class="serif">reales</span>' }),
      h("p", { class: "lead" }, all.length + " fotos de Wikimedia Commons. Toca una foto para ampliarla. ", h("a", { href: "#/creditos" }, "Ver créditos")),
      h("div", { class: "filters", style: { marginTop: "16px" } }, btns), grid);
  }

  function vQuiz() {
    var view = h("section", { class: "view" }, h("p", { class: "eyebrow" }, "Quiz final"), h("h1", { html: 'Demuestra lo que <span class="serif">sabes</span>' }));
    if (!finalUnlocked()) {
      var left = ST.filter(function (_, i) { return S.q[i] < 0; }).map(function (s) { return s.n; });
      view.appendChild(h("div", { class: "card" }, buddy("El quiz final se abre cuando respondas los quices de las 7 estaciones. Te faltan: " + left.join(", ") + ".", "piensa").el,
        h("div", { class: "row", style: { marginTop: "14px" } }, h("a", { class: "btn btn-dark", href: "#/estacion/" + left[0] }, "Ir a la estación " + left[0]))));
    } else {
      var box = h("div"), hb = buddy("10 preguntas. Lee con calma: cada acierto vale " + Math.round(P.quizFinal / D.final.length) + " puntos.", "hola");
      var run = function () {
        box.innerHTML = ""; var answered = 0, right = 0, res = h("div", { "aria-live": "polite" });
        if (S.f >= 0) box.appendChild(h("p", { class: "chip ok" }, "Tu mejor resultado: " + S.f + "/" + D.final.length));
        D.final.forEach(function (q, j) {
          box.appendChild(quizQuestion(q, j, function (good) {
            answered++; if (good) right++;
            if (answered === D.final.length) {
              var before = finalPts(); S.f = Math.max(S.f, right); var gain = finalPts() - before;
              award(gain, "quiz final");
              confetti(); hb.say(right >= 7 ? "¡Excelente! " + right + " de 10. Eres historiador del computador." : "Tienes " + right + " de 10. Repasa las estaciones y vuelve a intentarlo: se guarda tu mejor resultado.", right >= 7 ? "celebra" : "hola", true);
              res.appendChild(h("div", { class: "row" }, h("span", { class: "score-big" }, right + "/10"), h("button", { class: "btn btn-sm", type: "button", onclick: run }, "Repetir quiz final"), h("a", { class: "btn btn-lime btn-sm", href: "#/premios" }, "Ver premios")));
            }
          }));
        });
        box.appendChild(res);
      };
      run();
      view.appendChild(h("div", { class: "card" }, hb.el));
      view.appendChild(h("div", { class: "card" }, box));
    }
    var R = D.rubrica;
    view.appendChild(h("h2", { class: "section-title" }, R.titulo));
    view.appendChild(h("div", { class: "card" },
      h("div", { class: "notebook", style: { marginBottom: "16px" } }, icon("i-book"), h("p", { style: { margin: 0 } }, R.instruccion)),
      h("div", { class: "table-scroll" }, h("table", { class: "rubric" },
        h("thead", {}, h("tr", {}, h("th", {}, "Criterio"), ["Competente", "Notable", "Desarrollo", "Bajo progreso"].map(function (x) { return h("th", {}, x); }))),
        h("tbody", {}, R.criterios.map(function (c) { return h("tr", {}, h("td", {}, c.c), c.n.map(function (x) { return h("td", {}, x); })); }))))));
    return view;
  }

  function vPremios() {
    var pts = points();
    var claimed = function (id) { return S.c.indexOf(id) >= 0; };
    var prizes = CFG.premios.map(function (pr) {
      var open = pts >= pr.puntos;
      var btn = open ? (claimed(pr.id)
        ? h("span", { class: "chip ok" }, "Reclamado ✔ · muéstraselo a tu profe")
        : h("button", { class: "btn btn-lime btn-sm", type: "button", onclick: function () { S.c.push(pr.id); save(); confetti(); toast("¡Premio reclamado! Muéstrale esta pantalla a tu profe.", "win", 4000); route(); } }, icon("i-gift"), "Reclamar"))
        : h("span", { class: "chip soft" }, icon("i-lock"), "Te faltan " + (pr.puntos - pts) + " puntos");
      return h("div", { class: "card prize " + (open ? "" : "locked") }, h("span", { class: "cost" }, fmt(pr.puntos) + " pts"), h("h3", { style: { margin: 0 } }, pr.nombre), h("p", { class: "muted", style: { margin: 0 } }, pr.detalle), h("div", {}, btn));
    });
    var rows = [["Leer una estación", P.lectura, "7 estaciones"], ["Ver un video completo", P.video, "7 videos"], ["Pregunta del video al primer intento", P.preguntaVideo, "3 por video"], ["Pregunta del quiz de estación", P.preguntaQuiz, "hasta " + 3 * P.preguntaQuiz + " por estación"], ["Quiz final completo", P.quizFinal, Math.round(P.quizFinal / 10) + " por acierto"]];
    return h("section", { class: "view" },
      h("p", { class: "eyebrow" }, "Premios"), h("h1", { html: 'Tu esfuerzo tiene <span class="serif">premio</span>' }),
      h("p", { class: "lead" }, "Tienes ", h("b", { class: "mono" }, fmt(pts)), " de " + fmt(maxPoints()) + " puntos posibles. Los premios se desbloquean al llegar a sus puntos; los puntos no se gastan."),
      h("div", { class: "grid g3", style: { marginTop: "18px" } }, prizes),
      h("h2", { class: "section-title" }, "Insignias"),
      h("div", { class: "badges" }, D.insignias.map(function (b) {
        var on = badgeEarned(b.id);
        return h("div", { class: "card badge " + (on ? "" : "off"), title: b.detalle }, h("div", { class: "disc" }, icon(b.icono)), h("b", {}, b.nombre), h("p", { class: "muted", style: { fontSize: ".78rem", margin: "4px 0 0" } }, on ? "¡Ganada!" : b.detalle));
      })),
      h("h2", { class: "section-title" }, "Puntos por actividad"),
      h("div", { class: "card table-scroll" }, h("table", {}, h("thead", {}, h("tr", {}, h("th", {}, "Actividad"), h("th", {}, "Puntos"), h("th", {}, "Cuántas veces"))),
        h("tbody", {}, rows.map(function (r) { return h("tr", {}, h("td", {}, r[0]), h("td", { class: "num" }, "+" + r[1]), h("td", {}, r[2])); })))));
  }

  var teacherOk = false;
  function vDocente() {
    try { teacherOk = teacherOk || sessionStorage.getItem("hc10-doc") === "1"; } catch (e) {}
    if (!teacherOk) {
      var pin = h("input", { type: "password", id: "pin", autocomplete: "off", inputmode: "numeric" });
      var msg = h("p", { class: "muted", "aria-live": "polite" });
      var go = function () { if (pin.value === String(CFG.pinDocente)) { teacherOk = true; try { sessionStorage.setItem("hc10-doc", "1"); } catch (e) {} route(); } else msg.textContent = "Clave incorrecta."; };
      pin.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
      return h("section", { class: "view" }, h("p", { class: "eyebrow" }, "Panel docente"), h("h1", { html: 'Solo para <span class="serif">docentes</span>' }),
        h("div", { class: "card", style: { maxWidth: "420px" } }, h("label", { class: "field", for: "pin" }, "Clave del panel", pin), h("div", { class: "row", style: { marginTop: "12px" } }, h("button", { class: "btn btn-dark", type: "button", onclick: go }, "Entrar")), msg));
    }
    // Progreso en este equipo
    var prog = h("table", {}, h("thead", {}, h("tr", {}, ["Estación", "Lectura", "Video", "Preguntas video", "Quiz", "Puntos"].map(function (x) { return h("th", {}, x); }))),
      h("tbody", {}, ST.map(function (s, i) { return h("tr", {}, h("td", {}, s.n + ". " + s.titulo), h("td", {}, S.r[i] === "1" ? "✔" : "—"), h("td", {}, S.v[i] === "1" ? "✔" : "—"), h("td", { class: "num" }, S.vq[i].map(function (x) { return x === 1 ? "✔" : x === 2 ? "·" : "—"; }).join(" ")), h("td", { class: "num" }, S.q[i] < 0 ? "—" : S.q[i] + "/3"), h("td", { class: "num" }, stationPts(i))); }),
        h("tr", {}, h("td", {}, "Quiz final"), h("td"), h("td"), h("td"), h("td", { class: "num" }, S.f < 0 ? "—" : S.f + "/10"), h("td", { class: "num" }, finalPts()))));
    // Editor de configuración
    var cfg = JSON.parse(JSON.stringify(CFG));
    var pre = h("pre", { class: "code" });
    function paintCfg() { pre.textContent = "/* config.js generado desde el Panel docente */\nwindow.HC_CONFIG = " + JSON.stringify(cfg, null, 2) + ";\n"; }
    var prizeRows = h("tbody");
    function paintPrizes() {
      prizeRows.innerHTML = "";
      cfg.premios.forEach(function (pr, k) {
        var inp = function (key, type) { return h("input", { type: type || "text", value: pr[key], "aria-label": key + " del premio " + (k + 1), oninput: function (e) { pr[key] = type === "number" ? Number(e.target.value) : e.target.value; paintCfg(); } }); };
        prizeRows.appendChild(h("tr", {}, h("td", { style: { width: "110px" } }, inp("puntos", "number")), h("td", {}, inp("nombre")), h("td", {}, inp("detalle")), h("td", {}, h("button", { class: "btn btn-sm", type: "button", "aria-label": "Quitar premio", onclick: function () { cfg.premios.splice(k, 1); paintPrizes(); paintCfg(); } }, "✕"))));
      });
    }
    paintPrizes(); paintCfg();
    var nota = h("input", { type: "number", min: "0", max: "100", value: cfg.notaAprobacion, id: "nota", oninput: function (e) { cfg.notaAprobacion = Number(e.target.value); paintCfg(); } });
    var pinIn = h("input", { type: "text", value: cfg.pinDocente, id: "pinnew", oninput: function (e) { cfg.pinDocente = e.target.value; paintCfg(); } });
    var download = function () {
      try {
        var a = h("a", { href: URL.createObjectURL(new Blob([pre.textContent], { type: "text/javascript" })), download: "config.js" });
        document.body.appendChild(a); a.click(); a.remove();
      } catch (e) { toast("No se pudo descargar. Copia el texto."); }
    };
    var copy = function () { try { navigator.clipboard.writeText(pre.textContent).then(function () { toast("Configuración copiada"); }); } catch (e) { toast("Selecciona el texto y cópialo."); } };
    var tm = teacherMode();
    var scormInfo = SCORM.connected ? "Conectado a un LMS (SCORM 1.2). Estado: " + SCORM.get("cmi.core.lesson_status") + " · nota: " + SCORM.get("cmi.core.score.raw") + " %" : "Sin LMS: el avance se guarda solo en este navegador (localStorage).";
    return h("section", { class: "view" },
      h("p", { class: "eyebrow" }, "Panel docente"), h("h1", { html: 'Panel <span class="serif">docente</span>' }),
      h("div", { class: "grid g2" },
        h("div", { class: "card" }, h("h3", {}, "Conexión"), h("p", {}, scormInfo), h("p", { class: "muted" }, "Puntaje máximo: " + maxPoints() + " puntos. Nota de aprobación: " + CFG.notaAprobacion + " % (" + Math.ceil(maxPoints() * CFG.notaAprobacion / 100) + " puntos)."), h("p", { class: "muted" }, "El progreso de cada estudiante se ve en el LMS (calificación y estado). Aquí solo se ve el de este equipo.")),
        h("div", { class: "card" }, h("h3", {}, "Calibrar videos"), h("p", {}, "El modo docente muestra el segundo actual encima de cada video para ubicar las pausas."),
          h("button", { class: "btn " + (tm ? "btn-lime" : "btn-dark"), type: "button", onclick: function () { lsSet("hc10-teacher", tm ? "0" : "1"); route(); } }, tm ? "Modo docente: activado (desactivar)" : "Activar modo docente"),
          h("p", { class: "muted", style: { fontSize: ".8rem", marginTop: "10px" } }, "También funciona agregando ?teacher=1 a la dirección. Escribe los segundos en config.js → videos → pausas."))),
      h("h2", { class: "section-title" }, "Progreso en este equipo"),
      h("div", { class: "card table-scroll" }, prog, h("p", { class: "muted", style: { marginTop: "10px" } }, "Total: " + points() + " puntos · premios reclamados: " + (S.c.length ? S.c.join(", ") : "ninguno")),
        h("button", { class: "btn btn-sm", type: "button", onclick: function (e) {
          var b = e.currentTarget;
          if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "¿Seguro? Toca otra vez para borrar (no se puede deshacer)"; b.classList.add("btn-lime"); return; }
          S = blank(); save(); route(); toast("Progreso borrado");
        } }, "Borrar progreso de este equipo")),
      h("h2", { class: "section-title" }, "Premios y configuración"),
      h("div", { class: "card" },
        h("p", { class: "muted" }, "Los cambios no se guardan solos: descarga el archivo config.js, reemplázalo en el paquete y vuelve a subirlo al LMS. Así todos los estudiantes ven lo mismo."),
        h("div", { class: "table-scroll edit-prizes" }, h("table", {}, h("thead", {}, h("tr", {}, h("th", {}, "Puntos"), h("th", {}, "Premio"), h("th", {}, "Detalle"), h("th"))), prizeRows)),
        h("div", { class: "row", style: { margin: "12px 0" } }, h("button", { class: "btn btn-sm", type: "button", onclick: function () { cfg.premios.push({ id: "p" + Date.now().toString(36), puntos: 400, nombre: "Premio nuevo", detalle: "" }); paintPrizes(); paintCfg(); } }, "+ Agregar premio")),
        h("div", { class: "grid g2" }, h("label", { class: "field", for: "nota" }, "Nota de aprobación (%)", nota), h("label", { class: "field", for: "pinnew" }, "Clave del panel", pinIn)),
        h("div", { class: "row", style: { margin: "14px 0" } }, h("button", { class: "btn btn-dark", type: "button", onclick: download }, "Descargar config.js"), h("button", { class: "btn", type: "button", onclick: copy }, "Copiar")), pre),
      h("h2", { class: "section-title" }, "Antes de publicar, verificar"),
      h("div", { class: "card" }, h("ul", { class: "status-list" },
        h("li", {}, "Licencias y autores de las 31 fotos (se leyeron de Commons el 26-nov-2026). ", h("a", { href: "#/creditos" }, "Ver créditos")),
        h("li", {}, "Ver los 7 videos con imagen (las preguntas y pausas ya se ubicaron con su transcripción)."),
        h("li", {}, "Cifras de las estaciones 4 a 7 (fechas, 2.300 transistores del 4004, 30 minutos de batería del DynaTAC, operaciones por segundo de un celular)."),
        h("li", {}, "Premios reales y clave del panel."),
        h("li", {}, "Que la plataforma del colegio acepte SCORM 1.2 (Google Classroom no lo acepta: ahí se comparte el enlace del sitio)."))));
  }

  function vCreditos() {
    var rows = [];
    ST.forEach(function (s) { s.fotos.forEach(function (p) { var m = F[p.f] || {}; rows.push(h("tr", {}, h("td", { class: "num" }, s.n), h("td", {}, p.c), h("td", {}, m.autor || "Por verificar"), h("td", {}, m.licenciaUrl ? h("a", { href: m.licenciaUrl, target: "_blank", rel: "noopener" }, m.licencia) : (m.licencia || "Por verificar")), h("td", {}, h("a", { href: m.pagina || commonsUrl(p.f), target: "_blank", rel: "noopener" }, "Archivo en Commons")))); }); });
    return h("section", { class: "view" },
      h("p", { class: "eyebrow" }, "Créditos"), h("h1", { html: 'Fotos y <span class="serif">videos</span>' }),
      h("p", { class: "lead" }, "Fotos de Wikimedia Commons. El autor y la licencia se tomaron de la ficha de cada archivo; la profe debe revisarlos antes de publicar. Las fotos se reducen de tamaño para que carguen rápido."),
      h("div", { class: "card table-scroll" }, h("table", {}, h("thead", {}, h("tr", {}, ["Est.", "Foto", "Autor", "Licencia", "Fuente"].map(function (x) { return h("th", {}, x); }))), h("tbody", {}, rows))),
      h("h2", { class: "section-title" }, "Videos"),
      h("div", { class: "card table-scroll" }, h("table", {}, h("thead", {}, h("tr", {}, ["Est.", "Video", "Canal", "Enlace"].map(function (x) { return h("th", {}, x); }))),
        h("tbody", {}, ST.map(function (s) { var id = (CFG.videos[s.n] || {}).id; return h("tr", {}, h("td", { class: "num" }, s.n), h("td", {}, s.video.titulo), h("td", {}, s.video.canal), h("td", {}, h("a", { href: "https://www.youtube.com/watch?v=" + id, target: "_blank", rel: "noopener" }, "YouTube"))); })))),
      h("p", { class: "muted", style: { marginTop: "14px" } }, "Mascota: Honti, el perro de SER School."));
  }

  function studentName() {
    if (!SCORM.connected) return "";
    var n = SCORM.get("cmi.core.student_name") || "";
    if (n.indexOf(",") > 0) n = n.split(",")[1];
    return n.trim().split(" ")[0] || "";
  }

  /* ---------- Rutas ---------- */
  function route() {
    stopPlayer();
    var parts = (location.hash.replace(/^#\/?/, "") || "inicio").split("/");
    var tab = parts[0], view;
    switch (tab) {
      case "ruta": view = vRuta(); break;
      case "estacion": view = vEstacion(parseInt(parts[1], 10) || 1, parts[2]); tab = "ruta"; break;
      case "videos": view = vVideos(); break;
      case "galeria": view = vGaleria(); break;
      case "quiz": view = vQuiz(); break;
      case "premios": view = vPremios(); break;
      case "docente": view = vDocente(); break;
      case "creditos": view = vCreditos(); break;
      default: tab = "inicio"; view = vInicio();
    }
    var main = $("#main"); main.innerHTML = ""; main.appendChild(view);
    paintNav(tab); paintPoints();
    if (parts[2] !== "video") window.scrollTo(0, 0);
    var h1 = main.querySelector("h1"); if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
    document.title = (h1 ? h1.textContent + " · " : "") + "Historia del computador · 10° · SER School";
  }

  /* ---------- Arranque ---------- */
  var saved = lsGet("hc10-tema");
  if (saved) document.documentElement.dataset.theme = saved;
  else if (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) document.documentElement.dataset.theme = "dark";
  load();
  buildTopbar();
  window.addEventListener("hashchange", route);
  route();
  save();
  // Para pruebas: window.HC.state()
  window.HC = { state: function () { return JSON.parse(JSON.stringify(S)); }, points: points, max: maxPoints };
})();
