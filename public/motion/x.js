/*
 * sufyanrauf.com next version (/preview). Plain JS, no build step.
 * - Hero and contact: a field of short lines. Move to stir it; hold and release to launch a lead (a blast plus an amber streak).
 * - Rotating last word in the hero, split and blur text reveals, scroll-scrubbed statement, velocity marquee.
 * - Stripe wipes between dark and light chapters, a curved ribbon of builds.
 * - Desktop only (GSAP + ScrollTrigger, shared with the site engine): horizontal work, the services set-piece.
 * Phones get the same page without pins. prefers-reduced-motion gets a still page.
 */
(function () {
  var D = document, W = window, H = D.documentElement;
  var root = D.querySelector(".x");
  if (!root || root.__x) return;
  root.__x = 1;
  var $ = function (s, r) { return (r || root).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || root).querySelectorAll(s)); };
  var clamp = function (a, b, v) { return v < a ? a : v > b ? b : v; };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var desk = matchMedia("(min-width: 1024px)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var vw = innerWidth, vh = innerHeight;
  addEventListener("resize", function () { vw = innerWidth; vh = innerHeight; });

  function load(src) {
    var L = (W.__ld = W.__ld || {});
    return L[src] || (L[src] = new Promise(function (res, rej) {
      var s = D.createElement("script"); s.src = "/motion/" + src; s.onload = res; s.onerror = rej; D.head.appendChild(s);
    }));
  }
  function seen(el, cb, margin) {
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { cb(e.target); o.unobserve(e.target); } }); }, { rootMargin: margin || "0px 0px -12% 0px" });
    o.observe(el);
  }

  /* ---------- Menu ---------- */
  var menu = $("[data-x-menu]"), mbtn = $("[data-x-menu-btn]");
  function setMenu(open) {
    if (!menu) return;
    if (open) { menu.hidden = false; requestAnimationFrame(function () { menu.classList.add("is-open"); }); }
    else { menu.classList.remove("is-open"); setTimeout(function () { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 900); }
    root.classList.toggle("x-menu-open", open);
    if (W.__lenis) { if (open) W.__lenis.stop(); else W.__lenis.start(); }
    D.documentElement.style.overflow = open ? "hidden" : "";
    mbtn.setAttribute("aria-expanded", String(open));
    mbtn.querySelector("span").textContent = open ? "Close" : "Menu";
  }
  if (mbtn) mbtn.addEventListener("click", function () { setMenu(mbtn.getAttribute("aria-expanded") !== "true"); });
  // Menu links: close first, then glide to the section. Runs in the capture phase on window,
  // ahead of the page-wide link handler, which would otherwise scroll behind the open menu.
  W.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-x-menu-link]"); if (!a) return;
    var t = a.pathname === location.pathname && a.hash ? D.querySelector(a.hash) : null;
    if (!t) { setMenu(false); return; } // another page: let the browser go there
    e.preventDefault(); e.stopPropagation(); setMenu(false);
    setTimeout(function () {
      if (W.__lenis) W.__lenis.scrollTo(t, { offset: 0, duration: 1.3 });
      else t.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", a.hash);
    }, 420);
  }, true);
  var veil = $("[data-x-menu-veil]"); if (veil) veil.addEventListener("click", function () { setMenu(false); });
  D.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- Notes tabs ---------- */
  var nBtns = $$("[data-x-note-btn]"), nPanels = $$("[data-x-note]"), nOn = 0;
  function note(i) {
    nOn = (i + nPanels.length) % nPanels.length;
    nBtns.forEach(function (b, k) { b.setAttribute("aria-selected", String(k === nOn)); b.tabIndex = k === nOn ? 0 : -1; });
    nPanels.forEach(function (p, k) { p.classList.toggle("is-on", k === nOn); });
  }
  nBtns.forEach(function (b, k) {
    b.addEventListener("click", function () { note(k); });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
      if (d) { e.preventDefault(); note(nOn + d); nBtns[nOn].focus(); }
    });
  });
  var np = $("[data-x-note-prev]"), nn = $("[data-x-note-next]");
  if (np) np.addEventListener("click", function () { note(nOn - 1); });
  if (nn) nn.addEventListener("click", function () { note(nOn + 1); });

  /* ---------- Text splitting (before anything is revealed) ---------- */
  $$("[data-x-split]").forEach(function (el) {
    // words inside an .x-it element keep the serif italic accent
    var words = [];
    Array.prototype.forEach.call(el.childNodes, function (n) {
      var it = n.nodeType === 1 && n.classList.contains("x-it");
      n.textContent.split(/\s+/).forEach(function (w) { if (w) words.push([w, it]); });
    });
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    el.innerHTML = words.map(function (w, i) { return '<span class="wl" aria-hidden="true"><span style="--i:' + i + '"' + (w[1] ? ' class="x-it"' : "") + ">" + w[0].replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</span></span>"; }).join(" ");
  });
  $$("[data-x-blur]").forEach(function (el) {
    var t = el.textContent.trim();
    el.setAttribute("aria-label", t);
    el.innerHTML = t.split(" ").map(function (w) {
      return '<span class="wd" aria-hidden="true">' + w.split("").map(function (c) {
        return '<span class="c" style="transition-delay:' + Math.round(Math.random() * 700) + 'ms">' + c.replace(/&/g, "&amp;") + "</span>";
      }).join("") + "</span>";
    }).join(" ");
  });
  var statement = $("[data-x-scrub-words]"), sWords = [];
  if (statement) {
    var st = statement.textContent.trim();
    statement.setAttribute("aria-label", st);
    statement.innerHTML = st.split(/\s+/).map(function (w) { return '<span class="w" aria-hidden="true">' + w.replace(/&/g, "&amp;") + "</span>"; }).join(" ");
    sWords = $$(".w", statement);
  }

  /* ---------- Nav colour follows the chapter under it ---------- */
  var nav = D.querySelector("[data-x-nav]"), navLight = false;
  if (nav && reduce) { var navS = function () { nav.classList.toggle("is-scrolled", scrollY > 40); navCheck(); }; addEventListener("scroll", navS, { passive: true }); }
  function navCheck() {
    if (!nav) return;
    var list = D.elementsFromPoint(vw / 2, 34), under = null;
    for (var i = 0; i < list.length; i++) if (!nav.contains(list[i]) && !list[i].closest(".x-cur")) { under = list[i]; break; }
    var sec = under && under.closest(".x-light, .x-dark");
    var l = !!(sec && sec.classList.contains("x-light"));
    if (l !== navLight) { navLight = l; nav.classList.toggle("is-light", l); }
  }

  /* ---------- Hero stages: headline word, field word and the example lead move together ---------- */
  var rot = $("[data-x-rot]"), heroS = $("[data-x-hero]"), flowEl = $("[data-x-flow]");
  var stage = { i: 0, go: function () {} };
  if (rot && heroS) {
    var rw = Array.prototype.slice.call(rot.children), sBtns = flowEl ? $$("[data-x-step]", flowEl) : [], sCards = flowEl ? $$("[data-x-flow-card]", flowEl) : [];
    var DUR = 4600, sT = 0, sVis = true, sHover = false;
    var go = function (n) {
      var prev = stage.i; n = (n + rw.length) % rw.length; stage.i = n;
      if (n !== prev) {
        var a = rw[prev], b = rw[n];
        a.classList.remove("is-on", "is-in");
        if (!reduce) { a.classList.add("is-out"); setTimeout(function () { a.classList.remove("is-out"); }, 1200); }
        b.classList.add("is-on"); if (!reduce) b.classList.add("is-in");
        heroS.dispatchEvent(new CustomEvent("x-word", { detail: n }));
      }
      sBtns.forEach(function (bt, k) {
        bt.classList.toggle("is-on", k === n); bt.classList.toggle("is-done", k < n);
        bt.setAttribute("aria-pressed", String(k === n));
        var bar = bt.querySelector("b"); if (k === n && bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; }
      });
      sCards.forEach(function (c, k) { c.classList.toggle("is-on", k === n); });
      plan();
    };
    var plan = function () {
      clearTimeout(sT);
      var run = !reduce && sVis && !sHover && !D.hidden;
      if (flowEl) flowEl.classList.toggle("is-paused", !run);
      if (run) sT = setTimeout(function () { go(stage.i + 1); }, DUR);
    };
    stage.go = go;
    if (flowEl) flowEl.style.setProperty("--dur", DUR + "ms");
    sBtns.forEach(function (bt, k) { bt.addEventListener("click", function () { go(k); }); });
    heroS.addEventListener("x-next", function () { go(stage.i + 1); });
    // before the field has started (phones wait a moment), a plain tap still moves the story on
    heroS.addEventListener("click", function (e) { if (!(heroS.__pd && performance.now() - heroS.__pd < 1500) && !e.target.closest("a, button, [data-x-flow]")) go(stage.i + 1); });
    if (flowEl && fine) {
      flowEl.addEventListener("pointerenter", function () { sHover = true; plan(); });
      flowEl.addEventListener("pointerleave", function () { sHover = false; go(stage.i); });
    }
    new IntersectionObserver(function (es) { sVis = es[0].isIntersecting; if (sVis) go(stage.i); else plan(); }).observe(heroS);
    D.addEventListener("visibilitychange", function () { D.hidden ? plan() : go(stage.i); });
    if (reduce && flowEl) flowEl.classList.add("is-paused");
  }

  /* ---------- Industries picker ---------- */
  var indEl = $("[data-x-ind]");
  if (indEl) {
    var iItems = $$("[data-x-ind-item]", indEl), iBtns = $$("[data-x-ind-btn]", indEl), iT = 0;
    var pick = function (n) {
      iItems.forEach(function (it, k) { it.classList.toggle("is-on", k === n); });
      iBtns.forEach(function (bt, k) { bt.setAttribute("aria-expanded", String(k === n)); });
    };
    iBtns.forEach(function (bt, k) {
      bt.addEventListener("click", function () { pick(k); });
      if (fine && desk) bt.addEventListener("pointerenter", function () { clearTimeout(iT); iT = setTimeout(function () { pick(k); }, 90); });
    });
  }

  /* ---------- Spotlight cards (why section) ---------- */
  if (fine) $$("[data-x-spot] > li").forEach(function (li) {
    li.addEventListener("pointermove", function (e) {
      var r = li.getBoundingClientRect();
      li.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
      li.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
    });
  });

  if (reduce) {
    addEventListener("scroll", navCheck, { passive: true });
    $$("[data-x-split], [data-x-blur], [data-x-cards], [data-x-reveal-img], [data-x-foot]").forEach(function (el) { el.classList.add("in"); });
    $$("[data-x-field]").forEach(function (c) { field(c, true); });
    $$("[data-x-gl]").forEach(function (c) { core3d(c, true); });
    var core0 = $("[data-x-core]"); if (core0) sphere(core0, true);
    return;
  }

  /* ---------- Reveals ---------- */
  $$("[data-x-split], [data-x-blur], [data-x-cards], [data-x-reveal-img], [data-x-foot]").forEach(function (el) { seen(el, function (t) { t.classList.add("in"); }); });
  if (!desk) $$(".x-scard").forEach(function (el) { el.classList.add("x-m-in"); seen(el, function (t) { t.classList.add("in"); }); });

  /* ---------- Line field ---------- */
  function field(cv, still) {
    var soft = cv.dataset.xField === "soft";
    var host = cv.parentElement, ctx = cv.getContext("2d");
    var dpr = Math.min(devicePixelRatio || 1, 1.5), w = 0, h = 0, L = [], t0 = performance.now();
    var downAt = 0, mx = -9999, my = -9999, tx = -9999, ty = -9999, down = 0, charge = 0, comets = [], on = false, raf = 0;
    // Hero only: a second set of lines that spell the word the headline is on (LEADS, CALLS, BOOKED, SALES).
    var isHero = host.hasAttribute("data-x-hero"), WD = ["LEADS", "CALLS", "BOOKED", "SALES"], wi = 0, WP = [], wcache = [], fontOk = false;
    function wordPts(txt) {
      var r0 = host.getBoundingClientRect(), te = host.querySelector("[data-x-wtop]"), y1 = h * 0.8;
      $$(".x-hero-card, [data-x-flow]", host).forEach(function (el) { var bb = el.getBoundingClientRect(); if (bb.height) y1 = Math.min(y1, bb.top - r0.top); });
      var y0 = (te ? te.getBoundingClientRect().bottom - r0.top : h * 0.42) + (w < 700 ? 26 : 40);
      y1 -= w < 700 ? 22 : 36;
      if (y1 - y0 < 90) { y0 = h * 0.46; y1 = h * 0.8; }
      var padX = parseFloat(getComputedStyle(host).paddingLeft) || 24, bw = w - padX * 2, bh = y1 - y0;
      var sc = w < 700 ? 0.5 : 0.28, oc = D.createElement("canvas"), ox = oc.getContext("2d");
      var fam = getComputedStyle(host.querySelector("h1") || host).fontFamily;
      ox.font = "700 100px " + fam;
      var fs = Math.min(bh / 0.74, (bw / ox.measureText(txt).width) * 100);
      oc.width = Math.max(1, Math.ceil(bw * sc)); oc.height = Math.max(1, Math.ceil(bh * sc));
      ox.font = "700 " + fs * sc + "px " + fam; ox.fillStyle = "#fff";
      var tw = ox.measureText(txt).width, left = w >= 1024 ? oc.width - tw : (oc.width - tw) / 2;
      ox.fillText(txt, left, (oc.height + fs * sc * 0.71) / 2);
      var d = ox.getImageData(0, 0, oc.width, oc.height).data, pts = [];
      for (var y = 0; y < oc.height; y++) for (var x = 0; x < oc.width; x++) {
        if (d[(y * oc.width + x) * 4 + 3] > 140) pts.push([padX + (x + Math.random()) / sc, y0 + (y + Math.random()) / sc]);
      }
      for (var i = pts.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, tmp = pts[i]; pts[i] = pts[j]; pts[j] = tmp; }
      return pts;
    }
    function setWord(i, snap) {
      if (!isHero || !fontOk) return;
      wi = i; var pts = wcache[i] || (wcache[i] = wordPts(WD[i])), n = pts.length;
      if (!n) return;
      for (var k = 0; k < WP.length; k++) {
        var p = WP[k], q = pts[k % n];
        p.hx = q[0]; p.hy = q[1];
        if (snap) { p.x = p.hx; p.y = p.hy; p.dl = 0; }
        else { p.dl = (Math.random() * 22) | 0; p.vx += (Math.random() - 0.5) * 16; p.vy += (Math.random() - 0.5) * 16 - 3; }
      }
    }
    function buildWord() {
      if (!isHero) return;
      var n = w < 700 ? 650 : w < 1024 ? 1100 : 1900, ml = w < 700 ? 2.5 : 5, mr = w < 700 ? 3 : 5;
      if (WP.length !== n) {
        WP = [];
        for (var i = 0; i < n; i++) WP.push({ hx: Math.random() * w, hy: Math.random() * h, x: Math.random() * w, y: Math.random() * h, vx: 0, vy: 0, len: ml + Math.random() * mr, a: 0.5 + Math.random() * 0.5, amb: Math.random() < 0.05, ang: -0.95, dl: 0, sx: Math.random() - 0.5, sy: Math.random() - 0.2 });
      }
      wcache = []; setWord(wi);
    }
    function build() {
      var r = host.getBoundingClientRect(); w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var gap = w < 700 ? 36 : soft ? 34 : 26; L = [];
      for (var y = gap / 2; y < h; y += gap) for (var x = gap / 2; x < w; x += gap) {
        var px = x + (Math.random() - 0.5) * gap * 0.9, py = y + (Math.random() - 0.5) * gap * 0.9;
        L.push({ hx: px, hy: py, x: px, y: py, vx: 0, vy: 0, len: 6 + Math.random() * 12, a: 0.05 + Math.random() * 0.22, amb: Math.random() < 0.025, ang: 0 });
      }
      buildWord();
    }
    function flow(x, y, t) { return Math.sin(x * 0.0032 + t * 0.00011) * 1.1 + Math.cos(y * 0.0041 - t * 0.00008) * 1.1 + 0.75; }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = Math.min(1, t / 1800);
      host.__charge = charge;
      mx += (tx - mx) * 0.14; my += (ty - my) * 0.14;
      if (down) charge = Math.min(1, charge + 0.018);
      var R = 170 + charge * 120, R2 = R * R, buckets = [[], [], [], []], amb = [];
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        var ang = flow(p.hx, p.hy, t), boost = 0;
        if (d2 < R2) {
          var d = Math.sqrt(d2) || 1, f = 1 - d / R;
          ang = ang * (1 - f) + (Math.atan2(dy, dx) + Math.PI / 2 + charge * 1.2) * f;
          boost = f;
          if (charge > 0) { p.vx -= (dx / d) * f * charge * 0.9; p.vy -= (dy / d) * f * charge * 0.9; }
        }
        p.vx += (p.hx - p.x) * 0.02; p.vy += (p.hy - p.y) * 0.02;
        p.vx *= 0.88; p.vy *= 0.88; p.x += p.vx; p.y += p.vy;
        p.ang += (ang - p.ang) * 0.12;
        var len = p.len * (1 + boost * 1.4 + charge * boost);
        var c = Math.cos(p.ang) * len / 2, s = Math.sin(p.ang) * len / 2;
        var seg = [p.x - c, p.y - s, p.x + c, p.y + s];
        if (p.amb) amb.push(seg);
        else buckets[Math.min(3, Math.floor((p.a + boost * 0.55) * 7))].push(seg);
      }
      if (WP.length && fontOk) {
        // scrolling away scatters the word; it re-forms when you come back
        var sv = Math.min(1, Math.max(0, (W.scrollY || 0) / (h || 1))), wa = [[], []], wam = [];
        for (var u = 0; u < WP.length; u++) {
          var o = WP[u], ox2 = o.x - mx, oy2 = o.y - my, od2 = ox2 * ox2 + oy2 * oy2;
          var oang = -0.95 + Math.sin(o.hx * 0.01 + t * 0.0012) * 0.22, ob = 0;
          if (od2 < R2) {
            var od = Math.sqrt(od2) || 1, of = 1 - od / R;
            oang = oang * (1 - of) + (Math.atan2(oy2, ox2) + Math.PI / 2 + charge * 1.2) * of; ob = of;
            o.vx += (ox2 / od) * of * (0.35 + charge * 1.1); o.vy += (oy2 / od) * of * (0.35 + charge * 1.1);
          }
          if (o.dl > 0) o.dl--;
          else {
            var gx = o.hx + o.sx * sv * w * 0.9, gy = o.hy + o.sy * sv * h * 1.2;
            o.vx += (gx - o.x) * 0.026; o.vy += (gy - o.y) * 0.026;
          }
          o.vx *= 0.86; o.vy *= 0.86; o.x += o.vx; o.y += o.vy;
          var sp = Math.min(1, Math.abs(o.vx) + Math.abs(o.vy)) * 0.6;
          o.ang += (oang + sp * Math.atan2(o.vy, o.vx) - o.ang) * 0.2;
          var ol = o.len * (1 + ob * 0.8 + sp * 1.2), oc2 = Math.cos(o.ang) * ol / 2, os = Math.sin(o.ang) * ol / 2;
          var sg = [o.x - oc2, o.y - os, o.x + oc2, o.y + os];
          if (o.amb) wam.push(sg); else wa[o.a > 0.75 ? 1 : 0].push(sg);
        }
        var fade = 1 - sv * 0.85;
        ctx.lineWidth = w < 700 ? 1.2 : 1.35;
        for (var bb = 0; bb < 2; bb++) {
          ctx.strokeStyle = "rgba(240,240,236," + ([0.5, 0.92][bb] * fade).toFixed(3) + ")";
          ctx.beginPath();
          for (var kk = 0; kk < wa[bb].length; kk++) { var qq = wa[bb][kk]; ctx.moveTo(qq[0], qq[1]); ctx.lineTo(qq[2], qq[3]); }
          ctx.stroke();
        }
        for (var am = 0; am < wam.length; am++) amb.push(wam[am]);
      }
      ctx.lineWidth = 1;
      for (var b = 0; b < 4; b++) {
        if (!buckets[b].length) continue;
        ctx.strokeStyle = "rgba(233,233,230," + [0.12, 0.24, 0.4, 0.7][b] + ")";
        ctx.beginPath();
        for (var k = 0; k < buckets[b].length; k++) { var q = buckets[b][k]; ctx.moveTo(q[0], q[1]); ctx.lineTo(q[2], q[3]); }
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255,159,46,0.75)"; ctx.beginPath();
      for (var m = 0; m < amb.length; m++) { var z = amb[m]; ctx.moveTo(z[0], z[1]); ctx.lineTo(z[2], z[3]); }
      ctx.stroke();
      // comets: launched leads
      for (var j = comets.length - 1; j >= 0; j--) {
        var cm = comets[j]; cm.t += 1;
        cm.vx += 0.5; cm.vy += Math.sin(cm.t * 0.05 + cm.ph) * 0.25 - cm.vy * 0.03;
        cm.x += cm.vx; cm.y += cm.vy; cm.tr.push(cm.x, cm.y); if (cm.tr.length > 60) cm.tr.splice(0, 2);
        var g = ctx.createLinearGradient(cm.tr[0], cm.tr[1], cm.x, cm.y);
        g.addColorStop(0, "rgba(255,159,46,0)"); g.addColorStop(1, "rgba(255,159,46,0.95)");
        ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cm.tr[0], cm.tr[1]);
        for (var n = 2; n < cm.tr.length; n += 2) ctx.lineTo(cm.tr[n], cm.tr[n + 1]);
        ctx.stroke();
        ctx.fillStyle = "#ffb35c"; ctx.beginPath(); ctx.arc(cm.x, cm.y, 3, 0, 7); ctx.fill();
        for (var e = 0; e < L.length; e += 3) { var pp = L[e], ex = pp.x - cm.x, ey = pp.y - cm.y; if (ex * ex + ey * ey < 2500) { pp.vy += ey > 0 ? 0.8 : -0.8; } }
        if (cm.x > w + 60) comets.splice(j, 1);
      }
      ctx.lineWidth = 1;
    }
    function loop(t) { draw(t - t0); raf = on ? requestAnimationFrame(loop) : 0; }
    function start() { if (!on && !D.hidden) { on = true; raf = requestAnimationFrame(loop); } }
    function stop() { on = false; cancelAnimationFrame(raf); }
    build();
    if (isHero) {
      var fready = function () {
        fontOk = true; wcache = [];
        var cur = $(".x-rot .is-on"), idx = cur ? Array.prototype.indexOf.call(cur.parentNode.children, cur) : 0;
        setWord(idx < 0 ? 0 : idx, still);
        if (still) draw(2000);
      };
      (D.fonts && D.fonts.ready ? D.fonts.ready : Promise.resolve()).then(fready);
      host.addEventListener("x-word", function (e) { setWord(e.detail | 0, still); if (still) draw(2000); });
    }
    if (still) { draw(2000); return; }
    new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }).observe(host);
    D.addEventListener("visibilitychange", function () { D.hidden ? stop() : start(); });
    var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(build, 200); });
    function pos(e) { var r = host.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; }
    host.addEventListener("pointermove", pos);
    host.addEventListener("pointerleave", function () { tx = ty = -9999; down = 0; charge = 0; });
    host.addEventListener("pointerdown", function (e) {
      if (e.target.closest("a,button")) return;
      pos(e); if (mx < -999) { mx = tx; my = ty; } down = 1; downAt = host.__pd = performance.now();
    });
    function release() {
      if (!down) return; down = 0;
      if (isHero && performance.now() - downAt < 260) {
        // a quick tap or click moves the story on: the word bursts and re-forms as the next one
        charge = 0; host.__charge = 0;
        host.dispatchEvent(new CustomEvent("x-next"));
        if (!fine) { tx = ty = -9999; }
        return;
      }
      var k = Math.max(0.35, charge);
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = p.x - mx, dy = p.y - my, d = Math.sqrt(dx * dx + dy * dy) || 1;
        if (d < 420) { var f = (1 - d / 420) * 26 * k; p.vx += dx / d * f; p.vy += dy / d * f; }
      }
      for (var q2 = 0; q2 < WP.length; q2++) {
        var o = WP[q2], ex = o.x - mx, ey = o.y - my, ed = Math.sqrt(ex * ex + ey * ey) || 1;
        if (ed < 520) { var ef = (1 - ed / 520) * 34 * k; o.vx += ex / ed * ef; o.vy += ey / ed * ef; o.dl = (Math.random() * 30) | 0; }
      }
      comets.push({ x: mx, y: my, vx: 4 + k * 6, vy: -2 + Math.random() * 4, t: 0, ph: Math.random() * 6, tr: [mx, my] });
      charge = 0; host.__charge = 0;
      host.dispatchEvent(new CustomEvent("x-launch"));
      if (!fine) { tx = ty = -9999; }
    }
    host.addEventListener("pointerup", release);
    host.addEventListener("pointercancel", function () { down = 0; charge = 0; });
  }
  var booted = 0;
  function core3d(cv, still) {
    load("core3d.js").then(function () {
      if (!W.__core3d(cv, { still: still })) { cv.removeAttribute("data-x-gl"); cv.setAttribute("data-x-field", ""); field(cv, still); }
    }).catch(function () { cv.setAttribute("data-x-field", ""); field(cv, still); });
  }
  function boot() {
    if (booted++) return;
    $$("[data-x-field]").forEach(function (c) { field(c, false); });
    $$("[data-x-gl]").forEach(function (c) { core3d(c, false); });
  }
  // Phones: start the field after the first touch or a short pause, so it never competes with the first paint.
  var wait = desk ? 60 : 2500;
  function arm() { setTimeout(boot, wait); if (!desk) ["touchstart", "scroll"].forEach(function (e) { addEventListener(e, boot, { once: true, passive: true }); }); }
  if (D.readyState === "complete") arm(); else addEventListener("load", arm);
  setTimeout(boot, desk ? 1500 : 3500);

  /* ---------- Services core: a dotted sphere with amber leads orbiting ---------- */
  function sphere(cv, still) {
    var ctx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2), N = desk ? 900 : 480, P = [], s = 0, on = false;
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996;
      P.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    var leads = [0, 1, 2, 3, 4, 5].map(function (k) { return { lat: -0.6 + k * 0.24, sp: 0.9 + k * 0.17, ph: k * 1.3 }; });
    function size() { s = cv.offsetWidth || cv.getBoundingClientRect().width; cv.width = Math.round(s * dpr); cv.height = Math.round(s * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function frame(t) {
      ctx.clearRect(0, 0, s, s);
      var a = t * 0.00018, ca = Math.cos(a), sa = Math.sin(a), tilt = 0.38, ct = Math.cos(tilt), stt = Math.sin(tilt), R = s * 0.42, c = s / 2;
      for (var i = 0; i < N; i++) {
        var p = P[i], x = p[0] * ca - p[2] * sa, z = p[0] * sa + p[2] * ca, y = p[1] * ct - z * stt; z = p[1] * stt + z * ct;
        var k = (z + 1.4) / 2.4;
        ctx.fillStyle = "rgba(236,236,233," + (0.06 + k * 0.72).toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(c + x * R, c + y * R, 0.45 + k * 1.05, 0, 6.2832); ctx.fill();
      }
      leads.forEach(function (l) {
        var th = t * 0.0006 * l.sp + l.ph, rr = Math.sqrt(1 - l.lat * l.lat);
        var x = Math.cos(th) * rr, z = Math.sin(th) * rr, y = l.lat * ct - z * stt; z = l.lat * stt + z * ct;
        if (z < -0.2) return;
        ctx.fillStyle = "rgba(255,159,46," + (0.4 + z * 0.5).toFixed(2) + ")";
        ctx.beginPath(); ctx.arc(c + x * R * 1.08, c + y * R * 1.08, 2.6, 0, 7); ctx.fill();
      });
    }
    function loop(t) { frame(t); if (on) requestAnimationFrame(loop); }
    size(); addEventListener("resize", size);
    if (still) { frame(0); return; }
    new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(loop); } else if (!v) on = false; }).observe(cv);
  }
  var core = $("[data-x-core]"); if (core) sphere(core, false);

  /* ---------- Scroll-linked: statement words, marquee, wipes, ribbon ---------- */
  var mq = $("[data-x-marquee]"), mqW = 0, mqX = 0, mqDir = 1, lastY = scrollY, vel = 0;
  var workBar = $("[data-x-work-bar]"), wImgs = desk ? $$(".x-wcard-media img") : [];
  var wipes = $$("[data-x-wipe]").map(function (el) { return { el: el, bars: $$("i", el) }; });
  var rib = $("[data-x-ribbon]"), ribCards = rib ? $$(".x-rib-card", rib) : [], ribA = $("[data-x-rib-a]"), ribB = $("[data-x-rib-b]");
  var ribOn = rib && desk;
  var proc = desk ? $("[data-x-proc]") : null, pcards = proc ? $$("[data-x-pcard]", proc) : [];
  function measure() { if (mq) mqW = mq.firstElementChild.offsetWidth; }
  measure(); addEventListener("resize", measure);
  var lastNY = scrollY, navHid = false, navSc = false;
  function tick() {
    var y = scrollY;
    navCheck(); vel += ((y - lastY) - vel) * 0.2; lastY = y;
    if (nav) {
      var dy = y - lastNY;
      if (Math.abs(dy) > 6) {
        var hid = dy > 0 && y > vh * 0.6 && !root.classList.contains("x-menu-open") && !nav.contains(D.activeElement);
        if (hid !== navHid) { navHid = hid; nav.classList.toggle("is-hid", hid); }
        lastNY = y;
      }
      var sc = y > 40;
      if (sc !== navSc) { navSc = sc; nav.classList.toggle("is-scrolled", sc); }
    }
    if (statement) {
      var r = statement.getBoundingClientRect(), p = clamp(0, 1, (vh * 0.85 - r.top) / (r.height + vh * 0.35));
      var n = Math.round(p * sWords.length);
      for (var i = 0; i < sWords.length; i++) { var o = i < n ? "var(--fg)" : ""; if (sWords[i].style.color !== o) sWords[i].style.color = o; }
    }
    if (mq && mqW) {
      if (Math.abs(vel) > 0.8) mqDir = vel > 0 ? 1 : -1;
      mqX -= mqDir * (0.6 + Math.abs(vel) * 0.25);
      if (mqX <= -mqW) mqX += mqW;
      if (mqX > 0) mqX -= mqW;
      mq.style.transform = "translate3d(" + mqX.toFixed(1) + "px,0,0)";
    }
    wipes.forEach(function (w) {
      var r = w.el.getBoundingClientRect(); if (r.top > vh || r.bottom < 0) return;
      var p = clamp(0, 1, (vh - r.top) / (vh * 0.9));
      w.bars.forEach(function (b, i) { b.style.setProperty("--s", (1 - clamp(0, 1, p * 1.8 - i * 0.09)).toFixed(3)); });
    });
    if (W.__xWorkST && workBar) {
      workBar.style.setProperty("--p", W.__xWorkST.progress.toFixed(4));
      for (var q = 0; q < wImgs.length; q++) {
        var br = wImgs[q].parentNode.getBoundingClientRect();
        if (br.right < 0 || br.left > vw) continue;
        wImgs[q].style.translate = (((br.left + br.width / 2 - vw / 2) / vw) * -46).toFixed(1) + "px 0";
      }
    }
    if (ribOn) {
      var rr = rib.getBoundingClientRect();
      if (rr.top < vh && rr.bottom > 0) {
        var pr = clamp(0, 1, -rr.top / (rr.height - vh));
        var cw = ribCards[0].offsetWidth, gap = cw * 0.18, span = ribCards.length * (cw + gap) * 0.5;
        var off = -vw * 0.1 + pr * span * 1.1;
        for (var k = 0; k < ribCards.length; k++) {
          var x = k * (cw + gap) - off, d = (x + cw / 2 - vw / 2) / (vw / 2);
          if (d < -1.9 || d > 1.9) { ribCards[k].style.visibility = "hidden"; continue; }
          ribCards[k].style.visibility = "";
          var yy = vh * 0.5 - cw * 0.35 - d * vh * 0.22 + d * d * 30, zz = -Math.abs(d) * 260;
          ribCards[k].style.transform = "translate3d(" + x.toFixed(1) + "px," + (yy - vh * 0.5).toFixed(1) + "px," + zz.toFixed(0) + "px) rotateY(" + (-d * 34).toFixed(1) + "deg) rotateZ(" + (-d * 7).toFixed(1) + "deg)";
        }
        if (ribA) ribA.style.transform = "translate3d(" + (-pr * vw * 0.18).toFixed(1) + "px,0,0)";
        if (ribB) ribB.style.transform = "translate3d(" + (pr * vw * 0.18).toFixed(1) + "px,0,0)";
      }
    }
    if (proc) {
      // the deck sits stacked and tilted, then deals itself out into four columns as you scroll
      var pb = proc.getBoundingClientRect();
      if (pb.top < vh && pb.bottom > 0) {
        var pp = clamp(0, 1, -pb.top / (pb.height - vh));
        for (var c = 0; c < pcards.length; c++) {
          var e = clamp(0, 1, (pp - 0.08 - c * 0.07) / 0.5); e = e * e * (3 - 2 * e);
          pcards[c].style.setProperty("--p", e.toFixed(4));
        }
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* ---------- Hero: count the leads you launch ---------- */
  var hero = $("[data-x-hero]"), holdA = $("[data-x-hold-a]"), holdB = $("[data-x-hold-b]"), launched = 0;
  if (hero && holdA && holdB) hero.addEventListener("x-launch", function () {
    launched++;
    holdA.textContent = launched === 1 ? "1 lead launched" : launched + " leads launched";
    holdB.innerHTML = "Every one <b>answered in seconds</b>";
    holdA.parentNode.classList.add("is-hot");
    clearTimeout(holdA.__t); holdA.__t = setTimeout(function () { holdA.parentNode.classList.remove("is-hot"); }, 1400);
  });

  /* ---------- Notes: autoplay while in view, pause on hover or after a click ---------- */
  var notesSec = $("[data-x-notes]");
  if (notesSec && nPanels.length) {
    var nVis = false, nHold = false, nTimer = 0;
    var nRun = function () {
      clearInterval(nTimer);
      var go = nVis && !nHold;
      notesSec.classList.toggle("is-paused", !go);
      if (go) { note(nOn); nTimer = setInterval(function () { note(nOn + 1); }, 7000); }
    };
    new IntersectionObserver(function (es) { nVis = es[0].isIntersecting; nRun(); }, { threshold: 0.35 }).observe(notesSec);
    notesSec.addEventListener("pointerenter", function () { nHold = true; nRun(); });
    notesSec.addEventListener("pointerleave", function () { nHold = false; nRun(); });
    nBtns.concat([np, nn]).forEach(function (b) { if (b) b.addEventListener("click", function () { nHold = true; nRun(); }); });
  }

  /* ---------- Scramble: mono labels decode as they arrive ---------- */
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+#%&*";
  function scramble(el) {
    var txt = el.__txt || (el.__txt = el.textContent), n = txt.length, f = 0, total = 9 + Math.min(8, n / 4);
    cancelAnimationFrame(el.__raf);
    (function step() {
      var p = f / total, out = "";
      for (var i = 0; i < n; i++) {
        var c = txt[i];
        out += c === " " || c === "\n" || i / n < p ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (++f <= total) el.__raf = requestAnimationFrame(step); else el.textContent = txt;
    })();
  }
  $$(".x-mono, .x-line-link > span").forEach(function (el) {
    if (el.children.length || el.closest("[data-x-hold-a],[data-x-hold-b],.x-hero-for")) return;
    var t = el.textContent; if (!t.trim() || t.length > 90) return;
    seen(el, scramble, "0px 0px -6% 0px");
  });
  $$(".x-line-link").forEach(function (a) {
    var sp = a.firstElementChild; if (!sp || sp.children.length) return;
    a.addEventListener("pointerenter", function () { scramble(sp); });
  });

  if (fine) {
    /* ---------- Magnetic: pills and the round button lean toward the pointer ---------- */
    $$("[data-x-mag]").forEach(function (el) {
      var k = el.classList.contains("x-round") ? 0.35 : 0.25;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * k).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * k).toFixed(1) + "px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transition = "transform .7s cubic-bezier(.16,1,.3,1)"; el.style.transform = ""; setTimeout(function () { el.style.transition = ""; }, 700); });
    });

    /* ---------- Fact cards tilt ---------- */
    $$(".x-card").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transition = "transform .25s ease-out";
        c.style.transform = "rotateY(" + (x * 12).toFixed(2) + "deg) rotateX(" + (-y * 12).toFixed(2) + "deg) translateZ(10px)";
      });
      c.addEventListener("pointerleave", function () { c.style.transition = "transform .9s cubic-bezier(.16,1,.3,1)"; c.style.transform = ""; });
    });

    /* ---------- Cursor: dot + ring, label over [data-x-cursor], charge ring while holding ---------- */
    var cur = D.createElement("div");
    cur.className = "x-cur is-off"; cur.setAttribute("aria-hidden", "true");
    cur.innerHTML = '<div class="x-cur-ring"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19.5"/><circle class="c" cx="20" cy="20" r="19.5" pathLength="1"/></svg><b></b></div><div class="x-cur-dot"></div>';
    root.appendChild(cur);
    H.classList.add("x-cur-on");
    var dot = cur.lastChild, ring = cur.firstChild, lab = ring.querySelector("b"), arc = ring.querySelector(".c");
    var cx = -100, cy = -100, rx = -100, ry = -100, host = null, lastLabel = null, lastLight = null;
    addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      cx = e.clientX; cy = e.clientY; cur.classList.remove("is-off");
      var el = e.target;
      var hz = el.closest && el.closest("[data-x-cursor]");
      var link = el.closest && el.closest("a, button, [role=tab]");
      var label = link && !(hz && hz.classList.contains("x-wcard")) ? "" : hz ? hz.dataset.xCursor : "";
      host = hz && hz.dataset.xCursor === "Hold" ? hz : null;
      if (label !== lastLabel) { lastLabel = label; lab.textContent = label; cur.classList.toggle("has-label", !!label); }
      cur.classList.toggle("is-link", !!link && !label);
      var sec = el.closest && el.closest(".x-light, .x-dark"), light = !!(sec && sec.classList.contains("x-light")) && !el.closest(".x-wcard-type, .x-card-dark");
      if (light !== lastLight) { lastLight = light; cur.classList.toggle("on-light", light); }
    }, { passive: true });
    D.addEventListener("pointerleave", function () { cur.classList.add("is-off"); });
    (function follow() {
      rx += (cx - rx) * 0.18; ry += (cy - ry) * 0.18;
      dot.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      ring.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
      var ch = host && host.__charge ? host.__charge : 0;
      arc.style.strokeDashoffset = (1 - ch).toFixed(3);
      requestAnimationFrame(follow);
    })();
  }

  /* ---------- Desktop pins: horizontal work, services set-piece ---------- */
  /* ---------- Hologram capabilities ---------- */
  var holo = $("[data-x-holo]");
  if (holo) (function () {
    var tabs = $$("[data-x-holo-tab]", holo), ps = $$("[data-x-holo-p]", holo), ring = $$(".x-holo-spin span", holo);
    var panel = $("[data-x-holo-core]", holo), stageEl = $("[data-x-holo-stage]", holo), on = 0, auto = !reduce, vis = false, t0 = 0, HOLD = 5200;
    function pick(n, user) {
      n = (n + tabs.length) % tabs.length; on = n; t0 = performance.now();
      tabs.forEach(function (b, k) { b.setAttribute("aria-selected", String(k === n)); b.tabIndex = k === n ? 0 : -1; b.classList.remove("is-run"); });
      ps.forEach(function (p, k) { p.classList.toggle("is-on", k === n); });
      ring.forEach(function (r) { r.classList.toggle("is-hot", +r.getAttribute("data-g") === n); });
      panel.classList.remove("is-glitch"); void panel.offsetWidth; panel.classList.add("is-glitch");
      if (auto) { void tabs[n].offsetWidth; tabs[n].classList.add("is-run"); }
      if (user) { auto = false; setTimeout(function () { auto = !reduce; t0 = performance.now(); }, 12000); }
    }
    tabs.forEach(function (b, k) {
      b.addEventListener("click", function () { pick(k, true); });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
        if (d) { e.preventDefault(); pick(on + d, true); tabs[on].focus(); }
      });
    });
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) t0 = performance.now(); }, { threshold: 0.25 }).observe(holo);
    pick(0);
    setInterval(function () { if (auto && vis && !D.hidden && performance.now() - t0 > HOLD) pick(on + 1); }, 250);
    if (fine && !reduce && stageEl) {
      stageEl.addEventListener("pointermove", function (e) {
        var r = stageEl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        panel.style.setProperty("--rx", (8 - y * 10).toFixed(2) + "deg"); panel.style.setProperty("--ry", (-14 + x * 18).toFixed(2) + "deg");
      });
      stageEl.addEventListener("pointerleave", function () { panel.style.removeProperty("--rx"); panel.style.removeProperty("--ry"); });
    }
  })();

  /* ---------- Typed taglines under the name ---------- */
  var typeEl = $("[data-x-type]");
  if (typeEl && !reduce) (function () {
    var list = JSON.parse(typeEl.getAttribute("data-x-type")), k = 0, txt = list[0];
    function wait(ms, f) { setTimeout(function () { if (D.hidden) wait(600, f); else f(); }, ms); }
    function erase() {
      if (txt.length) { txt = txt.slice(0, -1); typeEl.textContent = txt; wait(16, erase); }
      else { k = (k + 1) % list.length; wait(260, type); }
    }
    function type() {
      var full = list[k];
      if (txt.length < full.length) { txt = full.slice(0, txt.length + 1); typeEl.textContent = txt; wait(28 + Math.random() * 42, type); }
      else wait(3400, erase);
    }
    wait(3600, erase);
  })();
  $$("[data-x-cycle]").forEach(function (el) {
    if (reduce) return;
    var list = JSON.parse(el.getAttribute("data-x-cycle")), k = 0;
    setInterval(function () {
      if (D.hidden) return;
      k = (k + 1) % list.length; el.classList.add("is-swap");
      setTimeout(function () { el.textContent = list[k]; el.classList.remove("is-swap"); }, 280);
    }, 2200);
  });

  /* ---------- Hero proof chip: one real result per niche, in step with the headline ---------- */
  var proofs = $$(".x-hero-proof");
  if (proofs.length > 1 && heroS) heroS.addEventListener("x-word", function (e) {
    var n = e.detail % proofs.length;
    proofs.forEach(function (p, k) { var on = k === n; p.classList.toggle("is-on", on); p.tabIndex = on ? 0 : -1; if (on) p.removeAttribute("aria-hidden"); else p.setAttribute("aria-hidden", "true"); });
  });

  /* ---------- The lead: one amber dot that leaves the hero and travels the whole page ----------
     It rests on something in every chapter (the 34th dot, the progress bar, the proof tag,
     the core, the amber bar) and ends inside the booking button. A chapter readout shows
     where you are and what comes next. */
  if (!reduce) (function () {
    var A = [
      ["[data-x-lead-home]"], [".x-st-label"], [".x-mq-bot"], [".x-card-earn > span:first-child i", "end"],
      [".x-work-bar i", "end"], [".x-vt-card:nth-child(3) .x-vt-play"], [".x-core"], ["[data-x-holo-core]"],
      [".x-ind-item.is-on .x-ind-proof em"], ['.x-notes-list button[aria-selected="true"] .x-arr'], [".x-rib-label"],
      ['.x-pcard:first-child .x-pcard-top span'], [".x-why-grid .bar-a"], [".x-about-copy > .x-mono"],
      [".x-faq-head h2", "start"], [".x-offer-no"], [".x-round-c"]
    ];
    var home = $("[data-x-lead-home]"); if (!home) return;
    var dot = D.createElement("div"); dot.className = "x-lead"; dot.setAttribute("aria-hidden", "true"); dot.innerHTML = "<i></i><b></b>";
    var cv = D.createElement("canvas"); cv.className = "x-trail"; cv.setAttribute("aria-hidden", "true");
    root.appendChild(cv); root.appendChild(dot); root.classList.add("x-lead-on");
    var cx = cv.getContext("2d"), dpr = Math.min(2, W.devicePixelRatio || 1), cw = 0, chh = 0;
    function size() { cw = innerWidth; chh = innerHeight; cv.width = cw * dpr; cv.height = chh * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener("resize", size);
    var hr = home.getBoundingClientRect(), homeOff = Math.max(0, innerHeight * 0.55 - (hr.top + scrollY + hr.height / 2));
    var px = -99, py = -99, trail = [], lastA = -1, ring = dot.querySelector("b"), roundEl = $(".x-round");
    function pt(spec) {
      var el = D.querySelector(spec[0]); if (!el) return null;
      var r = el.getBoundingClientRect(); if (!r.width && !r.height) return null;
      var x = spec[1] === "end" ? r.left + r.width : spec[1] === "start" ? r.left - 22 : r.left + r.width / 2;
      return { x: x, y: r.top + r.height / 2 };
    }
    function frame() {
      requestAnimationFrame(frame);
      var mid = chh * 0.55, P = [], a = null, b = null, ai = -1;
      for (var i = 0; i < A.length; i++) { var q = pt(A[i]); if (q) { q.i = i; P.push(q); } }
      if (!P.length) return;
      if (P[0].i === 0) { P[0].ry = P[0].y; P[0].y += homeOff; }
      for (var j = 0; j < P.length; j++) { if (P[j].y <= mid) { a = P[j]; ai = j; } }
      b = P[ai + 1] || null;
      var tx, ty;
      if (!a) { tx = P[0].x; ty = P[0].ry || P[0].y; }
      else if (!b) { tx = a.x; ty = a.ry || a.y; }
      else {
        var t = clamp(0, 1, (mid - a.y) / Math.max(1, b.y - a.y)), e = t * t * (3 - 2 * t);
        // the path bows sideways between stops, so it reads as a journey, not a ruler line
        var bow = Math.sin(Math.PI * e) * Math.min(160, cw * 0.12) * (a.i % 2 ? 1 : -1);
        var ay = a.ry || a.y;
        tx = clamp(24, cw - 24, a.x + (b.x - a.x) * e + bow); ty = ay + (b.y - ay) * e;
        // the dot stays on screen while it travels between far-apart stops
        ty = clamp(28, chh - 28, ty);
      }
      if (px < -50) { px = tx; py = ty; }
      px += (tx - px) * 0.22; py += (ty - py) * 0.22;
      dot.style.transform = "translate3d(" + px.toFixed(1) + "px," + py.toFixed(1) + "px,0)";
      // arrival: a ring at each stop, once
      var near = a && Math.abs(px - a.x) < 3 && Math.abs(py - (a.ry || a.y)) < 3;
      if (near && a.i !== lastA) {
        lastA = a.i; ring.style.animation = "none"; void ring.offsetWidth; ring.style.animation = "";
        if (a.i === A.length - 1 && roundEl) roundEl.classList.add("is-arrived");
      }
      if (!near && lastA !== -1 && (!a || a.i !== lastA)) lastA = -1;
      if (roundEl && (!a || a.i !== A.length - 1)) roundEl.classList.remove("is-arrived");
      dot.classList.toggle("is-home", !!(a && a.i === 0 && near) || !a);
      dot.classList.toggle("is-end", !!(a && a.i === A.length - 1 && near));
      trail.push(px, py); if (trail.length > 64) trail.splice(0, 2);
      cx.clearRect(0, 0, cw, chh);
      for (var k = 2; k < trail.length; k += 2) {
        var f = k / trail.length;
        cx.strokeStyle = "rgba(255,159,46," + (f * 0.55).toFixed(3) + ")"; cx.lineWidth = 0.5 + f * 1.6;
        cx.beginPath(); cx.moveTo(trail[k - 2], trail[k - 1]); cx.lineTo(trail[k], trail[k + 1]); cx.stroke();
      }
    }
    requestAnimationFrame(frame);

    /* chapter readout */
    if (innerWidth < 768) return;
    var CH = [[".x-hero", "Hello"], ["#about-intro", "The short version"], ["#facts", "Proof"], ["#work", "The work"], ["#clients", "Clients on camera"], ["#services", "What I build"], [".x-caps", "Everything a lead touches"], ["#industries", "Your industry"], ["#notes", "Every client"], [".x-ribbon", "Builds"], ["#process", "How it works"], [".x-why", "Why me"], ["#about", "About"], ["#faq", "Questions"], ["#contact", "Free starting points"]]
      .map(function (c) { return { el: D.querySelector(c[0]), n: c[1] }; }).filter(function (c) { return c.el; });
    var hud = D.createElement("div"); hud.className = "x-hud"; hud.setAttribute("aria-hidden", "true");
    hud.innerHTML = '<span class="x-hud-no"></span><span class="x-hud-now"></span><i><b></b></i><span class="x-hud-next"></span>';
    root.appendChild(hud);
    var hNo = hud.children[0], hNow = hud.children[1], hBar = hud.querySelector("b"), hNext = hud.children[3], cur = -1, lastS = 0;
    addEventListener("scroll", function () { lastS = performance.now(); }, { passive: true });
    function hudTick() {
      requestAnimationFrame(hudTick);
      var c = 0;
      for (var i = 0; i < CH.length; i++) if (CH[i].el.getBoundingClientRect().top <= chh * 0.5) c = i;
      var r = CH[c].el.getBoundingClientRect(), nx = CH[c + 1];
      var end = nx ? nx.el.getBoundingClientRect().top : r.bottom;
      hud.classList.toggle("is-rest", performance.now() - lastS > 1600);
      hBar.style.transform = "scaleX(" + clamp(0, 1, (chh * 0.5 - r.top) / Math.max(1, end - r.top)).toFixed(3) + ")";
      if (c === cur) return;
      cur = c;
      hud.classList.toggle("is-on", c > 0 && c < CH.length - 1);
      hud.classList.toggle("is-light", !!CH[c].el.closest(".x-light") || CH[c].el.classList.contains("x-light"));
      hNo.textContent = (c < 9 ? "0" : "") + (c + 1) + " / " + CH.length;
      hNow.textContent = hNow.__txt = CH[c].n; hNext.textContent = hNext.__txt = nx ? "Next: " + nx.n : "";
      scramble(hNow); if (nx) scramble(hNext);
    }
    requestAnimationFrame(hudTick);
  })();


  /* ---------- Reach map: beams from Islamabad to every client company, counter climbs as they land ---------- */
  (function () {
    var card = $("[data-x-map]");
    if (!card) return;
    var cv = $("canvas", card), ctx = cv.getContext("2d"), nEl = $("[data-x-map-n]", card);
    var M = {"W":158,"H":54,"land":"AACAH/MH4P8HAIAAINj/////H4D//79BGQf8PwAA/g/E3f//////L/////+FD/8BAMD/5//+///////j////v+mBD/AA+H7/////////f/7///8DBsABAIDP//////////8PPvz/f4AHAAAA4Af/////////EQAG/P8/4A8AAEDA+P///////wAHAAD8/3/4BwAAMBz///////8P4AAAAPz/f/8HAACP/////////x8YAAAA/////wAAAPf/////////CwAAAAD+///FAAAA//////////8AAAAAwP///wEAAOD/f5//////nwAAAADw//9/AAAA8PvB+/////8DAAAAAPz//wMAAMBPeeD8////PwgAAAAA//9/AAAA8JD2f////38HAQAAAID//w8AAAA8EPmf////DwEAAAAA4P//AwAAAPAB4P////9HDAAAAADg/z8AAACAfwD8/////yEAAAAAAOj/BwAAAPD/XP//////AAAAAAAA/AcCAAAA/P//7////z8AAAAAAAD8gAAAAMD//+/n////BwAAAAAAAD4gAAAA8P//+wv+//8CAAAAAAAADwwAAAD+///9D///DwAAAAAAAMBjGAAAgP//f/+BP34BAAAAAAAAwA8CAADg//+/P8CDHwgAAAAAAABAD0AAAPj//88DcIAPAgAAAAAAAIADAAAA/v//NwAc4IMBAAAAAAAAgGAAAID///8jAAboAAAAAAAAAABA/QEAwP///weAABAgAAAAAAAAAID/AADg////AYAAAAgAAAAAAAAA4P8BALD4/z8AAFAgAAAAAAAAAAD4fwAAAPj/BwAACA4AAAAAAAAAAP8fAAAA/v8AAADGWwAAAAAAAADA/z8AAID/HwAAAHdCAAAAAAAAAPD/fwAA4P8DAACAkeADAAAAAAAA/P8/AADw/wAAAEAA6AUAAAAAAAD//w8AAPw/AAAAgBGQAAAAAAAAgP//AwAA/h8AAAAAAAAAAAAAAADA/38AAMD/BwAAAAAwAgAAAAAAAPD/HwAA8P8RAAAAgI8AAAAAAAAA8P8HAAD8PwcAAADgfwAAAAAAAAD8/wAAAP+HAQAAAPwfAAAAAAAAAP4/AACA/zAAAADg/w8IAAAAAADA/wMAAOA/DAAAAPz/BwAAAAAAAPA/AAAA+AcAAAAA//8DAAAAAAAA/A8AAAD8AQAAAMD//wAAAAAAAAD/AwAAAD8AAAAA4P8/AAAAAAAAwH8AAACABwAAAAB4+A8AAAAAAADwCwAAACAAAAAAAAL4AQAAAAAAAP4BAAAAAAAAAAAAAHwAAAAAAACADwAAAAAAAAAAAAAAAIABAAAAAOABAAAAAAAAAAAAAAADIAAAAAAAeAAAAAAAAAAAAAAAAAAEAAAAAAAPAAAAAAAAAAAAAAAAwAA=","home":2795,"c":{"us":[1601,2396,2409,2393,2550,2565,2710,2560,1763,1934,1927,2395,2239,2242,2566,2237,2407],"ca":[1453,1454,1292,1282,1135,1287,1308,1450,1148,1444],"uk":[1339,1498,1497,1022,1181,1496,1180,1338],"au":[6455,7565,7724,6615,6458,7238,7882,7246,7568,6774,7564,6927,7245,7090],"pk":[2795,3266,2794,2637,3425,2638,3106,2953,3265,3267,3110,3109,3108,3426,3107]}};
    var W = M.W, H = M.H, raw = atob(M.land), land = [];
    for (var i = 0; i < W * H; i++) if ((raw.charCodeAt(i >> 3) >> (i & 7)) & 1) land.push(i);
    var clients = [];
    ["us", "uk", "au", "ca", "pk"].forEach(function (k) { M.c[k].forEach(function (idx) { clients.push({ k: k, i: idx, h: (idx * 7919) % 211 }); }); });
    // interleave countries so the beams sweep the globe instead of one country at a time
    clients.sort(function (a, b) { return a.h - b.h; });
    var home = M.home, cell = 1, dpr = 1, cw = 0, ch = 0, t0 = 0, run = false, raf = 0, mx = -1e3, my = -1e3, started = false;
    var chips = {};
    $$("[data-cc]", card).forEach(function (c) { chips[c.getAttribute("data-cc")] = c; });
    function xy(idx) { return [((idx % W) + 0.5) * cell, (Math.floor(idx / W) + 0.5) * cell]; }
    function size() {
      cw = cv.offsetWidth; cell = cw / W; ch = cell * H;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
      cv.style.height = ch + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    var STEP = 70, FLY = 950, pings = [];
    function curve(a, b, k) {
      var d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      var cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2 - d * 0.32, u = 1 - k;
      return [u * u * a[0] + 2 * u * k * cx + k * k * b[0], u * u * a[1] + 2 * u * k * cy + k * k * b[1]];
    }
    function beam(a, b, p, rgb, w) {
      var s = Math.max(0, p - 0.28);
      for (var j = 0; j < 14; j++) {
        var p1 = curve(a, b, s + (p - s) * (j / 14)), p2 = curve(a, b, s + (p - s) * ((j + 1) / 14));
        ctx.strokeStyle = "rgba(" + rgb + "," + (((j + 1) / 14) * 0.9).toFixed(3) + ")";
        ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
      }
      var h = curve(a, b, p);
      ctx.fillStyle = "rgb(" + rgb + ")"; ctx.beginPath(); ctx.arc(h[0], h[1], w * 1.6, 0, 6.283); ctx.fill();
    }
    var AMB = "255,159,46", WHT = "243,242,238";
    function frame(now) {
      var t = reduce ? 1e9 : now - t0;
      ctx.clearRect(0, 0, cw, ch);
      var sm = cw < 520, R = cell * 7, r0 = cell * (sm ? 0.36 : 0.26), base = "rgba(255,255,255,0.16)";
      ctx.fillStyle = base;
      for (var i = 0; i < land.length; i++) {
        var p = xy(land[i]), d = Math.hypot(p[0] - mx, p[1] - my), r = r0;
        if (d < R) { var f = 1 - d / R; r = r0 * (1 + 1.6 * f * f); ctx.fillStyle = "rgba(255,255,255," + (0.16 + 0.5 * f * f).toFixed(3) + ")"; }
        ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 6.283); ctx.fill();
        if (d < R) ctx.fillStyle = base;
      }
      var hp = xy(home), landed = 0;
      for (var c = 0; c < clients.length; c++) {
        var cl = clients[c], st = 400 + c * STEP, k = (t - st) / FLY, tp = xy(cl.i), us = cl.k === "us";
        if (k <= 0) continue;
        if (k < 1) { beam(hp, tp, 1 - Math.pow(1 - k, 3), us ? AMB : WHT, 1.1); continue; }
        landed++;
        if (!cl.done) { cl.done = 1; if (chips[cl.k]) chips[cl.k].classList.add("on"); }
        var age = t - st - FLY, pop = Math.min(1, age / 260), rr = cell * (sm ? 0.85 : 0.5) * (pop < 1 ? 0.4 + 0.9 * Math.sin(pop * 1.9) : 1);
        if (age < 900) {
          ctx.strokeStyle = "rgba(" + (us ? AMB : WHT) + "," + (0.7 * (1 - age / 900)).toFixed(3) + ")"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(tp[0], tp[1], cell * (0.6 + 2.2 * age / 900), 0, 6.283); ctx.stroke();
        }
        ctx.fillStyle = us ? "#ff9f2e" : "#f3f2ee"; ctx.beginPath(); ctx.arc(tp[0], tp[1], rr, 0, 6.283); ctx.fill();
      }
      if (nEl) { var n = landed >= clients.length ? "64+" : String(landed); if (nEl.__n !== n) { nEl.__n = n; nEl.textContent = n; } }
      // after the launch, leads keep travelling home to Islamabad
      if (landed >= clients.length && !reduce) {
        if (!pings.length || now - pings[pings.length - 1].s > 650) pings.push({ s: now, c: clients[(Math.random() * clients.length) | 0] });
        pings = pings.filter(function (q) { return now - q.s < 1500; });
        pings.forEach(function (q) { beam(xy(q.c.i), hp, (now - q.s) / 1500, AMB, 1.3); });
      }
      var pulse = reduce ? 0 : (now / 1400) % 1;
      ctx.strokeStyle = "rgba(" + AMB + "," + (0.8 * (1 - pulse)).toFixed(3) + ")"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(hp[0], hp[1], cell * (0.8 + 3 * pulse), 0, 6.283); ctx.stroke();
      ctx.fillStyle = "#ff9f2e"; ctx.beginPath(); ctx.arc(hp[0], hp[1], cell * 0.62, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#0b0b0c"; ctx.beginPath(); ctx.arc(hp[0], hp[1], cell * 0.24, 0, 6.283); ctx.fill();
      if (run && !reduce) raf = requestAnimationFrame(frame);
    }
    function start() {
      if (run) return;
      run = true;
      if (!started) { started = true; t0 = performance.now(); card.classList.add("is-live"); }
      raf = requestAnimationFrame(frame);
    }
    function stop() { run = false; cancelAnimationFrame(raf); }
    size();
    addEventListener("resize", function () { size(); if (!run) frame(performance.now()); });
    if (reduce) { Object.keys(chips).forEach(function (k) { chips[k].classList.add("on"); }); card.classList.add("is-live"); frame(0); return; }
    if (nEl) nEl.textContent = "0";
    new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }, { rootMargin: "0px 0px -15% 0px" }).observe(card);
    if (fine) {
      card.addEventListener("pointermove", function (e) {
        var b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top;
        var cb = card.getBoundingClientRect();
        card.style.setProperty("--rx", (-((e.clientY - cb.top) / cb.height - 0.5) * 5).toFixed(2) + "deg");
        card.style.setProperty("--ry", (((e.clientX - cb.left) / cb.width - 0.5) * 7).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", function () { mx = my = -1e3; card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
    }
  })();

  if (!desk) return;
  function pins() {
    var g = W.gsap, ST = W.ScrollTrigger; if (!g || !ST) return;
    g.registerPlugin(ST);
    var work = $("[data-x-work]"), track = $("[data-x-work-track]");
    if (work && track) {
      var dist = function () { return Math.max(0, track.scrollWidth - innerWidth); };
      var wt = g.to(track, { x: function () { return -dist(); }, ease: "none", scrollTrigger: { trigger: work, start: "top top", end: function () { return "+=" + dist(); }, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
      W.__xWorkST = wt.scrollTrigger;
    }
    var svc = $("[data-x-svc]"), stage = $("[data-x-svc-stage]");
    if (svc && stage) {
      var chars = $$(".x-ch", stage), cards = $$(".x-scard", stage), coreEl = $("[data-x-core]", stage);
      var tl = g.timeline({ defaults: { ease: "power2.inOut" } });
      g.set(coreEl, { opacity: 0, scale: 0.35 });
      g.set(cards, { opacity: 0, y: 70 });
      tl.to({}, { duration: 0.35 })
        .to(chars, {
          x: function () { return (Math.random() - 0.5) * innerWidth * 1.1; },
          y: function () { return (Math.random() - 0.5) * innerHeight * 1.2; },
          rotation: function () { return (Math.random() - 0.5) * 400; },
          scale: function () { return 0.4 + Math.random() * 1.4; },
          opacity: 0, duration: 1.1, ease: "power2.in", stagger: { each: 0.008, from: "random" },
        }, 0.35)
        .to(coreEl, { opacity: 1, scale: 1, duration: 1.1, ease: "power3.out" }, 0.75)
        .to(cards, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.28 }, 1.6)
        .to({}, { duration: 0.6 });
      ST.create({ trigger: svc, start: "top top", end: "+=260%", pin: stage, scrub: 0.8, animation: tl, anticipatePin: 1 });
    }
    ST.refresh();
  }

  load("gsap.min.js").then(function () { return load("ScrollTrigger.min.js"); }).then(pins).catch(function () {});
})();
