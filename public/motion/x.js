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
    mbtn.setAttribute("aria-expanded", String(open));
    mbtn.querySelector("span").textContent = open ? "Close" : "Menu";
  }
  if (mbtn) mbtn.addEventListener("click", function () { setMenu(mbtn.getAttribute("aria-expanded") !== "true"); });
  $$("[data-x-menu-link]").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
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
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = words.map(function (w, i) { return '<span class="wl" aria-hidden="true"><span style="--i:' + i + '">' + w.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</span></span>"; }).join(" ");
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
  function navCheck() {
    if (!nav) return;
    var under = D.elementFromPoint(vw / 2, 34), sec = under && under.closest(".x-light, .x-dark");
    var l = !!(sec && sec.classList.contains("x-light"));
    if (l !== navLight) { navLight = l; nav.classList.toggle("is-light", l); }
  }

  if (reduce) {
    addEventListener("scroll", navCheck, { passive: true });
    $$("[data-x-split], [data-x-blur], [data-x-cards], [data-x-reveal-img]").forEach(function (el) { el.classList.add("in"); });
    $$("[data-x-field]").forEach(function (c) { field(c, true); });
    var core0 = $("[data-x-core]"); if (core0) sphere(core0, true);
    return;
  }

  /* ---------- Reveals ---------- */
  $$("[data-x-split], [data-x-blur], [data-x-cards], [data-x-reveal-img]").forEach(function (el) { seen(el, function (t) { t.classList.add("in"); }); });
  if (!desk) $$(".x-scard").forEach(function (el) { el.classList.add("x-m-in"); seen(el, function (t) { t.classList.add("in"); }); });

  /* ---------- Hero rotating word ---------- */
  var rot = $("[data-x-rot]");
  if (rot) {
    var rw = $$("span", rot), ri = 0;
    setInterval(function () {
      if (D.hidden || rot.getBoundingClientRect().bottom < 0) return;
      var a = rw[ri]; ri = (ri + 1) % rw.length; var b = rw[ri];
      a.classList.remove("is-on", "is-in"); a.classList.add("is-out");
      b.classList.add("is-on", "is-in");
      rot.setAttribute("aria-label", b.textContent);
      setTimeout(function () { a.classList.remove("is-out"); }, 800);
    }, 3000);
  }

  /* ---------- Line field ---------- */
  function field(cv, still) {
    var soft = cv.dataset.xField === "soft";
    var host = cv.parentElement, ctx = cv.getContext("2d");
    var dpr = Math.min(devicePixelRatio || 1, 1.5), w = 0, h = 0, L = [], t0 = performance.now();
    var mx = -9999, my = -9999, tx = -9999, ty = -9999, down = 0, charge = 0, comets = [], on = false, raf = 0;
    function build() {
      var r = host.getBoundingClientRect(); w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var gap = w < 700 ? 36 : soft ? 34 : 26; L = [];
      for (var y = gap / 2; y < h; y += gap) for (var x = gap / 2; x < w; x += gap) {
        var px = x + (Math.random() - 0.5) * gap * 0.9, py = y + (Math.random() - 0.5) * gap * 0.9;
        L.push({ hx: px, hy: py, x: px, y: py, vx: 0, vy: 0, len: 6 + Math.random() * 12, a: 0.05 + Math.random() * 0.22, amb: Math.random() < 0.025, ang: 0 });
      }
    }
    function flow(x, y, t) { return Math.sin(x * 0.0032 + t * 0.00011) * 1.1 + Math.cos(y * 0.0041 - t * 0.00008) * 1.1 + 0.75; }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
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
    if (still) { draw(0); return; }
    new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }).observe(host);
    D.addEventListener("visibilitychange", function () { D.hidden ? stop() : start(); });
    var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(build, 200); });
    function pos(e) { var r = host.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; }
    host.addEventListener("pointermove", pos);
    host.addEventListener("pointerleave", function () { tx = ty = -9999; down = 0; charge = 0; });
    host.addEventListener("pointerdown", function (e) {
      if (e.target.closest("a,button")) return;
      pos(e); if (mx < -999) { mx = tx; my = ty; } down = 1;
    });
    function release() {
      if (!down) return; down = 0;
      var k = Math.max(0.35, charge);
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = p.x - mx, dy = p.y - my, d = Math.sqrt(dx * dx + dy * dy) || 1;
        if (d < 420) { var f = (1 - d / 420) * 26 * k; p.vx += dx / d * f; p.vy += dy / d * f; }
      }
      comets.push({ x: mx, y: my, vx: 4 + k * 6, vy: -2 + Math.random() * 4, t: 0, ph: Math.random() * 6, tr: [mx, my] });
      charge = 0;
      if (!fine) { tx = ty = -9999; }
    }
    host.addEventListener("pointerup", release);
    host.addEventListener("pointercancel", function () { down = 0; charge = 0; });
  }
  var booted = 0;
  function boot() { if (booted++) return; $$("[data-x-field]").forEach(function (c) { field(c, false); }); }
  // Phones: start the field after the first touch or a short pause, so it never competes with the first paint.
  var wait = desk ? 60 : 2500;
  function arm() { setTimeout(boot, wait); if (!desk) ["touchstart", "scroll"].forEach(function (e) { addEventListener(e, boot, { once: true, passive: true }); }); }
  if (D.readyState === "complete") arm(); else addEventListener("load", arm);

  /* ---------- Services core: a dotted sphere with amber leads orbiting ---------- */
  function sphere(cv, still) {
    var ctx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 1.5), N = desk ? 520 : 320, P = [], s = 0, on = false;
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996;
      P.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    var leads = [0, 1, 2, 3, 4, 5].map(function (k) { return { lat: -0.6 + k * 0.24, sp: 0.9 + k * 0.17, ph: k * 1.3 }; });
    function size() { var b = cv.getBoundingClientRect(); s = b.width; cv.width = Math.round(s * dpr); cv.height = Math.round(s * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function frame(t) {
      ctx.clearRect(0, 0, s, s);
      var a = t * 0.00018, ca = Math.cos(a), sa = Math.sin(a), tilt = 0.38, ct = Math.cos(tilt), stt = Math.sin(tilt), R = s * 0.42, c = s / 2;
      for (var i = 0; i < N; i++) {
        var p = P[i], x = p[0] * ca - p[2] * sa, z = p[0] * sa + p[2] * ca, y = p[1] * ct - z * stt; z = p[1] * stt + z * ct;
        var k = (z + 1.4) / 2.4;
        ctx.fillStyle = "rgba(233,233,230," + (0.08 + k * 0.6).toFixed(3) + ")";
        ctx.fillRect(c + x * R, c + y * R, 1 + k * 1.3, 1 + k * 1.3);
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
  var mq = $("[data-x-marquee]"), mqW = 0, mqX = 0, lastY = scrollY, vel = 0;
  var wipes = $$("[data-x-wipe]").map(function (el) { return { el: el, bars: $$("i", el) }; });
  var rib = $("[data-x-ribbon]"), ribCards = rib ? $$(".x-rib-card", rib) : [], ribA = $("[data-x-rib-a]"), ribB = $("[data-x-rib-b]");
  var ribOn = rib && desk;
  function measure() { if (mq) mqW = mq.firstElementChild.offsetWidth; }
  measure(); addEventListener("resize", measure);
  function tick() {
    var y = scrollY;
    navCheck(); vel += ((y - lastY) - vel) * 0.2; lastY = y;
    if (statement) {
      var r = statement.getBoundingClientRect(), p = clamp(0, 1, (vh * 0.85 - r.top) / (r.height + vh * 0.35));
      var n = Math.round(p * sWords.length);
      for (var i = 0; i < sWords.length; i++) { var o = i < n ? "var(--fg)" : ""; if (sWords[i].style.color !== o) sWords[i].style.color = o; }
    }
    if (mq && mqW) {
      mqX -= 0.6 + Math.abs(vel) * 0.25;
      if (mqX <= -mqW) mqX += mqW;
      mq.style.transform = "translate3d(" + mqX.toFixed(1) + "px,0,0)";
    }
    wipes.forEach(function (w) {
      var r = w.el.getBoundingClientRect(); if (r.top > vh || r.bottom < 0) return;
      var p = clamp(0, 1, (vh - r.top) / (vh * 0.9));
      w.bars.forEach(function (b, i) { b.style.setProperty("--s", (1 - clamp(0, 1, p * 1.8 - i * 0.09)).toFixed(3)); });
    });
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
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* ---------- Desktop pins: horizontal work, services set-piece ---------- */
  if (!desk) return;
  function pins() {
    var g = W.gsap, ST = W.ScrollTrigger; if (!g || !ST) return;
    g.registerPlugin(ST);
    var work = $("[data-x-work]"), track = $("[data-x-work-track]");
    if (work && track) {
      var dist = function () { return Math.max(0, track.scrollWidth - innerWidth); };
      g.to(track, { x: function () { return -dist(); }, ease: "none", scrollTrigger: { trigger: work, start: "top top", end: function () { return "+=" + dist(); }, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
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
