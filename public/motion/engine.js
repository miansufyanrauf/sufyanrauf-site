/*
 * Site motion engine. Plain JavaScript on purpose: the same file runs on the live site and in the
 * static preview, so what you see in the preview is what visitors get.
 *
 * Works without any library first (reveals, header, cursor, magnetic buttons, page transitions),
 * then loads GSAP + ScrollTrigger (+ Lenis on desktop) for everything tied to scroll position.
 * Phones get lighter motion; prefers-reduced-motion gets none.
 */
(function () {
  if (window.__motion) return;
  window.__motion = true;
  var D = document, H = D.documentElement;
  var base = ((D.currentScript && D.currentScript.src) || "/motion/engine.js").replace(/[^/]*$/, "");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var desk = matchMedia("(min-width: 1024px)").matches;
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  var clamp = function (a, b, v) { return Math.max(a, Math.min(b, v)); };
  H.classList.add("motion");
  var lenis = null;

  /* ---------- Reveals: .words, .fade, [data-letters] get .in when they enter ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  function scan() { $$(".words:not(.in), .fade:not(.in), [data-letters]:not(.in), [data-count]:not(.in)").forEach(function (el) { if (!el.__o) { el.__o = 1; io.observe(el); } }); }
  scan();

  /* ---------- Counters: numbers count up from zero, keeping prefix and suffix (~34, 17+, $80K+) ---------- */
  $$("[data-count]").forEach(function (el) {
    var m = el.textContent.match(/^(\D*)(\d[\d,]*)(.*)$/);
    if (!m || reduce) return;
    var comma = m[2].indexOf(",") > -1, to = +m[2].replace(/,/g, ""), start = 0;
    el.style.minWidth = el.offsetWidth + "px";
    new IntersectionObserver(function (es, o) {
      if (!es[0].isIntersecting) return;
      o.disconnect();
      var t0 = performance.now(), dur = 1400 + Math.min(to, 100) * 4;
      (function step(t) {
        var p = clamp(0, 1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
        var v = Math.round(start + (to - start) * e);
        el.textContent = m[1] + (comma ? v.toLocaleString("en-US") : v) + m[3];
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }, { rootMargin: "0px 0px -10% 0px" }).observe(el);
    el.textContent = m[1] + "0" + m[3];
  });

  /* ---------- Header: compact after the hero, hides on scroll down (phones), returns on scroll up ---------- */
  var nav = D.getElementById("site-nav"), lastY = scrollY;
  function navState(y) {
    if (!nav) return;
    nav.dataset.scrolled = String(y > 40);
    if (Math.abs(y - lastY) > 6) { nav.dataset.hidden = String(y > lastY && y > innerHeight * 0.6); lastY = y; }
  }

  /* ---------- Scroll velocity, shared by the marquee and skew effects ---------- */
  var vel = 0, prevY = scrollY;

  /* ---------- Running name: direction follows scroll, speed follows scroll velocity ---------- */
  var marquees = $$(".marquee").map(function (el) { return { el: el, x: 0, dir: -1, w: 0 }; });
  var vio = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.__vis = e.isIntersecting; }); });
  marquees.forEach(function (m) { m.el.__vis = true; vio.observe(m.el); });

  /* ---------- Statement: words light up as the block passes ---------- */
  var statements = $$("[data-statement]").map(function (el) { el.__vis = false; vio.observe(el); return { el: el, words: $$("span", el) }; });
  function statement() {
    statements.forEach(function (s) {
      if (!s.el.__vis) return;
      var r = s.el.getBoundingClientRect(), H2 = innerHeight;
      var p = clamp(0, 1, (H2 * 0.85 - r.top) / (r.height + H2 * 0.3)), lit = p * s.words.length;
      s.words.forEach(function (w, i) { w.style.opacity = String(clamp(0.22, 1, lit - i + 0.22)); });
    });
  }

  addEventListener("resize", function () { marquees.forEach(function (m) { m.w = 0; }); });
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { marquees.forEach(function (m) { m.w = 0; }); });

  /* ---------- Main loop ---------- */
  function frame() {
    var y = lenis ? lenis.scroll : scrollY, dy = y - prevY;
    prevY = y;
    vel = vel * 0.88 + dy * 0.12;
    if (dy || !frame.n) navState(y);
    frame.n = 1;
    if (!reduce) {
      marquees.forEach(function (m) {
        if (dy) m.dir = dy > 0 ? -1 : 1;
        if (!m.el.__vis) return;
        m.x += m.dir * (0.7 + Math.min(Math.abs(vel), 40) * 0.6);
        var w = m.w || (m.w = m.el.scrollWidth / 2);
        if (m.x <= -w) m.x += w;
        if (m.x > 0) m.x -= w;
        m.el.style.transform = "translate3d(" + m.x + "px,0,0)";
      });
      if (statements.length && dy) statement();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- Cursor: a dot that grows over links and turns into a label over projects ---------- */
  var cur = $(".cursor");
  if (cur && fine && !reduce) {
    var cx = -100, cy = -100, tx = -100, ty = -100;
    addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      var t = e.target.closest && e.target.closest("a, button, [data-cursor], input, textarea, summary, label, select");
      var mode = t ? (t.getAttribute("data-cursor") || "link") : "";
      if (cur.dataset.mode !== mode) { cur.dataset.mode = mode; cur.textContent = mode === "view" ? "View" : mode === "drag" ? "Drag" : ""; }
      cur.style.opacity = "1";
    }, { passive: true });
    D.addEventListener("pointerleave", function () { cur.style.opacity = "0"; });
    (function loop() {
      cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
      cur.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Magnetic: buttons lean toward the pointer, their label leans further ---------- */
  if (fine && !reduce) {
    $$("[data-magnetic]").forEach(function (wrap) {
      var el = wrap.firstElementChild;
      if (!el) return;
      var label = el.querySelector(".lbl");
      el.style.transition = "transform .7s cubic-bezier(.16,1,.3,1)";
      if (label) label.style.transition = "transform .7s cubic-bezier(.16,1,.3,1)";
      wrap.addEventListener("pointermove", function (e) {
        var r = wrap.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = "translate3d(" + dx * 0.32 + "px," + dy * 0.4 + "px,0)";
        if (label) label.style.transform = "translate3d(" + dx * 0.12 + "px," + dy * 0.14 + "px,0)";
      });
      wrap.addEventListener("pointerleave", function () { el.style.transform = ""; if (label) label.style.transform = ""; });
    });
  }

  /* ---------- Lead story: the panel plays whichever step is in the middle of the screen ---------- */
  var sys = D.getElementById("system");
  if (sys) {
    var stage = $(".stage", sys), lis = $$("[data-step-i]", sys), ats = $$("[data-at]", stage);
    var ranges = [[0, 0], [1, 1], [2, 99], [3, 3], [4, 4], [5, 99]];
    var times = ["0:00", "0:18", "0:19", "0:24", "2:10", "Mon"];
    var cols = $$("[data-col]", stage), card = $("[data-card]", stage), clock = $("[data-clock]", stage), bars = $$("[data-bar]", stage);
    var setStep = function (step) {
      ats.forEach(function (a, k) { a.classList.toggle("on", step >= ranges[k][0] && step <= ranges[k][1]); });
      var col = step <= 2 ? 0 : step === 3 ? 1 : step === 4 ? 2 : 3;
      cols.forEach(function (c, i) { c.classList.toggle("is-on", i === col); });
      if (card) { card.style.left = "calc(" + col * 25 + "% + " + (col ? 2 : 0) + "px)"; card.classList.toggle("is-won", col === 3); }
      if (clock) clock.textContent = times[step];
      bars.forEach(function (b, i) { b.classList.toggle("is-on", i <= step); });
      lis.forEach(function (l, i) { l.classList.toggle("is-on", i === step); });
    };
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setStep(+e.target.getAttribute("data-step-i")); });
    }, { rootMargin: desk ? "-48% 0px -48% 0px" : "-72% 0px -24% 0px" });
    lis.forEach(function (l) { sio.observe(l); });
  }

  /* ---------- Page transitions: a curtain closes, the next page opens it ---------- */
  function leave(url) {
    if (reduce || !D.getElementById("curtain")) { location.href = url; return; }
    H.classList.add("leaving");
    setTimeout(function () { location.href = url; }, 620);
  }
  window.__leave = leave;
  addEventListener("pageshow", function (e) { if (e.persisted) H.classList.remove("leaving"); });
  addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download") || a.hasAttribute("data-book")) return;
    var h = a.getAttribute("href");
    if (!h || /^(mailto:|tel:|javascript:)/i.test(h)) return;
    if (/^https?:/i.test(h) && a.origin !== location.origin) return;
    var map = window.__mapHref;
    var url = (map && map(h)) || a.href;
    var u = new URL(url, location.href);
    // Same page with a hash: smooth scroll instead of a transition.
    if (u.pathname === location.pathname && u.hash) {
      var el = D.getElementById(decodeURIComponent(u.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      e.stopPropagation();
      // "Back to top" goes to the very top, not to the heading's position
      var dest = a.classList.contains("x-top") ? 0 : el;
      if (lenis) lenis.scrollTo(dest, { offset: dest === 0 ? 0 : -10, duration: 1.6 });
      else if (dest === 0) window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", u.hash);
      return;
    }
    if (u.pathname === location.pathname && !u.hash) return;
    e.preventDefault();
    e.stopPropagation();
    leave(u.href);
  }, true);

  /* Arriving with a hash (e.g. /#free-audit from another page): pinned sections add height after the
     browser's own jump, so re-aim at the target while the page settles. Stops once the visitor scrolls. */
  if (location.hash.length > 1) {
    var mine = false;
    var quit = function () { mine = true; };
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) { addEventListener(ev, quit, { once: true, passive: true }); });
    var aim = function () {
      if (mine) return;
      var t = D.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!t) return;
      var m = parseFloat(getComputedStyle(t).scrollMarginTop) || 0;
      var y = t.getBoundingClientRect().top + (window.scrollY || 0) - m;
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    };
    var run = function () { [0, 400, 1000, 1800, 2800].forEach(function (ms) { setTimeout(aim, ms); }); };
    if (D.readyState === "complete") run(); else addEventListener("load", run);
  }

  if (reduce) return;

  /* ---------- Libraries for scroll-linked motion ---------- */
  // Shared with other page scripts (window.__ld), so a library is only ever fetched once.
  function load(src) {
    var L = (window.__ld = window.__ld || {});
    return L[src] || (L[src] = new Promise(function (res, rej) {
      var s = D.createElement("script");
      s.src = base + src;
      s.onload = res;
      s.onerror = rej;
      D.head.appendChild(s);
    }));
  }
  // Desktop: as soon as the browser is idle. Phones: on the first scroll or touch (or after a few
  // seconds), so the libraries never compete with the first paint.
  var started = false;
  function start() {
    if (started) return;
    started = true;
    load("gsap.min.js")
      .then(function () { return load("ScrollTrigger.min.js"); })
      .then(function () { return desk && fine ? load("lenis.min.js") : null; })
      .then(init)
      .catch(function () { /* the page already works without these */ });
  }
  if (desk) {
    (window.requestIdleCallback || function (f) { setTimeout(f, 300); })(start, { timeout: 1200 });
  } else {
    ["scroll", "touchstart", "pointerdown"].forEach(function (ev) { addEventListener(ev, start, { once: true, passive: true }); });
    setTimeout(start, 6000);
  }

  function init() {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);

    if (window.Lenis) {
      lenis = window.__lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1 });
      lenis.on("scroll", ST.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      H.classList.add("lenis");
    }

    /* Hero: as you scroll away the photo pushes in and the copy lifts and fades. */
    var hero = $("[data-hero]");
    if (hero) {
      var tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      tl.to($$("[data-hero-media]", hero), { scale: 1.12, yPercent: 8, ease: "none" }, 0)
        .to($$("[data-hero-copy]", hero), { yPercent: -30, autoAlpha: 0, ease: "none" }, 0)
        .to($$("[data-hero-name]", hero), { yPercent: 40, ease: "none" }, 0);
    }

    /* Parallax: [data-speed] drifts against the scroll. */
    $$("[data-speed]").forEach(function (el) {
      var s = parseFloat(el.getAttribute("data-speed")) || 0.15;
      if (!desk) s *= 0.5;
      gsap.fromTo(el, { yPercent: -s * 100 }, { yPercent: s * 100, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });

    /* Image reveal: the frame opens from a smaller window while the picture settles from a zoom. */
    $$("[data-img]").forEach(function (el) {
      var img = el.querySelector("img");
      gsap.fromTo(el, { clipPath: "inset(14% 10% 14% 10% round 28px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 14px)", ease: "none",
        scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: true },
      });
      if (img) gsap.fromTo(img, { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    /* Rising panel: a section grows to full width with its corners flattening as it arrives. */
    $$("[data-rise]").forEach(function (el) {
      gsap.fromTo(el, { scale: desk ? 0.9 : 0.96, borderRadius: desk ? 48 : 28 }, {
        scale: 1, borderRadius: 0, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "top 20%", scrub: true },
      });
    });

    /* Horizontal gallery: pinned, the row slides sideways as you scroll down (desktop). */
    if (desk) {
      $$("[data-hscroll]").forEach(function (sec) {
        var track = $("[data-track]", sec);
        if (!track) return;
        var dist = function () { return Math.max(0, track.scrollWidth - innerWidth); };
        var tween = gsap.to(track, { x: function () { return -dist(); }, ease: "none" });
        ST.create({ trigger: sec, start: "top top", end: function () { return "+=" + dist(); }, pin: true, scrub: 0.8, animation: tween, invalidateOnRefresh: true, anticipatePin: 1 });
        $$("[data-hcard]", track).forEach(function (c) {
          var img = c.querySelector("img");
          if (img) gsap.fromTo(img, { xPercent: -6, scale: 1.12 }, { xPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: c, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });
        var bar = $("[data-progress]", sec);
        if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: function () { return "+=" + dist(); }, scrub: true } });
      });
    }

    /* Stacked cards: each one pins at the top and sinks back as the next slides over it. */
    $$("[data-stack]").forEach(function (wrap) {
      var cards = $$("[data-stack-card]", wrap);
      cards.forEach(function (c, i) {
        if (i === cards.length - 1) return;
        gsap.to(c, {
          scale: 0.92, filter: "brightness(.6)", ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top " + (desk ? "18%" : "12%"), scrub: true },
        });
      });
    });

    /* Lines that draw themselves. */
    $$("[data-draw]").forEach(function (el) {
      gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 40%", scrub: true } });
    });

    /* Skew on fast scroll, for big type and image rows. */
    var skews = $$("[data-skew]");
    if (skews.length && desk) {
      var set = skews.map(function (el) { return gsap.quickTo(el, "skewY", { duration: 0.5, ease: "power3" }); });
      gsap.ticker.add(function () { var v = clamp(-6, 6, vel * 0.18); set.forEach(function (f) { f(v); }); });
    }

    /* Footer: the page lifts off it. */
    var foot = $("[data-footer-reveal]");
    if (foot) gsap.fromTo(foot, { yPercent: -35 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: foot, start: "top bottom", end: "bottom bottom", scrub: true } });

    // Hero WebGL ripple (desktop, after the page settles).
    if (desk && fine && $("[data-gl]")) {
      var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1200); };
      idle(function () { load("gl.js"); }, { timeout: 2500 });
    }

    // Fonts and images change heights; re-measure once they settle.
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { ST.refresh(); });
    addEventListener("load", function () { ST.refresh(); });
    scan();
  }
})();
