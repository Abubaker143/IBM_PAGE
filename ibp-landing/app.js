/* =========================================================
   IBP — International Business Powertalks
   Multi-Clip Scroll-Driven Cinematic Video Engine
   - Seamlessly chains vid_1 -> vid_2 -> vid_3 -> vid_4 in order
   - Preloads all clips into Blob URLs with unified progress bar
   - Smooth cross-fade across clip boundaries (forward & backward)
   - Segment-based scroll -> virtual timeline mapping with HOLDs
   - Smooth playhead lerp + seek guard + Auto Tour (deltaTime-based)
   - Horizontal film shift keyframes & synced SVG wave frame
   ========================================================= */

(function () {
  "use strict";

  const C = window.CONFIG;
  if (!C) return;

  // Helpers
  const $ = (sel) => document.querySelector(sel);
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const waUrl = (msg) =>
    `https://wa.me/${C.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;

  // Elements
  const loader = $("#loader");
  const loaderBar = $("#loader-bar");
  const loaderPct = $("#loader-pct");
  const loaderStatus = $("#loader-status");
  const scrollTrack = $("#scroll-track");
  const scrollProgress = $("#scroll-progress");
  const filmStack = $("#film-stack");
  const filmWrapper = $("#film-wrapper");
  const waveSvg = $("#wave-frame-svg");
  const waveRect = $("#wave-rect");
  const autoplayBtn = $("#autoplay-btn");
  const autoplayIcon = $("#autoplay-icon");
  const autoplayLabel = $("#autoplay-label");
  const scrollHint = $("#scroll-hint");
  const navLinksEl = $("#nav-links");
  const chapterDotsEl = $("#chapter-dots");
  const toastEl = $("#toast");

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2600);
  }

  // ---------------------------------------------------------
  // 1. HYDRATE CONTENT FROM CONFIG.JS
  // ---------------------------------------------------------
  function hydrateContent() {
    $("#brand-short").textContent = C.brand.shortName;
    $("#home-invite-pill").textContent = C.brand.inviteLabel;
    $("#home-launch-badge").textContent = C.brand.launchBadge;
    $("#home-tagline-1").textContent = C.brand.taglineLine1;
    $("#home-tagline-2").textContent = C.brand.taglineLine2;

    const defaultWa = waUrl(C.contact.defaultMessage);
    $("#nav-cta").href = defaultWa;
    $("#home-wa-btn").href = defaultWa;
    $("#contact-wa-primary").href = defaultWa;
    $("#outro-wa-btn").href = defaultWa;
    $("#modal-wa-btn").href = defaultWa;
    $("#wa-fab").href = defaultWa;
    $("#contact-wa-number").textContent = C.contact.whatsappDisplay;
    $("#contact-deadline").textContent = C.brand.deadlineText;
    $("#outro-motto").textContent = C.brand.motto;

    // Host
    $("#host-eyebrow").textContent = C.host.eyebrow;
    $("#host-name").textContent = C.host.name;
    $("#host-role").textContent = C.host.role;
    $("#host-intro").textContent = C.host.intro;

    $("#host-ventures").innerHTML = C.host.ventures
      .map(
        (v) => `
        <div class="venture-item">
          <span class="venture-name">${v.name}</span>
          <span class="venture-tag">${v.tag}</span>
        </div>`
      )
      .join("");

    $("#host-stats").innerHTML = C.host.stats
      .map(
        (s) => `
        <div class="stat-box">
          <div class="stat-val">${s.value}<small>${s.unit}</small></div>
          <div class="stat-lbl">${s.label}</div>
        </div>`
      )
      .join("");

    // 30-20-10 Interview Model
    $("#model-eyebrow").textContent = C.model.eyebrow;
    $("#model-title").textContent = C.model.title;
    $("#model-title-accent").textContent = C.model.titleAccent;
    $("#model-subtitle").textContent = C.model.subtitle;

    $("#ratio-bar").innerHTML = C.model.parts
      .map((p, i) => `<div class="ratio-seg s${i}" style="width:${p.ratio}%"></div>`)
      .join("");

    $("#model-cards").innerHTML = C.model.parts
      .map(
        (p, i) => `
        <article class="model-card idx-${i}" style="transition-delay:${i * 110}ms">
          <div class="model-min-badge">
            <span class="model-min-num">${p.minutes}</span>
            <span class="model-min-unit">${p.unit}</span>
          </div>
          <div>
            <h3>${p.heading}</h3>
            <p class="model-detail">${p.detail}</p>
            <p class="desc">${p.desc}</p>
          </div>
        </article>`
      )
      .join("");

    // Tiers
    $("#tiers-eyebrow").textContent = C.tiers.eyebrow;
    $("#tiers-title").textContent = C.tiers.title;
    $("#tiers-title-accent").textContent = C.tiers.titleAccent;
    $("#tiers-subtitle").textContent = C.tiers.subtitle;

    $("#tiers-grid").innerHTML = C.tiers.items
      .map((t, i) => {
        const link = waUrl(C.contact[t.messageKey]);
        return `
        <article class="tier-card ${t.featured ? "featured" : ""}" style="transition-delay:${i * 120}ms">
          ${t.highlightTag ? `<span class="tier-ribbon">${t.highlightTag}</span>` : ""}
          <span class="tier-badge">${t.badge}</span>
          <div class="tier-price-row">
            <span class="tier-price">${t.price}</span>
            ${t.altPrice ? `<span class="tier-alt">${t.altPrice}</span>` : ""}
          </div>
          <p class="tier-subprice">${t.subprice}</p>
          <ul class="tier-features">
            ${t.features.map((f) => `<li>${f}</li>`).join("")}
          </ul>
          <a href="${link}" target="_blank" rel="noopener noreferrer" class="tier-cta">
            ${t.cta} →
          </a>
        </article>`;
      })
      .join("");

    $("#platform-strip").innerHTML =
      `<span class="label">5 Platforms</span>` +
      C.tiers.platforms.map((p) => `<span class="platform-pill">${p}</span>`).join("");

    // Top Navigation & Chapter Dots
    navLinksEl.innerHTML = C.nav
      .map(
        (n) =>
          `<button type="button" class="nav-btn" data-nav="${n.target}">${n.label}</button>`
      )
      .join("");

    chapterDotsEl.innerHTML = C.nav
      .map(
        (n) =>
          `<button type="button" class="chapter-dot" data-nav="${n.target}" title="${n.label}" aria-label="Jump to ${n.label}"></button>`
      )
      .join("");
  }

  // ---------------------------------------------------------
  // 2. BUILD SCROLL SEGMENTS MAP
  // ---------------------------------------------------------
  let totalHeightPx = 0;
  let maxScrollPx = 1;
  const computedSegs = [];

  function computeLayout() {
    const vh = window.innerHeight;
    let cursor = 0;
    computedSegs.length = 0;

    for (const seg of C.segments) {
      const px = seg.h * vh;
      computedSegs.push({
        id: seg.id,
        t0: seg.t[0],
        t1: seg.t[1],
        y0: cursor,
        y1: cursor + px
      });
      cursor += px;
    }

    totalHeightPx = cursor;
    scrollTrack.style.height = `${Math.ceil(totalHeightPx)}px`;
    maxScrollPx = Math.max(1, totalHeightPx - vh);
  }

  function scrollToFilmTime(y) {
    if (y <= 0) return C.segments[0].t[0];
    for (const s of computedSegs) {
      if (y >= s.y0 && y <= s.y1) {
        const p = s.y1 === s.y0 ? 0 : (y - s.y0) / (s.y1 - s.y0);
        return lerp(s.t0, s.t1, clamp(p, 0, 1));
      }
    }
    return C.segments[C.segments.length - 1].t[1];
  }

  function getShiftForTime(t) {
    const kfs = C.shiftKeyframes;
    if (t <= kfs[0].t) return kfs[0];
    for (let i = 0; i < kfs.length - 1; i++) {
      const a = kfs[i];
      const b = kfs[i + 1];
      if (t >= a.t && t <= b.t) {
        const u = smoothstep(a.t, b.t, t);
        return {
          x: lerp(a.x, b.x, u),
          scale: lerp(a.scale, b.scale, u)
        };
      }
    }
    return kfs[kfs.length - 1];
  }

  function jumpToSection(id) {
    const s = computedSegs.find((seg) => seg.id === id);
    if (!s) return;
    stopAutoTour();
    const targetY =
      id === "home"
        ? 0
        : clamp(s.y0 + (s.y1 - s.y0) * 0.45, 0, maxScrollPx);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }

  // ---------------------------------------------------------
  // 3. MULTI-CLIP VIDEO STACK & UNIFIED PRELOADER
  // ---------------------------------------------------------
  const clipConfigs = (C.media && C.media.clips) || [];
  const crossfadeSec = (C.media && C.media.crossfadeSec) || 0.35;
  const totalVirtualDuration = clipConfigs.reduce((acc, c) => Math.max(acc, c.start + c.duration), 0);
  const clipNodes = [];
  let loaderHidden = false;

  function setProgress(pct, statusText) {
    const p = clamp(Math.round(pct), 0, 100);
    loaderBar.style.width = `${p}%`;
    loaderPct.textContent = `${p}%`;
    loaderBar.parentElement.setAttribute("aria-valuenow", String(p));
    if (statusText) loaderStatus.textContent = statusText;
  }

  function hideLoader() {
    if (loaderHidden) return;
    loaderHidden = true;
    setProgress(100, "Ready");
    setTimeout(() => loader.classList.add("is-done"), 220);
  }

  function buildClipElements() {
    filmStack.innerHTML = "";
    clipNodes.length = 0;

    clipConfigs.forEach((cfg, idx) => {
      const v = document.createElement("video");
      v.className = "film-clip" + (cfg.cropBars ? " crop-bars" : "");
      v.muted = true;
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      v.setAttribute("webkit-playsinline", "");
      v.setAttribute("disablepictureinpicture", "");
      v.preload = "auto";
      v.dataset.clipId = cfg.id;
      v.style.zIndex = String(idx + 1);
      v.style.opacity = idx === 0 ? "1" : "0";
      if (idx === 0 && C.media.posterFrame) {
        v.poster = C.media.posterFrame;
      }
      filmStack.appendChild(v);

      clipNodes.push({
        cfg,
        el: v,
        ready: false,
        end: cfg.start + cfg.duration
      });
    });
  }

  async function fetchBlobWithProgress(url, onBytes) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const total = Number(res.headers.get("content-length")) || 2000000;
    if (res.body && res.body.getReader) {
      const reader = res.body.getReader();
      const chunks = [];
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.byteLength;
        onBytes(received, total);
      }
      return URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
    }
    const blob = await res.blob();
    onBytes(blob.size, blob.size);
    return URL.createObjectURL(blob);
  }

  async function loadAllClips() {
    buildClipElements();

    const safetyTimer = setTimeout(hideLoader, 15000);
    const clipProgress = clipNodes.map(() => 0);

    const updateTotalProgress = () => {
      const sum = clipProgress.reduce((a, b) => a + b, 0);
      const pct = (sum / Math.max(1, clipNodes.length)) * 96;
      const doneCount = clipNodes.filter((n) => n.ready).length;
      setProgress(pct, `Loading studio clips (${doneCount}/${clipNodes.length})…`);
    };

    await Promise.all(
      clipNodes.map(async (node, idx) => {
        const markReady = () => {
          if (node.ready) return;
          node.ready = true;
          clipProgress[idx] = 1;
          updateTotalProgress();
          // Prime clip 0 at start frame immediately
          if (idx === 0) {
            try { node.el.currentTime = 0.01; } catch (_) {}
          }
          if (clipNodes.every((n) => n.ready)) {
            clearTimeout(safetyTimer);
            hideLoader();
          }
        };

        node.el.addEventListener("loadeddata", markReady, { once: true });
        node.el.addEventListener("canplay", markReady, { once: true });

        try {
          const blobUrl = await fetchBlobWithProgress(node.cfg.src, (rec, tot) => {
            clipProgress[idx] = clamp(rec / Math.max(1, tot), 0, 0.96);
            updateTotalProgress();
          });
          node.el.src = blobUrl;
        } catch (_) {
          node.el.src = node.cfg.src;
        }
        node.el.load();
      })
    );
  }

  // iOS first-touch unlock for all clips so currentTime seeking works smoothly
  let iosUnlocked = false;
  function unlockIOS() {
    if (iosUnlocked) return;
    iosUnlocked = true;
    clipNodes.forEach((n) => {
      const p = n.el.play();
      if (p && typeof p.then === "function") {
        p.then(() => n.el.pause()).catch(() => {});
      }
    });
  }
  window.addEventListener("touchstart", unlockIOS, { passive: true, once: true });

  // Sync every video element in the stack for virtual timeline position t
  function renderClipsAt(t) {
    const halfFade = crossfadeSec * 0.5;

    for (let i = 0; i < clipNodes.length; i++) {
      const node = clipNodes[i];
      const { cfg, el, end } = node;
      const isFirst = i === 0;
      const isLast = i === clipNodes.length - 1;

      const fadeIn = isFirst ? 1 : smoothstep(cfg.start - halfFade, cfg.start + halfFade, t);
      const fadeOut = isLast ? 1 : 1 - smoothstep(end - halfFade, end + halfFade, t);
      const opacity = clamp(fadeIn * fadeOut, 0, 1);

      el.style.opacity = opacity > 0.004 ? opacity.toFixed(3) : "0";

      // Only seek active clip or adjacent clip within preload cushion
      const near = t >= cfg.start - 0.8 && t <= end + 0.8;
      if (near && node.ready && !el.seeking && el.readyState >= 2) {
        const dur = el.duration || cfg.duration;
        const localTarget = clamp(t - cfg.start, 0, Math.max(0, dur - 0.04));
        if (Math.abs(localTarget - el.currentTime) > 0.025) {
          el.currentTime = localTarget;
        }
      }
    }
  }

  // ---------------------------------------------------------
  // 4. SVG WAVE FRAME INITIALIZATION
  // ---------------------------------------------------------
  let wavePerimeter = 1520;
  function initWaveFrame() {
    if (!waveRect || typeof waveRect.getTotalLength !== "function") return;
    try {
      wavePerimeter = waveRect.getTotalLength();
      waveRect.style.strokeDasharray = `${wavePerimeter}`;
      waveRect.style.strokeDashoffset = `${wavePerimeter}`;
    } catch (_) {}
  }

  // ---------------------------------------------------------
  // 5. PANEL VISIBILITY & STAGGERED ANIMATIONS
  // ---------------------------------------------------------
  const panels = {
    home: $("#panel-home"),
    host: $("#panel-host"),
    model: $("#panel-model"),
    tiers: $("#panel-tiers"),
    contact: $("#panel-contact"),
    outro: $("#panel-outro")
  };

  function calcOpacity(t, w) {
    if (!w) return 0;
    const fadeIn = w.inEnd <= w.inStart ? 1 : smoothstep(w.inStart, w.inEnd, t);
    const fadeOut = w.outEnd <= w.outStart ? 1 : 1 - smoothstep(w.outStart, w.outEnd, t);
    return fadeIn * fadeOut;
  }

  function updatePanels(t) {
    let bestId = "home";
    let bestOp = -1;

    for (const [id, el] of Object.entries(panels)) {
      const op = calcOpacity(t, C.windows[id]);
      el.style.opacity = op.toFixed(3);
      const lift = (1 - op) * 20;
      el.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0)`;
      const visible = op > 0.04;
      el.classList.toggle("is-visible", visible);
      if (op > bestOp) {
        bestOp = op;
        bestId = id;
      }
    }

    // Staggered card entrance on 30-20-10
    const modelOp = calcOpacity(t, C.windows.model);
    document.querySelectorAll(".model-card").forEach((card) => {
      card.classList.toggle("is-in", modelOp > 0.25);
    });

    // Tier cards entrance
    const tiersOp = calcOpacity(t, C.windows.tiers);
    document.querySelectorAll(".tier-card").forEach((card) => {
      card.classList.toggle("is-in", tiersOp > 0.25);
    });

    // Draw golden SVG rounded frame as Sowbarniga waves in vid_4
    const wf = C.waveFrameWindow || { inStart: 19.15, inEnd: 19.72, outStart: 20.15, outEnd: 20.75 };
    if (waveSvg && waveRect) {
      const frameProg =
        smoothstep(wf.inStart, wf.inEnd, t) * (1 - smoothstep(wf.outStart, wf.outEnd, t));
      waveSvg.style.opacity = frameProg > 0.01 ? Math.min(1, frameProg * 1.4).toFixed(3) : "0";
      waveRect.style.strokeDashoffset = `${(wavePerimeter * (1 - frameProg)).toFixed(1)}`;
    }

    // Hide scroll hint once scrolled past intro
    if (scrollHint) {
      scrollHint.style.opacity = (1 - smoothstep(0.25, 1.5, t)).toFixed(2);
    }

    // Update active nav + chapter dot
    const activeTarget = bestId === "outro" ? "contact" : bestId;
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("nav-btn") || btn.classList.contains("chapter-dot")) {
        btn.classList.toggle("is-active", btn.dataset.nav === activeTarget);
      }
    });
  }

  // ---------------------------------------------------------
  // 6. AUTO TOUR MODE (Frame-rate independent)
  // ---------------------------------------------------------
  let autoTour = false;
  let lastFrameTime = performance.now();

  function startAutoTour() {
    autoTour = true;
    lastFrameTime = performance.now();
    autoplayBtn.setAttribute("aria-pressed", "true");
    autoplayIcon.textContent = "⏸";
    autoplayLabel.textContent = "Pause Tour";
    showToast("Auto Tour started — scroll anytime to take control");
  }

  function stopAutoTour() {
    if (!autoTour) return;
    autoTour = false;
    autoplayBtn.setAttribute("aria-pressed", "false");
    autoplayIcon.textContent = "▶";
    autoplayLabel.textContent = "Auto Tour";
  }

  autoplayBtn.addEventListener("click", () => {
    if (autoTour) {
      stopAutoTour();
    } else {
      if (window.scrollY > maxScrollPx - 80) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      startAutoTour();
    }
  });

  window.addEventListener("wheel", stopAutoTour, { passive: true });
  window.addEventListener("touchmove", stopAutoTour, { passive: true });

  // ---------------------------------------------------------
  // 7. MAIN ANIMATION LOOP (SMOOTH LERP + CROSS-FADE STACK)
  // ---------------------------------------------------------
  let targetTime = 0;
  let currentTime = 0;
  let lastScrollY = window.scrollY;
  let shiftX = C.shiftKeyframes[0].x;
  let shiftScale = C.shiftKeyframes[0].scale;

  function tick(now) {
    const tNow = now || performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (tNow - lastFrameTime) / 1000));
    lastFrameTime = tNow;

    if (autoTour) {
      const durationSec = Math.max(4, Number(C.autoTourDurationSec) || 22);
      const speedPxPerSec = maxScrollPx / durationSec;
      const nextY = window.scrollY + speedPxPerSec * dt;
      if (nextY >= maxScrollPx) {
        window.scrollTo(0, maxScrollPx);
        stopAutoTour();
      } else {
        window.scrollTo(0, nextY);
      }
    }

    lastScrollY = window.scrollY;
    const progress = clamp(lastScrollY / maxScrollPx, 0, 1);
    scrollProgress.style.width = `${(progress * 100).toFixed(2)}%`;

    targetTime = clamp(scrollToFilmTime(lastScrollY), 0, totalVirtualDuration);
    currentTime = lerp(currentTime, targetTime, autoTour ? 0.22 : 0.14);

    renderClipsAt(currentTime);

    // Smooth horizontal film shift on desktop
    if (window.innerWidth > 760) {
      const sh = getShiftForTime(currentTime);
      shiftX = lerp(shiftX, sh.x, 0.12);
      shiftScale = lerp(shiftScale, sh.scale, 0.12);
      filmWrapper.style.transform = `translate3d(${shiftX.toFixed(2)}vw, 0, 0) scale(${shiftScale.toFixed(3)})`;
    } else {
      filmWrapper.style.transform = "";
    }

    updatePanels(currentTime);
    requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------
  // 8. INTERACTIONS (NAV, COPY WHATSAPP, POSTER MODAL)
  // ---------------------------------------------------------
  document.addEventListener("click", (e) => {
    const navTrigger = e.target.closest("[data-nav]");
    if (navTrigger) {
      e.preventDefault();
      jumpToSection(navTrigger.dataset.nav);
    }
  });

  $("#copy-wa-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(C.contact.whatsappDisplay);
      showToast(`Copied WhatsApp: ${C.contact.whatsappDisplay}`);
    } catch (_) {
      showToast(`WhatsApp: ${C.contact.whatsappDisplay}`);
    }
  });

  const posterModal = $("#poster-modal");
  const openPoster = () => { posterModal.hidden = false; };
  const closePoster = () => { posterModal.hidden = true; };

  $("#open-poster-btn").addEventListener("click", openPoster);
  $("#close-poster-btn").addEventListener("click", closePoster);
  $("#poster-backdrop").addEventListener("click", closePoster);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !posterModal.hidden) closePoster();
  });

  window.addEventListener("resize", computeLayout);

  // ---------------------------------------------------------
  // 9. BOOT
  // ---------------------------------------------------------
  hydrateContent();
  computeLayout();
  initWaveFrame();
  updatePanels(0);
  loadAllClips();
  requestAnimationFrame(tick);
})();
