/*
 * Operator hero. Desktop: pinned for 300vh, GSAP timeline scrubbed by scroll.
 *   rest > stand (frame A to B) > lift (panels) > catch (lead card) > build (words snap onto the site)
 *   > booked (lead travels the traces, pipeline, calendar, stamp) > settle (back to frame A).
 * Phones: no pin, a short autoplay of lift, build and booked when the panels come into view.
 * Reduced motion: nothing runs (CSS shows frame A and the headline).
 * Personalisation: ?for= fills the business name (textContent only, 40 characters max).
 */
(function () {
  var D = document, W = window;
  var sec = D.querySelector("[data-op]");
  if (!sec || sec.__op) return;
  sec.__op = 1;
  var $ = function (s, r) { return (r || sec).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || sec).querySelectorAll(s)); };

  /* ---------- personalisation ---------- */
  var raw = "";
  try { raw = new URLSearchParams(location.search).get("for") || ""; } catch (e) {}
  var name = raw.replace(/[\u0000-\u001f]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
  if (name) {
    $$("[data-op-name]").forEach(function (el) { el.textContent = name; });
    var slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 28) || "yourbusiness";
    var u = $("[data-op-slug]"); if (u) u.textContent = slug + ".com.au";
  }

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var mobile = matchMedia("(max-width: 767px)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- frame B: fetched after the page is idle (desktop only) ---------- */
  var imgB = $("[data-op-b]");
  function loadB() { if (imgB && imgB.dataset.srcset) { imgB.srcset = imgB.dataset.srcset; imgB.removeAttribute("data-srcset"); } }

  /* ---------- shared script loader (same as the site engine) ---------- */
  function load(src) {
    var L = (W.__ld = W.__ld || {});
    return L[src] || (L[src] = new Promise(function (res, rej) {
      var s = D.createElement("script"); s.src = "/motion/" + src; s.onload = res; s.onerror = rej; D.head.appendChild(s);
    }));
  }
  function libs() { return load("gsap.min.js").then(function () { return load("ScrollTrigger.min.js"); }); }

  var art = $("[data-op-art]"), stage = $("[data-op-stage]");
  // Position of an element inside a root, from layout (ignores transforms).
  function off(el, root) {
    var x = 0, y = 0, e = el;
    while (e && e !== root) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight };
  }
  var panel = function (k) { return $('[data-panel="' + k + '"]'); };
  var par = function (k) { return panel(k).parentElement; };

  if (mobile) {
    var started = false;
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting || started) return;
      started = true; io.disconnect();
      libs().then(playMobile);
    }, { rootMargin: "0px 0px -20% 0px" });
    io.observe($(".op-panels"));
    return;
  }

  var ric = W.requestIdleCallback || function (f) { setTimeout(f, 300); };
  if (D.readyState === "complete") ric(loadB); else W.addEventListener("load", function () { ric(loadB); });
  libs().then(initDesktop);

  /* ---------- traces: curves between panels, in the art box's pixel space ---------- */
  function drawTraces() {
    var svg = $("[data-op-traces]");
    svg.setAttribute("viewBox", "0 0 " + art.offsetWidth + " " + art.offsetHeight);
    var P = { web: off(par("web"), art), pipe: off(par("pipe"), art), cal: off(par("cal"), art), chart: off(par("chart"), art) };
    var c = function (x1, y1, x2, y2, bend) {
      var mx = (x1 + x2) / 2;
      return "M" + x1 + " " + y1 + " C" + (bend ? x1 : mx) + " " + (bend ? (y1 + y2) / 2 : y1) + " " + (bend ? x2 : mx) + " " + (bend ? (y1 + y2) / 2 : y2) + " " + x2 + " " + y2;
    };
    var w = P.web, p = P.pipe, ca = P.cal, ch = P.chart;
    $('[data-trace="web-pipe"]').setAttribute("d", c(w.x + w.w * 0.18, w.y, p.x + p.w * 0.62, p.y + p.h, true));
    $('[data-trace="pipe-cal"]').setAttribute("d", c(p.x + p.w, p.y + p.h * 0.62, ca.x, ca.y + ca.h * 0.3, false));
    $('[data-trace="chart-pipe"]').setAttribute("d", c(ch.x, ch.y + ch.h * 0.55, p.x + p.w, p.y + p.h * 0.22, false));
  }

  /* ---------- desktop ---------- */
  function initDesktop() {
    var gsap = W.gsap, ST = W.ScrollTrigger;
    gsap.registerPlugin(ST);
    drawTraces();

    var A = $("[data-op-a]"), B = imgB, copy = $("[data-op-copy]");
    var pars = ["pipe", "chart", "cal", "web"].map(par), panels = pars.map(function (p) { return p.firstElementChild; });
    var lead = $("[data-op-lead]"), stamp = $("[data-op-stamp]"), pipeCard = $("[data-op-pipecard]");
    var traces = $$("[data-op-traces] path"), line = $("[data-op-line]");
    var words = $$("[data-op-word]"), snapWords = words.filter(function (w) { return w.getAttribute("data-op-word"); });
    var booked = $("[data-op-booked] b");

    // Where the monitors are in the painting (panels rise from, and sink back to, here).
    var mon = function () { return { x: art.offsetWidth * 0.53, y: art.offsetHeight * 0.5 }; };
    var fromMon = function (i, axis) {
      var o = off(pars[i], art), m = mon();
      return axis === "x" ? m.x - (o.x + o.w / 2) : m.y - (o.y + o.h / 2);
    };
    // A word's centre (in the stage) to its slot's centre.
    var artPos = function () { return { x: art.offsetLeft, y: art.offsetTop }; };
    var toSlot = function (wEl, axis) {
      var slot = $('[data-slot="' + wEl.getAttribute("data-op-word") + '"]'), s = off(slot, art), a = artPos(), w = off(wEl, stage);
      return axis === "x" ? a.x + s.x + s.w / 2 - (w.x + w.w / 2) : a.y + s.y + s.h / 2 - (w.y + w.h / 2);
    };
    // Follow a trace: returns a tween that moves the lead card along a path.
    var home = function () { return { x: lead.offsetLeft, y: lead.offsetTop }; };
    function along(path, dur) {
      var o = { t: 0 };
      return gsap.to(o, {
        t: 1, duration: dur, ease: "none",
        onUpdate: function () {
          var L = path.getTotalLength(), pt = path.getPointAtLength(o.t * L), h = home();
          gsap.set(lead, { x: pt.x - h.x, y: pt.y - h.y });
        },
      });
    }
    var center = function (k, axis) { var o = off(par(k), art), h = home(); return axis === "x" ? o.x + o.w / 2 - h.x : o.y + o.h / 2 - h.y; };

    gsap.set(lead, { xPercent: -50, yPercent: -50 });
    gsap.set(traces, { strokeDashoffset: 1 });

    var tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    tl.to({}, { duration: 1 }) // rest
      // 2 stand
      .to(A, { opacity: 0, scale: 1.035, duration: 0.6 }, 1)
      .fromTo(B, { opacity: 0, scale: 1.035 }, { opacity: 1, scale: 1, duration: 0.6 }, 1)
      .to(copy, { autoAlpha: 0, y: -24, duration: 0.5 }, 1)
      // 3 lift
      .fromTo(panels, { opacity: 0, scale: 0.28, x: function (i) { return fromMon(i, "x"); }, y: function (i) { return fromMon(i, "y"); } },
        { opacity: 1, scale: 1, x: 0, y: 0, duration: 1, stagger: 0.18, ease: "power3.out" }, 1.8)
      .to(traces, { strokeDashoffset: 0, duration: 0.7, stagger: 0.12, ease: "none" }, 2.9)
      .to(line, { strokeDashoffset: 0, duration: 0.6, ease: "none" }, 2.9)
      // 4 catch
      .fromTo(lead, { x: function () { return -(home().x + 260); }, opacity: 1 }, { x: 0, duration: 0.8, ease: "power3.out", immediateRender: false }, 3.7)
      .set(lead, { opacity: 1 }, 3.7)
      .to(".op-lead-a", { opacity: 0, y: -8, duration: 0.25 }, 4.65)
      .fromTo(".op-lead-b", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.25 }, 4.75);
    // 5 build: words fly in one by one and become the parts of the site
    snapWords.forEach(function (w, i) {
      var at = 5.2 + i * 0.42, slot = $('[data-slot="' + w.getAttribute("data-op-word") + '"]');
      tl.to(w, { x: function () { return toSlot(w, "x"); }, y: function () { return toSlot(w, "y"); }, color: "rgba(236,241,255,.95)", duration: 0.34, ease: "power3.in" }, at)
        .to(w, { opacity: 0, scale: 0.8, duration: 0.1 }, at + 0.32)
        .to(slot.firstElementChild, { opacity: 1, duration: 0.16 }, at + 0.32)
        .add(function () { slot.classList.toggle("is-in", tl.time() >= at + 0.32); }, at + 0.32);
    });
    // 6 booked: the lead travels website > pipeline > calendar
    tl.to(lead, { x: function () { return center("web", "x"); }, y: function () { return center("web", "y"); }, scale: 0.8, duration: 0.4 }, 7.0)
      .add(along($('[data-trace="web-pipe"]'), 0.5), 7.4)
      .to(pipeCard, { x: function () { var c = $('[data-col="3"]'); return c.offsetLeft; }, duration: 0.4, ease: "power3.inOut" }, 7.9)
      .add(along($('[data-trace="pipe-cal"]'), 0.45), 8.0)
      .to(booked, { opacity: 1, duration: 0.2 }, 8.4)
      .to(lead, { opacity: 0, scale: 0.6, duration: 0.2 }, 8.45)
      .fromTo(stamp, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, 8.6)
      .to({}, { duration: 0.4 }, 8.85)
      // 7 settle
      .to(panels, { opacity: 0, scale: 0.28, x: function (i) { return fromMon(i, "x"); }, y: function (i) { return fromMon(i, "y"); }, duration: 0.8, stagger: 0.08, ease: "power3.in" }, 9.3)
      .to(traces, { opacity: 0, duration: 0.3 }, 9.3)
      .to(B, { opacity: 0, duration: 0.5 }, 10.0)
      .to(A, { opacity: 1, scale: 1, duration: 0.5 }, 10.0)
      .to(snapWords, { x: 0, y: 0, opacity: 1, scale: 1, color: "rgba(220,228,255,.2)", duration: 0.4 }, 10.0)
      .to(copy, { autoAlpha: 1, y: 0, duration: 0.5 }, 10.1);

    ST.create({ trigger: sec, start: "top top", end: "+=300%", pin: stage, scrub: 0.7, animation: tl, invalidateOnRefresh: true, anticipatePin: 1 });
    ST.addEventListener("refreshInit", drawTraces);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { ST.refresh(); });

    /* Mouse depth: the painting moves 6px, panels 14 to 20px. */
    if (fine) {
      var layers = $$("[data-op-par]").map(function (el) { return { el: el, d: +el.getAttribute("data-op-par") }; });
      var tx = 0, ty = 0, cx = 0, cy = 0, run = false;
      W.addEventListener("pointermove", function (e) {
        tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5;
        if (!run) { run = true; requestAnimationFrame(tick); }
      }, { passive: true });
      var tick = function () {
        cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
        layers.forEach(function (l) { l.el.style.translate = (-cx * 2 * l.d).toFixed(2) + "px " + (-cy * 2 * l.d).toFixed(2) + "px"; });
        if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001) requestAnimationFrame(tick); else run = false;
      };
    }
  }

  /* ---------- phones: steps 3, 5 and 6 as a short autoplay ---------- */
  function playMobile() {
    var gsap = W.gsap;
    var pars = ["web", "pipe", "cal"].map(par), panels = pars.map(function (p) { return p.firstElementChild; });
    var words = $$("[data-op-word]").filter(function (w) { return w.getAttribute("data-op-word"); });
    var pipeCard = $("[data-op-pipecard]"), booked = $("[data-op-booked] b"), stamp = $("[data-op-stamp]");
    var rect = function (el) { return el.getBoundingClientRect(); };
    var tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.fromTo(panels, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 });
    words.forEach(function (w, i) {
      var slot = $('[data-slot="' + w.getAttribute("data-op-word") + '"]');
      tl.to(w, {
        x: function () { var a = rect(w), b = rect(slot); return b.left + b.width / 2 - (a.left + a.width / 2); },
        y: function () { var a = rect(w), b = rect(slot); return b.top + b.height / 2 - (a.top + a.height / 2); },
        duration: 0.45, ease: "power3.in",
      }, 0.9 + i * 0.4)
        .to(w, { opacity: 0, duration: 0.1 }, 1.33 + i * 0.4)
        .to(slot.firstElementChild, { opacity: 1, duration: 0.2 }, 1.33 + i * 0.4)
        .add(function () { slot.classList.add("is-in"); }, 1.33 + i * 0.4);
    });
    tl.to(pipeCard, { x: function () { return $('[data-col="3"]').offsetLeft; }, duration: 0.6, ease: "power3.inOut" }, "+=0.3")
      .to(booked, { opacity: 1, duration: 0.3 }, "+=0.1")
      .fromTo(stamp, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, "+=0.15");
  }
})();
