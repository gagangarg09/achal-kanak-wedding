(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STORAGE_KEY = "achal_kanak_rsvp_v1";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* -----------------------------------------------------------------------
     1. Populate text & links from config.js
     ----------------------------------------------------------------------- */
  document.title = cfg.title || `${cfg.groomFirst} & ${cfg.brideFirst} — Wedding Invitation`;

  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (key && typeof cfg[key] === "string") {
      el.textContent = cfg[key];
    }
  });

  const mapLink = document.getElementById("mapLink");
  const qrLink = document.getElementById("qrLink");
  if (cfg.mapUrl) {
    if (mapLink) mapLink.href = cfg.mapUrl;
    if (qrLink) qrLink.href = cfg.mapUrl;
  }

  const phoneLink = document.getElementById("conciergePhoneLink");
  if (phoneLink && cfg.contactPhone) {
    phoneLink.href = `tel:${cfg.contactPhone.replace(/[^\d+]/g, "")}`;
  }

  const emailLink = document.getElementById("conciergeEmailLink");
  if (emailLink && cfg.contactEmail) {
    emailLink.href = `mailto:${cfg.contactEmail}`;
  }

  const extraPhonesEl = document.getElementById("extraPhones");
  if (extraPhonesEl && Array.isArray(cfg.additionalPhones) && cfg.additionalPhones.length) {
    const links = cfg.additionalPhones
      .map((num) => `<a href="tel:+91${escapeHtml(num.replace(/\D/g, ""))}">${escapeHtml(num)}</a>`)
      .join(" · ");
    extraPhonesEl.innerHTML = `Family contacts: ${links}`;
  }

  /* -----------------------------------------------------------------------
     2. Render Events (Haldi/Baan-Chaak, Mehendi-Bhaat, Wedding, Mahila Sangeet)
     ----------------------------------------------------------------------- */
  function renderEvents() {
    const dayHost = document.getElementById("dayEvents");
    const nightHost = document.getElementById("nightEvents");
    const rsvpChecksHost = document.getElementById("rsvpEventChecks");
    if (!dayHost || !nightHost) return;

    const counters = { day: 0, night: 0 };

    cfg.events.forEach((ev) => {
      const idx = counters[ev.chapter] ?? 0;
      counters[ev.chapter] = idx + 1;
      const reversed = idx % 2 === 1 ? " is-reversed" : "";
      const btnClass = ev.chapter === "night" ? "btn-ghost-light" : "btn-ghost-dark";

      const noteHtml = ev.note ? `<p class="event-note">${escapeHtml(ev.note)}</p>` : "";
      const hindiHtml = ev.hindiTitle ? `<p class="event-hindi devanagari">${escapeHtml(ev.hindiTitle)}</p>` : "";

      const article = document.createElement("article");
      article.className = `event-spread${reversed}`;
      article.setAttribute("data-reveal", "");
      article.innerHTML = `
        <div class="event-art" data-event="${escapeHtml(ev.id)}">
          <img src="${escapeHtml(ev.image)}" alt="${escapeHtml(ev.imageAlt)}" loading="lazy" />
        </div>
        <div class="event-details">
          <p class="event-tag">${escapeHtml(ev.tag)}</p>
          <h3 class="event-title">${escapeHtml(ev.title)}</h3>
          ${hindiHtml}
          <div class="event-meta-list">
            <div class="event-meta-row"><strong>Date</strong><span>${escapeHtml(ev.date)}</span></div>
            <div class="event-meta-row"><strong>Time</strong><span>${escapeHtml(ev.time)}</span></div>
            <div class="event-meta-row"><strong>Venue</strong><span>${escapeHtml(ev.venue)} — ${escapeHtml(ev.venueDetail)}</span></div>
          </div>
          <p class="event-desc">${escapeHtml(ev.description)}</p>
          ${noteHtml}
          <button type="button" class="${btnClass}" data-ics-event="${escapeHtml(ev.id)}">
            Add to Calendar
          </button>
        </div>
      `;

      if (ev.chapter === "night") {
        nightHost.appendChild(article);
      } else {
        dayHost.appendChild(article);
      }

      if (rsvpChecksHost) {
        const lbl = document.createElement("label");
        lbl.className = "check-chip";
        lbl.innerHTML = `<input type="checkbox" name="events" value="${escapeHtml(ev.rsvpValue || ev.title)}" checked /><span>${escapeHtml(ev.rsvpLabel || ev.title)}</span>`;
        rsvpChecksHost.appendChild(lbl);
      }
    });

    document.querySelectorAll("[data-ics-event]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-ics-event");
        const ev = cfg.events.find((x) => x.id === id);
        if (!ev) return;
        downloadICS({
          title: `${cfg.groomFirst} & ${cfg.brideFirst} — ${ev.title}`,
          startISO: ev.startISO,
          endISO: ev.endISO,
          location: `${ev.venue}, ${ev.venueDetail}`,
          description: `${ev.description} ${ev.note || ""} ${cfg.hashtag}`.trim(),
          filename: `${ev.id}-achal-kanak.ics`,
        });
      });
    });
  }

  function renderLogistics() {
    const host = document.getElementById("logisticsGrid");
    if (!host || !Array.isArray(cfg.logistics)) return;
    host.innerHTML = cfg.logistics
      .map(
        (item) => `
        <div class="info-card" data-reveal>
          <p class="info-label">${escapeHtml(item.label)}</p>
          <h3 class="info-title">${escapeHtml(item.title)}</h3>
          <p class="info-detail">${escapeHtml(item.detail)}</p>
        </div>`
      )
      .join("");
  }

  function renderFamily() {
    const famHost = document.getElementById("familyGrid");
    if (famHost && Array.isArray(cfg.familyGroups)) {
      famHost.innerHTML = cfg.familyGroups
        .map(
          (group) => `
          <div class="family-plaque" data-reveal>
            <p class="family-plaque-hindi devanagari">${escapeHtml(group.hindi)}</p>
            <h3 class="family-plaque-title">${escapeHtml(group.heading)}</h3>
            <p class="family-names">${group.names.map(escapeHtml).join(" · ")}</p>
          </div>`
        )
        .join("");
    }

    const balHost = document.getElementById("balGrid");
    if (balHost && Array.isArray(cfg.balManuhar)) {
      balHost.innerHTML = cfg.balManuhar
        .map(
          (b) => `
          <div class="bal-card">
            <p class="bal-couplet devanagari">${escapeHtml(b.couplet)}</p>
            <p class="bal-kids devanagari">— ${escapeHtml(b.kids)} —</p>
          </div>`
        )
        .join("");
    }
  }

  renderEvents();
  renderLogistics();
  renderFamily();

  /* -----------------------------------------------------------------------
     3. Stars & Floating Sky Lanterns (lantern.png)
     ----------------------------------------------------------------------- */
  function createStars(containerId, count) {
    const host = document.getElementById(containerId);
    if (!host) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "star";
      s.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      s.style.top = `${(Math.random() * 68).toFixed(2)}%`;
      const size = (1.2 + Math.random() * 2.1).toFixed(1);
      s.style.width = `${size}px`;
      s.style.height = `${size}px`;
      s.style.setProperty("--twinkle-dur", `${(3 + Math.random() * 4.5).toFixed(2)}s`);
      s.style.setProperty("--twinkle-delay", `${(Math.random() * 4).toFixed(2)}s`);
      frag.appendChild(s);
    }
    host.appendChild(frag);
  }

  function createLanterns(containerId, specs) {
    const host = document.getElementById(containerId);
    if (!host) return;
    const frag = document.createDocumentFragment();
    specs.forEach((l) => {
      const img = document.createElement("img");
      img.src = "./lantern.png";
      img.alt = "";
      img.className = "lantern-float";
      img.loading = "eager";
      img.style.left = `${l.left}%`;
      img.style.setProperty("--l-size", `${l.size}px`);
      img.style.setProperty("--l-opacity", String(l.opacity));
      img.style.setProperty("--l-dur", `${l.dur}s`);
      img.style.setProperty("--l-delay", `${l.delay}s`);
      img.style.setProperty("--l-sway-dur", `${l.sway}s`);
      frag.appendChild(img);
    });
    host.appendChild(frag);
  }

  createStars("heroStars", 52);
  createLanterns("heroLanterns", [
    { left: 8, size: 86, opacity: 0.9, dur: 24, delay: -4, sway: 6.2 },
    { left: 19, size: 58, opacity: 0.72, dur: 29, delay: -14, sway: 5.4 },
    { left: 32, size: 68, opacity: 0.78, dur: 26, delay: -9, sway: 7.0 },
    { left: 66, size: 64, opacity: 0.75, dur: 28, delay: -18, sway: 6.5 },
    { left: 79, size: 96, opacity: 0.92, dur: 23, delay: -2, sway: 5.8 },
    { left: 89, size: 54, opacity: 0.68, dur: 31, delay: -11, sway: 6.8 },
  ]);

  createLanterns("countdownLanterns", [
    { left: 9, size: 78, opacity: 0.85, dur: 25, delay: -5, sway: 6.4 },
    { left: 23, size: 52, opacity: 0.62, dur: 31, delay: -19, sway: 5.8 },
    { left: 75, size: 56, opacity: 0.68, dur: 29, delay: -12, sway: 6.1 },
    { left: 88, size: 84, opacity: 0.86, dur: 24, delay: -7, sway: 6.9 },
  ]);

  /* -----------------------------------------------------------------------
     4. Ambient Audio Toggle (Muted by Default)
     ----------------------------------------------------------------------- */
  const nav = document.querySelector(".floating-nav");
  const musicToggle = document.getElementById("musicToggle");
  const autoScrollToggle = document.getElementById("autoScrollToggle");

  let audioEl = null;
  let audioCtx = null;
  let droneGain = null;
  let chimeTimer = null;
  let musicOn = false;

  function startAmbientMusic() {
    if (cfg.audioUrl) {
      if (!audioEl) {
        audioEl = new Audio(cfg.audioUrl);
        audioEl.loop = true;
        audioEl.volume = 0.45;
      }
      audioEl.play().catch(() => {});
      return;
    }

    const AudioContextCls = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCls) return;
    if (!audioCtx) {
      audioCtx = new AudioContextCls();
      droneGain = audioCtx.createGain();
      droneGain.gain.value = 0.0001;
      droneGain.connect(audioCtx.destination);

      [146.83, 220.0, 293.66].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const g = audioCtx.createGain();
        osc.type = idx === 1 ? "triangle" : "sine";
        osc.frequency.value = freq;
        filter.type = "lowpass";
        filter.frequency.value = 520;
        g.gain.value = idx === 0 ? 0.08 : 0.035;
        osc.connect(filter);
        filter.connect(g);
        g.connect(droneGain);
        osc.start();
      });
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    droneGain.gain.cancelScheduledValues(audioCtx.currentTime);
    droneGain.gain.linearRampToValueAtTime(0.45, audioCtx.currentTime + 1.8);

    const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];
    if (!chimeTimer) {
      chimeTimer = window.setInterval(() => {
        if (!musicOn || !audioCtx) return;
        const freq = scale[Math.floor(Math.random() * scale.length)];
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 2.9);
      }, 2400);
    }
  }

  function stopAmbientMusic() {
    if (audioEl) audioEl.pause();
    if (audioCtx && droneGain) {
      droneGain.gain.cancelScheduledValues(audioCtx.currentTime);
      droneGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.6);
    }
    if (chimeTimer) {
      window.clearInterval(chimeTimer);
      chimeTimer = null;
    }
  }

  function setMusicState(nextOn) {
    musicOn = nextOn;
    if (musicToggle) {
      musicToggle.setAttribute("aria-pressed", String(musicOn));
      musicToggle.title = musicOn ? "Mute ambient music" : "Play ambient music";
    }
    if (musicOn) startAmbientMusic();
    else stopAmbientMusic();
  }

  musicToggle?.addEventListener("click", () => setMusicState(!musicOn));

  /* -----------------------------------------------------------------------
     5. Silky Smooth Scroll Engine, Auto-Scroller, Progress Bar & Parallax
     ----------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

  document.querySelectorAll("#hero [data-reveal]").forEach((el) => {
    window.setTimeout(() => el.classList.add("is-visible"), 140);
  });

  const heroDome = document.getElementById("heroDome");
  const palaceImg = document.getElementById("palaceImg");
  const carImg = document.getElementById("carImg");
  const scrollProgress = document.getElementById("scrollProgress");

  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const maxScrollY = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  // State for damped wheel momentum + smooth parallax
  let wheelTargetY = window.scrollY || 0;
  let wheelCurrentY = wheelTargetY;
  let wheelAnimating = false;
  let isProgrammaticScroll = false;

  // Damped parallax state
  let pDomeY = 0;
  let pPalaceY = 0;
  let pCarProgress = 0;

  // Ease out cubic/quart for royal anchor gliding
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  let anchorRafId = null;
  function smoothScrollTo(targetOrSelector, duration = 1050) {
    const targetEl =
      typeof targetOrSelector === "string"
        ? document.querySelector(targetOrSelector)
        : targetOrSelector;
    if (!targetEl) return;

    const navOffset = targetEl.id === "hero" ? 0 : 66;
    const rawDest = targetEl.getBoundingClientRect().top + (window.scrollY || 0) - navOffset;
    const destY = Math.min(Math.max(0, rawDest), maxScrollY());

    if (prefersReducedMotion) {
      window.scrollTo(0, destY);
      return;
    }

    if (anchorRafId) {
      window.cancelAnimationFrame(anchorRafId);
      anchorRafId = null;
    }
    wheelAnimating = false;
    isProgrammaticScroll = true;

    const startY = window.scrollY || 0;
    const dist = destY - startY;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const nextY = startY + dist * easeInOutCubic(t);
      window.scrollTo({ top: nextY, behavior: "instant" });
      wheelTargetY = nextY;
      wheelCurrentY = nextY;
      updateScrollVisuals(nextY);
      if (t < 1) {
        anchorRafId = window.requestAnimationFrame(step);
      } else {
        anchorRafId = null;
        isProgrammaticScroll = false;
      }
    }
    anchorRafId = window.requestAnimationFrame(step);
  }

  function updateScrollVisuals(y) {
    if (nav) nav.classList.toggle("is-scrolled", y > 40);

    if (scrollProgress) {
      const max = maxScrollY();
      const ratio = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (prefersReducedMotion) return;

    const vh = window.innerHeight;
    if (heroDome && y < vh * 1.25) {
      const targetShift = Math.min(y * 0.14, 92);
      pDomeY += (targetShift - pDomeY) * 0.18;
      const scale = 1 + Math.min(y * 0.00018, 0.08);
      heroDome.style.transform = `translate3d(0, ${pDomeY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    }

    if (palaceImg) {
      const rect = palaceImg.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < vh) {
        const progress = (vh - rect.top) / (vh + rect.height);
        const targetTy = (progress - 0.5) * -32;
        pPalaceY += (targetTy - pPalaceY) * 0.16;
        const sc = 1.04 + progress * 0.055;
        palaceImg.style.transform = `translate3d(0, ${pPalaceY.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
      }
    }

    if (carImg) {
      const rect = carImg.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < vh) {
        const targetP = Math.min(Math.max((vh - rect.top) / (vh * 0.9), 0), 1);
        pCarProgress += (targetP - pCarProgress) * 0.16;
        const sc = 0.93 + pCarProgress * 0.09;
        const ty = (1 - pCarProgress) * 20;
        carImg.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
      }
    }
  }

  // Smooth inertia wheel scrolling on desktop mice (leaves mobile touch & textareas native)
  function canScrollElement(el, deltaY) {
    let node = el;
    while (node && node !== document.body && node !== document.documentElement) {
      if (node.tagName === "TEXTAREA" || node.tagName === "SELECT") return true;
      const style = window.getComputedStyle(node);
      const oy = style.overflowY;
      if ((oy === "auto" || oy === "scroll") && node.scrollHeight > node.clientHeight) {
        if ((deltaY < 0 && node.scrollTop > 0) || (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight)) {
          return true;
        }
      }
      node = node.parentElement;
    }
    return false;
  }

  function runWheelInertia() {
    const diff = wheelTargetY - wheelCurrentY;
    if (Math.abs(diff) < 0.45) {
      wheelCurrentY = wheelTargetY;
      window.scrollTo({ top: wheelCurrentY, behavior: "instant" });
      updateScrollVisuals(wheelCurrentY);
      wheelAnimating = false;
      return;
    }
    wheelCurrentY += diff * 0.1;
    window.scrollTo({ top: wheelCurrentY, behavior: "instant" });
    updateScrollVisuals(wheelCurrentY);
    window.requestAnimationFrame(runWheelInertia);
  }

  // Medium-speed cinematic auto-scroller (pauses automatically on user interaction)
  const AUTO_SCROLL_PX_PER_SEC = 56;
  let autoScrollActive = false;
  let autoScrollRafId = null;
  let autoScrollLastTime = 0;
  let autoScrollY = 0;

  function updateAutoScrollBtn() {
    if (!autoScrollToggle) return;
    autoScrollToggle.setAttribute("aria-pressed", String(autoScrollActive));
    autoScrollToggle.title = autoScrollActive ? "Pause auto-scroll" : "Resume auto-scroll";
  }

  function stopAutoScroll() {
    if (!autoScrollActive && !autoScrollRafId) return;
    autoScrollActive = false;
    if (autoScrollRafId) {
      window.cancelAnimationFrame(autoScrollRafId);
      autoScrollRafId = null;
    }
    updateAutoScrollBtn();
  }

  function runAutoScroll(now) {
    if (!autoScrollActive) return;
    const dt = Math.min((now - autoScrollLastTime) / 1000, 0.1);
    autoScrollLastTime = now;

    const max = maxScrollY();
    if (autoScrollY >= max - 1) {
      stopAutoScroll();
      return;
    }

    autoScrollY = Math.min(autoScrollY + AUTO_SCROLL_PX_PER_SEC * dt, max);
    window.scrollTo({ top: autoScrollY, behavior: "instant" });
    wheelTargetY = autoScrollY;
    wheelCurrentY = autoScrollY;
    updateScrollVisuals(autoScrollY);
    autoScrollRafId = window.requestAnimationFrame(runAutoScroll);
  }

  function startAutoScroll() {
    if (prefersReducedMotion || autoScrollActive) return;
    if (anchorRafId) {
      window.cancelAnimationFrame(anchorRafId);
      anchorRafId = null;
      isProgrammaticScroll = false;
    }
    wheelAnimating = false;
    autoScrollY = window.scrollY || 0;
    if (autoScrollY >= maxScrollY() - 2) {
      autoScrollY = 0;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    autoScrollActive = true;
    autoScrollLastTime = performance.now();
    updateAutoScrollBtn();
    autoScrollRafId = window.requestAnimationFrame(runAutoScroll);
  }

  autoScrollToggle?.addEventListener("click", () => {
    if (autoScrollActive) stopAutoScroll();
    else startAutoScroll();
  });

  if (prefersReducedMotion) {
    if (autoScrollToggle) autoScrollToggle.hidden = true;
  } else {
    updateAutoScrollBtn();
    window.setTimeout(() => {
      if ((window.scrollY || 0) < 40) startAutoScroll();
      else updateAutoScrollBtn();
    }, 800);
  }

  // Pause auto-scroll on touch or keyboard scroll so it never fights the visitor
  window.addEventListener("touchstart", stopAutoScroll, { passive: true });
  window.addEventListener("keydown", (e) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(e.key)) {
      stopAutoScroll();
    }
  });
  window.addEventListener("mousedown", (e) => {
    const tag = e.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON" || tag === "A") {
      if (!autoScrollToggle || !autoScrollToggle.contains(e.target)) {
        stopAutoScroll();
      }
    }
  });

  if (isFinePointer && !prefersReducedMotion) {
    window.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        if (canScrollElement(e.target, e.deltaY)) return;

        stopAutoScroll();

        // Normalize wheel delta (line / page / pixel modes)
        let delta = e.deltaY;
        if (e.deltaMode === 1) delta *= 32;
        else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

        // Cancel any ongoing anchor glide so manual scrolling takes over immediately
        if (anchorRafId) {
          window.cancelAnimationFrame(anchorRafId);
          anchorRafId = null;
          isProgrammaticScroll = false;
        }

        if (!wheelAnimating) {
          wheelCurrentY = window.scrollY || 0;
          wheelTargetY = wheelCurrentY;
        }

        e.preventDefault();
        wheelTargetY = Math.min(Math.max(0, wheelTargetY + delta * 0.95), maxScrollY());
        if (!wheelAnimating) {
          wheelAnimating = true;
          window.requestAnimationFrame(runWheelInertia);
        }
      },
      { passive: false }
    );
  }

  // Smoothly intercept all internal anchor links (#invitation, #celebrations, #venue, etc.)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      stopAutoScroll();
      smoothScrollTo(target, 1050);
    });
  });

  // Keep native scrollbar drags, keyboard arrows, and touch scrolling in sync
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!wheelAnimating && !isProgrammaticScroll && !autoScrollActive) {
        const y = window.scrollY || 0;
        wheelTargetY = y;
        wheelCurrentY = y;
      }
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          updateScrollVisuals(window.scrollY || 0);
          ticking = false;
        });
      }
    },
    { passive: true }
  );
  updateScrollVisuals(window.scrollY || 0);

  /* -----------------------------------------------------------------------
     6. Live Countdown Timer
     ----------------------------------------------------------------------- */
  const targetMs = new Date(cfg.countdownTargetISO).getTime();
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMinutes = document.getElementById("cdMinutes");
  const cdSeconds = document.getElementById("cdSeconds");
  const cdDone = document.getElementById("cdDone");

  function pad(n, len = 2) {
    return String(Math.max(0, Math.floor(n))).padStart(len, "0");
  }

  function updateCountdown() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      if (cdDays) cdDays.textContent = "00";
      if (cdHours) cdHours.textContent = "00";
      if (cdMinutes) cdMinutes.textContent = "00";
      if (cdSeconds) cdSeconds.textContent = "00";
      if (cdDone) cdDone.hidden = false;
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    if (cdDays) cdDays.textContent = pad(days, days >= 100 ? 3 : 2);
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMinutes) cdMinutes.textContent = pad(minutes);
    if (cdSeconds) cdSeconds.textContent = pad(seconds);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* -----------------------------------------------------------------------
     7. .ICS Calendar Generator
     ----------------------------------------------------------------------- */
  function toICSDate(isoStr) {
    const d = new Date(isoStr);
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function escapeICS(str) {
    return String(str).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  }

  function downloadICS({ title, startISO, endISO, location, description, filename }) {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Achal & Kanak Wedding//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:${Date.now()}@achal-kanak`,
      `DTSTAMP:${toICSDate(new Date().toISOString())}`,
      `DTSTART:${toICSDate(startISO)}`,
      `DTEND:${toICSDate(endISO)}`,
      `SUMMARY:${escapeICS(title)}`,
      `LOCATION:${escapeICS(location)}`,
      `DESCRIPTION:${escapeICS(description)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  ["saveDateTopBtn", "saveDateBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el || !cfg.saveTheDate) return;
    el.addEventListener("click", () => {
      downloadICS({
        ...cfg.saveTheDate,
        filename: "achal-kanak-wedding.ics",
      });
    });
  });

  /* -----------------------------------------------------------------------
     8. RSVP Form (Validation, localStorage, Optional Endpoint & WhatsApp)
     ----------------------------------------------------------------------- */
  const form = document.getElementById("rsvpForm");
  const attendingDetails = document.getElementById("attendingDetails");
  const guestCountInput = document.getElementById("guestCount");
  const guestCountOut = document.getElementById("guestCountOut");
  const formError = document.getElementById("formError");
  const successBox = document.getElementById("rsvpSuccess");
  const successTitle = document.getElementById("successTitle");
  const successMsg = document.getElementById("successMsg");

  let lastSubmission = null;

  function setGuestCount(val) {
    const clamped = Math.min(Math.max(val, 1), 15);
    if (guestCountInput) guestCountInput.value = String(clamped);
    if (guestCountOut) guestCountOut.textContent = String(clamped);
  }

  document.getElementById("guestMinus")?.addEventListener("click", () => {
    setGuestCount(parseInt(guestCountInput?.value || "2", 10) - 1);
  });

  document.getElementById("guestPlus")?.addEventListener("click", () => {
    setGuestCount(parseInt(guestCountInput?.value || "2", 10) + 1);
  });

  document.querySelectorAll('input[name="attending"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const attending = form?.querySelector('input[name="attending"]:checked')?.value === "yes";
      if (attendingDetails) attendingDetails.hidden = !attending;
    });
  });

  function collectRSVP() {
    const name = document.getElementById("guestName")?.value.trim() || "";
    const contact = document.getElementById("guestContact")?.value.trim() || "";
    const attending = form?.querySelector('input[name="attending"]:checked')?.value === "yes";
    const guests = attending ? parseInt(guestCountInput?.value || "1", 10) : 0;
    const events = attending
      ? Array.from(form.querySelectorAll('input[name="events"]:checked')).map((el) => el.value)
      : [];
    const note = document.getElementById("guestNote")?.value.trim() || "";

    return { name, contact, attending, guests, events, note, submittedAt: new Date().toISOString() };
  }

  function showError(msg) {
    if (!formError) return;
    formError.textContent = msg;
    formError.hidden = false;
  }

  function clearError() {
    if (!formError) return;
    formError.hidden = true;
    formError.textContent = "";
  }

  function buildWhatsAppUrl(data) {
    const lines = [
      `Namaste! RSVP for ${cfg.groomFirst} & ${cfg.brideFirst}'s wedding (${cfg.hashtag}):`,
      `Name: ${data.name}`,
      `Contact: ${data.contact}`,
      `Status: ${data.attending ? "Joyfully Accepts" : "Regretfully Declines"}`,
    ];
    if (data.attending) {
      lines.push(`Guests: ${data.guests}`);
      lines.push(`Events: ${data.events.length ? data.events.join(", ") : "None selected"}`);
    }
    if (data.note) lines.push(`Note: ${data.note}`);
    const number = String(cfg.rsvpWhatsApp || "").replace(/\D/g, "");
    return `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function showSuccess(data) {
    lastSubmission = data;
    if (form) form.hidden = true;
    if (successBox) successBox.hidden = false;
    if (successTitle) {
      successTitle.textContent = data.attending
        ? `We cannot wait to welcome you, ${data.name.split(" ")[0]}`
        : `Thank you for letting us know, ${data.name.split(" ")[0]}`;
    }
    if (successMsg) {
      successMsg.textContent = data.attending
        ? `Your response for ${data.guests} guest${data.guests > 1 ? "s" : ""} (${data.events.join(", ") || "wedding events"}) is saved in this browser. Tap below to send a copy directly via WhatsApp.`
        : "Your warm wishes mean the world to both families.";
    }
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && saved.name) {
      document.getElementById("guestName").value = saved.name || "";
      document.getElementById("guestContact").value = saved.contact || "";
      const attendingRadio = form?.querySelector(`input[name="attending"][value="${saved.attending === false ? "no" : "yes"}"]`);
      if (attendingRadio) attendingRadio.checked = true;
      if (attendingDetails) attendingDetails.hidden = saved.attending === false;
      setGuestCount(saved.guests || 2);
      if (Array.isArray(saved.events)) {
        form?.querySelectorAll('input[name="events"]').forEach((el) => {
          el.checked = saved.events.includes(el.value);
        });
      }
      document.getElementById("guestNote").value = saved.note || "";
      showSuccess(saved);
    }
  } catch {
    /* ignore storage errors */
  }

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearError();
    const data = collectRSVP();
    if (!data.name) return showError("Please enter your name so we can welcome you properly.");
    if (!data.contact) return showError("Please share a phone number or email address.");
    if (data.attending && data.events.length === 0) {
      return showError("Please select at least one celebration you plan to attend.");
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore storage errors */
    }

    if (cfg.rsvpEndpoint) {
      try {
        await fetch(cfg.rsvpEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
      } catch {
        /* still show local confirmation with WhatsApp backup */
      }
    }

    showSuccess(data);
  });

  document.getElementById("whatsappRsvpBtn")?.addEventListener("click", () => {
    clearError();
    const data = collectRSVP();
    if (!data.name || !data.contact) {
      return showError("Please fill in your name and contact before opening WhatsApp.");
    }
    window.open(buildWhatsAppUrl(data), "_blank", "noopener,noreferrer");
  });

  document.getElementById("successWhatsappBtn")?.addEventListener("click", () => {
    if (!lastSubmission) return;
    window.open(buildWhatsAppUrl(lastSubmission), "_blank", "noopener,noreferrer");
  });

  document.getElementById("editRsvpBtn")?.addEventListener("click", () => {
    if (successBox) successBox.hidden = true;
    if (form) form.hidden = false;
  });
})();
