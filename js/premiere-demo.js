/* Demo: Premiere Pro (Windows) com o painel do Buddy Editor.
   Textos e layout do painel copiados do buddy-editor (src/i18n/locales/pt.ts, UX-SPEC.md). */
(function () {
  "use strict";
  var root = document.querySelector("[data-ppro-demo]");
  if (!root) return;

  /* ---------- Ícones (lucide, iguais aos do painel) ---------- */
  var P = {
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    wave: '<path d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2"/>',
    zoom: '<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/>',
    warnmsg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7v2"/><path d="M12 13h.01"/>',
    switchcam: '<path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/><path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"/><circle cx="12" cy="12" r="3"/><path d="m18 22-3-3 3-3"/><path d="m6 2 3 3-3 3"/>',
    captions: '<rect width="18" height="14" x="3" y="5" rx="2" ry="2"/><path d="M7 15h4M15 15h2M7 11h2M13 11h4"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
    loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    dices: '<rect width="12" height="12" x="2" y="10" rx="2" ry="2"/><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"/><path d="M6 18h.01"/><path d="M10 14h.01"/><path d="M15 6h.01"/><path d="M18 9h.01"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    minus: '<path d="M2 12h20"/>', square: '<rect x="3" y="3" width="18" height="18"/>', x: '<path d="M3 3l18 18M21 3 3 21"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>', back: '<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" x2="5" y1="19" y2="5"/>', fwd: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/>',
    shuffle: '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    crosshair: '<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>',
    wand: '<path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5"/>',
    down: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    replay: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>'
  };
  function ic(n, sw) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.75) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + "</svg>"; }

  /* ---------- Módulos (mesma ordem e textos do painel) ---------- */
  var MODS = [ // abas visíveis no painel 4.0.1 (Palavrões e Legendas ocultas)
    { id: "podcast", icon: "mic", tab: "Podcast", name: "Buddy Podcast" },
    { id: "silences", icon: "wave", tab: "Silêncios", name: "Buddy Silences" },
    { id: "zoom", icon: "zoom", tab: "Zoom", name: "Buddy Zoom" },
    { id: "angles", icon: "switchcam", tab: "Ângulos", name: "Buddy Angles" }
  ];
  var PALETTE = ["#3b82f6", "#a855f7", "#10b981"];
  var KEPT = "#3b82f6", REMOVED = "#ffe600";
  var STYLE_COLORS = { jump: "#3b82f6", smooth: "#a855f7", snap: "#10b981" };
  var STYLE_NAMES = { jump: "Jump cut", smooth: "Suave", snap: "Snap-in" };
  var PACE_NAMES = ["Calmo", "Leve", "Médio", "Rápido", "Intenso"];

  function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  /* ---------- Cenários (um por módulo) ---------- */
  var PODCAST = {
    seq: "Podcast_Ep12", dur: 1294,
    video: [ // de cima para baixo (V3, V2, V1)
      { tr: 3, name: "Ana", clip: "CAM1_Ana.mp4", cam: 0, scene: "ana" },
      { tr: 2, name: "Beto", clip: "CAM2_Beto.mp4", cam: 1, scene: "beto" },
      { tr: 1, name: "Geral", clip: "CAM3_Geral.mp4", cam: 2, scene: "wide" }
    ],
    audio: [{ tr: 1, name: "Mic Ana", clip: "Mic_Ana.wav", who: 0 }, { tr: 2, name: "Mic Beto", clip: "Mic_Beto.wav", who: 1 }],
    plan: [[0, 0.06, 2], [0.06, 0.24, 0], [0.24, 0.37, 1], [0.37, 0.55, 0], [0.55, 0.61, 2], [0.61, 0.8, 1], [0.8, 1, 0]]
  };

  var ANGLES = {
    seq: "Aula_07", dur: 92,
    video: [
      { tr: 3, name: "Lateral", clip: "Lateral.mp4", cam: 2, scene: "side" },
      { tr: 2, name: "Fechada", clip: "Fechada.mp4", cam: 1, scene: "close" },
      { tr: 1, name: "Aberta", clip: "Aberta.mp4", cam: 0, scene: "open" }
    ],
    audio: [{ tr: 1, name: "Voz", clip: "Voz_lapela.wav", who: 0 }],
    pauses: (function () { // pausas da fala: fins de frase e micro pausas
      var r = rng(11), out = [], t = 1.2;
      while (t < 91) { t += 0.7 + r() * 1.6; var sent = r() < 0.32, len = sent ? 0.45 + r() * 0.5 : 0.13 + r() * 0.2; if (t + len > 91.5) break; out.push({ s: t, e: t + len, cut: t + len / 2, kind: sent ? "sentence" : "micro" }); t += len; }
      return out;
    })()
  };

  // Silences: fala com pausas; o Buddy remove [início + respiro, fim − respiro]
  var SILENCES = (function () {
    var r = rng(23), D = 214, t = 0.6, sil = [], shortSounds = 0, KEEP = 0.1, MIN = 0.3;
    while (t < D - 4) {
      t += 4.5 + r() * 7;
      var len = 0.45 + r() * 1.9;
      if (t + len > D - 1) break;
      if (r() < 0.22) shortSounds++;
      sil.push({ s: t, e: t + len });
      t += len;
    }
    var removed = sil.filter(function (x) { return x.e - x.s >= MIN; }).map(function (x) { return { s: x.s + KEEP, e: x.e - KEEP }; });
    var removedSec = removed.reduce(function (a, x) { return a + x.e - x.s; }, 0);
    var kept = [], cur = 0;
    removed.forEach(function (x) { kept.push({ s: cur, e: x.s }); cur = x.e; });
    kept.push({ s: cur, e: D });
    var acc = 0; kept.forEach(function (k) { k.ns = acc; acc += k.e - k.s; });
    return {
      seq: "Vlog_03", dur: D, silences: sil, removed: removed, kept: kept, removedSec: removedSec, finalDur: D - removedSec, shortSounds: shortSounds,
      video: [{ tr: 1, name: "Câmera", clip: "Camera.mp4", cam: 0, scene: "talk" }],
      audio: [{ tr: 1, name: "Voz", clip: "Voz_lapela.wav", who: 0 }]
    };
  })();

  // Zoom: cortes da timeline, falas recomeçando depois de pausa e picos de ênfase
  var ZOOM = {
    seq: "Review_05", dur: 96,
    cuts: [21, 44, 70],
    speech: [9, 27.5, 33, 51, 57.5, 79, 88],
    emphasis: [37.5, 63.5],
    titles: [[5, 13], [58, 66]],
    video: [
      { tr: 2, name: "Títulos", clip: "Lower_third.mogrt", cam: -1, overlay: true },
      { tr: 1, name: "Câmera", clip: "Camera.mp4", cam: 0, scene: "medium" }
    ],
    audio: [{ tr: 1, name: "Voz", clip: "Voz.wav", who: 0 }]
  };

  function planAngles(seed) {
    var r = rng(seed * 7919 + 3), D = ANGLES.dur, min = 3, max = 10, cur = 0, prev = -1, shots = [];
    function pick() { var c; do { c = Math.floor(r() * 3); } while (c === prev); prev = c; return c; }
    while (D - cur >= min) {
      var target = cur + min + r() * (max - min);
      var cands = ANGLES.pauses.filter(function (p) { return p.cut >= cur + min && p.cut <= cur + max; });
      var sent = cands.filter(function (p) { return p.kind === "sentence"; });
      var pool = sent.length ? sent : cands, best = null;
      pool.forEach(function (p) { if (!best || Math.abs(p.cut - target) < Math.abs(best.cut - target)) best = p; });
      if (!best) best = ANGLES.pauses.filter(function (p) { return p.cut > cur + max; })[0];
      if (!best || D - best.cut < min) break;
      shots.push([cur / D, best.cut / D, pick()]);
      cur = best.cut;
    }
    shots.push([cur / D, 1, pick()]);
    return shots;
  }

  function planZoom(o) {
    var r = rng(o.seed * 4271 + 17), p = o.pace - 1;
    var minGap = [8, 6, 4.5, 3.4, 2.4][p], len = [5.2, 4.2, 3.3, 2.6, 1.9][p], spread = [0.45, 0.6, 0.75, 0.88, 1][p];
    var trig = ZOOM.cuts.map(function (t) { return { t: t, k: "cut" }; }).concat({ t: 0.4, k: "cut" });
    if (o.speech) trig = trig.concat(ZOOM.speech.map(function (t) { return { t: t, k: "speech" }; }));
    if (o.emphasis) trig = trig.concat(ZOOM.emphasis.map(function (t) { return { t: t, k: "emphasis" }; }));
    trig.sort(function (a, b) { return a.t - b.t; });
    var ev = [], last = -99;
    trig.forEach(function (g) {
      if (g.k !== "emphasis" && g.t - last < minGap) return;
      if (g.k === "emphasis") ev = ev.filter(function (e) { return e.s < g.t - 0.5 || e.s > g.t + len; });
      var style = g.k === "cut" ? "jump" : g.k === "emphasis" ? "snap" : (r() < 0.5 ? "smooth" : "snap");
      var scale = g.k === "emphasis" ? 130 : Math.round(110 + r() * 20 * spread);
      ev.push({ s: g.t, e: Math.min(ZOOM.dur, g.t + len * (0.8 + r() * 0.4)), style: style, scale: scale, k: g.k });
      last = g.t;
    });
    ev.sort(function (a, b) { return a.s - b.s; });
    for (var i = 0; i < ev.length - 1; i++) ev[i].e = Math.min(ev[i].e, ev[i + 1].s - 0.2);
    return ev;
  }

  /* ---------- Estado ---------- */
  var S = {
    mod: "podcast", phase: "idle", progress: 0, auto: true,
    anglesSeed: 4, anglesPlan: planAngles(4),
    zoom: { pace: 3, speech: true, emphasis: false, seed: 2 }
  };
  S.zoomPlan = planZoom(S.zoom);
  var SCEN = { podcast: PODCAST, silences: SILENCES, zoom: ZOOM, angles: ANGLES };
  function scen() { return SCEN[S.mod]; }
  function applied() { return S.phase === "applied"; }
  function hasPreview() { return S.phase === "analyzed" || S.phase === "applying" || S.phase === "applied"; }

  /* ---------- Esqueleto ---------- */
  root.innerHTML =
    '<div class="pp-hint"><span>Escolha o módulo que quer ver funcionando' + ic("down", 1.75) + "</span></div>" +
    '<div class="pp" role="img" aria-label="Demonstração do Buddy Editor dentro do Adobe Premiere Pro no Windows">' +
      '<div class="pp-title"><span class="pp-app"></span><span class="pp-path" data-path></span>' +
        '<span class="pp-winctl"><span>' + ic("minus", 1.5) + '</span><span>' + ic("square", 1.5) + '</span><span class="close">' + ic("x", 1.5) + "</span></span></div>" +
      '<div class="pp-menu"><span>Arquivo</span><span>Editar</span><span>Clipe</span><span>Sequência</span><span>Marcadores</span><span>Gráficos e títulos</span><span>Exibir</span><span class="on">Janela</span><span>Ajuda</span></div>' +
      '<div class="pp-body">' +
        '<div class="pp-left">' +
          '<div class="pp-panel pp-monitor"><div class="pp-tabs"><span class="pp-tab">Origem: (sem clipes)</span><span class="pp-tab on" data-progtab></span></div>' +
            '<div class="pp-screen-wrap"><div class="pp-screen" data-screen><div class="pp-zoomwrap" data-zoomwrap></div><div class="pp-lower3" data-lower3><b>Marina Costa</b><span>Review · Câmera X200</span></div><div class="pp-end" data-end>Fim da sequência</div><span class="cam-tag" data-camtag></span></div></div>' +
            '<div class="pp-mon-bar"><span class="tc" data-tc></span><span class="fit"><span>Ajustar</span><span>1/2</span></span><span class="tc-end" data-tcend></span></div>' +
            '<div class="pp-transport">' + ic("back") + ic("play") + ic("fwd") + "</div></div>" +
          '<div class="pp-panel pp-tl"><div class="pp-tabs"><span class="pp-tab on" data-seqtab></span></div>' +
            '<div class="pp-tl-top"><span class="tc" data-tc2></span><div class="pp-ruler" data-ruler></div></div>' +
            '<div class="pp-tracks" data-tracks></div></div>' +
        "</div>" +
        '<div class="pp-panel pp-ext"><div class="pp-ext-in"><div class="pp-tabs"><span class="pp-tab on">Buddy Editor <b>≡</b></span></div>' +
          '<div class="bd">' +
            '<div class="bd-head"><img src="assets/buddy-panel-icon.png" alt="" width="28" height="28"><div class="t"><b>Buddy Editor</b><span data-seqline></span></div>' +
              '<span class="bd-icon" title="Atualizar sequência">' + ic("refresh") + '</span><span class="bd-icon" title="Configurações">' + ic("settings") + "</span></div>" +
            '<nav class="bd-tabs" data-tabs></nav>' +
            '<div class="bd-main" data-main></div>' +
            '<div class="bd-status"><span><i class="dot" style="background:#3fb950"></i>Premiere 25.0.0</span><span><i class="dot" style="background:#3fb950"></i>CUDA</span><span class="ver">v4.0.1</span></div>' +
          "</div></div></div>" +
      "</div>" +
    "</div>" +
    '<div class="pp-caption"><button type="button" data-replay>' + ic("replay", 2) + " Repetir demonstração</button></div>";

  var $ = function (s) { return root.querySelector(s); };
  var tabsEl = $("[data-tabs]"), mainEl = $("[data-main]"), tracksEl = $("[data-tracks]"), zoomWrap = $("[data-zoomwrap]");
  var lower3 = $("[data-lower3]"), endEl = $("[data-end]"), camTag = $("[data-camtag]");

  tabsEl.innerHTML = MODS.map(function (m) {
    return '<div class="bd-tab" data-mod="' + m.id + '" title="' + m.name + '">' + ic(m.icon) + "<span>" + m.tab + "</span></div>";
  }).join("");

  function tc(sec, frames) {
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = Math.floor(sec % 60), f = frames == null ? Math.floor((sec % 1) * 30) : frames;
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return p(h) + ";" + p(m) + ";" + p(s) + ";" + p(f);
  }
  function mmss(sec) { sec = Math.round(sec); var m = Math.floor(sec / 60), s = sec % 60; return m + ":" + (s < 10 ? "0" : "") + s; }
  function clock(sec) { var m = Math.floor(sec / 60), rest = sec - m * 60; return m + ":" + (rest < 10 ? "0" : "") + rest.toFixed(1).replace(".", ","); }
  function pct(x, d) { return (x / d * 100).toFixed(3) + "%"; }

  /* ---------- Linha do tempo ---------- */
  function loudAt(mod, who, sec, r) {
    if (mod === "angles") return ANGLES.pauses.some(function (p) { return sec >= p.s - 0.15 && sec <= p.e + 0.15; }) ? 0.06 : 0.35 + r() * 0.6;
    if (mod === "silences") return SILENCES.silences.some(function (p) { return sec >= p.s && sec <= p.e; }) ? 0.04 + r() * 0.05 : 0.35 + r() * 0.6;
    if (mod === "zoom") {
      if (ZOOM.emphasis.some(function (t) { return Math.abs(sec - t) < 1.2; })) return 0.9 + r() * 0.1;
      return ZOOM.speech.some(function (t) { return sec > t - 1.6 && sec < t - 0.2; }) ? 0.05 : 0.3 + r() * 0.45;
    }
    var t = sec / PODCAST.dur, seg = PODCAST.plan.filter(function (p) { return t >= p[0] && t < p[1]; })[0];
    var speaking = seg && (seg[2] === who || seg[2] === 2) && !(seg[2] === 2 && seg[0] === 0);
    return speaking ? 0.35 + r() * 0.6 : 0.05 + r() * 0.12;
  }
  function waveHTML(who, from, to, bars) {
    var h = "", r = rng(who * 31 + Math.round(from * 7) + 1);
    for (var i = 0; i < bars; i++) h += '<i style="height:' + Math.round(loudAt(S.mod, who, from + (i + 0.5) / bars * (to - from), r) * 100) + '%"></i>';
    return h;
  }
  function clipHTML(cls, leftSec, wSec, D, name, extra) {
    return '<div class="clip' + (cls ? " " + cls : "") + '" style="left:' + pct(leftSec, D) + ";width:" + pct(wSec, D) + '"><div class="ch">' + name + "</div>" + (extra || "") + "</div>";
  }
  function trackHead(kind, tr, name, targeted) {
    return '<div class="pp-th"><span class="lk">' + ic("lock") + '</span><span class="tgt' + (targeted ? " on" : "") + '">' + kind + tr + '</span><span class="nm">' + name + "</span>" +
      (kind === "V" ? '<span class="eye">' + ic("eye") + "</span>" : '<span class="ms"><em>M</em><em>S</em></span>') + "</div>";
  }
  function renderRuler() {
    var sc = scen(), el = $("[data-ruler]"), h = "", steps = 4;
    for (var i = 0; i <= 40; i++) h += '<i class="' + (i % 10 === 0 ? "big" : "") + '" style="left:' + (i / 40 * 100) + '%"></i>';
    for (var j = 0; j < steps; j++) h += '<span style="left:' + (j / steps * 100) + '%">' + tc(sc.dur * j / steps, 0) + "</span>";
    el.innerHTML = h;
  }
  function lanesPodcastAngles() {
    var sc = scen(), D = sc.dur, plan = S.mod === "angles" ? S.anglesPlan : PODCAST.plan, html = "";
    sc.video.forEach(function (v, idx) {
      var lane = "";
      if (!applied()) lane = clipHTML("", 0, D, D, v.clip);
      else plan.forEach(function (p) { lane += clipHTML(p[2] === v.cam ? "" : "off", p[0] * D, (p[1] - p[0]) * D, D, v.clip); });
      html += '<div class="pp-row">' + trackHead("V", v.tr, v.name, idx === sc.video.length - 1) + '<div class="pp-lane">' + lane + "</div></div>";
    });
    sc.audio.forEach(function (a, i) {
      html += '<div class="pp-row audio' + (i === 0 ? " sep" : "") + '">' + trackHead("A", a.tr, a.name, i === 0) +
        '<div class="pp-lane">' + clipHTML("audio", 0, D, D, a.clip, '<div class="wv">' + waveHTML(a.who, 0, D, 90) + "</div>") + "</div></div>";
    });
    return html;
  }
  function lanesSilences() {
    var sc = SILENCES, D = sc.dur, v = sc.video[0], a = sc.audio[0], vl = "", al = "", marks = "";
    if (applied()) { // ripple delete: os pedaços que ficam encostam uns nos outros
      sc.kept.forEach(function (k) {
        var w = k.e - k.s;
        vl += clipHTML("", k.ns, w, D, v.clip);
        al += clipHTML("audio", k.ns, w, D, a.clip, '<div class="wv">' + waveHTML(0, k.s, k.e, Math.max(2, Math.round(w / D * 90))) + "</div>");
      });
    } else {
      vl = clipHTML("", 0, D, D, v.clip);
      al = clipHTML("audio", 0, D, D, a.clip, '<div class="wv">' + waveHTML(0, 0, D, 110) + "</div>");
      if (hasPreview()) sc.removed.forEach(function (x) { marks += '<i class="sil-mark" style="left:' + pct(x.s, D) + ";width:" + pct(x.e - x.s, D) + '"></i>'; });
    }
    return '<div class="pp-row">' + trackHead("V", 1, v.name, true) + '<div class="pp-lane">' + vl + marks + "</div></div>" +
      '<div class="pp-row audio sep">' + trackHead("A", 1, a.name, true) + '<div class="pp-lane">' + al + marks + "</div></div>";
  }
  function lanesZoom() {
    var D = ZOOM.dur, bounds = [0].concat(ZOOM.cuts, [D]), ev = S.zoomPlan, html = "";
    var t3 = ""; ZOOM.titles.forEach(function (t) { t3 += clipHTML("title", t[0], t[1] - t[0], D, "Lower_third.mogrt"); });
    html += '<div class="pp-row">' + trackHead("V", 2, "Títulos", false) + '<div class="pp-lane">' + t3 + "</div></div>";
    var cam = "";
    for (var i = 0; i < bounds.length - 1; i++) {
      var s = bounds[i], e = bounds[i + 1], has = applied() && ev.some(function (z) { return z.s >= s && z.s < e; });
      var kf = "";
      if (applied()) ev.filter(function (z) { return z.s >= s && z.s < e; }).forEach(function (z) {
        kf += '<b class="kf" style="left:' + pct(z.s - s, e - s) + '"></b><b class="kf" style="left:' + pct(z.e - s, e - s) + '"></b>';
      });
      cam += clipHTML("", s, e - s, D, '<span class="fxb' + (has ? " on" : "") + '">fx</span>Camera_' + "ABCD"[i] + ".mp4", kf);
    }
    html += '<div class="pp-row">' + trackHead("V", 1, "Câmera", true) + '<div class="pp-lane">' + cam + "</div></div>";
    html += '<div class="pp-row audio sep">' + trackHead("A", 1, "Voz", true) + '<div class="pp-lane">' + clipHTML("audio", 0, D, D, "Voz.wav", '<div class="wv">' + waveHTML(0, 0, D, 100) + "</div>") + "</div></div>";
    return html;
  }
  function renderTracks() {
    var html = S.mod === "silences" ? lanesSilences() : S.mod === "zoom" ? lanesZoom() : lanesPodcastAngles();
    tracksEl.innerHTML = html + '<div class="pp-playhead" data-ph></div>';
  }

  /* ---------- Cenas da câmera ---------- */
  var P_SOLO = '<div class="body"></div><div class="head"></div><div class="hair"></div>';
  var SCENES = {
    ana: '<div class="wall"></div><div class="lamp" style="left:78%;top:18%"></div><div class="shelf" style="left:8%;width:30%;top:30%"></div><div class="person ana" style="left:34%;width:34%;height:92%"><div class="body"></div><div class="head"></div><div class="hair"></div><div class="phones"></div></div><div class="mic" style="left:62%;bottom:16%"></div><div class="desk"></div>',
    beto: '<div class="wall"></div><div class="lamp" style="left:12%;top:22%"></div><div class="shelf" style="left:62%;width:30%;top:26%"></div><div class="person beto" style="left:32%;width:34%;height:92%"><div class="body"></div><div class="head"></div><div class="hair"></div><div class="phones"></div></div><div class="mic" style="left:30%;bottom:16%"></div><div class="desk"></div>',
    wide: '<div class="wall"></div><div class="lamp" style="left:47%;top:14%"></div><div class="shelf" style="left:35%;width:30%;top:34%"></div><div class="person ana" style="left:10%;width:26%;height:66%"><div class="body"></div><div class="head"></div><div class="hair"></div><div class="phones"></div></div><div class="person beto" style="left:64%;width:26%;height:66%"><div class="body"></div><div class="head"></div><div class="hair"></div><div class="phones"></div></div><div class="mic" style="left:36%;bottom:16%"></div><div class="mic" style="left:60%;bottom:16%"></div><div class="desk" style="height:22%"></div>',
    open: '<div class="wall"></div><div class="lamp" style="left:80%;top:20%"></div><div class="shelf" style="left:10%;width:24%;top:28%"></div><div class="person solo" style="left:38%;width:24%;height:62%">' + P_SOLO + '</div><div class="desk" style="height:24%"></div>',
    close: '<div class="wall"></div><div class="lamp" style="left:84%;top:10%"></div><div class="person solo" style="left:26%;width:48%;height:118%;bottom:-24%">' + P_SOLO + "</div>",
    side: '<div class="wall"></div><div class="lamp" style="left:10%;top:16%"></div><div class="shelf" style="left:6%;width:28%;top:36%"></div><div class="person solo" style="left:52%;width:30%;height:80%;transform:scaleX(-1)"><div class="body"></div><div class="head" style="left:58%"></div><div class="hair" style="left:58%"></div></div><div class="desk" style="height:20%"></div>',
    talk: '<div class="wall"></div><div class="lamp" style="left:14%;top:20%"></div><div class="shelf" style="left:64%;width:28%;top:30%"></div><div class="plant" style="left:80%"></div><div class="person vlog" style="left:33%;width:34%;height:90%">' + P_SOLO + "</div>",
    medium: '<div class="wall"></div><div class="lamp" style="left:82%;top:16%"></div><div class="shelf" style="left:6%;width:30%;top:28%"></div><div class="gadget" style="left:12%;top:22%"></div><div class="person review" style="left:35%;width:30%;height:84%">' + P_SOLO + '</div><div class="desk" style="height:14%"></div>'
  };
  var lastScene = "";
  function showScene(v) {
    var key = S.mod + v.scene;
    if (lastScene === key) return;
    lastScene = key;
    zoomWrap.innerHTML = '<div class="scene">' + SCENES[v.scene] + "</div>";
    camTag.textContent = "V" + v.tr + " · " + v.name;
  }

  /* ---------- Painel do Buddy ---------- */
  function banner(kind, text, icon) { return '<div class="bd-banner ' + kind + '">' + (icon ? ic(icon) : "") + "<span>" + text + "</span></div>"; }
  function seg(items) { return '<div class="bd-seg">' + items.map(function (x, i) { return "<span" + (i === 0 ? ' class="on"' : "") + ">" + ic(x[0]) + x[1] + "</span>"; }).join("") + "</div>"; }
  function title(icon, text, pill) { return '<div class="bd-title"><h4>' + ic(icon) + text + "</h4>" + (pill ? '<span class="bd-pill">' + pill + "</span>" : "") + "</div>"; }
  function bar(pieces, D) { return '<div class="bd-bar">' + pieces.map(function (p) { return '<i style="width:' + pct(p[1] - p[0], D) + ";background:" + p[2] + '"></i>'; }).join("") + "</div>"; }
  function row(color, name, val, pc) { return '<div class="bd-r"><span class="l"><span class="bd-dot" style="background:' + color + '"></span>' + name + '</span><span class="v"><span>' + val + "</span>" + (pc != null ? "<b>" + pc + "%</b>" : "") + "</span></div>"; }
  function kv(k, v, cls) { return '<div class="bd-r kv"><span>' + k + '</span><span class="mono ' + (cls || "") + '">' + v + "</span></div>"; }
  function actions(analyzeLabel, applyLabel, applyingLabel, analyzingLabel, applyIcon) {
    var busy = S.phase === "analyzing", applying = S.phase === "applying";
    var a = busy
      ? '<button type="button" class="bd-btn big" data-act="cancel"><span class="spin" style="display:inline-flex;color:#ffe600">' + ic("loader") + "</span>" + analyzingLabel + " " + S.progress + '%<span class="cancel">Cancelar</span></button>'
      : '<button type="button" class="bd-btn big" data-act="analyze"' + (applying ? " disabled" : "") + ">" + ic("volume") + analyzeLabel + "</button>";
    var b = '<button type="button" class="bd-btn big primary" data-act="apply"' + (hasPreview() ? "" : " disabled") + ">" +
      (applying ? '<span class="spin" style="display:inline-flex">' + ic("loader") + "</span>" + applyingLabel : ic(applyIcon || "scissors") + applyLabel) + "</button>";
    return '<div class="bd-actions">' + a + b + "</div>";
  }
  function needs(text) { return S.phase === "analyzing" ? "" : banner("info", text); }

  function panelPodcast() {
    var plan = PODCAST.plan, D = PODCAST.dur, t = [0, 0, 0, 0], html = "";
    plan.forEach(function (p) { var d = (p[1] - p[0]) * D; if (p[2] === 2) { if (p[0] === 0) t[3] += d; else t[2] += d; } else t[p[2]] += d; });
    if (applied()) html += banner("success", (plan.length - 1) + " cortes aplicados. Cópia de segurança: Podcast_Ep12_backup", "check");
    html += seg([["users", "1. Falantes"], ["camera", "2. Câmeras"], ["sliders", "3. Regras"]]);
    html += '<section class="bd-card">' + title("mic", "Falantes e microfones") + '<span class="bd-sub">Diga de quem é cada trilha de áudio. O Buddy lê o áudio igual ao Premiere.</span>' +
      '<div class="bd-box"><span class="bd-dot" style="background:' + PALETTE[0] + '"></span><span class="nm">Ana</span><span class="bd-badge">A1</span><span class="ch">Auto · Canal 1</span></div>' +
      '<div class="bd-box"><span class="bd-dot" style="background:' + PALETTE[1] + '"></span><span class="nm">Beto</span><span class="bd-badge">A2</span><span class="ch">Auto · Canal 1</span></div>' +
      '<span class="bd-faint">O Buddy coloca no ar a câmera de quem está mais alto no próprio microfone. O vazamento nos outros microfones é sempre mais baixo, então é ignorado.</span></section>';
    if (hasPreview()) {
      html += '<section class="bd-card">' + title("sparkles", "Prévia", (plan.length - 1) + " cortes") +
        bar(plan.map(function (p) { return [p[0] * D, p[1] * D, PALETTE[p[2]]]; }), D) + '<span class="bd-faint">A barra é a timeline inteira. Cada cor mostra qual câmera fica no ar.</span>' +
        '<div class="bd-rows">' + row(PALETTE[0], "Ana", mmss(t[0]), Math.round(t[0] / D * 100)) + row(PALETTE[1], "Beto", mmss(t[1]), Math.round(t[1] / D * 100)) +
        '<div class="bd-sum">' + kv("Falando juntos", mmss(t[2]), "w") + kv("Silêncio", mmss(t[3]), "w") + "</div>" +
        '<span class="bd-faint">A prévia se atualiza na hora quando você muda a sensibilidade ou as regras.</span></div></section>';
    } else html += needs("Clique em Analisar áudio para ver a prévia dos cortes.");
    return html + actions("Analisar áudio", "Aplicar cortes na timeline", "Aplicando cortes…", "Analisando áudio…");
  }

  function panelSilences() {
    var sc = SILENCES, D = sc.dur, n = sc.removed.length, html = "";
    if (applied()) html += banner("success", n + " silêncios removidos (" + clock(sc.removedSec) + "). Cópia de segurança: Vlog_03_backup", "check");
    html += seg([["volume", "1. Áudio"], ["sliders", "2. Regras"]]);
    html += '<section class="bd-card">' + title("volume", "Áudio analisado") +
      '<div class="bd-field"><span class="lbl">Trilha analisada</span><span class="sel">A1</span></div>' +
      '<span class="bd-faint">O Buddy procura os silêncios só nesta trilha. Todas as trilhas destrancadas, de vídeo e de áudio, são cortadas nos mesmos pontos para tudo continuar sincronizado.</span>' +
      '<div class="bd-slider"><div class="top"><span>Nível do silêncio</span><b>-38 dB</b></div><div class="track"><i style="width:51%"></i><s style="left:51%"></s></div></div></section>';
    if (hasPreview()) {
      var pieces = []; sc.kept.forEach(function (k, i) { pieces.push([k.s, k.e, KEPT]); if (sc.removed[i]) pieces.push([sc.removed[i].s, sc.removed[i].e, REMOVED]); });
      html += '<section class="bd-card">' + title("sparkles", "Prévia", n + " silêncios") + bar(pieces, D) +
        '<span class="bd-faint">A barra é a timeline inteira. Azul fica; amarelo sai.</span>' +
        '<div class="bd-rows">' + row(KEPT, "Fica", clock(sc.finalDur)) + row(REMOVED, "Sai", clock(sc.removedSec)) +
        '<div class="bd-sum">' + kv("Tempo removido", clock(sc.removedSec), "y") + kv("Duração agora", clock(D), "w") + kv("Duração depois", clock(sc.finalDur), "w b") + "</div>" +
        '<span class="bd-faint">' + sc.shortSounds + " som(ns) curto(s) removido(s) junto com as pausas.</span>" +
        '<span class="bd-faint">A prévia se atualiza na hora quando você muda as regras.</span></div></section>';
    } else html += needs("Clique em Analisar áudio para ver a prévia dos silêncios.");
    return html + actions("Analisar áudio", "Aplicar cortes na timeline", "Aplicando cortes…", "Analisando áudio…");
  }

  function panelZoom() {
    var z = S.zoom, ev = S.zoomPlan, D = ZOOM.dur, html = "";
    var clips = {}; ev.forEach(function (e) { clips[[0].concat(ZOOM.cuts).filter(function (c) { return c <= e.s; }).length] = 1; });
    if (applied()) html += banner("success", ev.length + " zooms adicionados em " + Object.keys(clips).length + " clipe(s). Cópia de segurança: Review_05_backup", "check");
    html += seg([["zap", "1. Gatilhos"], ["crosshair", "2. Enquadramento"], ["wand", "3. Estilo"]]);
    html += '<section class="bd-card">' + title("zap", "Ritmo e gatilhos") +
      '<label class="bd-slider live"><div class="top"><span>Ritmo do zoom</span><b>' + PACE_NAMES[z.pace - 1] + '</b></div><input type="range" min="1" max="5" step="1" value="' + z.pace + '" data-ctl="pace" aria-label="Ritmo do zoom"><div class="ends"><span>Calmo</span><span>Intenso</span></div></label>' +
      '<span class="bd-faint">Escolha o que dispara um novo zoom. Os cortes sempre contam.</span>' +
      '<label class="bd-check dis"><input type="checkbox" checked disabled><span><b>Corte</b><em>Sempre ligado</em><i>Um zoom nos cortes da linha do tempo.</i></span></label>' +
      '<label class="bd-check"><input type="checkbox" data-ctl="speech"' + (z.speech ? " checked" : "") + '><span><b>Fala</b><i>Um zoom quando a fala recomeça depois de uma pausa.</i></span></label>' +
      '<label class="bd-check"><input type="checkbox" data-ctl="emphasis"' + (z.emphasis ? " checked" : "") + '><span><b>Ênfase na voz</b><i>O zoom mais forte quando a voz fica mais alta que o normal (uma piada, uma exclamação).</i></span></label></section>';
    if (hasPreview()) {
      var cnt = { jump: 0, smooth: 0, snap: 0 }, sec = { jump: 0, smooth: 0, snap: 0 }, total = 0;
      ev.forEach(function (e) { cnt[e.style]++; sec[e.style] += e.e - e.s; total += e.e - e.s; });
      var pieces = [], cur = 0;
      ev.forEach(function (e) { if (e.s > cur) pieces.push([cur, e.s, "transparent"]); pieces.push([e.s, e.e, STYLE_COLORS[e.style]]); cur = e.e; });
      if (cur < D) pieces.push([cur, D, "transparent"]);
      var rows = ["jump", "smooth", "snap"].map(function (s) {
        return '<div class="bd-r"><span class="l"><span class="bd-dot" style="background:' + STYLE_COLORS[s] + '"></span>' + STYLE_NAMES[s] + ' <span class="mono m">' + cnt[s] + '×</span></span><span class="v"><span>' + clock(sec[s]) + "</span><b>" + Math.round(sec[s] / D * 100) + "%</b></span></div>";
      }).join("");
      html += '<section class="bd-card">' + title("sparkles", "Pré-visualização", ev.length + (ev.length === 1 ? " zoom" : " zooms")) + bar(pieces, D) +
        '<span class="bd-faint">A barra é a linha do tempo inteira. Cada bloco colorido é um zoom.</span>' +
        '<div class="bd-rows">' + rows + '<div class="bd-sum">' + kv("Tempo com zoom", clock(total) + " · " + Math.round(total / D * 100) + "%", "y") +
        kv("Gatilhos encontrados", ZOOM.cuts.length + " cortes · " + (z.speech ? ZOOM.speech.length : 0) + " fala · " + (z.emphasis ? ZOOM.emphasis.length : 0) + " ênfase", "w") + "</div>" +
        '<button type="button" class="bd-btn" data-act="zshuffle"' + (S.phase === "applying" ? " disabled" : "") + ">" + ic("shuffle") + "Gerar outra variação</button>" +
        '<span class="bd-faint">A pré-visualização se atualiza na hora quando você muda as configurações.</span></div></section>';
    } else html += needs("Clique em Analisar linha do tempo para pré-visualizar os zooms.");
    return html + actions("Analisar linha do tempo", "Aplicar zooms na linha do tempo", "Aplicando zooms…", "Analisando…", "zoom");
  }

  function panelAngles() {
    var plan = S.anglesPlan, D = ANGLES.dur, t = [0, 0, 0], html = "";
    plan.forEach(function (p) { t[p[2]] += (p[1] - p[0]) * D; });
    if (applied()) html += banner("success", (plan.length - 1) + " cortes aplicados. Cópia de segurança: Aula_07_backup", "check");
    html += seg([["camera", "1. Ângulos"], ["sliders", "2. Regras"]]);
    html += '<section class="bd-card">' + title("volume", "Áudio da fala") + '<div class="bd-field"><span class="lbl">Trilha da voz</span><span class="sel">A1</span></div>' +
      '<span class="bd-faint">O Buddy encontra as pausas nesta trilha e só troca de ângulo onde a voz está em silêncio: no fim de uma frase ou numa pausa curta entre palavras.</span></section>';
    if (hasPreview()) {
      var sent = ANGLES.pauses.filter(function (p) { return p.kind === "sentence"; }).length, micro = ANGLES.pauses.length - sent;
      var rows = [0, 1, 2].map(function (c) {
        var v = ANGLES.video.filter(function (x) { return x.cam === c; })[0];
        return row(PALETTE[c], '<span class="mono">V' + v.tr + '</span> <span class="m">' + v.name + "</span>", t[c].toFixed(1) + "s", Math.round(t[c] / D * 100));
      }).join("");
      html += '<section class="bd-card">' + title("sparkles", "Prévia", (plan.length - 1) + " cortes") +
        bar(plan.map(function (p) { return [p[0] * D, p[1] * D, PALETTE[p[2]]]; }), D) + '<span class="bd-faint">A barra é a timeline inteira. Cada cor é um ângulo.</span>' +
        '<div class="bd-rows">' + rows + '<div class="bd-sum">' + kv(sent + " fins de frase · " + micro + " micro pausas", "Plano médio: " + (D / plan.length).toFixed(1) + "s", "w") + "</div>" +
        '<span class="bd-faint">A prévia se atualiza na hora quando você muda as regras.</span></div>' +
        '<button type="button" class="bd-btn" data-act="shuffle" title="Sorteia uma nova ordem e novos tempos de plano, sempre nas pausas."' + (S.phase === "applying" ? " disabled" : "") + ">" + ic("dices") + "Gerar outra variação</button></section>";
    } else html += needs("Clique em Analisar áudio para ver a prévia dos cortes.");
    return html + actions("Analisar áudio", "Aplicar cortes na timeline", "Aplicando cortes…", "Analisando áudio…");
  }

  var PANELS = { podcast: panelPodcast, silences: panelSilences, zoom: panelZoom, angles: panelAngles };
  function renderPanel(keepScroll) {
    var sc = scen(), top = mainEl.scrollTop;
    tabsEl.querySelectorAll(".bd-tab").forEach(function (t) { t.classList.toggle("on", t.getAttribute("data-mod") === S.mod); });
    var D = S.mod === "silences" && applied() ? SILENCES.finalDur : sc.dur;
    $("[data-seqline]").innerHTML = sc.seq + " <em>29.97 fps · " + mmss(D) + "</em>";
    mainEl.innerHTML = PANELS[S.mod]();
    if (keepScroll) mainEl.scrollTop = top;
    else if (S.phase !== "idle") mainEl.scrollTop = mainEl.scrollHeight;
    else mainEl.scrollTop = 0;
  }

  function renderAll() {
    var sc = scen();
    $("[data-path]").textContent = "Adobe Premiere Pro 2025 - C:\\Projetos\\" + sc.seq + ".prproj *";
    $("[data-progtab]").innerHTML = "Programa: " + sc.seq + " <b>≡</b>";
    $("[data-seqtab]").innerHTML = sc.seq + " <b>≡</b>";
    renderRuler(); renderTracks(); renderPanel(); lastScene = "";
  }

  /* ---------- Fluxo: analisar → prévia → aplicar ---------- */
  var timers = [], progTimer = null;
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; clearInterval(progTimer); }
  function analyze(then) {
    clearTimers(); S.phase = "analyzing"; S.progress = 0; renderTracks(); renderPanel();
    progTimer = setInterval(function () {
      S.progress = Math.min(100, S.progress + 7 + Math.floor(Math.random() * 6));
      renderPanel();
      if (S.progress >= 100) { clearInterval(progTimer); S.phase = "analyzed"; renderTracks(); renderPanel(); if (then) later(then, 1400); }
    }, 110);
  }
  function apply() {
    clearTimers(); S.phase = "applying"; renderPanel();
    later(function () { S.phase = "applied"; renderTracks(); renderPanel(); }, 900);
  }
  function selectMod(id, autoRun) {
    clearTimers(); S.mod = id; S.phase = "idle"; renderAll();
    if (autoRun) later(function () { analyze(apply); }, 700);
  }
  function previewChanged() { // como no painel: mudou a regra, a prévia muda e é preciso aplicar de novo
    if (S.phase === "applied") { S.phase = "analyzed"; renderTracks(); }
    renderPanel(true);
  }

  tabsEl.addEventListener("click", function (e) {
    var t = e.target.closest(".bd-tab"); if (!t) return;
    S.auto = false; selectMod(t.getAttribute("data-mod"), true);
  });
  mainEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
    S.auto = false; clearTimers();
    var act = b.getAttribute("data-act");
    if (act === "analyze") analyze();
    else if (act === "cancel") { S.phase = "idle"; renderPanel(); }
    else if (act === "apply") apply();
    else if (act === "shuffle") { S.anglesSeed++; S.anglesPlan = planAngles(S.anglesSeed); previewChanged(); }
    else if (act === "zshuffle") { S.zoom.seed++; S.zoomPlan = planZoom(S.zoom); previewChanged(); }
  });
  mainEl.addEventListener("input", function (e) {
    var c = e.target.getAttribute("data-ctl"); if (!c) return;
    S.auto = false; clearTimers();
    if (c === "pace") S.zoom.pace = +e.target.value;
    else S.zoom[c] = e.target.checked;
    S.zoomPlan = planZoom(S.zoom);
    if (S.phase === "idle" || S.phase === "analyzing") renderPanel(true); else previewChanged();
  });
  root.querySelector("[data-replay]").addEventListener("click", startTour);

  /* Tour automático pelos quatro módulos */
  function startTour() {
    clearTimers(); S.auto = true;
    var order = ["podcast", "silences", "zoom", "angles"];
    (function step(i) {
      if (!S.auto) return;
      S.mod = order[i % order.length]; S.phase = "idle"; renderAll();
      later(function () { if (S.auto) analyze(function () { if (!S.auto) return; apply(); later(function () { step(i + 1); }, 7500); }); }, 900);
    })(0);
  }

  /* ---------- Cabeça de reprodução e monitor ---------- */
  function ease(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function zoomScaleAt(sec) {
    var e = S.zoomPlan.filter(function (z) { return sec >= z.s && sec < z.e; })[0];
    if (!e) return 1;
    var full = e.scale / 100, inT, outT, k = 1;
    if (e.style === "jump") return full;
    inT = e.style === "smooth" ? 0.7 : 0.18; outT = e.style === "smooth" ? 0.7 : 0;
    var a = sec - e.s, b = e.e - sec;
    if (a < inT) k = ease(a / inT);
    else if (outT && b < outT) k = ease(b / outT);
    return 1 + (full - 1) * k;
  }
  var t0 = performance.now();
  function frame(now) {
    var sc = scen(), LOOP = 15000, f = ((now - t0) % LOOP) / LOOP, D = sc.dur;
    var shown = S.mod === "silences" && applied() ? SILENCES.finalDur : D; // depois do ripple a sequência fica mais curta
    var sec = f * shown, ph = root.querySelector("[data-ph]");
    if (ph) { var lane = tracksEl.querySelector(".pp-lane"); if (lane) ph.style.left = (lane.offsetLeft + lane.offsetWidth * (sec / D)) + "px"; }
    $("[data-tc]").textContent = tc(sec); $("[data-tc2]").textContent = tc(sec);
    $("[data-tcend]").textContent = tc(shown, 10);

    var v;
    if (S.mod === "podcast" || S.mod === "angles") {
      var cam = sc.video[0].cam;
      if (applied()) { var plan = S.mod === "angles" ? S.anglesPlan : PODCAST.plan, p = plan.filter(function (x) { return f >= x[0] && f < x[1]; })[0]; if (p) cam = p[2]; }
      v = sc.video.filter(function (x) { return x.cam === cam; })[0];
    } else v = sc.video[sc.video.length - 1];
    showScene(v);

    var scale = S.mod === "zoom" && applied() ? zoomScaleAt(sec) : 1;
    zoomWrap.style.transform = "scale(" + scale.toFixed(4) + ")";
    lower3.classList.toggle("on", S.mod === "zoom" && ZOOM.titles.some(function (t) { return sec >= t[0] && sec < t[1]; }));
    endEl.classList.remove("on");
    camTag.textContent = S.mod === "zoom" && scale > 1.001 ? "Zoom " + Math.round(scale * 100) + "%" : "V" + v.tr + " · " + v.name;
    requestAnimationFrame(frame);
  }

  renderAll();
  requestAnimationFrame(frame);
  if ("IntersectionObserver" in window) {
    var started = false;
    new IntersectionObserver(function (en) { if (en[0].isIntersecting && !started) { started = true; startTour(); } }, { threshold: 0.3 }).observe(root);
  } else startTour();
})();
