(() => {
  "use strict";
  const C = window.CARD_CONFIG;
  const $ = (id) => document.getElementById(id);

  /* ---------------- Fill in text from config ---------------- */
  $("herName").textContent = C.name;
  $("footName").textContent = C.name;
  $("envelopeText").textContent = C.envelopeText;
  $("signature").textContent = C.from;
  document.title = `Happy Birthday, ${C.name}! 🎂`;
  document.body.classList.add("locked");

  /* ================= Background: twinkling stars + floating hearts ================= */
  const sky = $("sky");
  const sctx = sky.getContext("2d");
  let W, H, stars = [], hearts = [];
  const DPR = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    for (const c of [sky, $("confetti")]) {
      c.width = W * DPR; c.height = H * DPR;
      c.getContext("2d").setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    stars = Array.from({ length: Math.round((W * H) / 6000) }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.4 + 0.3, p: Math.random() * Math.PI * 2, s: 0.01 + Math.random() * 0.03,
    }));
  }
  window.addEventListener("resize", resize);
  resize();

  const heartColors = ["#ff6fa5", "#ff9ec4", "#b993ff", "#ffd36e"];
  function spawnHeart() {
    hearts.push({
      x: Math.random() * W, y: H + 20, size: 8 + Math.random() * 14,
      vy: 0.4 + Math.random() * 0.8, sway: Math.random() * 2 * Math.PI,
      color: heartColors[(Math.random() * heartColors.length) | 0], a: 0.35 + Math.random() * 0.4,
    });
  }
  function drawHeart(ctx, x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y, x - s / 2, y, x - s / 2, y + s * 0.3);
    ctx.bezierCurveTo(x - s / 2, y + s * 0.6, x, y + s * 0.8, x, y + s);
    ctx.bezierCurveTo(x, y + s * 0.8, x + s / 2, y + s * 0.6, x + s / 2, y + s * 0.3);
    ctx.bezierCurveTo(x + s / 2, y, x, y, x, y + s * 0.3);
    ctx.fill();
  }
  function skyLoop() {
    sctx.clearRect(0, 0, W, H);
    for (const st of stars) {
      st.p += st.s;
      sctx.globalAlpha = 0.35 + Math.sin(st.p) * 0.35;
      sctx.fillStyle = "#fff";
      sctx.beginPath(); sctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); sctx.fill();
    }
    if (Math.random() < 0.04 && hearts.length < 40) spawnHeart();
    hearts = hearts.filter((h) => h.y > -40);
    for (const h of hearts) {
      h.y -= h.vy; h.sway += 0.02;
      sctx.globalAlpha = h.a; sctx.fillStyle = h.color;
      drawHeart(sctx, h.x + Math.sin(h.sway) * 18, h.y, h.size);
    }
    sctx.globalAlpha = 1;
    requestAnimationFrame(skyLoop);
  }
  skyLoop();

  /* ================= Confetti ================= */
  const cctx = $("confetti").getContext("2d");
  let pieces = [], confettiRunning = false;
  const confColors = ["#ff6fa5", "#ffd36e", "#b993ff", "#7ee0d2", "#ffffff", "#ff9e7a"];
  function burst(count = 180, originY = 0.35) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2, speed = 4 + Math.random() * 9;
      pieces.push({
        x: W / 2, y: H * originY,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 5,
        w: 6 + Math.random() * 6, h: 8 + Math.random() * 8,
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
        color: confColors[(Math.random() * confColors.length) | 0], life: 0,
      });
    }
    if (!confettiRunning) { confettiRunning = true; confettiLoop(); }
  }
  function confettiLoop() {
    cctx.clearRect(0, 0, W, H);
    pieces = pieces.filter((p) => p.y < H + 40 && p.life < 400);
    for (const p of pieces) {
      p.life++; p.vy += 0.18; p.vx *= 0.99; p.vy *= 0.99;
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      cctx.save(); cctx.translate(p.x, p.y); cctx.rotate(p.rot);
      cctx.fillStyle = p.color;
      cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 2)));
      cctx.restore();
    }
    if (pieces.length) requestAnimationFrame(confettiLoop);
    else { confettiRunning = false; cctx.clearRect(0, 0, W, H); }
  }

  /* ================= Music ================= */
  const audio = $("song");
  const musicBtn = $("musicBtn");
  let useSynth = false, synth = null, playing = false;

  if (!C.youtubeId) audio.src = C.song;
  audio.addEventListener("error", () => { useSynth = true; if (playing) { audio.pause(); startSynth(); } });

  // Soft music-box "Happy Birthday" (public-domain melody) as a fallback.
  function makeSynth() {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ac = new AC();
    const master = ac.createGain(); master.gain.value = 0.22; master.connect(ac.destination);
    const N = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
    const tune = [
      ["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
      ["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
      ["G4", .75], ["G4", .25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 2],
      ["F5", .75], ["F5", .25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 3],
    ];
    const beat = 0.5;
    let timer = null;
    function note(freq, t, dur) {
      for (const [mult, vol] of [[1, 1], [2, 0.25], [3, 0.08]]) {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine"; o.frequency.value = freq * mult;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, t + Math.max(dur, 0.6) * 1.6);
        o.connect(g).connect(master);
        o.start(t); o.stop(t + Math.max(dur, 0.6) * 1.7);
      }
    }
    function playOnce() {
      let t = ac.currentTime + 0.1;
      for (const [n, b] of tune) { note(N[n], t, b * beat); t += b * beat; }
      timer = setTimeout(playOnce, (t - ac.currentTime + 1.5) * 1000);
    }
    return {
      start() { ac.resume(); playOnce(); },
      stop() { clearTimeout(timer); ac.suspend(); },
    };
  }
  function startSynth() { synth = synth || makeSynth(); synth.start(); }

  // ---- YouTube player (hidden, audio only) ----
  let yt = null, ytReady = false, ytFailed = !C.youtubeId;
  if (C.youtubeId) {
    const holder = document.createElement("div");
    holder.id = "ytHolder";
    holder.style.cssText = "position:fixed;width:1px;height:1px;left:-10px;bottom:0;opacity:0;pointer-events:none;";
    document.body.appendChild(holder);
    window.onYouTubeIframeAPIReady = () => {
      yt = new YT.Player("ytHolder", {
        width: 1, height: 1, videoId: C.youtubeId,
        playerVars: {
          autoplay: 0, controls: 0, loop: 1, playlist: C.youtubeId,
          start: C.youtubeStartSeconds || 0, playsinline: 1,
        },
        events: {
          onReady: () => { ytReady = true; yt.setVolume(100); if (playing) yt.playVideo(); },
          onError: () => { ytFailed = true; if (playing) startSynth(); },
        },
      });
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.onerror = () => { ytFailed = true; if (playing) startSynth(); };
    document.head.appendChild(tag);
    // If YouTube can't load at all (offline, blocked), fall back after a while.
    setTimeout(() => { if (!ytReady && !ytFailed) { ytFailed = true; if (playing) startSynth(); } }, 8000);
  }

  function playMusic() {
    playing = true; musicBtn.classList.add("playing");
    if (C.youtubeId && !ytFailed) { if (ytReady) yt.playVideo(); return; }
    if (C.youtubeId) useSynth = true;
    if (useSynth) return startSynth();
    audio.volume = 0;
    audio.play().then(() => {
      // gentle fade-in
      const fade = setInterval(() => {
        audio.volume = Math.min(1, audio.volume + 0.05);
        if (audio.volume >= 1) clearInterval(fade);
      }, 120);
    }).catch(() => { useSynth = true; startSynth(); });
  }
  function pauseMusic() {
    playing = false; musicBtn.classList.remove("playing");
    if (C.youtubeId && !ytFailed) { if (ytReady) yt.pauseVideo(); return; }
    if (useSynth) synth && synth.stop(); else audio.pause();
  }
  musicBtn.addEventListener("click", () => (playing ? pauseMusic() : playMusic()));

  /* ================= Envelope → open card ================= */
  const envelope = $("envelope");
  let opened = false;
  function openCard() {
    if (opened) return;
    opened = true;
    envelope.classList.add("open");
    playMusic();
    setTimeout(() => {
      $("intro").classList.add("gone");
      $("card").classList.remove("hidden");
      document.body.classList.remove("locked");
      burst(220);
      setTimeout(() => burst(120, 0.5), 700);
      observeReveals();
      startCarousel();
    }, 1500);
  }
  envelope.addEventListener("click", openCard);
  envelope.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && openCard());

  /* ================= 3D photo carousel ================= */
  const track = $("track"), dotsEl = $("dots"), caption = $("caption");
  const slides = C.photos.map((p, i) => {
    const fig = document.createElement("figure");
    fig.className = "slide";
    fig.style.setProperty("--bg", `url("${new URL(p.src, location.href).href}")`);
    const img = new Image();
    img.src = p.src; img.alt = p.caption || `Photo ${i + 1}`; img.loading = "eager";
    fig.appendChild(img);
    fig.addEventListener("click", () => go(i));
    track.appendChild(fig);
    const dot = document.createElement("button");
    dot.className = "dot"; dot.setAttribute("aria-label", `Go to photo ${i + 1}`);
    dot.addEventListener("click", () => go(i));
    dotsEl.appendChild(dot);
    return fig;
  });
  const n = slides.length;
  let current = 0, autoTimer = null;

  function layout() {
    const spread = Math.min(window.innerWidth * 0.24, 260);
    slides.forEach((s, i) => {
      let off = i - current;
      if (off > n / 2) off -= n;
      if (off < -n / 2) off += n;
      const visible = Math.abs(off) <= 2;
      off = Math.max(-3, Math.min(3, off)); // park hidden photos just off-stage
      const abs = Math.abs(off);
      s.style.transform =
        `translate(-50%, -50%) translateX(${off * spread}px) translateZ(${-abs * 180}px) rotateY(${-off * 28}deg)`;
      s.style.opacity = visible ? String(1 - abs * 0.28) : "0";
      s.style.filter = abs ? `brightness(${1 - abs * 0.25}) blur(${abs * 0.6}px)` : "none";
      s.style.zIndex = String(10 - abs);
      s.style.pointerEvents = visible ? "auto" : "none";
      s.classList.toggle("active", off === 0);
    });
    [...dotsEl.children].forEach((d, i) => d.classList.toggle("active", i === current));
    caption.style.opacity = 0;
    setTimeout(() => { caption.textContent = C.photos[current].caption || ""; caption.style.opacity = 1; }, 250);
  }
  function go(i) { current = (i + n) % n; layout(); restartAuto(); }
  function restartAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => { current = (current + 1) % n; layout(); }, (C.slideSeconds || 3.5) * 1000);
  }
  function startCarousel() { layout(); restartAuto(); }
  $("prev").addEventListener("click", () => go(current - 1));
  $("next").addEventListener("click", () => go(current + 1));
  window.addEventListener("resize", layout);
  document.addEventListener("keydown", (e) => {
    if (!opened) return;
    if (e.key === "ArrowLeft") go(current - 1);
    if (e.key === "ArrowRight") go(current + 1);
  });
  // swipe
  let sx = null;
  const car = $("carousel");
  car.addEventListener("pointerdown", (e) => { sx = e.clientX; });
  car.addEventListener("pointerup", (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
  });
  layout();

  /* ================= Typewriter letter ================= */
  // Typing starts only once the letter has scrolled up to the middle of the
  // screen (i.e. she has moved on from the photos), and pauses whenever the
  // letter is scrolled out of view, so she always gets to watch it being written.
  const letterEl = $("letter");
  const letterCard = document.querySelector(".letter");
  let typed = false, letterInView = false, wake = null;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const whileHidden = () => letterInView ? Promise.resolve() : new Promise((r) => { wake = r; });

  async function typeLetter() {
    if (typed) return; typed = true;
    const cursor = document.createElement("span"); cursor.className = "cursor";
    await sleep(500);
    for (const para of C.message) {
      const p = document.createElement("p");
      letterEl.appendChild(p);
      const text = document.createTextNode("");
      p.append(text, cursor);
      for (const ch of para) {
        await whileHidden();
        text.data += ch;
        await sleep(ch === "," || ch === "." || ch === "!" ? 170 : 32);
      }
      await sleep(400);
    }
    cursor.remove();
    $("signature").classList.add("show");
  }

  /* ================= Scroll reveals ================= */
  function observeReveals() {
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    }, { threshold: 0.25 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    // Start typing when the top of the letter reaches the upper 55% of the screen.
    const startIo = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) { startIo.disconnect(); letterInView = true; typeLetter(); }
    }, { rootMargin: "0px 0px -45% 0px" });
    startIo.observe(letterCard);

    // Pause / resume while the letter is out of / back in view.
    new IntersectionObserver((entries) => {
      letterInView = entries[0].isIntersecting;
      if (letterInView && wake) { wake(); wake = null; }
    }, { threshold: 0.15 }).observe(letterCard);
  }

  /* ================= Cake ================= */
  const cake = $("cake");
  function blow() {
    if (cake.classList.contains("out")) {
      cake.classList.remove("out"); $("wish").classList.add("hidden"); $("cakeHint").classList.remove("hidden");
      return;
    }
    cake.classList.add("out");
    $("cakeHint").classList.add("hidden");
    $("wish").classList.remove("hidden");
    burst(260, 0.6);
    setTimeout(() => burst(160, 0.3), 500);
  }
  cake.addEventListener("click", blow);
  cake.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && blow());
})();
