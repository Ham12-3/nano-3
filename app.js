(() => {
  "use strict";

  // ---------- configuration ----------
  // anchor = the edge(s) a cut-out is bled off; it only ever travels outward past them.
  const SCENES = [
    { mid: ["s1-mid", "b", 0], near: ["s1-near", "bl", 0.04], theme: "dark" },
    { mid: ["s2-mid", "bl", 0.06], near: ["s2-near", "t", 0.15], theme: "light" },
    { mid: ["s3-mid", "br", 0.14], near: ["s3-near", "l", 0.11], theme: "light" },
    { mid: ["s4-mid", "bl", 0.08], near: ["s4-near", "tr", 0.04], theme: "light" },
    { mid: ["s5-mid", "b", 0.03], near: ["s5-near", "br", 0.08], theme: "light" },
    { mid: ["s6-mid", "br", 0.08], near: ["s6-near", "r", 0.04], theme: "light" },
    { mid: ["s7-mid", "b", 0.04], near: ["s7-near", "br", 0.06], theme: "light" },
    { mid: ["s8-mid", "bl", 0.12], near: ["s8-near", "tr", 0.02], theme: "light" },
    { mid: ["s9-mid", "bl", 0.06], near: ["s9-near", "tr", 0.03], theme: "dark" },
    { mid: ["s10-mid", "b", 0], near: ["s10-near", "tl", 0.2], theme: "dark" },
    { mid: ["s11-mid", "br", 0.16], near: ["s11-near", "tl", 0.06], theme: "light" },
    { mid: ["s12-mid", "bl", 0.2], near: ["s12-near", "br", 0.12], theme: "light" },
    { mid: ["s13-mid", "bl", 0.2], near: ["s13-near", "r", 0.03], theme: "dark" },
  ];
  // band that sweeps up through the frame between scene k and k+1
  const BANDS = ["cloud", "cloud", "slab", "slab", "slab", "slab", "canopy", "canopy", "canopy", "canopy", "dock", "dock"];
  // opaque spine of each band image, as fractions of frame height (measured from the alpha channel)
  const SPINE = { cloud: [0.4, 0.64], slab: [0.34, 0.66], canopy: [0.34, 0.66], dock: [0.39, 0.63] };
  const DIRS = {
    b: [0, 1], t: [0, -1], l: [-1, 0], r: [1, 0],
    bl: [-0.6, 0.8], br: [0.6, 0.8], tl: [-0.6, -0.8], tr: [0.6, -0.8],
  };
  const ORIGIN = {
    b: "50% 100%", t: "50% 0%", l: "0% 50%", r: "100% 50%",
    bl: "0% 100%", br: "100% 100%", tl: "0% 0%", tr: "100% 0%",
  };
  // camera altitude (metres) and the place under the camera, per chapter: drives the altimeter
  const ALT = [30000, 1500, 240, 180, 120, 90, 60, 40, 30, 2, 2, 2, 2];
  const PLACE = [
    "Above the Thames Estuary", "Over the Isle of Dogs", "One Canada Square", "8 Canada Square",
    "25 and 15 Canada Square", "25 Bank Street", "Churchill Place", "30 South Colonnade",
    "Crossrail Place Roof Garden", "Canada Square Park", "Jubilee Park", "Wood Wharf", "West India Quay",
  ];
  const N = SCENES.length;
  const T0 = 0.56;         // fraction of each scene segment spent at rest before the next wipe starts
  const END_HOLD = 0.35;   // extra rest on the finale
  const SCROLL_VH = 150;   // scroll length per scene

  // ---------- environment ----------
  const qs = new URLSearchParams(location.search);
  const SHOT = qs.get("screenshot") === "1";
  const RM = qs.get("reducedMotion") === "1" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(pointer: fine)").matches && !RM && !SHOT;
  const P_PARAM = qs.has("p") ? Math.max(0, Math.min(1, parseFloat(qs.get("p")) || 0)) : null;
  // reduced motion: no parallax drift at all, the scene simply wipes under scroll control
  const motion = RM ? 0 : 1;

  const frame = document.getElementById("frame");
  const spacer = document.getElementById("spacer");
  const corner = document.getElementById("corner");
  const loader = document.getElementById("stage-loader");
  const beats = [...document.querySelectorAll(".beat")];
  const rail = document.getElementById("rail");
  const railFill = document.getElementById("rail-fill");
  const altValue = document.getElementById("alt-value");
  const altPlace = document.getElementById("alt-place");
  const ticks = [];
  for (let j = 0; j < 13; j++) {
    const t = document.createElement("span");
    t.className = "rail-tick";
    t.style.top = `${(j / 12) * 100}%`;
    rail.appendChild(t);
    ticks.push(t);
  }
  const fmt = new Intl.NumberFormat("en-GB");

  spacer.style.height = `${(N - 1 + END_HOLD) * SCROLL_VH + 100}vh`;

  // ---------- build the layer stack ----------
  // two resolution tiers; the browser picks by rendered frame width x device pixel ratio
  const SIZES = "calc(max(100vw, 177.78dvh) * 1.1)";
  const srcset = (name) => `assets/layers/${name}-1920.webp 1920w, assets/layers/${name}-3840.webp 3840w`;
  const mkImg = (name, cls) => {
    const img = document.createElement("img");
    img.className = `layer ${cls}`;
    img.alt = "";
    img.draggable = false;
    img.sizes = SIZES;
    img.dataset.srcset = srcset(name);
    img.dataset.src = `assets/layers/${name}-1920.webp`;
    return img;
  };

  const scenes = SCENES.map((cfg, i) => {
    const el = document.createElement("div");
    el.className = "scene";
    el.style.zIndex = String(i + 1);
    const plate = mkImg(`s${i + 1}-scene`, "z-scene");
    el.appendChild(plate);
    let title = null;
    if (i === 0) {
      title = document.createElement("div");
      title.className = "cover-title-group";
      title.innerHTML =
        '<p class="cover-lede" data-qa-text>Start 30 kilometres up. Land on the dock.</p>' +
        '<h1 class="cover-title">CANARY WHARF</h1>';
      el.appendChild(title);
    }
    const mid = mkImg(cfg.mid[0], "z-mid");
    mid.style.transformOrigin = ORIGIN[cfg.mid[1]];
    const near = mkImg(cfg.near[0], "z-near");
    near.style.transformOrigin = ORIGIN[cfg.near[1]];
    el.appendChild(mid);
    el.appendChild(near);
    frame.appendChild(el);
    return { el, plate, mid, near, title, cfg, imgs: [plate, mid, near] };
  });

  const bands = {};
  for (const name of new Set(BANDS)) {
    const el = document.createElement("div");
    el.className = "band";
    el.style.zIndex = "50";
    const img = mkImg(`wipe-${name}`, "z-wipe");
    el.appendChild(img);
    frame.appendChild(el);
    bands[name] = { el, img };
  }

  const load = (img) => {
    img.srcset = img.dataset.srcset;
    img.src = img.dataset.src;
  };
  const ensureSrc = (img) => {
    if (!img.getAttribute("src")) load(img);
  };
  const warm = (i) => {
    if (i < 0 || i >= N) return;
    for (const img of scenes[i].imgs) {
      if (!img.getAttribute("src")) {
        load(img);
        if (img.decode) img.decode().catch(() => {});
      }
    }
  };

  // ---------- math ----------
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (v, a, b) => {
    const t = clamp((v - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // ---------- state ----------
  let target = 0;
  let current = 0;
  let px = 0, py = 0, tpx = 0, tpy = 0;
  let lastTheme = "";
  let lastChapter = -1;

  const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const readScroll = () => clamp(scrollY / maxScroll(), 0, 1);

  function placeCutout(img, dir, base, l, inK, driftK, exitK, exitE, ptrK) {
    // outward-only travel: incoming layers arrive from outside, resting layers drift out, exiting layers fly out
    const d = base + (l < 0 ? -l * inK : l * driftK + exitE * exitK);
    const [dx, dy] = DIRS[dir];
    const s = 1 + exitE * 0.14 * motion;
    const ox = -px * ptrK, oy = -py * ptrK * 0.6;
    img.style.transform =
      `translate3d(calc(${(dx * d * 100 * motion).toFixed(3)}% + ${ox.toFixed(1)}px), ` +
      `calc(${(dy * d * 100 * motion).toFixed(3)}% + ${oy.toFixed(1)}px), 0) scale(${s.toFixed(4)})`;
    // cull once it has flown well clear
    img.classList.toggle("off", exitE > 0.92);
  }

  function render(p) {
    const uRaw = clamp(p * (N - 1 + END_HOLD), 0, N - 1 + END_HOLD);
    const u = Math.min(uRaw, N - 1);
    const k = Math.min(N - 1, Math.floor(u));
    const f = u - k;
    const inTrans = k < N - 1 && f > T0;
    const tt = inTrans ? (f - T0) / (1 - T0) : 0;

    // keep textures warm around the camera
    warm(k); warm(k + 1);
    if (k + 2 < N && f > 0.3) warm(k + 2);

    for (let j = 0; j < N; j++) {
      const s = scenes[j];
      const on = j === k || (j === k + 1 && inTrans);
      s.el.classList.toggle("on", on);
      if (!on) {
        s.el.style.clipPath = "";
        continue;
      }
      const l = u - j; // local progress: <0 arriving, 0..T0 at rest, T0..1 leaving
      const exitE = l > T0 ? easeInOut(clamp((l - T0) / (1 - T0), 0, 1)) : 0;

      // scene plate: slow vertical drift, the camera keeps descending
      const sy = (-clamp(l, -0.45, 1) * 2.4 - exitE * 3.2) * motion;
      const sscale = 1 + 0.025 * smooth(l, -0.45, 1) * motion;
      s.plate.style.transform =
        `translate3d(${(-px * 3).toFixed(1)}px, calc(${sy.toFixed(3)}% + ${(-py * 2).toFixed(1)}px), 0) scale(${sscale.toFixed(4)})`;

      placeCutout(s.mid, s.cfg.mid[1], s.cfg.mid[2], l, 0.32, 0.03, 0.42, exitE, 7);
      placeCutout(s.near, s.cfg.near[1], s.cfg.near[2], l, 0.55, 0.06, 0.95, exitE, 16);

      if (s.title) {
        const a = 1 - smooth(l, 0.16, 0.42);
        s.title.style.opacity = a.toFixed(3);
        s.title.style.visibility = a < 0.01 ? "hidden" : "visible";
        s.title.style.transform = `translate3d(${(-px * 5).toFixed(1)}px, ${(-l * 9 * motion).toFixed(3)}cqh, 0)`;
      }

      if (j === k + 1 && inTrans) {
        const band = BANDS[k];
        const [a, b] = SPINE[band];
        const yc = (a + b) / 2, h = (b - a) / 2;
        const from = 1 + h - yc + 0.04, to = -(yc + h) - 0.04;
        const T = from + (to - from) * tt;
        const line = clamp((yc + T) * 100, 0, 100);
        s.el.style.clipPath = `inset(${line.toFixed(3)}% 0 0 0)`;
      } else {
        s.el.style.clipPath = "";
      }
    }

    // bands
    for (const [name, b] of Object.entries(bands)) {
      const active = inTrans && BANDS[k] === name;
      b.el.classList.toggle("on", active);
      if (!active) continue;
      ensureSrc(b.img);
      const [a, bb] = SPINE[name];
      const yc = (a + bb) / 2, h = (bb - a) / 2;
      const from = 1 + h - yc + 0.04, to = -(yc + h) - 0.04;
      const T = from + (to - from) * tt;
      b.img.style.transform = `translate3d(0, ${(T * 100).toFixed(3)}%, 0) scale(1.04)`;
    }

    // copy beats
    for (const el of beats) {
      const j = +el.dataset.scene;
      if (j === 0) continue;
      const l = uRaw - j;
      const last = j === N - 1;
      const a = smooth(l, -0.04, 0.08) * (last ? 1 : 1 - smooth(l, 0.4, 0.54));
      const on = a > 0.01;
      el.classList.toggle("on", on);
      el.style.opacity = a.toFixed(3);
    }

    // chrome: hidden on the cover frame, then a bar-free corner header
    const show = p > 0.012;
    corner.classList.toggle("show", show);
    rail.classList.toggle("show", show);
    const prog = clamp(uRaw / (N - 1), 0, 1);
    railFill.style.transform = `scaleY(${prog.toFixed(4)})`;
    for (let j = 0; j < ticks.length; j++) ticks[j].classList.toggle("passed", j / (N - 1) <= prog + 1e-4);

    // altimeter: log-scale descent during each wipe, so the big drops read as physical
    const e = easeInOut(tt);
    const alt = inTrans ? Math.exp(Math.log(ALT[k]) + (Math.log(ALT[k + 1]) - Math.log(ALT[k])) * e) : ALT[k];
    const rounded = alt >= 1000 ? Math.round(alt / 10) * 10 : Math.round(alt);
    const txt = fmt.format(rounded);
    if (altValue.textContent !== txt) altValue.textContent = txt;
    const place = PLACE[inTrans && tt > 0.5 ? k + 1 : k];
    if (altPlace.textContent !== place) altPlace.textContent = place;

    // keep the address bar in step with the chapter on screen, without adding history entries
    const chapter = clamp(Math.round(u - 0.2), 0, N - 1);
    if (chapter !== lastChapter && !SHOT) {
      lastChapter = chapter;
      const id = chapter === 0 ? "" : beats.find((b) => +b.dataset.scene === chapter)?.id;
      const url = location.pathname + location.search + (id ? `#${id}` : "");
      if (url !== location.pathname + location.search + location.hash) history.replaceState(null, "", url);
    }
    const theme = SCENES[Math.round(u)] ? SCENES[clamp(Math.round(u), 0, N - 1)].theme : "light";
    if (theme !== lastTheme) {
      document.body.dataset.theme = theme;
      lastTheme = theme;
    }
  }

  // ---------- loop ----------
  let raf = 0;
  function tick() {
    raf = 0;
    const smoothing = SHOT || RM ? 1 : 0.14;
    current += (target - current) * smoothing;
    px += (tpx - px) * 0.08;
    py += (tpy - py) * 0.08;
    if (Math.abs(target - current) < 0.00005) current = target;
    render(current);
    if (current !== target || Math.abs(tpx - px) > 0.001 || Math.abs(tpy - py) > 0.001) raf = requestAnimationFrame(tick);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

  addEventListener("scroll", () => { target = readScroll(); kick(); }, { passive: true });
  addEventListener("resize", () => { target = readScroll(); current = target; kick(); });
  if (FINE) {
    addEventListener("pointermove", (e) => {
      tpx = (e.clientX / innerWidth) * 2 - 1;
      tpy = (e.clientY / innerHeight) * 2 - 1;
      kick();
    }, { passive: true });
  }

  // ---------- interactions ----------
  // scroll position where chapter j is fully on screen and at rest
  const restY = (j) => {
    const uu = j === N - 1 ? N - 1 + END_HOLD : j + 0.2;
    return (uu / (N - 1 + END_HOLD)) * maxScroll();
  };
  const goTo = (j, instant) => scrollTo({ top: restY(j), behavior: instant || RM ? "auto" : "smooth" });

  document.getElementById("to-top").addEventListener("click", (e) => {
    e.preventDefault();
    goTo(0);
  });
  document.getElementById("skip-link").addEventListener("click", (e) => {
    e.preventDefault();
    goTo(N - 1, true);
    target = current = 1;
    render(current);
    document.getElementById("visit-heading").focus({ preventScroll: true });
  });
  // a keyboard user tabbing into a chapter's controls is taken to that chapter, so focus is never hidden
  for (const el of beats) {
    el.addEventListener("focusin", () => {
      const j = +el.dataset.scene;
      if (Math.abs(current * (N - 1 + END_HOLD) - (j === N - 1 ? N - 1 + END_HOLD : j + 0.2)) > 0.05) goTo(j, true);
    });
  }
  for (const btn of document.querySelectorAll("[data-open]")) {
    btn.addEventListener("click", () => document.getElementById(btn.dataset.open).showModal());
  }
  for (const dlg of document.querySelectorAll("dialog")) {
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  // ---------- boot ----------
  const imgReady = (img) =>
    new Promise((res) => {
      if (img.complete && img.naturalWidth > 0) return res();
      const done = () => res();
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
      setTimeout(done, 15000);
    });

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const hashBeat = location.hash ? beats.find((b) => b.id === decodeURIComponent(location.hash.slice(1))) : null;
  if (P_PARAM !== null) scrollTo(0, P_PARAM * maxScroll());
  else if (hashBeat) goTo(+hashBeat.dataset.scene, true);
  target = current = P_PARAM !== null ? P_PARAM : readScroll();
  render(current);

  const visibleImgs = () =>
    [...frame.querySelectorAll(".scene.on img, .band.on img")].filter((i) => i.getAttribute("src"));

  Promise.all([...visibleImgs().map(imgReady), document.fonts ? document.fonts.ready : Promise.resolve()]).then(() => {
    if (SHOT) {
      loader.style.display = "none";
      requestAnimationFrame(() => requestAnimationFrame(() => { document.body.id = "screenshot-ready"; }));
    } else {
      loader.classList.add("gone");
      setTimeout(() => { loader.style.display = "none"; }, 700);
      // warm the next couple of scenes after the first frame is up
      setTimeout(() => { warm(1); warm(2); for (const b of Object.values(bands)) ensureSrc(b.img); }, 400);
    }
  });
})();
