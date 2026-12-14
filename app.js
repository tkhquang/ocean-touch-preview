(() => {
  "use strict";

  const C = window.CONTENT;
  const root = document.documentElement;
  const $ = (s) => document.querySelector(s);

  let lang = C.defaultLang;
  let current = null; // species shown in the pop-up

  const tr = (o) => (o ? o[lang] || o.en || "" : "");
  const ui = (k) => (C.ui[lang] && C.ui[lang][k]) || C.ui.en[k] || "";

  const ICONS = {
    fish: '<path d="M42 24c-5-7-13-11-21-11-5 0-10 2-13 6L3 14v20l5-5c3 4 8 6 13 6 8 0 16-4 21-11z"/><circle cx="33" cy="21" r="1.6" fill="currentColor"/>',
    lab: '<path d="M18 5h12M20 5v13L9 38a3.5 3.5 0 0 0 3 5h24a3.5 3.5 0 0 0 3-5L28 18V5"/><path d="M13 31h22"/><circle cx="21" cy="36" r="1.6" fill="currentColor"/><circle cx="28" cy="34" r="1.2" fill="currentColor"/>',
    coral: '<path d="M24 44V27M24 27c0-5-7-7-7-13M17 14V8M17 14c-3-1-5-3-5-6M24 31c0-4 8-5 8-12M32 19v-7M32 19c3-1 5-3 5-6M24 37c-6 0-10-3-11-8M24 37c6 0 11-3 12-8M18 44h12"/>',
    info: '<circle cx="24" cy="24" r="19"/><path d="M24 22v12"/><circle cx="24" cy="15" r="1.8" fill="currentColor"/>',
    survey: '<rect x="10" y="7" width="28" height="36" rx="4"/><path d="M18 7V5.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2V7"/><path d="M16 20l3 3 5-6M27 21h6M16 32l3 3 5-6M27 33h6"/>',
    home: '<path d="M5 23 24 7l19 16"/><path d="M10 19v22h10V30h8v11h10V19"/>',
    full: '<path d="M6 17V6h11M31 6h11v11M42 31v11H31M17 42H6V31"/>',
    exitFull: '<path d="M17 6v11H6M42 17H31V6M31 42V31h11M6 31h11v11"/>',
    close: '<path d="M12 12l24 24M36 12 12 36"/>',
    prev: '<path d="M29 12 17 24l12 12"/>',
    next: '<path d="M19 12l12 12-12 12"/>'
  };
  const ART = {
    turtle: "0 0 200 140",
    whaleshark: "0 0 320 130",
    clownfish: "0 0 160 100",
    grouper: "0 0 210 120",
    jellyfish: "0 0 120 170"
  };

  const icon = (n) =>
    `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
  const art = (id) => `<svg viewBox="${ART[id]}" aria-hidden="true"><use href="#${id}"></use></svg>`;

  /* ---------- Build the home page ---------- */
  const home = $("#home");
  home.innerHTML =
    `<div class="logos">${Array.from({ length: C.home.logoSlots }, (_, i) => `<div class="logo-slot" data-logo="${i}"></div>`).join("")}</div>` +
    `<header class="hero"><h1 id="homeTitle"></h1><p class="sub" id="homeSub"></p></header>` +
    `<nav class="main-icons"></nav><nav class="small-icons"></nav>`;

  const iconButtons = C.home.icons.map((it) => {
    const b = document.createElement("button");
    b.type = "button";
    if (it.size === "main") {
      b.className = "icon-btn" + (it.featured ? " featured" : "");
      b.innerHTML = `<span class="icon-circle">${icon(it.icon)}</span><span class="icon-label"></span>`;
      home.querySelector(".main-icons").appendChild(b);
    } else {
      b.className = "pill";
      b.innerHTML = `${icon(it.icon)}<span class="icon-label"></span>`;
      home.querySelector(".small-icons").appendChild(b);
    }
    b.addEventListener("click", () => {
      if (it.page) show(it.page);
      else if (it.link) window.location.href = it.link;
      else toast(ui("linkDemo"));
    });
    return { el: b, it };
  });

  /* ---------- Build the underwater scene ---------- */
  const scene = $("#scene");
  const anemone = document.createElement("div");
  anemone.className = "anemone";
  anemone.innerHTML = buildAnemone();
  scene.appendChild(anemone);

  const creatures = C.species.map((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "creature " + (s.motion || "glide");
    b.style.setProperty("--delay", `${-i * 1.7}s`);
    b.innerHTML = `<span class="swim">${art(s.art)}<span class="tag"><span class="dot"></span><span class="tag-text"></span></span></span>`;
    b.addEventListener("click", () => openSpecies(s));
    scene.appendChild(b);
    return { el: b, s };
  });

  function buildAnemone() {
    let t = "";
    const n = 15;
    for (let i = 0; i < n; i++) {
      const bx = 40 + (i * 80) / (n - 1);
      const a = ((-70 + i * 10) * Math.PI) / 180;
      const len = 62 + (i % 3) * 8;
      const tx = bx + len * Math.sin(a);
      const ty = 96 - len * Math.cos(a);
      const cx = bx + len * 0.35 * Math.sin(a);
      const cy = 96 - len * 0.75;
      const delay = (-(i * 0.37) % 3.5).toFixed(2);
      t +=
        `<g class="tent" style="animation-delay:${delay}s">` +
        `<path d="M${bx.toFixed(1)},96 Q${cx.toFixed(1)},${cy.toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}" stroke="#ff8fc8" stroke-width="9" stroke-linecap="round" fill="none"/>` +
        `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="5" fill="#ffd1e8"/></g>`;
    }
    return `<svg viewBox="0 0 160 110" aria-hidden="true">${t}<ellipse cx="80" cy="100" rx="50" ry="12" fill="#7b2d5b"/></svg>`;
  }

  /* ---------- Background fish schools ---------- */
  const school = $(".school");
  const flock = [
    [0, 14, 1], [34, 4, 0.88], [62, 18, 0.94], [94, 8, 0.78],
    [24, 34, 0.82], [58, 42, 1.05], [88, 30, 0.9], [118, 20, 0.74], [108, 46, 0.8]
  ];
  [
    { top: "18%", dur: 46, delay: -10, scale: 1 },
    { top: "56%", dur: 60, delay: -38, scale: 0.75 }
  ].forEach((g) => {
    const d = document.createElement("div");
    d.className = "fishes";
    d.style.top = g.top;
    d.style.animationDuration = `${g.dur}s`;
    d.style.animationDelay = `${g.delay}s`;
    d.style.scale = g.scale;
    d.innerHTML = flock
      .map(([x, y, sc]) => `<svg style="left:${x}px;top:${y}px;width:${Math.round(28 * sc)}px;height:${Math.round(14 * sc)}px" viewBox="0 0 40 20" fill="currentColor"><use href="#tinyfish"></use></svg>`)
      .join("");
    school.appendChild(d);
  });

  /* ---------- Layout for landscape and portrait screens ---------- */
  function place(el, p) {
    el.style.setProperty("--x", `${p[0]}%`);
    el.style.setProperty("--y", `${p[1]}%`);
    el.style.setProperty("--w", `${p[2]}vw`);
  }
  function layout() {
    const key = window.innerHeight > window.innerWidth ? "portrait" : "landscape";
    creatures.forEach(({ el, s }) => place(el, s.pos[key]));
    place(anemone, C.anemone[key]);
  }

  /* ---------- Text in the current language ---------- */
  function render() {
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    const logos = ui("logos");
    document.querySelectorAll("[data-logo]").forEach((n) => (n.textContent = logos[Number(n.dataset.logo)] || logos[0]));
    $("#homeTitle").textContent = tr(C.home.title);
    $("#homeSub").textContent = tr(C.home.subtitle);
    iconButtons.forEach(({ el, it }) => (el.querySelector(".icon-label").textContent = tr(it.label)));
    creatures.forEach(({ el, s }) => {
      el.setAttribute("aria-label", tr(s.name));
      el.querySelector(".tag-text").textContent = tr(s.name);
    });
    $("#bioTitle").textContent = tr(C.bio.title);
    updateHint();
    for (const btn of [$("#langBtn"), $("#cardLang")]) {
      btn.textContent = ui("langSwitch");
      btn.lang = lang === "ar" ? "en" : "ar";
    }
    syncFull();
    $("#prevSp").innerHTML = icon("prev");
    $("#prevSp").setAttribute("aria-label", ui("prev"));
    $("#nextSp").innerHTML = icon("next");
    $("#nextSp").setAttribute("aria-label", ui("next"));
    $("#homeBtn").innerHTML = `${icon("home")}<span>${ui("home")}</span>`;
    $("#badge").textContent = ui("badge");
    $(".modal .close").innerHTML = icon("close");
    $(".modal .close").setAttribute("aria-label", ui("close"));
    if (current) fillSpecies(current);
  }

  function setLang(l) {
    dismissToast();
    lang = l;
    render();
  }

  /* ---------- Navigation ---------- */
  function show(v) {
    dismissToast();
    document.body.dataset.view = v;
    home.inert = v !== "home";
    $("#bio").inert = v !== "bio";
    $("#home").classList.toggle("active", v === "home");
    $("#bio").classList.toggle("active", v === "bio");
    if (v !== "bio") closeSpecies(true);
  }

  /* ---------- Species pop-up ---------- */
  const modal = $("#modal");
  let closeTimer = 0;
  const seen = new Set();

  function updateHint() {
    $("#hint").textContent = seen.size
      ? ui("progress").replace("{n}", seen.size).replace("{total}", C.species.length).replace("{final}", C.finalSpeciesCount)
      : ui("hint");
  }

  function fillSpecies(s) {
    const panel = $("#spArt");
    const chip = $("#spChip");
    panel.innerHTML = art(s.art);
    chip.textContent = ui("drawing");
    if (s.photo) {
      const img = new Image();
      img.alt = tr(s.name);
      if (s.photoPos) img.style.objectPosition = s.photoPos;
      img.onload = () => {
        if (current !== s || img.alt !== tr(s.name)) return;
        panel.replaceChildren(img);
        chip.textContent = ui("photo");
      };
      img.src = s.photo;
    }
    $("#spName").textContent = tr(s.name);
    $("#spSci").innerHTML = `${ui("sci")}: <i dir="ltr" lang="la">${s.scientific}</i>`;
    $("#spStats").innerHTML = s.stats
      ? ["length", "diet", "habitat"].map((k) => `<div class="stat"><dt>${ui(k)}</dt><dd>${tr(s.stats[k])}</dd></div>`).join("")
      : "";
    $("#spFact").textContent = tr(s.fact);
    $("#spCount").textContent = `${C.species.indexOf(s) + 1} / ${C.species.length}`;
    $(".info").scrollTop = 0;
  }

  function openSpecies(s) {
    clearTimeout(closeTimer);
    current = s;
    seen.add(s.id);
    creatures.find((c) => c.s === s).el.classList.add("seen");
    updateHint();
    for (const el of [home, $("#bio"), $("#topbar"), $("#homeBtn")]) el.inert = true;
    fillSpecies(s);
    modal.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (current === s) modal.classList.add("open");
    }));
    modal.querySelector(".card").focus({ preventScroll: true });
  }

  function stepSpecies(delta) {
    if (!current) return;
    const i = C.species.indexOf(current);
    openSpecies(C.species[(i + delta + C.species.length) % C.species.length]);
  }
  $("#prevSp").addEventListener("click", () => stepSpecies(-1));
  $("#nextSp").addEventListener("click", () => stepSpecies(1));

  function closeSpecies(instant) {
    if (!current) return;
    const trigger = creatures.find(({ s }) => s === current).el;
    current = null;
    const inScene = document.body.dataset.view === "bio";
    home.inert = inScene;
    $("#bio").inert = !inScene;
    $("#topbar").inert = $("#homeBtn").inert = false;
    if (inScene && !instant) trigger.focus({ preventScroll: true });
    modal.classList.remove("open");
    clearTimeout(closeTimer);
    if (instant) modal.hidden = true;
    else closeTimer = setTimeout(() => (modal.hidden = true), 420);
  }

  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) closeSpecies(false);
  });

  /* ---------- Toast ---------- */
  const toastEl = $("#toast");
  let toastTimer = 0;
  function dismissToast() {
    clearTimeout(toastTimer);
    toastEl.classList.remove("show");
    toastEl.textContent = "";
  }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
  }

  /* ---------- Controls ---------- */
  $("#langBtn").addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));
  $("#cardLang").addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));
  $("#homeBtn").addEventListener("click", () => show("home"));

  const fullBtn = $("#fullBtn");
  if (!document.fullscreenEnabled) fullBtn.hidden = true;
  function syncFull() {
    const on = Boolean(document.fullscreenElement);
    fullBtn.innerHTML = icon(on ? "exitFull" : "full");
    fullBtn.setAttribute("aria-label", ui(on ? "exitFull" : "full"));
  }
  document.addEventListener("fullscreenchange", syncFull);
  fullBtn.addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSpecies(false);
    if (!current) return;
    if (e.key === "ArrowRight") stepSpecies(lang === "ar" ? -1 : 1);
    if (e.key === "ArrowLeft") stepSpecies(lang === "ar" ? 1 : -1);
  });

  /* ---------- Kiosk safety: no zoom, no long-press menus ---------- */
  document.addEventListener("contextmenu", (e) => e.preventDefault());
  document.addEventListener("gesturestart", (e) => e.preventDefault());
  document.addEventListener("dblclick", (e) => e.preventDefault());
  document.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length > 1) e.preventDefault();
    },
    { passive: false }
  );

  /* ---------- Auto-return after no touch ---------- */
  let idleTimer = 0;
  function resetIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      closeSpecies(true);
      if (document.body.dataset.view !== "home") show("home");
      if (lang !== C.defaultLang) setLang(C.defaultLang);
    }, C.idleSeconds * 1000);
  }
  ["pointerdown", "keydown"].forEach((ev) => document.addEventListener(ev, resetIdle, { passive: true }));

  /* ---------- Bubbles and drifting particles ---------- */
  const bc = $("#bubbles");
  const bx = bc.getContext("2d");
  let W = 0, H = 0;
  const bubbles = [];
  const snow = [];

  function sizeBubbles() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    bc.width = Math.round(W * dpr);
    bc.height = Math.round(H * dpr);
    bx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function addBubble(x, y, burst) {
    bubbles.push({
      x, y,
      r: burst ? 3 + Math.random() * 9 : 2 + Math.random() * 6,
      vx: burst ? (Math.random() - 0.5) * 120 : 0,
      vy: burst ? -(50 + Math.random() * 110) : -(22 + Math.random() * 40),
      ph: Math.random() * 6.28,
      amp: 6 + Math.random() * 14,
      life: 0
    });
  }

  for (let i = 0; i < 70; i++) {
    snow.push({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.4, v: 0.004 + Math.random() * 0.01, ph: Math.random() * 6.28 });
  }

  document.addEventListener("pointerdown", (e) => {
    for (let i = 0; i < 12; i++) addBubble(e.clientX, e.clientY, true);
  });

  const vents = [0.08, 0.29, 0.71, 0.93];
  let last = performance.now();
  let ventClock = 0;

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;

    if (Math.random() < dt * 1.4) addBubble(Math.random() * W, H + 10, false);
    ventClock += dt;
    if (ventClock > 0.45) {
      ventClock = 0;
      const v = vents[(Math.random() * vents.length) | 0];
      addBubble(v * W + (Math.random() - 0.5) * 12, H * 0.92, false);
    }

    bx.clearRect(0, 0, W, H);

    bx.fillStyle = "rgba(255,255,255,0.35)";
    for (const p of snow) {
      p.y += p.v * dt;
      if (p.y > 1.02) { p.y = -0.02; p.x = Math.random(); }
      const x = p.x * W + Math.sin(now / 1800 + p.ph) * 8;
      bx.beginPath();
      bx.arc(x, p.y * H, p.r, 0, 6.283);
      bx.fill();
    }

    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.life += dt;
      b.vx *= 0.96;
      b.x += b.vx * dt + Math.sin(b.ph + b.life * 2.2) * b.amp * dt;
      b.y += b.vy * dt;
      if (b.y < -20) { bubbles.splice(i, 1); continue; }
      bx.beginPath();
      bx.arc(b.x, b.y, b.r, 0, 6.283);
      bx.fillStyle = "rgba(255,255,255,0.08)";
      bx.fill();
      bx.lineWidth = 1.2;
      bx.strokeStyle = "rgba(255,255,255,0.55)";
      bx.stroke();
      bx.beginPath();
      bx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.28, 0, 6.283);
      bx.fillStyle = "rgba(255,255,255,0.75)";
      bx.fill();
    }

    drawCaustics(now / 1000);
    requestAnimationFrame(frame);
  }

  /* ---------- Light patterns on the water (WebGL, one triangle) ---------- */
  const cc = $("#caustics");
  const gl = cc.getContext("webgl", { antialias: false, alpha: true });
  let uRes = null, uTime = null;

  if (gl) {
    const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    const fs = `precision mediump float;
      uniform vec2 r; uniform float t;
      float caustic(vec2 p, float t){
        for(int i=0;i<5;i++){
          float fi=float(i);
          p+=0.42*vec2(sin(p.y*1.3+t*0.7+fi*1.7),cos(p.x*1.1-t*0.6+fi*2.3));
        }
        float v=sin(p.x)*sin(p.y);
        return pow(1.0-abs(v),10.0);
      }
      void main(){
        vec2 uv=gl_FragCoord.xy/r.y;
        float depth=gl_FragCoord.y/r.y;
        float c=caustic(uv*6.5,t)+0.6*caustic(uv*10.0+3.1,t*1.3);
        float a=clamp(c*mix(0.05,0.5,smoothstep(0.15,1.0,depth)),0.0,1.0);
        gl_FragColor=vec4(vec3(0.78,0.96,1.0)*a,a);
      }`;
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const v = sh(gl.VERTEX_SHADER, vs);
    const f = sh(gl.FRAGMENT_SHADER, fs);
    if (v && f) {
      const prog = gl.createProgram();
      gl.attachShader(prog, v);
      gl.attachShader(prog, f);
      gl.linkProgram(prog);
      if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "p");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        uRes = gl.getUniformLocation(prog, "r");
        uTime = gl.getUniformLocation(prog, "t");
      }
    }
  }

  function sizeCaustics() {
    if (!uRes) return;
    cc.width = Math.max(1, Math.round(window.innerWidth * 0.5));
    cc.height = Math.max(1, Math.round(window.innerHeight * 0.5));
    gl.viewport(0, 0, cc.width, cc.height);
  }

  function drawCaustics(t) {
    if (!uRes) return;
    gl.uniform2f(uRes, cc.width, cc.height);
    gl.uniform1f(uTime, t);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* ---------- Start ---------- */
  function onResize() {
    layout();
    sizeBubbles();
    sizeCaustics();
  }
  window.addEventListener("resize", onResize);
  onResize();
  render();
  resetIdle();
  requestAnimationFrame(frame);
  window.addEventListener("load", () => C.species.forEach((s) => s.photo && (new Image().src = s.photo)));

  // Shortcuts for review links: #bio, #ar, #open=turtle
  const tags = window.location.hash.slice(1).split("&");
  if (tags[0]) {
    document.body.classList.add("instant");
    setTimeout(() => document.body.classList.remove("instant"), 1200);
  }
  if (tags.includes("ar")) setLang("ar");
  if (tags.includes("bio") || tags.some((x) => x.startsWith("open="))) show("bio");
  const open = tags.find((x) => x.startsWith("open="));
  if (open) {
    const s = C.species.find((x) => x.id === open.slice(5));
    if (s) {
      openSpecies(s);
      modal.classList.add("open");
    }
  }
})();
