(() => {
  const $ = (id) => document.getElementById(id);
  const CELL_W = 640, CELL_H = 480;
  const PEER_SRC = "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js";
  const ID_PREFIX = "ldrbooth-";

  // bgArt: drawn behind the photos, footerArt: small art under the photos (both only when "Decorations" is on).
  // label: small text under the photos (only when "Booth label" is on). tilt/shadow: scrapbook-style frames.
  const DESIGNS = {
    retro:     { name: "Retro",     bg: "#f3e9d2", ink: "#4a3426", accent: "#b5483a", font: "Georgia, serif",
                 border: "#4a3426", bw: 8, radius: 4, label: "★ CLOSER BOOTH ★", pad: 40, gap: 24 },
    pastel:    { name: "Pastel",    bg: ["#ffd6e7", "#e3dcff"], ink: "#6b3a5b", accent: "#e8618c", font: "'Trebuchet MS', sans-serif",
                 border: "#ffffff", bw: 8, radius: 28, footerArt: "hearts", pad: 40, gap: 24 },
    minimal:   { name: "Minimal",   bg: "#ffffff", ink: "#111111", accent: "#111111", font: "system-ui, sans-serif",
                 border: "#111111", bw: 3, radius: 0, pad: 40, gap: 24, upper: true },
    film:      { name: "Film",      bg: "#111111", ink: "#f5f5f5", accent: "#ff9d2e", font: "'Courier New', monospace",
                 border: "#000000", bw: 0, radius: 2, bgArt: "film", label: "▶ 400 · CLOSER BOOTH", pad: 40, gap: 24, side: 50 },
    polaroid:  { name: "Polaroid",  bg: "#fbfbf8", ink: "#333333", accent: "#888888", font: "'Brush Script MT', cursive",
                 border: "#ffffff", bw: 0, radius: 2, pad: 60, gap: 60, shadow: true },
    floral:    { name: "Floral",    bg: ["#fff4ea", "#eaf4e3"], ink: "#4b5d3a", accent: "#d9627f", font: "Georgia, serif",
                 border: "#ffffff", bw: 10, radius: 22, bgArt: "floral", footerArt: "flowers", pad: 64, gap: 30 },
    y2k:       { name: "Y2K",       bg: ["#ffb3ec", "#b7a6ff", "#8fe9ff"], ink: "#2b1b6b", accent: "#ff2fb9", font: "'Trebuchet MS', 'Arial Black', sans-serif",
                 border: "#ffffff", bw: 7, radius: 18, bgArt: "sparkles", footerArt: "sparkles3", pad: 48, gap: 26, upper: true },
    midnight:  { name: "Midnight",  bg: ["#0f1b3d", "#2b1a4f"], ink: "#f6e7b4", accent: "#f6c453", font: "Georgia, serif",
                 border: "#f6c453", bw: 5, radius: 14, bgArt: "stars", footerArt: "stars3", pad: 40, gap: 24 },
    comic:     { name: "Comic",     bg: "#fff3c4", ink: "#111111", accent: "#e8302a", font: "'Comic Sans MS', 'Chalkboard SE', sans-serif",
                 border: "#111111", bw: 9, radius: 6, bgArt: "halftone", label: "POW!  CLOSER BOOTH", pad: 44, gap: 26, upper: true },
    newspaper: { name: "Newspaper", bg: "#efe8d8", ink: "#222222", accent: "#222222", font: "'Times New Roman', Georgia, serif",
                 border: "#222222", bw: 3, radius: 0, bgArt: "rules", label: "THE CLOSER BOOTH TIMES", pad: 52, gap: 22 },
    neon:      { name: "Neon",      bg: "#0b0b14", ink: "#f4f4ff", accent: "#ff3ea5", font: "'Trebuchet MS', sans-serif",
                 border: "#2ef2ff", bw: 5, radius: 12, bgArt: "grid", label: "CLOSER BOOTH", glow: true, pad: 48, gap: 28, upper: true },
    kawaii:    { name: "Kawaii",    bg: ["#fff6d6", "#ffe1ee"], ink: "#8a4b6a", accent: "#ff7aa8", font: "'Trebuchet MS', sans-serif",
                 border: "#ff9fc2", bw: 10, radius: 30, bgArt: "dots", footerArt: "hearts", pad: 48, gap: 28 },
    scrapbook: { name: "Scrapbook", bg: "#d8bd96", ink: "#4a3322", accent: "#8a5a3a", font: "'Brush Script MT', 'Segoe Script', cursive",
                 border: "#ffffff", bw: 0, radius: 2, bgArt: "tape", pad: 70, gap: 56, shadow: true, tilt: true },
    sunset:    { name: "Sunset",    bg: ["#ff9a5a", "#e05a8f", "#5a3a9a"], ink: "#fff4e6", accent: "#ffd27a", font: "system-ui, sans-serif",
                 border: "#ffffff", bw: 4, radius: 16, bgArt: "sun", pad: 44, gap: 24 },
    love:      { name: "Love",      bg: ["#ffe0e6", "#ff9fb4"], ink: "#7a1f3d", accent: "#e63b6f", font: "Georgia, serif",
                 border: "#ffffff", bw: 10, radius: 22, bgArt: "hearts", footerArt: "hearts", pad: 48, gap: 28 },
    ocean:     { name: "Ocean",     bg: ["#8fe3ee", "#1b6ca8"], ink: "#ffffff", accent: "#ffffff", font: "'Trebuchet MS', sans-serif",
                 border: "#ffffff", bw: 6, radius: 18, bgArt: "waves", pad: 44, gap: 26 },
    watercolor:{ name: "Watercolor",bg: "#fffaf3", ink: "#5b4a6b", accent: "#a98bc9", font: "'Brush Script MT', 'Segoe Script', cursive",
                 border: "#ffffff", bw: 8, radius: 24, bgArt: "blobs", pad: 52, gap: 30 },
    deco:      { name: "Gold",      bg: "#0b0b0b", ink: "#e9d28a", accent: "#d4af37", font: "Georgia, serif",
                 border: "#d4af37", bw: 5, radius: 0, double: true, bgArt: "deco", label: "✦  CLOSER BOOTH  ✦", pad: 56, gap: 30 },
    blueprint: { name: "Blueprint", bg: "#14397a", ink: "#e8f1ff", accent: "#9cc3ff", font: "'Courier New', monospace",
                 border: "#e8f1ff", bw: 2, radius: 0, bgArt: "bpgrid", label: "FIG. 1 · CLOSER BOOTH", pad: 48, gap: 26, upper: true },
    vhs:       { name: "VHS",       bg: "#0a0a12", ink: "#e8e8ff", accent: "#ff4d6d", font: "'Courier New', monospace",
                 border: "#2a2a3a", bw: 4, radius: 0, scan: true, label: "▶ PLAY   CLOSER BOOTH", pad: 44, gap: 24, upper: true },
    pixel:     { name: "Pixel",     bg: "#1d1f3d", ink: "#fff6c8", accent: "#ffd93b", font: "'Courier New', monospace",
                 border: "#ffd93b", bw: 10, radius: 0, hardShadow: "#000000", bgArt: "checker", label: "INSERT COIN", pad: 52, gap: 34, upper: true },
    holiday:   { name: "Holiday",   bg: ["#14532d", "#0b3b20"], ink: "#fff3e0", accent: "#ff6b6b", font: "Georgia, serif",
                 border: "#d62839", bw: 10, radius: 10, bgArt: "snow", footerArt: "snowflakes", pad: 48, gap: 26 },
    // couple designs
    forever:   { name: "Forever",   bg: ["#fffaf2", "#f6e3d3"], ink: "#8a5a44", accent: "#c98a6a", font: "Georgia, serif",
                 border: "#ffffff", bw: 10, radius: 6, shadow: true, footerArt: "rings", pad: 56, gap: 30 },
    rose:      { name: "Rose",      bg: ["#7a1030", "#3d0618"], ink: "#ffe3ea", accent: "#ff7a9a", font: "Georgia, serif",
                 border: "#ffd0da", bw: 6, radius: 16, bgArt: "petals", footerArt: "infinity", pad: 48, gap: 26 },
    starlight: { name: "Starlight", bg: ["#0a1030", "#2a1b5e"], ink: "#f2eaff", accent: "#ffd27a", font: "'Trebuchet MS', sans-serif",
                 border: "#f2eaff", bw: 3, radius: 14, bgArt: "constellation", label: "UNDER THE SAME SKY", pad: 48, gap: 26, upper: true },
    moonlight: { name: "Moonlight", bg: ["#1a2a52", "#0d1633"], ink: "#e8eeff", accent: "#fff0b8", font: "Georgia, serif",
                 border: "#e8eeff", bw: 4, radius: 22, bgArt: "moon", footerArt: "stars3", pad: 48, gap: 28 },
    gingham:   { name: "Gingham",   bg: "#fff1f4", ink: "#a8324f", accent: "#e8618c", font: "'Trebuchet MS', sans-serif",
                 border: "#ffffff", bw: 10, radius: 8, bgArt: "gingham", footerArt: "hearts", pad: 52, gap: 28 },
    datenight: { name: "Date Night",bg: ["#3a0a14", "#1d050a"], ink: "#ffe9c2", accent: "#f2b84b", font: "'Courier New', monospace",
                 border: "#f2b84b", bw: 4, radius: 2, double: true, label: "ADMIT TWO  ·  NO REFUNDS", pad: 52, gap: 28, upper: true },
    miles:     { name: "Miles Apart", bg: "#f4f7fb", ink: "#27405e", accent: "#e8618c", font: "'Courier New', monospace",
                 border: "#27405e", bw: 3, radius: 4, bgArt: "route", label: "MILES APART  ·  CLOSER TOGETHER", pad: 52, gap: 30, upper: true },
    sweetie:   { name: "Sweetheart",bg: ["#ffc2d4", "#ff8fb1"], ink: "#ffffff", accent: "#ffffff", font: "'Brush Script MT', 'Segoe Script', cursive",
                 border: "#ffffff", bw: 12, radius: 40, bgArt: "bubbles", footerArt: "hearts", pad: 52, gap: 30 },
  };

  const LAYOUTS = [["strip", "Strip"], ["grid", "Grid"], ["row", "Row"], ["single", "Single"]];

  const state = {
    mode: "live", cfg: null, stream: null, peer: null, conn: null, call: null,
    role: null, running: false, run: null, mine: [], theirs: [], finished: false, canvas: null,
  };

  // screens are history entries, so the browser/phone Back button steps back through them
  let curScreen = "setup", popping = false;
  const show = (...ids) => {
    ["setup", "connect", "booth", "result", "gallery"].forEach((id) => { $(id).hidden = !ids.includes(id); });
    const next = ids[0];
    $("back").style.visibility = next === "setup" ? "hidden" : "visible";
    if (next === curScreen && history.state && history.state.s) return;
    curScreen = next;
    try { (popping || !history.state ? history.replaceState : history.pushState).call(history, { s: next }, ""); } catch {}
    window.scrollTo(0, 0);
  };
  try { history.replaceState({ s: "setup" }, ""); } catch {}
  $("back").addEventListener("click", () => history.back());
  window.addEventListener("popstate", () => {
    const keep = () => { try { history.pushState({ s: curScreen }, ""); } catch {} };
    const lb = $("lightbox"), gate = $("gate");
    if (!lb.hidden) { lb.hidden = true; keep(); return; }
    if (!gate.hidden) { gate.hidden = true; keep(); return; }
    if (state.running) { keep(); return; } // do not drop out mid-countdown
    popping = true;
    try {
      if (curScreen === "booth" && state.retake != null) { state.retake = null; show("result"); }
      else if (curScreen === "booth" || curScreen === "connect") leaveBooth();
      else if (curScreen === "result") {
        if (state.editingId != null) { state.editingId = null; state.editingCreated = null; showGallery(); }
        else if (state.cfg && state.stream && !(state.mode === "live" && !(state.conn && state.conn.open))) enterBooth();
        else leaveBooth();
      }
      else if (curScreen === "gallery") { show("setup"); refreshCount(); }
      else keep();
    } finally { popping = false; }
  });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const getRadio = (name) => document.querySelector(`input[name=${name}]:checked`).value;

  // ---------- optional tip jar (footer box and the save popup share these QR codes) ----------
  const tipFound = (async () => {
    const t = window.BOOTH_TIP;
    if (!t || !Array.isArray(t.options)) return [];
    // keep only the QR images that actually exist
    return (await Promise.all(t.options.map((o) => new Promise((res) => {
      const im = new Image();
      im.onload = () => res(o); im.onerror = () => res(null); im.src = o.image;
    })))).filter(Boolean);
  })();

  function mountTip(tabs, img, found) {
    const select = (o) => {
      img.src = o.image;
      img.alt = `${o.label} payment QR code`;
      tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.dataset.label === o.label));
    };
    tabs.replaceChildren();
    found.forEach((o) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = o.label; b.dataset.label = o.label; b.setAttribute("role", "tab");
      b.addEventListener("click", () => select(o));
      tabs.appendChild(b);
    });
    tabs.hidden = found.length < 2;
    select(found[0]);
  }

  tipFound.then((found) => {
    if (!found.length) return;
    $("tip-text").textContent = (window.BOOTH_TIP && window.BOOTH_TIP.message) || "";
    mountTip($("tip-tabs"), $("tip-img"), found);
    $("tip").hidden = false;
    mountTip($("gate-tabs"), $("gate-img"), found);
    $("gate-qr").hidden = false;
  });

  // ---------- setup ----------
  document.querySelectorAll("input[name=theme]").forEach((r) =>
    r.addEventListener("change", () => { document.body.dataset.boothTheme = r.value; }));

  const urlRoom = new URLSearchParams(location.search).get("room");
  if (urlRoom) $("join-code").value = urlRoom.toUpperCase();

  // welcome screen: once per browser session, skipped for invite links
  (function welcome() {
    const w = $("welcome");
    let seen = false;
    try { seen = sessionStorage.getItem("cb-welcome") === "1"; } catch {}
    if (seen || urlRoom) return;
    w.hidden = false; $("welcome-go").focus();
    $("welcome-go").addEventListener("click", () => {
      try { sessionStorage.setItem("cb-welcome", "1"); } catch {}
      w.classList.add("out"); setTimeout(() => { w.hidden = true; }, 350);
    });
  })();

  // the look is chosen after the photos are taken; these are just the starting values
  const START = { design: "minimal", caption: "Closer Booth", layout: "strip" };

  // ---------- pose cards: simple drawings of a pose to copy (our own art, not copyrighted memes) ----------
  // inner = the arm toward your partner, outer = the arm away. Points are offsets from that shoulder; x grows toward the partner (inner) or away (outer).
  const POSES = {
    peace:    { t: "Peace signs",           both: 1, solo: 1, outer: [[8, -6], [10, -22]], v: "outer", inner: [[2, 10], [2, 20]] },
    surprise: { t: "Look very surprised",   both: 1, solo: 1, outer: [[3, -2], [-2, -12]], inner: [[-3, -2], [2, -12]], mouth: "o" },
    blow:     { t: "Blow a kiss",           both: 1, solo: 1, outer: [[2, 10], [2, 20]], inner: [[0, -4], [-6, -14]], hearts: "mouth" },
    heart:    { t: "Make a heart together", both: 1, solo: 0, outer: [[2, 10], [2, 20]], inner: [[4, -8], [8, -18]], heart: "mid" },
    five:     { t: "High five the screen",  both: 1, solo: 0, outer: [[2, 10], [2, 20]], inner: [[4, -8], [8, -18]], burst: "mid" },
    hug:      { t: "Big hug",               both: 1, solo: 0, close: 1, outer: [[2, 10], [2, 20]], inner: [[10, 2], [20, 8]] },
    kiss:     { t: "Cheek kiss",            both: 1, solo: 0, close: 1, lean: 2.5, outer: [[2, 10], [2, 20]], inner: [[2, 10], [2, 20]], heart: "top" },
    back:     { t: "Arms crossed, tough",   both: 1, solo: 1, outer: [[-6, 10], [8, 12]], inner: [[-6, 10], [8, 12]], mouth: "flat" },
  };
  const poseIdsFor = (live) => Object.keys(POSES).filter((k) => (live ? POSES[k].both : POSES[k].solo));

  function poseSvg(id, live, cat) {
    const P = POSES[id]; if (!P) return "";
    const xs = live ? (P.close ? [46, 74] : [40, 80]) : [60];
    let s = '<svg viewBox="0 0 120 90" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    s += '<rect x="3" y="3" width="114" height="84" rx="8" stroke-width="2" opacity=".35"/>';
    const poly = (pts) => "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L");
    xs.forEach((x, i) => {
      const dir = xs.length === 1 ? 1 : (i === 0 ? 1 : -1);            // +1 = partner is to the right
      const lean = (P.lean || 0) * dir;
      const hx = x + lean;
      s += `<circle cx="${hx}" cy="24" r="9"/>`;
      if (cat) { // cat ears, whiskers, nose and a tail
        s += `<path d="M${hx - 8} 19 L${hx - 8} 9 L${hx - 1} 15 M${hx + 8} 19 L${hx + 8} 9 L${hx + 1} 15" stroke-width="2.5"/>`;
        s += `<path d="M${hx - 10} 25 l-9 -2 M${hx - 10} 28 l-9 2 M${hx + 10} 25 l9 -2 M${hx + 10} 28 l9 2" stroke-width="1.6"/>`;
        s += `<path d="M${hx - 2} 25 L${hx + 2} 25 L${hx} 27.500Z" fill="currentColor" stroke-width="1"/>`;
        s += `<path d="M${x - dir * 2} 62 Q${x - dir * 24} 66 ${x - dir * 20} 48" stroke-width="3.5"/>`;
      }
      if (cat) s += `<path d="M${hx - 3} 29 Q${hx - 1.500} 31 ${hx} 29 Q${hx + 1.500} 31 ${hx + 3} 29" stroke-width="1.5"/>`;
      else if (P.mouth === "o") s += `<circle cx="${hx}" cy="28" r="2" stroke-width="2"/>`;
      else if (P.mouth === "flat") s += `<path d="M${hx - 3} 28 L${hx + 3} 28" stroke-width="2"/>`;
      else s += `<path d="M${hx - 4} 27 Q${hx} 31 ${hx + 4} 27" stroke-width="2"/>`;
      s += `<path d="M${x} 33 L${x} 64 M${x - 13} 42 L${x + 13} 42"/>`;
      const arm = (sx, pts, d) => { const a = [[sx, 42]].concat(pts.map((p) => [sx + p[0] * d, 42 + p[1]])); s += `<path d="${poly(a)}"/>`; return a[a.length - 1]; };
      const inSx = x + dir * 13, outSx = x - dir * 13;
      const outEnd = arm(outSx, P.outer, -dir);
      arm(inSx, P.inner, dir);
      if (P.v === "outer") s += `<path d="M${outEnd[0]} ${outEnd[1]} l-4 -9 M${outEnd[0]} ${outEnd[1]} l4 -9" stroke-width="2.5"/>`;
    });
    const mid = xs.length === 2 ? (xs[0] + xs[1]) / 2 : 60;
    const heart = (cx, cy, r) => `<path d="M${cx} ${cy + r} C${cx - r * 2} ${cy - r * .2} ${cx - r * .8} ${cy - r * 1.6} ${cx} ${cy - r * .5} C${cx + r * .8} ${cy - r * 1.6} ${cx + r * 2} ${cy - r * .2} ${cx} ${cy + r}Z" fill="currentColor" stroke="none"/>`;
    if (P.heart === "mid") s += heart(mid, 28, 6);
    if (P.heart === "top") s += heart(mid, 12, 5);
    if (P.hearts === "mouth") s += heart(xs[0] + 18, 16, 4);
    if (P.burst === "mid") s += `<path d="M${mid} 12 l0 -6 M${mid - 8} 16 l-5 -4 M${mid + 8} 16 l5 -4" stroke-width="2.5"/>`;
    return s + "</svg>";
  }

  // one card per photo; the person who starts the round picks them for both. Shown in the corner of the camera.
  function pickPoses(n, live) {
    const pool = poseIdsFor(live).slice();
    for (let i = pool.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [pool[i], pool[k]] = [pool[k], pool[i]]; }
    return Array.from({ length: n }, (_, i) => pool[i % pool.length]);
  }
  const showPrompt = (item, live) => {
    const card = $("pose-card");
    if (!item) { $("prompt").textContent = ""; card.hidden = true; return; }
    if (item.img) { card.innerHTML = ""; const im = new Image(); im.src = item.img; im.alt = "Pose to copy"; card.appendChild(im); $("prompt").textContent = "Copy this pose"; }
    else { card.innerHTML = poseSvg(item.id, live, item.cat); $("prompt").textContent = (POSES[item.id] || {}).t || ""; }
    card.hidden = false;
  };

  // choose or randomize the poses before shooting
  state.poseStyle = "cats"; // two cartoon cats by default; People is one tap away
  function ensurePoses() {
    const live = getRadio("mode") === "live", n = parseInt($("shots").value, 10), ok = poseIdsFor(live);
    if (!state.poseIds || state.poseIds.length < n || state.poseIds.some((id) => !ok.includes(id))) state.poseIds = pickPoses(Math.max(n, 4), live);
  }
  function renderPoseRow() {
    const row = $("pose-row"), live = getRadio("mode") === "live", n = parseInt($("shots").value, 10);
    $("pose-tools").hidden = row.hidden = !$("prompts").checked;
    row.replaceChildren();
    if (!$("prompts").checked) return;
    ensurePoses();
    for (let i = 0; i < n; i++) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "pose-mini";
      b.title = state.refImg ? "Using your own meme" : (POSES[state.poseIds[i]] || {}).t + " (tap to change)";
      if (state.refImg) { const im = new Image(); im.src = state.refImg; im.alt = ""; b.appendChild(im); }
      else b.innerHTML = poseSvg(state.poseIds[i], live, state.poseStyle === "cats");
      b.addEventListener("click", () => {
        if (state.refImg) return;
        const ids = poseIdsFor(live), at = ids.indexOf(state.poseIds[i]);
        state.poseIds[i] = ids[(at + 1) % ids.length]; renderPoseRow();
      });
      row.appendChild(b);
    }
  }
  $("prompts").addEventListener("change", renderPoseRow);
  $("pose-style").addEventListener("change", (e) => { state.poseStyle = e.target.value; renderPoseRow(); });
  $("shots").addEventListener("change", renderPoseRow);
  $("pose-shuffle").addEventListener("click", () => { state.poseIds = pickPoses(4, getRadio("mode") === "live"); renderPoseRow(); });
  $("ref-file").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    const im = new Image(), url = URL.createObjectURL(f);
    im.onload = () => {
      const s = Math.min(1, 320 / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      state.refImg = c.toDataURL("image/jpeg", 0.7); URL.revokeObjectURL(url);
      $("ref-clear").hidden = false; renderPoseRow();
    };
    im.src = url; e.target.value = "";
  });
  $("ref-clear").addEventListener("click", () => { state.refImg = null; $("ref-clear").hidden = true; renderPoseRow(); });

  function readCfg() {
    return {
      theme: getRadio("theme"),
      design: START.design,
      filter: $("filter").value,
      shots: parseInt($("shots").value, 10),
      timer: parseInt($("timer").value, 10) || 3,
      caption: START.caption,
      decor: false,
      date: true,
      label: true,
      layout: START.layout,
      colors: {},
      prompts: $("prompts").checked ? (state.poseIds || []).slice(0, parseInt($("shots").value, 10)).map((id) => ({ id, cat: state.poseStyle === "cats" })) : null,
      ref: $("prompts").checked && state.refImg ? state.refImg : null,
    };
  }

  $("open").addEventListener("click", async () => {
    const err = $("setup-error");
    err.hidden = true;
    state.mode = getRadio("mode");
    state.cfg = readCfg();
    try {
      await startCamera();
    } catch (e) {
      err.textContent = cameraError(e);
      err.hidden = false;
      return;
    }
    if (state.mode === "solo") {
      enterBooth();
    } else {
      show("connect");
      $("connect-status").textContent = urlRoom ? "Invite link detected. Press Join." : "";
    }
  });

  function cameraError(e) {
    if (!navigator.mediaDevices) return "Camera access needs HTTPS (or localhost). Open this page over a secure connection.";
    if (e && e.name === "NotAllowedError") return "Camera permission was denied. Allow camera access in your browser and try again.";
    if (e && e.name === "NotFoundError") return "No camera was found on this device.";
    return "Could not start the camera: " + (e && e.message ? e.message : e);
  }

  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("unsupported");
    if (state.stream) return;
    state.stream = await navigator.mediaDevices.getUserMedia({ video: videoConstraints(), audio: false });
    $("local").srcObject = state.stream;
    updateMirror();
    refreshCameras();
  }

  // photos are 640x480, so live calls send a small, lighter picture; solo can use a bit more
  const videoConstraints = (deviceId) => ({
    ...(state.mode === "live"
      ? { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 24, max: 30 } }
      : { width: { ideal: 960 }, height: { ideal: 720 } }),
    ...(deviceId ? { deviceId: { exact: deviceId } } : { facingMode: "user" }),
  });

  // selfie cameras are mirrored; the back camera is not
  function updateMirror() {
    const t = state.stream && state.stream.getVideoTracks()[0];
    const s = t ? t.getSettings() : {};
    const back = s.facingMode === "environment" || (!s.facingMode && /back|rear|environment/i.test(t ? t.label : ""));
    state.mirror = !back;
    $("local").classList.toggle("nomirror", back);
  }

  async function refreshCameras() {
    let n = 0;
    try { n = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "videoinput").length; } catch {}
    $("switch-cam").hidden = n < 2;
  }
  if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
    navigator.mediaDevices.addEventListener("devicechange", () => { if (state.stream) refreshCameras(); });
  }

  // The button only opens a list. Nothing changes until you pick a camera yourself, so a nearby
  // iPhone (Continuity Camera on a Mac) is never switched to by accident.
  async function toggleCameraMenu() {
    const menu = $("cam-menu");
    if (!menu.hidden) { menu.hidden = true; return; }
    if (state.running || !state.stream) return;
    let cams = [];
    try { cams = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "videoinput"); } catch {}
    const cur = state.stream.getVideoTracks()[0].getSettings().deviceId;
    menu.replaceChildren();
    cams.forEach((c, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "seg";
      const phone = /iphone|ipad|continuity/i.test(c.label || "");
      b.textContent = (c.label || "Camera " + (i + 1)) + (phone ? " (nearby phone)" : "");
      b.setAttribute("aria-pressed", c.deviceId === cur);
      b.addEventListener("click", () => { menu.hidden = true; if (c.deviceId !== cur) switchTo(c.deviceId); });
      menu.appendChild(b);
    });
    menu.hidden = false;
  }

  async function switchTo(deviceId) {
    if (state.running || !state.stream) return;
    const btn = $("switch-cam"), status = $("booth-status");
    btn.disabled = true;
    const cur = state.stream.getVideoTracks()[0].getSettings().deviceId;
    try {
      state.stream.getTracks().forEach((t) => t.stop()); // many devices cannot open two cameras at once
      let ns;
      try {
        ns = await navigator.mediaDevices.getUserMedia({ video: videoConstraints(deviceId), audio: false });
      } catch {
        ns = await navigator.mediaDevices.getUserMedia({ video: videoConstraints(cur), audio: false });
        status.textContent = "Could not switch to that camera.";
      }
      state.stream = ns; $("local").srcObject = ns; updateMirror();
      // keep the friend's view in step during a live call
      const sender = state.call && state.call.peerConnection &&
        state.call.peerConnection.getSenders().find((s) => s.track && s.track.kind === "video");
      if (sender) await sender.replaceTrack(ns.getVideoTracks()[0]);
      refreshCameras();
    } catch (e) {
      status.textContent = "Could not switch camera: " + (e && e.message ? e.message : e);
    } finally { btn.disabled = false; }
  }
  $("switch-cam").addEventListener("click", toggleCameraMenu);

  function enterBooth() {
    show("booth");
    const live = state.mode === "live";
    $("remote-box").hidden = !live;
    $("videos").classList.toggle("two", live);
    applyPreviewFilter();
    $("shoot").disabled = live && !(state.conn && state.conn.open);
    $("booth-status").textContent = live
      ? (state.conn && state.conn.open ? "Connected." : "Waiting for your friend…")
      : "Press Take photos when you're ready.";
    const rt = state.retake;
    state.ready = false; // a new round always starts with a fresh ready check
    renderPoseRow();
    $("shoot").textContent = rt == null ? (live ? "I'm ready" : "Take photos") : `Retake photo ${rt + 1}`;
    $("retake-cancel").hidden = rt == null;
    $("shoot-options").hidden = rt != null; // options only apply to a full round
    $("leave").hidden = rt != null;
    if (live && rt == null) readyUi();
    if (rt != null) {
      $("shoot").disabled = false;
      $("booth-status").textContent = `Retaking photo ${rt + 1}. Press the button when you're ready.`;
      applyPreviewFilter((state.run && state.run.filter) || state.cfg.filter);
    }
  }

  function applyPreviewFilter(f = state.cfg.filter) {
    document.querySelectorAll(".vbox").forEach((b) => {
      b.classList.remove("f-bw", "f-warm", "f-vintage");
      if (f !== "none") b.classList.add("f-" + f);
    });
  }

  // ---------- live connection ----------
  function loadPeer() {
    if (window.Peer) return Promise.resolve();
    return new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = PEER_SRC; s.onload = res;
      s.onerror = () => rej(new Error("Could not load the connection library. Check your internet connection."));
      document.head.appendChild(s);
    });
  }

  // ICE servers come from config.js (STUN by default; add a TURN server for strict networks)
  const peerOptions = () => ({
    config: { iceServers: (window.BOOTH_CONFIG && window.BOOTH_CONFIG.iceServers) || [{ urls: "stun:stun.l.google.com:19302" }] },
  });

  const randCode = () => Array.from(crypto.getRandomValues(new Uint8Array(5)),
    (n) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n % 32]).join("");

  const connStatus = (t) => { $("connect-status").textContent = t; };

  $("create").addEventListener("click", async () => {
    try {
      await loadPeer();
      closePeer();
      const code = randCode();
      state.role = "host";
      state.peer = new Peer(ID_PREFIX + code, peerOptions());
      state.peer.on("open", () => {
        $("room-code").textContent = code;
        $("room-info").hidden = false;
        $("copy").dataset.link = `${location.origin}${location.pathname}?room=${code}`;
        connStatus("Room ready. Share the code or link and wait for your friend…");
      });
      state.peer.on("connection", (c) => setupConn(c));
      state.peer.on("call", (call) => { call.answer(state.stream); setupCall(call); });
      state.peer.on("error", (e) => connStatus("Connection problem: " + e.type));
    } catch (e) { connStatus(e.message); }
  });

  $("share").addEventListener("click", async () => {
    const url = $("copy").dataset.link;
    const text = `Join me in Closer Booth! Room code: ${$("room-code").textContent}`;
    if (navigator.share) {
      try { await navigator.share({ title: "Closer Booth", text, url }); return; }
      catch (e) { if (e.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(`${text}\n${url}`); connStatus("Invite copied. Paste it into your chat."); }
    catch { connStatus(url); }
  });

  $("copy").addEventListener("click", async () => {
    const link = $("copy").dataset.link;
    try { await navigator.clipboard.writeText(link); connStatus("Invite link copied."); }
    catch { connStatus(link); }
  });

  $("join").addEventListener("click", async () => {
    const code = $("join-code").value.trim().toUpperCase();
    if (!code) { connStatus("Enter the room code first."); return; }
    try {
      await loadPeer();
      closePeer();
      state.role = "guest";
      connStatus("Connecting…");
      slowHint();
      state.peer = new Peer(undefined, peerOptions());
      state.peer.on("open", () => {
        const c = state.peer.connect(ID_PREFIX + code, { reliable: true });
        setupConn(c);
        setupCall(state.peer.call(ID_PREFIX + code, state.stream));
      });
      state.peer.on("error", (e) =>
        connStatus(e.type === "peer-unavailable" ? "No room with that code. Check it and try again." : "Connection problem: " + e.type));
    } catch (e) { connStatus(e.message); }
  });

  // if connecting takes a while, say why and what to try
  let slowTimer = null;
  function slowHint() {
    clearTimeout(slowTimer);
    slowTimer = setTimeout(() => {
      if (!(state.conn && state.conn.open)) {
        connStatus("Still connecting. Some networks (school, office or mobile data) block direct calls. Try Wi-Fi on both sides, check the code, or ask your friend to create a new room.");
      }
    }, 10000);
  }

  function setupConn(c) {
    if (state.conn && state.conn.open) { c.close(); return; }
    state.conn = c;
    c.on("open", () => {
      clearTimeout(slowTimer);
      if (state.role === "host") c.send({ t: "hello" });
      enterBooth();
      heartPulse();
    });
    c.on("data", onMessage);
    c.on("close", () => {
      if (state.retake == null) {
        $("shoot").disabled = true;
        $("booth-status").textContent = "Your friend left the booth.";
      }
      state.running = false; state.ready = state.theirReady = false;
      stopRecording();
    });
  }

  function setupCall(call) {
    state.call = call;
    call.on("stream", (rs) => { $("remote").srcObject = rs; capBitrate(call); watchQuality(call); });
    capBitrate(call);
  }

  // a small dot next to "Friend": green = smooth, yellow = a bit laggy, red = poor
  let qTimer = null, qPrev = null;
  function watchQuality(call) {
    clearInterval(qTimer); qPrev = null;
    const dot = $("quality"), pc = call.peerConnection;
    if (!pc || !pc.getStats) return;
    qTimer = setInterval(async () => {
      try {
        let rtt = null, lost = 0, got = 0;
        (await pc.getStats()).forEach((r) => {
          if (r.type === "candidate-pair" && (r.nominated || r.selected) && r.currentRoundTripTime != null) rtt = r.currentRoundTripTime;
          if (r.type === "inbound-rtp" && r.kind === "video") { lost = r.packetsLost || 0; got = r.packetsReceived || 0; }
        });
        const dl = qPrev ? lost - qPrev.lost : 0, dg = qPrev ? got - qPrev.got : 0;
        qPrev = { lost, got };
        const loss = dl + dg > 0 ? dl / (dl + dg) : 0;
        const level = (rtt != null && rtt > 0.6) || loss > 0.1 ? "poor" : (rtt != null && rtt > 0.25) || loss > 0.03 ? "fair" : "good";
        dot.hidden = false; dot.dataset.q = level;
        dot.title = { good: "Connection: good", fair: "Connection: a little laggy", poor: "Connection: poor" }[level];
      } catch {}
    }, 3000);
  }
  function stopQuality() { clearInterval(qTimer); qTimer = null; const d = $("quality"); if (d) d.hidden = true; }

  // keep the call light: a lower bitrate stays smooth on slow or relayed connections
  function capBitrate(call) {
    try {
      const pc = call.peerConnection;
      if (!pc) return;
      pc.getSenders().filter((s) => s.track && s.track.kind === "video").forEach((s) => {
        const p = s.getParameters();
        if (!p.encodings || !p.encodings.length) p.encodings = [{}];
        p.encodings[0].maxBitrate = 700000;
        p.degradationPreference = "maintain-framerate";
        s.setParameters(p).catch(() => {});
      });
    } catch {}
  }

  function closePeer() {
    stopQuality(); clearTimeout(slowTimer);
    try { state.conn && state.conn.close(); } catch {}
    try { state.call && state.call.close(); } catch {}
    try { state.peer && state.peer.destroy(); } catch {}
    state.conn = state.call = state.peer = null;
  }

  // ---------- session recording ----------
  const REC_FILTERS = { none: "none", bw: "grayscale(1) contrast(1.1)", warm: "sepia(.25) saturate(1.2) brightness(1.05)", vintage: "sepia(.5) contrast(.9) saturate(.85)" };
  const rec = { mr: null, chunks: [], timer: null, mime: "", stop: null };

  function pickMime() {
    if (!window.MediaRecorder) return "";
    return ["video/mp4", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"]
      .find((m) => MediaRecorder.isTypeSupported(m)) || "";
  }

  function coverDraw(ctx, v, dx, dw, mirror) {
    const vw = v.videoWidth, vh = v.videoHeight;
    if (!vw || !vh) return;
    const s = Math.max(dw / vw, CELL_H / vh), sw = dw / s, sh = CELL_H / s;
    ctx.save();
    if (mirror) { ctx.translate(dx + dw, 0); ctx.scale(-1, 1); dx = 0; }
    ctx.drawImage(v, (vw - sw) / 2, (vh - sh) / 2, sw, sh, dx, 0, dw, CELL_H);
    ctx.restore();
  }

  function startRecording(filter) {
    rec.mr = null;
    const mime = pickMime();
    if (!$("record").checked || !mime || !HTMLCanvasElement.prototype.captureStream) return false;
    const live = state.mode === "live";
    const cv = document.createElement("canvas");
    cv.width = CELL_W * (live ? 2 : 1); cv.height = CELL_H;
    const ctx = cv.getContext("2d");
    const draw = () => {
      ctx.filter = REC_FILTERS[filter] || "none";
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, cv.width, cv.height);
      // host on the left, guest on the right, to match the strip
      const mineLeft = !live || state.role !== "guest";
      coverDraw(ctx, $("local"), mineLeft ? 0 : CELL_W, CELL_W, state.mirror !== false);
      if (live) coverDraw(ctx, $("remote"), mineLeft ? CELL_W : 0, CELL_W, false);
    };
    draw();
    rec.timer = setInterval(draw, live ? 66 : 40); // lighter recording during a live call
    const stream = cv.captureStream(live ? 15 : 25);
    rec.mime = mime; rec.chunks = [];
    try { rec.mr = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: live ? 1_800_000 : 3_000_000 }); }
    catch { clearInterval(rec.timer); return false; }
    rec.mr.ondataavailable = (e) => { if (e.data.size) rec.chunks.push(e.data); };
    rec.mr.start(500);
    $("rec").hidden = false;
    return true;
  }

  function stopRecording() {
    $("rec").hidden = true;
    if (!rec.mr) return Promise.resolve(null);
    return new Promise((res) => {
      rec.mr.onstop = () => {
        clearInterval(rec.timer);
        res(new Blob(rec.chunks, { type: rec.mime.split(";")[0] }));
      };
      try { rec.mr.stop(); } catch { clearInterval(rec.timer); res(null); }
    });
  }

  // ---------- shooting ----------
  $("shoot").addEventListener("click", () => {
    if (state.running) return;
    if (state.retake != null) { runRetake(state.retake); return; }
    state.cfg = readCfg();
    if (state.mode !== "live") { runSequence({ ...state.cfg }); return; }
    // live: both of you tap "I'm ready", then the host starts the round for both
    state.ready = !state.ready;
    try { state.conn.send({ t: "ready", v: state.ready }); } catch {}
    readyUi(); maybeStart();
  });

  function readyUi() {
    if (state.mode !== "live" || state.retake != null || state.running) return;
    const open = !!(state.conn && state.conn.open);
    $("shoot").textContent = state.ready ? "Not ready yet" : "I'm ready";
    $("booth-status").textContent = !open ? "Waiting for your friend…"
      : state.ready && state.theirReady ? "Both ready. Here we go…"
      : state.ready ? "You're ready. Waiting for your friend…"
      : state.theirReady ? "Your friend is ready. Tap I'm ready when you are."
      : "Connected. The photos start when you both tap I'm ready.";
  }

  function maybeStart() {
    if (state.role !== "host" || !state.ready || !state.theirReady || state.running) return;
    if (!(state.conn && state.conn.open)) return;
    state.cfg = readCfg();
    const run = { ...state.cfg };
    state.conn.send({ t: "start", run });
    runSequence(run);
  }

  // the light ring around the camera fills up while the countdown runs
  function ringStart(secs) {
    const v = $("videos");
    v.classList.remove("counting"); void v.offsetWidth;
    v.style.setProperty("--dur", (secs * 0.9) + "s");
    v.classList.add("counting");
  }
  const ringStop = () => $("videos").classList.remove("counting");

  // a small heart rises when your friend joins
  function heartPulse() {
    const box = $("videos");
    const h = document.createElement("span");
    h.className = "pulse-heart";
    h.innerHTML = '<svg viewBox="0 0 24 24" width="64" height="64" aria-hidden="true"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 2.7 4.5 6.4 4.5c2 0 3.7 1.1 4.6 2.7h2c.9-1.6 2.6-2.7 4.6-2.7 3.7 0 5.5 3.8 4 7.2C19.500 16.400 12 21 12 21z"/></svg>';
    box.appendChild(h);
    setTimeout(() => h.remove(), 1800);
  }

  // ---------- retake one photo ----------
  const timerSecs = () => (state.run && state.run.timer) || (state.cfg && state.cfg.timer) || 3;
  const mySide = () => (state.mode === "live" && state.role === "guest" ? "right" : "left");

  async function replaceShot(side, i, data) {
    const p = state.photos;
    if (!p || i >= p.shots) return;
    const im = await loadImg(data);
    if (side === "left") { p.srcLeft[i] = data; p.left[i] = im; }
    else if (p.right) { p.srcRight[i] = data; p.right[i] = im; }
  }

  function buildRetakeButtons() {
    const box = $("retake-switch"), n = state.photos ? state.photos.shots : 0;
    box.replaceChildren();
    for (let i = 0; i < n; i++) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "seg"; b.textContent = "Photo " + (i + 1);
      b.addEventListener("click", () => { state.retake = i; enterBooth(); });
      box.appendChild(b);
    }
  }

  async function runRetake(i) {
    state.running = true; $("shoot").disabled = true; $("retake-cancel").disabled = true;
    const filter = (state.run && state.run.filter) || state.cfg.filter;
    if (state.run && state.run.prompts) {
      const ids = poseIdsFor(state.mode === "live");
      showPrompt(state.run.ref ? { img: state.run.ref } : { id: ids[Math.floor(Math.random() * ids.length)], cat: !!(state.run.prompts[0] && state.run.prompts[0].cat) }, state.mode === "live");
    }
    ringStart(timerSecs());
    for (let n = timerSecs(); n >= 1; n--) { $("countdown").textContent = n; await sleep(900); }
    ringStop();
    $("countdown").textContent = "";
    showPrompt(null);
    const data = capture(filter);
    flash();
    state.mine[i] = data;
    await replaceShot(mySide(), i, data);
    if (state.mode === "live" && state.conn && state.conn.open) state.conn.send({ t: "retake", i, data });
    await sleep(700);
    state.running = false; state.retake = null; $("retake-cancel").disabled = false;
    $("save").textContent = "Save to gallery"; $("save").disabled = false; // the picture changed
    renderResult(); show("result"); playPrint();
  }
  $("retake-cancel").addEventListener("click", () => {
    if (state.running) return;
    state.retake = null; show("result");
  });

  function onMessage(m) {
    if (m.t === "ready") {
      state.theirReady = !!m.v;
      if (m.v && !state.running) heartPulse();
      readyUi(); maybeStart();
    } else if (m.t === "retake") {
      state.theirs[m.i] = m.data;
      replaceShot(mySide() === "left" ? "right" : "left", m.i, m.data).then(() => {
        if (state.editingId == null) { $("save").textContent = "Save to gallery"; $("save").disabled = false; }
        if (!$("result").hidden) renderResult();
      });
    } else if (m.t === "start" && !state.running) runSequence(m.run);
    else if (m.t === "shot") { state.theirs[m.i] = m.data; maybeFinish(); }
  }

  async function runSequence(run) {
    state.running = true; state.finished = false;
    state.ready = state.theirReady = false; // the ready check is done
    state.run = run; state.mine = []; state.theirs = []; state.video = null; state.recDone = false;
    startRecording(run.filter);
    $("shoot").disabled = true;
    applyPreviewFilter(run.filter);
    for (let i = 0; i < run.shots; i++) {
      $("booth-status").textContent = `Photo ${i + 1} of ${run.shots}`;
      showPrompt(run.ref ? { img: run.ref } : run.prompts && run.prompts[i], state.mode === "live");
      ringStart((run && run.timer) || 3);
      for (let n = ((run && run.timer) || 3); n >= 1; n--) { $("countdown").textContent = n; await sleep(900); }
      ringStop();
      $("countdown").textContent = "";
      showPrompt(null);
      const data = capture(run.filter);
      flash();
      state.mine[i] = data;
      if (state.mode === "live" && state.conn && state.conn.open) state.conn.send({ t: "shot", i, data });
      await sleep(900);
    }
    state.video = await stopRecording();
    state.recDone = true;
    $("booth-status").textContent = state.mode === "live" ? "Waiting for your friend's photos…" : "Developing…";
    maybeFinish();
  }

  function maybeFinish() {
    const run = state.run;
    if (!run || state.finished) return;
    const mineDone = state.mine.filter(Boolean).length === run.shots;
    const theirsDone = state.mode === "solo" || state.theirs.filter(Boolean).length === run.shots;
    if (mineDone && theirsDone && state.recDone) { state.finished = true; finish(); }
  }

  function flash() {
    const f = $("flash");
    f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "square"; o.frequency.value = 1400;
      g.gain.setValueAtTime(.15, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .08);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + .09);
    } catch {}
  }

  function capture(filter) {
    const v = $("local");
    const c = document.createElement("canvas");
    c.width = CELL_W; c.height = CELL_H;
    const ctx = c.getContext("2d");
    const vw = v.videoWidth || CELL_W, vh = v.videoHeight || CELL_H;
    const scale = Math.max(CELL_W / vw, CELL_H / vh);
    const sw = CELL_W / scale, sh = CELL_H / scale;
    ctx.save();
    if (state.mirror !== false) { ctx.translate(CELL_W, 0); ctx.scale(-1, 1); } // mirror like a selfie
    ctx.drawImage(v, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, CELL_W, CELL_H);
    ctx.restore();
    applyFilter(ctx, filter);
    return c.toDataURL("image/jpeg", 0.88);
  }

  function applyFilter(ctx, f) {
    if (f === "none") return;
    const img = ctx.getImageData(0, 0, CELL_W, CELL_H), d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      let r = d[i], g = d[i + 1], b = d[i + 2];
      if (f === "bw") {
        const y = 0.3 * r + 0.59 * g + 0.11 * b;
        const v = Math.max(0, Math.min(255, (y - 128) * 1.1 + 128));
        r = g = b = v;
      } else if (f === "warm") {
        r = r * 1.08 + 8; g = g * 1.02 + 3; b = b * 0.9;
      } else if (f === "vintage") {
        const nr = 0.393 * r + 0.769 * g + 0.189 * b;
        const ng = 0.349 * r + 0.686 * g + 0.168 * b;
        const nb = 0.272 * r + 0.534 * g + 0.131 * b;
        r = (nr + r) / 2 * 0.95 + 12; g = (ng + g) / 2 * 0.95 + 8; b = (nb + b) / 2 * 0.9 + 14;
      }
      d[i] = Math.min(255, r); d[i + 1] = Math.min(255, g); d[i + 2] = Math.min(255, b);
    }
    ctx.putImageData(img, 0, 0);
  }

  // ---------- strip ----------
  const loadImg = (src) => new Promise((res, rej) => {
    const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src;
  });

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function flower(ctx, x, y, r, petal, center) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = petal;
    for (let i = 0; i < 5; i++) {
      ctx.rotate(Math.PI * 2 / 5);
      ctx.beginPath(); ctx.ellipse(0, -r * 0.62, r * 0.38, r * 0.62, 0, 0, 7); ctx.fill();
    }
    ctx.fillStyle = center; ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, 7); ctx.fill();
    ctx.restore();
  }

  function sparkle(ctx, x, y, r, color) {
    ctx.fillStyle = color; ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4 - Math.PI / 2, rr = i % 2 ? r * 0.28 : r;
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill();
  }

  function snowflake(ctx, x, y, r, color) {
    ctx.save(); ctx.translate(x, y); ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0);
      ctx.moveTo(r * .55, -r * .25); ctx.lineTo(r, 0); ctx.lineTo(r * .55, r * .25);
      ctx.moveTo(-r * .55, -r * .25); ctx.lineTo(-r, 0); ctx.lineTo(-r * .55, r * .25);
      ctx.stroke();
    }
    ctx.restore();
  }

  function heartShape(ctx, x, y, s, color) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s / 32, s / 32); ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-1, -14, -34, -8, -30, 14); ctx.bezierCurveTo(-27, 30, -6, 40, 0, 52);
    ctx.bezierCurveTo(6, 40, 27, 30, 30, 14); ctx.bezierCurveTo(34, -8, 1, -14, 0, 10);
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  function seededRandom(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  // Draws a strip synchronously. imgs: {left: [Image|null], right: [Image|null]|null}
  // opts: { date, label, decor, layout: strip|grid|row|single, hero (for single), colors: {bg, border, ink} }
  function drawStrip(cv, key, imgs, shots, caption, opts = {}) {
    const showDate = opts.date !== false, showLabel = opts.label !== false, showDecor = opts.decor !== false;
    const layout = opts.layout || "strip";
    const D = { ...(DESIGNS[key] || DESIGNS.retro) };
    const dateStr = opts.dateText || new Date().toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
    const cc = opts.colors || {};
    if (cc.bg) D.bg = cc.bg;
    if (cc.border) { D.border = cc.border; if (!D.bw && !D.shadow) D.bw = 6; }
    if (cc.ink) D.ink = cc.ink;

    // a tile is one shot: your photo, or yours and your friend's side by side (stacked in the Row layout)
    const cols = imgs.right ? 2 : 1, IG = 14;
    const stack = layout === "row" && cols === 2;
    // two people in one tile: each photo is a centered crop, so the tile keeps the same shape as a solo one
    const cw = cols === 2 && !stack ? CELL_W / 2 : CELL_W;
    const tw = stack ? CELL_W : cols * cw;
    const th = stack ? 2 * CELL_H + IG : CELL_H;
    const idx = layout === "single"
      ? [Math.min(Math.max(opts.hero == null ? 0 : opts.hero, 0), shots - 1)]
      : Array.from({ length: shots }, (_, i) => i);
    const n = idx.length;
    const oddGrid = layout === "grid" && n % 2 === 1;
    const cardMode = oddGrid && !!(caption || showDate); // the spare grid cell carries the caption and date
    const slots = oddGrid ? n + 1 : n;
    const gridCols = layout === "grid" ? 2 : layout === "row" ? n : 1;
    const gridRows = Math.ceil(slots / gridCols);
    const pad = D.pad, gap = D.gap;
    const sx = layout === "row" ? 0 : (D.side || 0), sy = layout === "row" ? (D.side || 0) : 0;
    const textInFooter = !!(caption || showDate) && !cardMode;
    const artOn = !!((D.label && showLabel) || (D.footerArt && showDecor));
    const footer = textInFooter ? 170 : artOn ? 100 : pad;
    const gridW = gridCols * tw + (gridCols - 1) * gap, gridH = gridRows * th + (gridRows - 1) * gap;
    const x0 = pad + sx, y0 = pad + sy;
    const W = pad * 2 + sx * 2 + gridW, H = y0 + gridH + sy + footer;
    cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d");
    ctx.textBaseline = "alphabetic";

    // background
    if (Array.isArray(D.bg)) {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      D.bg.forEach((c, i) => g.addColorStop(i / (D.bg.length - 1), c));
      ctx.fillStyle = g;
    } else ctx.fillStyle = D.bg;
    ctx.fillRect(0, 0, W, H);

    // background art
    const art = showDecor ? D.bgArt : null;
    const rnd = seededRandom(7);
    if (art === "film") {
      ctx.fillStyle = "#f2f2f2";
      if (layout === "row") {
        for (let x = 20; x < W - 40; x += 44) { roundRect(ctx, x, 22, 28, 22, 5); ctx.fill(); roundRect(ctx, x, y0 + gridH + 16, 28, 22, 5); ctx.fill(); }
      } else {
        for (let y = 20; y < H - 40; y += 44) { roundRect(ctx, 14, y, 22, 28, 5); ctx.fill(); roundRect(ctx, W - 36, y, 22, 28, 5); ctx.fill(); }
      }
    } else if (art === "stars") {
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < 90; i++) { ctx.globalAlpha = 0.3 + rnd() * 0.6; ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, 1 + rnd() * 2.2, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
    } else if (art === "floral") {
      const fc = ["#d9627f", "#f2a65a", "#b48ad9", "#e98aa8"];
      for (let y = 40, k = 0; y < H - 20; y += 92, k++) {
        flower(ctx, 30, y + (k % 2) * 14, 17, fc[k % 4], "#fff3b0");
        flower(ctx, W - 30, y + ((k + 1) % 2) * 14, 17, fc[(k + 2) % 4], "#fff3b0");
      }
    } else if (art === "sparkles") {
      const r2 = seededRandom(11);
      for (let i = 0; i < 26; i++) sparkle(ctx, r2() * W, r2() * H, 8 + r2() * 14, i % 3 ? "#ffffff" : "#ff7be0");
    } else if (art === "halftone") {
      ctx.fillStyle = "rgba(232,48,42,.32)";
      for (let y = 0, row = 0; y < H; y += 22, row++) for (let x = 0; x < W; x += 22) {
        const d = Math.min(Math.hypot(x, H - y), Math.hypot(W - x, y)) / Math.hypot(W, H);
        const r = Math.max(0, 7.5 * (1 - d * 2.6));
        if (r > 0.7) { ctx.beginPath(); ctx.arc(x + (row % 2) * 11, y, r, 0, 7); ctx.fill(); }
      }
    } else if (art === "dots") {
      ctx.fillStyle = "rgba(255,255,255,.65)";
      for (let y = 20, row = 0; y < H; y += 64, row++) for (let x = 20 + (row % 2) * 32; x < W; x += 64) { ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill(); }
    } else if (art === "grid") {
      ctx.strokeStyle = "rgba(46,242,255,.12)"; ctx.lineWidth = 2;
      for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    } else if (art === "rules") {
      ctx.fillStyle = D.ink;
      ctx.fillRect(pad, 16, W - pad * 2, 5); ctx.fillRect(pad, 25, W - pad * 2, 2);
      const ry = (textInFooter || artOn) ? H - footer + 10 : H - 24; // sits above the caption, never through it
      ctx.fillRect(pad, ry, W - pad * 2, 4); ctx.fillRect(pad, ry + 8, W - pad * 2, 1.5);
    } else if (art === "sun") {
      ctx.fillStyle = "rgba(255,226,140,.35)"; ctx.beginPath(); ctx.arc(W / 2, H * 0.74, W * 0.46, 0, 7); ctx.fill();
      ctx.fillStyle = "rgba(255,226,140,.25)"; ctx.beginPath(); ctx.arc(W / 2, H * 0.74, W * 0.32, 0, 7); ctx.fill();
    } else if (art === "hearts") {
      const r3 = seededRandom(5);
      for (let i = 0; i < 30; i++) { ctx.globalAlpha = 0.25 + r3() * 0.4; heartShape(ctx, r3() * W, r3() * H, 14 + r3() * 26, i % 3 ? "#ffffff" : "#e63b6f"); }
      ctx.globalAlpha = 1;
    } else if (art === "waves") {
      ctx.strokeStyle = "rgba(255,255,255,.22)"; ctx.lineWidth = 6;
      for (let k = 0; k < 7; k++) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 8) { const y = H * (0.06 + 0.15 * k) + Math.sin(x / 38 + k) * 14; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
    } else if (art === "blobs") {
      const r4 = seededRandom(3), cols = ["255,200,221", "189,224,254", "205,180,219", "255,229,168", "199,249,204"];
      for (let i = 0; i < 9; i++) {
        const bx = r4() * W, by = r4() * H, br = 150 + r4() * 220, c = cols[i % cols.length];
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
        g.addColorStop(0, `rgba(${c},.75)`); g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
    } else if (art === "deco") {
      ctx.strokeStyle = D.border; ctx.fillStyle = D.border; ctx.lineWidth = 2;
      [pad * 0.3, W - pad * 0.3].forEach((lx) => { ctx.beginPath(); ctx.moveTo(lx, 14); ctx.lineTo(lx, H - 14); ctx.stroke(); });
      [[pad * 0.3, 14], [W - pad * 0.3, 14], [pad * 0.3, H - 14], [W - pad * 0.3, H - 14]].forEach(([dx, dy]) => {
        ctx.beginPath(); ctx.moveTo(dx, dy - 9); ctx.lineTo(dx + 9, dy); ctx.lineTo(dx, dy + 9); ctx.lineTo(dx - 9, dy); ctx.closePath(); ctx.fill();
      });
    } else if (art === "bpgrid") {
      for (let x = 0; x < W; x += 40) { ctx.strokeStyle = x % 200 ? "rgba(255,255,255,.09)" : "rgba(255,255,255,.22)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 40) { ctx.strokeStyle = y % 200 ? "rgba(255,255,255,.09)" : "rgba(255,255,255,.22)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    } else if (art === "checker") {
      ctx.fillStyle = "rgba(255,255,255,.06)";
      for (let y = 0, r = 0; y < H; y += 48, r++) for (let x = (r % 2) * 48; x < W; x += 96) ctx.fillRect(x, y, 48, 48);
    } else if (art === "petals") {
      const rp = seededRandom(23);
      for (let i = 0; i < 38; i++) {
        ctx.save(); ctx.translate(rp() * W, rp() * H); ctx.rotate(rp() * 6.28); ctx.globalAlpha = 0.18 + rp() * 0.3;
        ctx.fillStyle = i % 3 ? "#ff7a9a" : "#ffd0da"; const s = 10 + rp() * 16;
        ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.55, 0, 0, 7); ctx.fill(); ctx.restore();
      }
    } else if (art === "constellation") {
      const rc = seededRandom(31), pts = [];
      for (let i = 0; i < 70; i++) { const x = rc() * W, y = rc() * H; pts.push([x, y]); ctx.fillStyle = "#fff"; ctx.globalAlpha = 0.3 + rc() * 0.6; ctx.beginPath(); ctx.arc(x, y, 1 + rc() * 2, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 0.28; ctx.strokeStyle = "#ffd27a"; ctx.lineWidth = 1.5;
      for (let i = 0; i < 12; i++) { const a = pts[i * 2], b = pts[i * 2 + 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 260) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
      ctx.globalAlpha = 1;
    } else if (art === "moon") {
      const rm = seededRandom(41);
      ctx.fillStyle = "#fff"; for (let i = 0; i < 50; i++) { ctx.globalAlpha = 0.25 + rm() * 0.6; ctx.beginPath(); ctx.arc(rm() * W, rm() * H, 1 + rm() * 2, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 0.9; ctx.fillStyle = "#fff0b8"; ctx.beginPath(); ctx.arc(W - 70, 70, 34, 0, 7); ctx.fill();
      ctx.fillStyle = "#14204a"; ctx.beginPath(); ctx.arc(W - 56, 62, 30, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    } else if (art === "gingham") {
      ctx.fillStyle = "rgba(232,97,140,.16)";
      for (let x = 0; x < W; x += 56) ctx.fillRect(x, 0, 28, H);
      for (let y = 0; y < H; y += 56) ctx.fillRect(0, y, W, 28);
    } else if (art === "bubbles") {
      const rb = seededRandom(53);
      for (let i = 0; i < 26; i++) { ctx.globalAlpha = 0.18 + rb() * 0.3; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(rb() * W, rb() * H, 8 + rb() * 26, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
    } else if (art === "route") {
      ctx.strokeStyle = "rgba(39,64,94,.28)"; ctx.lineWidth = 3; ctx.setLineDash([4, 14]); ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(18, H - 40); ctx.bezierCurveTo(W * 0.1, H * 0.7, W * 0.9, H * 0.35, W - 18, 40); ctx.stroke(); ctx.setLineDash([]);
      heartShape(ctx, W - 18, 40, 16, "#e8618c");
      ctx.fillStyle = "#27405e"; ctx.beginPath(); ctx.arc(18, H - 40, 7, 0, 7); ctx.fill();
    } else if (art === "snow") {
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < 70; i++) { ctx.globalAlpha = 0.35 + rnd() * 0.55; ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, 2 + rnd() * 4.5, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
    }

    // photos
    const sets = imgs.right ? [imgs.left, imgs.right] : [imgs.left];
    for (let k = 0; k < slots; k++) {
      const col = k % gridCols, row = Math.floor(k / gridCols);
      const x = x0 + col * (tw + gap), y = y0 + row * (th + gap);

      if (k >= n) { // the spare cell in a grid with an odd number of photos
        if (cardMode) {
          ctx.save();
          ctx.fillStyle = D.ink; ctx.globalAlpha = 0.07; roundRect(ctx, x, y, tw, th, D.radius); ctx.fill(); ctx.globalAlpha = 1;
          ctx.textAlign = "center"; ctx.fillStyle = D.ink;
          const cx = x + tw / 2, cy = y + th / 2;
          if (caption) { ctx.font = D.upper ? `600 40px ${D.font}` : `italic 56px ${D.font}`; ctx.fillText(D.upper ? caption.toUpperCase() : caption, cx, showDate ? cy - 6 : cy + 18, tw - 60); }
          if (showDate) { ctx.font = `28px ${D.font}`; ctx.globalAlpha = 0.8; ctx.fillText(dateStr, cx, caption ? cy + 50 : cy + 10); }
          ctx.restore();
        }
        continue;
      }

      ctx.save();
      if (D.tilt) {
        const a = [-2.2, 1.6, -1.2, 2.0][k % 4] * Math.PI / 180;
        ctx.translate(x + tw / 2, y + th / 2); ctx.rotate(a); ctx.translate(-(x + tw / 2), -(y + th / 2));
      }
      // two people share ONE frame (no gap between them); the Row layout stacks two frames instead
      const merged = sets.length === 2 && !stack;
      const frames = merged
        ? [{ px: x, py: y, parts: [{ set: sets[0], dx: 0 }, { set: sets[1], dx: cw }] }]
        : sets.map((set, c) => ({ px: x, py: stack ? y + c * (CELL_H + IG) : y, parts: [{ set, dx: 0 }] }));
      const fw = merged ? CELL_W : cw;
      frames.forEach(({ px, py, parts }) => {
        if (D.shadow) {
          ctx.save(); ctx.shadowColor = "#0004"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
          ctx.fillStyle = D.border; ctx.fillRect(px - 14, py - 14, fw + 28, CELL_H + 28); ctx.restore();
        }
        if (D.hardShadow) { ctx.fillStyle = D.hardShadow; ctx.fillRect(px + 12, py + 12, fw, CELL_H); }
        ctx.save();
        roundRect(ctx, px, py, fw, CELL_H, D.radius); ctx.clip();
        parts.forEach(({ set, dx }) => {
          const im = set[idx[k]];
          if (im) {
            // crop to the cell's shape (centered), so nobody is squashed
            const iw = im.width, ih = im.height, s = Math.max(cw / iw, CELL_H / ih), sw = cw / s, sh = CELL_H / s;
            ctx.drawImage(im, (iw - sw) / 2, (ih - sh) / 2, sw, sh, px + dx, py, cw, CELL_H);
          } else { ctx.fillStyle = "#b9b9b9"; ctx.fillRect(px + dx, py, cw, CELL_H); }
        });
        if (D.scan) { ctx.fillStyle = "rgba(0,0,0,.18)"; for (let sy2 = 0; sy2 < CELL_H; sy2 += 4) ctx.fillRect(px, py + sy2, fw, 1.6); }
        ctx.restore();
        if (D.bw) {
          ctx.save(); ctx.lineWidth = D.bw; ctx.strokeStyle = D.border;
          if (D.glow) { ctx.shadowColor = D.border; ctx.shadowBlur = 26; }
          roundRect(ctx, px, py, fw, CELL_H, D.radius); ctx.stroke();
          if (D.double) { ctx.lineWidth = 2; roundRect(ctx, px + 14, py + 14, fw - 28, CELL_H - 28, 0); ctx.stroke(); }
          ctx.restore();
        }
      });
      if (art === "tape") {
        ctx.save(); ctx.translate(x + tw / 2, y - 8); ctx.rotate(-0.06);
        ctx.fillStyle = "rgba(255,238,170,.85)"; ctx.fillRect(-70, -18, 140, 36); ctx.restore();
      }
      ctx.restore();
    }

    // caption, date, label and footer art
    const cx = W / 2, fy = H - footer;
    ctx.textAlign = "center"; ctx.fillStyle = D.ink;
    if (textInFooter) {
      ctx.save();
      if (D.glow) { ctx.shadowColor = D.accent; ctx.shadowBlur = 18; }
      if (caption) {
        ctx.font = D.upper ? `600 36px ${D.font}` : `italic 52px ${D.font}`;
        ctx.fillText(D.upper ? caption.toUpperCase() : caption, cx, fy + 70, W - pad * 2);
      }
      ctx.restore();
      if (showDate) {
        ctx.font = `26px ${D.font}`; ctx.globalAlpha = 0.8;
        ctx.fillText(dateStr, cx, fy + 115);
        ctx.globalAlpha = 1;
      }
    }
    const ay = textInFooter ? H - 15 : H - 40;
    ctx.fillStyle = D.accent;
    if (D.label && showLabel) {
      ctx.save();
      if (D.glow) { ctx.shadowColor = D.accent; ctx.shadowBlur = 18; }
      ctx.font = `bold 22px ${D.font}`; ctx.fillText(D.label, cx, ay, W - pad * 2); ctx.restore();
    } else if (D.footerArt && showDecor) {
      const fa = D.footerArt;
      if (fa === "hearts") { ctx.font = "34px sans-serif"; ctx.fillText("♥  ♥  ♥", cx, ay); }
      else if (fa === "stars3") { ctx.font = "30px sans-serif"; ctx.fillText("✦  ✧  ✦", cx, ay); }
      else if (fa === "flowers") [-200, -100, 0, 100, 200].forEach((dx, i) =>
        flower(ctx, cx + dx, ay - 5, 20, ["#d9627f", "#f2a65a", "#b48ad9", "#e98aa8", "#d9627f"][i], "#fff3b0"));
      else if (fa === "sparkles3") [-150, 0, 150].forEach((dx, i) => sparkle(ctx, cx + dx, ay - 5, i === 1 ? 24 : 15, i === 1 ? "#ff2fb9" : "#ffffff"));
      else if (fa === "infinity") { ctx.font = "38px Georgia, serif"; ctx.fillText("♥  ∞  ♥", cx, ay); }
      else if (fa === "rings") {
        ctx.lineWidth = 5; ctx.strokeStyle = D.accent;
        ctx.beginPath(); ctx.arc(cx - 14, ay - 4, 18, 0, 7); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx + 14, ay - 4, 18, 0, 7); ctx.stroke();
      }
      else if (fa === "snowflakes") [-130, 0, 130].forEach((dx) => snowflake(ctx, cx + dx, ay - 8, 18, D.accent));
    }
  }

  async function finish() {
    const run = state.run, live = state.mode === "live";
    // host is on the left, guest on the right
    const leftSrc = live && state.role === "guest" ? state.theirs : state.mine;
    const rightSrc = live ? (state.role === "guest" ? state.mine : state.theirs) : null;
    state.photos = {
      shots: run.shots, caption: run.caption, date: run.date, label: run.label, decor: run.decor,
      dateText: new Date().toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }),
      srcLeft: leftSrc.slice(), srcRight: rightSrc ? rightSrc.slice() : null,
      left: await Promise.all(leftSrc.map(loadImg)),
      right: rightSrc ? await Promise.all(rightSrc.map(loadImg)) : null,
    };
    state.design = run.design;
    state.layout = run.layout || "strip"; state.hero = 0; state.colors = { ...(run.colors || {}) };
    state.editingId = null; state.editingCreated = null;
    state.gatePassed = false;
    state.retake = null;
    buildHeroButtons(); buildRetakeButtons(); syncExtras();
    renderResult();
    $("save").textContent = "Save to gallery"; $("save").disabled = false;
    if (state.videoUrl) URL.revokeObjectURL(state.videoUrl);
    state.videoUrl = null;
    $("video-box").hidden = !state.video;
    if (state.video) {
      state.videoUrl = URL.createObjectURL(state.video);
      $("session-video").src = state.videoUrl;
      const ext = state.video.type.includes("mp4") ? "mp4" : "webm";
      $("video-dl").href = state.videoUrl; $("video-dl").download = "closer-booth-session." + ext;
    }
    show("result");
    playPrint();
    state.running = false;
  }

  const designColors = (key) => {
    const D = DESIGNS[key];
    return { bg: Array.isArray(D.bg) ? D.bg[0] : D.bg, border: D.border, ink: D.ink };
  };

  function renderResult() {
    const cv = state.canvas || document.createElement("canvas");
    state.canvas = cv;
    const p = state.photos;
    drawStrip(cv, state.design, { left: p.left, right: p.right }, p.shots, p.caption,
      { date: p.date, label: p.label, decor: p.decor, dateText: p.dateText, layout: state.layout, hero: state.hero, colors: state.colors });
    $("strip-wrap").replaceChildren(cv);
    document.querySelectorAll("#design-switch button").forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.design === state.design));
    document.querySelectorAll("#layout-switch button").forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.layout === state.layout));
    $("retake-box").hidden = !(state.stream && state.cfg && state.editingId == null && state.photos);
    $("hero-switch").hidden = state.layout !== "single";
    document.querySelectorAll("#hero-switch button").forEach((b) =>
      b.setAttribute("aria-pressed", +b.dataset.hero === state.hero));
    const dc = designColors(state.design), cs = state.colors;
    $("c-bg").value = cs.bg || dc.bg; $("c-border").value = cs.border || dc.border; $("c-ink").value = cs.ink || dc.ink;
  }

  // the strip slides out of the little printer, one step at a time
  function playPrint() {
    const st = $("print-stage"), w = $("strip-wrap");
    st.classList.remove("printing");
    void w.offsetWidth; // restart the animation
    st.classList.add("printing");
    const done = () => {
      if (!st.classList.contains("printing")) return;
      st.classList.remove("printing"); w.removeEventListener("animationend", done);
      st.classList.add("settled"); setTimeout(() => st.classList.remove("settled"), 700);
    };
    w.addEventListener("animationend", done);
    setTimeout(done, 4600); // safety net
  }

  function buildHeroButtons() {
    const box = $("hero-switch"), n = state.photos ? state.photos.shots : 0;
    box.replaceChildren();
    for (let i = 0; i < n; i++) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "seg"; b.dataset.hero = i; b.textContent = "Photo " + (i + 1);
      b.addEventListener("click", () => { state.hero = i; renderResult(); });
      box.appendChild(b);
    }
  }

  LAYOUTS.forEach(([id, name]) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "seg"; b.dataset.layout = id; b.textContent = name;
    b.addEventListener("click", () => { state.layout = id; renderResult(); });
    $("layout-switch").appendChild(b);
  });
  [["c-bg", "bg"], ["c-border", "border"], ["c-ink", "ink"]].forEach(([id, k]) =>
    $(id).addEventListener("input", (e) => { state.colors[k] = e.target.value; renderResult(); }));
  $("c-reset").addEventListener("click", () => { state.colors = {}; renderResult(); });

  // design switcher (result screen)
  const SAMPLE_N = 3;
  const sampleImgs = { left: Array(SAMPLE_N).fill(null), right: null };
  const sw = $("design-switch");

  // Each design is drawn once at full size, shrunk to a small thumbnail, and the big canvas is released
  // straight away (keeping 30 full-size canvases alive would be heavy on phones).
  const THUMB_H = 184; // drawn at 2x for a crisp ~92px thumbnail
  const thumbCache = {};
  function thumbFor(key) {
    if (!thumbCache[key]) {
      const big = document.createElement("canvas");
      drawStrip(big, key, sampleImgs, SAMPLE_N, "");
      const small = document.createElement("canvas");
      small.height = THUMB_H; small.width = Math.round(big.width * THUMB_H / big.height);
      small.getContext("2d").drawImage(big, 0, 0, small.width, small.height);
      big.width = big.height = 0;
      thumbCache[key] = small;
    }
    const src = thumbCache[key], copy = document.createElement("canvas");
    copy.width = src.width; copy.height = src.height;
    copy.getContext("2d").drawImage(src, 0, 0);
    return copy;
  }

  Object.entries(DESIGNS).forEach(([key, D]) => {
    const btn = document.createElement("button");
    btn.className = "thumb-btn"; btn.dataset.design = key; btn.type = "button";
    btn.title = D.name; btn.setAttribute("aria-label", D.name + " design");
    btn.appendChild(thumbFor(key));
    btn.addEventListener("click", () => { state.design = key; state.colors = {}; renderResult(); });
    sw.appendChild(btn);
  });

  // ---------- before shooting: only photos, timer and filter ----------
  $("shoot-options").addEventListener("change", () => {
    if (!$("booth").hidden && state.cfg && !state.running) { state.cfg = readCfg(); applyPreviewFilter(); }
  });

  // ---------- after shooting: caption and extras, applied to the strip straight away ----------
  [["r-date", "date"], ["r-decor", "decor"], ["r-label", "label"]].forEach(([id, k]) =>
    $(id).addEventListener("change", (e) => { if (state.photos) { state.photos[k] = e.target.checked; renderResult(); } }));
  $("r-caption").addEventListener("input", (e) => { if (state.photos) { state.photos.caption = e.target.value.trim(); renderResult(); } });
  function syncExtras() {
    const p = state.photos; if (!p) return;
    $("r-caption").value = p.caption || "";
    $("r-date").checked = p.date !== false; $("r-decor").checked = !!p.decor; $("r-label").checked = p.label !== false;
  }

  // ---------- saved gallery (IndexedDB, this device only) ----------
  const DB = { name: "photobooth", store: "strips" };
  const openDb = () => new Promise((res, rej) => {
    if (!window.indexedDB) return rej(new Error("Saving is not supported in this browser."));
    const r = indexedDB.open(DB.name, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(DB.store, { keyPath: "id", autoIncrement: true });
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  const tx = async (mode, fn) => {
    const db = await openDb();
    return new Promise((res, rej) => {
      const t = db.transaction(DB.store, mode), req = fn(t.objectStore(DB.store));
      t.oncomplete = () => { db.close(); res(req.result); };
      t.onerror = t.onabort = () => { db.close(); rej(t.error); };
    });
  };
  const dbAdd = (rec) => tx("readwrite", (s) => s.add(rec));
  const dbPut = (rec) => tx("readwrite", (s) => s.put(rec));
  const dbAll = () => tx("readonly", (s) => s.getAll());
  const dbDel = (id) => tx("readwrite", (s) => s.delete(id));

  const urls = [];
  let openId = null;
  const savedRecs = {};

  async function refreshCount() {
    try { const n = (await dbAll()).length; $("gallery-count").textContent = n ? `(${n})` : ""; } catch {}
  }

  async function showGallery() {
    urls.splice(0).forEach(URL.revokeObjectURL);
    const grid = $("gallery-grid");
    grid.replaceChildren();
    let items = [];
    try { items = (await dbAll()).sort((a, b) => b.created - a.created); } catch (e) { $("gallery-empty").textContent = e.message; }
    $("gallery-empty").hidden = items.length > 0;
    items.forEach((it) => {
      savedRecs[it.id] = it;
      const url = URL.createObjectURL(it.blob); urls.push(url);
      const b = document.createElement("button");
      b.title = new Date(it.created).toLocaleString();
      b.innerHTML = "<img alt='Saved photo strip'>";
      b.firstChild.src = url;
      b.addEventListener("click", () => {
        openId = it.id;
        $("lightbox-edit").hidden = !it.meta; // strips saved before this feature have no settings to edit
        $("lightbox-img").src = url; $("lightbox-dl").href = url;
        $("lightbox").hidden = false; $("lightbox-close").focus();
      });
      grid.appendChild(b);
    });
    show("gallery");
  }

  // ---------- "Pogi ba si Christian?" gate before saving ----------
  let pendingAction = null;
  const closeGate = () => { $("gate").hidden = true; pendingAction = null; };
  const passGate = () => { state.gatePassed = true; const a = pendingAction; closeGate(); if (a) a(); };
  function gated(action) {
    if (state.gatePassed) { action(); return; }
    pendingAction = action;
    $("gate-ask").hidden = false; $("gate-pay").hidden = true;
    $("gate").hidden = false; $("gate-yes").focus();
  }
  $("gate-yes").addEventListener("click", passGate);
  $("gate-no").addEventListener("click", () => {
    $("gate-ask").hidden = true; $("gate-pay").hidden = false; $("gate-anyway").focus();
  });
  $("gate-anyway").addEventListener("click", passGate);
  $("gate-cancel").addEventListener("click", closeGate);
  $("gate").addEventListener("click", (e) => { if (e.target === $("gate")) closeGate(); });

  const doSave = () => {
    const btn = $("save");
    state.canvas.toBlob(async (blob) => {
      try {
        const p = state.photos;
        const rec = {
          blob, created: state.editingCreated || Date.now(),
          meta: {
            design: state.design, layout: state.layout, hero: state.hero, colors: { ...state.colors },
            caption: p.caption, date: p.date, label: p.label, decor: p.decor, dateText: p.dateText,
            shots: p.shots, left: p.srcLeft, right: p.srcRight,
          },
        };
        if (state.editingId != null) { rec.id = state.editingId; await dbPut(rec); } else await dbAdd(rec);
        btn.textContent = "Saved ✓"; btn.disabled = true;
        refreshCount();
      } catch (e) { btn.textContent = "Could not save"; }
    }, "image/png");
  };
  $("save").addEventListener("click", () => gated(doSave));

  $("open-gallery").addEventListener("click", showGallery);
  $("to-gallery").addEventListener("click", showGallery);
  $("gallery-back").addEventListener("click", () => { show("setup"); refreshCount(); });
  $("lightbox-close").addEventListener("click", () => { $("lightbox").hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { $("lightbox").hidden = true; closeGate(); } });
  // reopen a saved strip with all its settings, so the design, layout and colors can still be changed
  $("lightbox-edit").addEventListener("click", async () => {
    const rec = savedRecs[openId];
    if (!rec || !rec.meta) return;
    const m = rec.meta;
    state.photos = {
      shots: m.shots, caption: m.caption, date: m.date, label: m.label, decor: m.decor, dateText: m.dateText,
      srcLeft: m.left, srcRight: m.right,
      left: await Promise.all(m.left.map(loadImg)),
      right: m.right ? await Promise.all(m.right.map(loadImg)) : null,
    };
    state.design = m.design; state.layout = m.layout || "strip"; state.hero = m.hero || 0; state.colors = { ...(m.colors || {}) };
    state.editingId = rec.id; state.editingCreated = rec.created; state.gatePassed = true; state.video = null;
    $("lightbox").hidden = true;
    buildHeroButtons(); syncExtras(); renderResult();
    $("save").textContent = "Save changes"; $("save").disabled = false;
    $("video-box").hidden = true;
    show("result");
  });

  $("lightbox-del").addEventListener("click", async () => {
    if (!confirm("Delete this strip?")) return;
    await dbDel(openId);
    $("lightbox").hidden = true;
    showGallery(); refreshCount();
  });
  refreshCount();

  const doDownload = () => {
    state.canvas.toBlob((b) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = "closer-booth-strip.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }, "image/png");
  };
  $("download").addEventListener("click", () => gated(doDownload));

  // share sheet (phones): send the strip straight to a chat app
  const canShareFiles = !!(navigator.canShare && navigator.share && (() => {
    try { return navigator.canShare({ files: [new File([""], "a.png", { type: "image/png" })] }); } catch { return false; }
  })());
  $("share-strip").hidden = !canShareFiles;
  const doShare = () => {
    state.canvas.toBlob(async (b) => {
      try { await navigator.share({ files: [new File([b], "closer-booth-strip.png", { type: "image/png" })], title: "Closer Booth" }); }
      catch (e) { if (e && e.name !== "AbortError") $("booth-status").textContent = "Could not open the share sheet. Use Download instead."; }
    }, "image/png");
  };
  $("share-strip").addEventListener("click", () => gated(doShare));

  $("again").addEventListener("click", () => {
    state.running = false; state.retake = null;
    if (state.editingId != null || !state.cfg || !state.stream) { state.editingId = null; state.editingCreated = null; show("setup"); return; }
    if (state.mode === "live" && !(state.conn && state.conn.open)) {
      show("connect"); connStatus("Your friend left. Create or join a room to continue.");
    } else {
      enterBooth();
    }
  });

  $("leave").addEventListener("click", () => leaveBooth());
  function leaveBooth() {
    stopRecording(); state.running = false;
    closePeer();
    if (state.stream) { state.stream.getTracks().forEach((t) => t.stop()); state.stream = null; }
    $("local").srcObject = null; $("remote").srcObject = null;
    $("room-info").hidden = true;
    show("setup");
  }
})();
