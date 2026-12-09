/*
 * The Lead Machine. One field of particles ("leads") on a fixed canvas behind the hero and the
 * machine section. Scroll moves it through the system:
 *   0 core (hero) > 1 ad clicks, some leaking away > 2 the form > 3 CRM pipeline > 4 instant text >
 *   5 booked in the calendar > 6 job won.
 * Plain WebGL, no library. Shapes are drawn on a small 2D canvas and sampled into particle targets.
 * Captions in [data-machine] switch with the stage even if WebGL is not available.
 */
(function () {
  if (window.__machine) return;
  window.__machine = true;
  var D = document, H = D.documentElement;
  var sec = D.querySelector("[data-machine]");
  var hero = D.querySelector("[data-hero]");
  var cv = D.querySelector("[data-machine-canvas]");
  if (!sec) return;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var caps = [].slice.call(sec.querySelectorAll("[data-cap]"));
  var dots = [].slice.call(sec.querySelectorAll("[data-rail]"));
  var clock = sec.querySelector("[data-mclock]");
  var times = caps.map(function (c) { return c.getAttribute("data-t") || ""; });
  var STAGES = 7;
  var W = innerWidth, Hh = innerHeight, mobile = W < 768;
  var clamp = function (a, b, v) { return v < a ? a : v > b ? b : v; };

  /* ---------- scroll position > stage P (0..6) ---------- */
  function progress() {
    var r = sec.getBoundingClientRect();
    if (r.top > 0) {
      if (!hero) return 0;
      var h = hero.getBoundingClientRect();
      return clamp(0, 1, -h.top / Math.max(1, h.height));
    }
    return 1 + clamp(0, 1, -r.top / Math.max(1, r.height - Hh)) * (STAGES - 2);
  }
  var cur = -1;
  function captions(P) {
    var k = clamp(1, STAGES - 1, Math.round(P));
    if (k === cur) return;
    cur = k;
    caps.forEach(function (c, i) { c.classList.toggle("is-on", i === k - 1); });
    dots.forEach(function (d, i) { d.classList.toggle("is-on", i <= k - 1); });
    if (clock) clock.textContent = times[k - 1] || "";
  }

  var gl = null;
  if (cv && !reduce) {
    try { gl = cv.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: false, powerPreference: "high-performance" }); } catch (e) { gl = null; }
  }
  if (!gl) {
    // Captions only.
    var tick0 = function () { captions(progress()); requestAnimationFrame(tick0); };
    requestAnimationFrame(tick0);
    return;
  }

  /* ---------- shapes ---------- */
  var N = mobile ? 3000 : 7200;
  var SZ = 360;
  var oc = D.createElement("canvas"); oc.width = oc.height = SZ;
  var c2 = oc.getContext("2d", { willReadFrequently: true });
  var BLUE = "#2f6bff", WHITE = "#fff";
  var font = getComputedStyle(D.body).fontFamily || "sans-serif";

  function rr(x, y, w, h, r) { c2.beginPath(); c2.roundRect ? c2.roundRect(x, y, w, h, r) : c2.rect(x, y, w, h); }
  function sample(draw) {
    c2.clearRect(0, 0, SZ, SZ);
    c2.save(); draw(); c2.restore();
    var d = c2.getImageData(0, 0, SZ, SZ).data, pts = [], hi = [];
    for (var y = 0; y < SZ; y += 2) for (var x = 0; x < SZ; x += 2) {
      var o = (y * SZ + x) * 4;
      if (d[o + 3] > 140) { pts.push(x / SZ - 0.5, 0.5 - y / SZ); hi.push(d[o] < 120 && d[o + 2] > 200 ? 1 : 0); }
    }
    var out = new Float32Array(N * 3), h = new Uint8Array(N), n = pts.length / 2;
    for (var i = 0; i < N; i++) {
      var j = (Math.random() * n) | 0;
      out[i * 3] = pts[j * 2] + (Math.random() - 0.5) * 0.004;
      out[i * 3 + 1] = pts[j * 2 + 1] + (Math.random() - 0.5) * 0.004;
      out[i * 3 + 2] = (Math.random() - 0.5) * 0.05;
      h[i] = hi[j];
    }
    return { p: out, hi: h };
  }

  var shapes = [];
  // 0 core: a sphere shell (3D)
  (function () {
    var p = new Float32Array(N * 3), h = new Uint8Array(N), g = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = g * i, k = 0.42 + (Math.random() < 0.12 ? Math.random() * 0.14 : (Math.random() - 0.5) * 0.02);
      p[i * 3] = Math.cos(t) * r * k; p[i * 3 + 1] = y * k; p[i * 3 + 2] = Math.sin(t) * r * k;
      h[i] = Math.random() < 0.16 ? 1 : 0;
    }
    shapes.push({ p: p, hi: h });
  })();
  // 1 clicks: a wide field (animated as rain); ~22% are leaks
  (function () {
    var p = new Float32Array(N * 3), h = new Uint8Array(N);
    for (var i = 0; i < N; i++) {
      p[i * 3] = (Math.random() - 0.5) * 1.5; p[i * 3 + 1] = (Math.random() - 0.5) * 1.3; p[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
      h[i] = Math.random() < 0.22 ? 1 : 0;
    }
    shapes.push({ p: p, hi: h });
  })();
  // The flat shapes are sampled one per task after start, so no single task blocks the page.
  var queue = [];
  // 2 the form
  queue.push(function () {
    c2.strokeStyle = WHITE; c2.fillStyle = WHITE; c2.lineWidth = 5;
    rr(40, 30, 280, 300, 22); c2.stroke();
    c2.font = "700 30px " + font; c2.fillText("Free quote", 70, 92);
    [118, 170, 222].forEach(function (y) { rr(70, y, 220, 36, 9); c2.stroke(); });
    c2.fillStyle = BLUE; rr(70, 274, 220, 40, 12); c2.fill();
  });
  // 3 CRM pipeline: four columns
  queue.push(function () {
    c2.strokeStyle = WHITE; c2.fillStyle = WHITE; c2.lineWidth = 4;
    var counts = [4, 3, 2, 1];
    for (var c = 0; c < 4; c++) {
      var x = 14 + c * 85;
      rr(x, 40, 76, 290, 12); c2.stroke();
      c2.fillRect(x + 12, 58, 40, 8);
      for (var k = 0; k < counts[c]; k++) {
        c2.fillStyle = c === 2 && k === 0 ? BLUE : WHITE;
        rr(x + 9, 82 + k * 58, 58, 46, 8); c2.fill();
        c2.fillStyle = WHITE;
      }
    }
  });
  // 4 instant text: a phone with bubbles
  queue.push(function () {
    c2.strokeStyle = WHITE; c2.fillStyle = WHITE; c2.lineWidth = 6;
    rr(95, 12, 170, 336, 30); c2.stroke();
    rr(150, 26, 60, 10, 5); c2.fill();
    rr(112, 80, 110, 46, 16); c2.fill();
    c2.fillStyle = BLUE; rr(142, 140, 106, 40, 16); c2.fill();
    c2.fillStyle = WHITE; rr(112, 194, 120, 58, 16); c2.fill();
    c2.fillStyle = BLUE; rr(162, 266, 86, 36, 16); c2.fill();
  });
  // 5 booked: a calendar with one day taken
  queue.push(function () {
    c2.strokeStyle = WHITE; c2.fillStyle = WHITE; c2.lineWidth = 5;
    rr(26, 40, 308, 280, 20); c2.stroke();
    c2.fillRect(26, 40, 308, 40);
    for (var r = 0; r < 4; r++) for (var c = 0; c < 6; c++) {
      c2.fillStyle = r === 2 && c === 3 ? BLUE : WHITE;
      rr(44 + c * 47, 98 + r * 52, 32, 34, 7);
      if (r === 2 && c === 3) c2.fill(); else { c2.lineWidth = 3; c2.stroke(); }
    }
  });
  // 6 won: a tick in a ring
  queue.push(function () {
    c2.strokeStyle = WHITE; c2.lineWidth = 16; c2.lineCap = "round"; c2.lineJoin = "round";
    c2.beginPath(); c2.arc(180, 180, 140, 0, Math.PI * 2); c2.stroke();
    c2.strokeStyle = BLUE; c2.lineWidth = 34;
    c2.beginPath(); c2.moveTo(108, 186); c2.lineTo(160, 238); c2.lineTo(256, 132); c2.stroke();
  });

  var ready = 2;
  (function build() {
    if (!queue.length) return;
    shapes.push(sample(queue.shift())); ready = shapes.length;
    setTimeout(build, 60);
  })();

  /* ---------- per-particle constants ---------- */
  var delay = new Float32Array(N), arc = new Float32Array(N), size = new Float32Array(N), ph = new Float32Array(N), tone = new Float32Array(N), vel = new Float32Array(N);
  for (var i = 0; i < N; i++) {
    delay[i] = Math.random(); arc[i] = (Math.random() - 0.3) * 0.9; size[i] = 0.55 + Math.pow(Math.random(), 3) * 1.6;
    ph[i] = Math.random() * 6.283; tone[i] = Math.random(); vel[i] = 0.05 + Math.random() * 0.12;
  }
  // Highlight colour per stage: cobalt, leak red, cobalt..., green for won.
  var HI = [[0.36, 0.48, 1], [1, 0.33, 0.33], [0.36, 0.48, 1], [0.36, 0.48, 1], [0.36, 0.48, 1], [0.36, 0.48, 1], [0.27, 0.86, 0.55]];

  /* ---------- layout: where each stage sits, in px from the viewport centre (y up) ---------- */
  function layout(k) {
    var heroStage = k === 0, s, cx, cy;
    if (mobile) {
      s = heroStage ? Math.min(W * 0.95, Hh * 0.48) : Math.min(W * 0.7, Hh * 0.34);
      cx = 0; cy = heroStage ? Hh * 0.22 : Hh * 0.14;
    } else {
      s = heroStage ? Math.min(W * 0.42, Hh * 0.82) : Math.min(W * 0.36, Hh * 0.6);
      cx = heroStage ? W * 0.24 : W * 0.2; cy = heroStage ? 0 : 0;
    }
    return [cx, cy, s];
  }
  var L = [];
  function relayout() { W = innerWidth; Hh = innerHeight; L = []; for (var k = 0; k < STAGES; k++) L.push(layout(k)); }

  /* ---------- GL ---------- */
  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  var prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER,
    "attribute vec3 p;attribute vec4 c;uniform vec2 r;uniform float d;varying vec3 v;varying float a;" +
    "void main(){float s=1100./(1100.-p.z);vec2 q=p.xy*s/(r*.5);gl_Position=vec4(q,0.,1.);" +
    "gl_PointSize=c.a*d*s*3.1;v=c.rgb;a=clamp(s*.9,.25,1.2);}"));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER,
    "precision mediump float;varying vec3 v;varying float a;uniform float o;" +
    "void main(){vec2 u=gl_PointCoord-.5;float e=smoothstep(.5,.1,length(u));gl_FragColor=vec4(v*e*a*o,e*a*o);}"));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  var aP = gl.getAttribLocation(prog, "p"), aC = gl.getAttribLocation(prog, "c");
  var uR = gl.getUniformLocation(prog, "r"), uD = gl.getUniformLocation(prog, "d"), uO = gl.getUniformLocation(prog, "o");
  var pos = new Float32Array(N * 3), col = new Float32Array(N * 4);
  var bP = gl.createBuffer(), bC = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, bP); gl.bufferData(gl.ARRAY_BUFFER, pos.byteLength, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(aP); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, bC); gl.bufferData(gl.ARRAY_BUFFER, col.byteLength, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(aC); gl.vertexAttribPointer(aC, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
  gl.clearColor(0, 0, 0, 0);

  var dpr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2);
  function resize() {
    relayout();
    cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(uR, W, Hh); gl.uniform1f(uD, dpr);
  }
  resize();
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { mobile = innerWidth < 768; resize(); }, 150); });

  var mx = 0, my = 0, tmx = 0, tmy = 0;
  addEventListener("pointermove", function (e) { tmx = e.clientX / W - 0.5; tmy = e.clientY / Hh - 0.5; }, { passive: true });

  /* ---------- per-frame ---------- */
  function stagePoint(k, i, t, out) {
    var s = shapes[k].p, l = L[k], x = s[i * 3], y = s[i * 3 + 1], z = s[i * 3 + 2];
    if (k === 0) { // spin the sphere
      var a = t * 0.18, ca = Math.cos(a), sa = Math.sin(a), x2 = x * ca - z * sa; z = x * sa + z * ca; x = x2;
      var b = 0.35, cb = Math.cos(b), sb = Math.sin(b), y2 = y * cb - z * sb; z = y * sb + z * cb; y = y2;
    } else if (k === 1) { // rain; leaks fall out of the bottom
      var leak = shapes[1].hi[i], v = vel[i] * (leak ? 2.2 : 1);
      y = ((y + 0.65 - t * v) % 1.3 + 1.3) % 1.3 - 0.65;
      if (leak) y -= 0.15;
    }
    out[0] = l[0] + x * l[2]; out[1] = l[1] + y * l[2]; out[2] = z * l[2];
  }
  var lastLift = 0, A = [0, 0, 0], B = [0, 0, 0], opacity = 0, t0 = performance.now(), running = true;
  function frame(now) {
    requestAnimationFrame(frame);
    var P = progress();
    captions(P);
    if (ready < STAGES) P = Math.min(P, ready - 1);
    // Fade the field out after the machine section, and in at load.
    var r = sec.getBoundingClientRect();
    var want = r.bottom < Hh * 0.2 ? clamp(0, 1, r.bottom / (Hh * 0.2)) : 1;
    // Past the end of the section the field scrolls away with it instead of staying fixed.
    var lift = Math.min(0, r.bottom - Hh);
    if (lift !== lastLift) { cv.style.transform = lift ? "translate3d(0," + lift + "px,0)" : ""; lastLift = lift; }
    opacity += (want - opacity) * 0.08;
    var vis = opacity > 0.01;
    cv.style.opacity = vis ? "1" : "0";
    if (!vis || D.hidden) return;
    var t = (now - t0) / 1000;
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
    var k = Math.min(ready - 2, Math.floor(P)), f = P - k;
    var g = clamp(0, 1, (f - 0.22) / 0.56); // hold each shape a moment before moving on
    var yaw = mx * 0.5 + (P < 1 ? 0 : Math.sin(t * 0.3) * 0.08), pitch = my * 0.3;
    var cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    var la = L[k], lb = L[k + 1], hA = HI[k], hB = HI[k + 1], sA = shapes[k].hi, sB = shapes[k + 1].hi;
    for (var i = 0; i < N; i++) {
      var e = clamp(0, 1, (g - delay[i] * 0.4) / 0.6); e = e * e * (3 - 2 * e);
      stagePoint(k, i, t, A); stagePoint(k + 1, i, t, B);
      var cx = la[0] + (lb[0] - la[0]) * e, cy = la[1] + (lb[1] - la[1]) * e;
      var x = A[0] + (B[0] - A[0]) * e - cx, y = A[1] + (B[1] - A[1]) * e - cy, z = A[2] + (B[2] - A[2]) * e;
      z += Math.sin(Math.PI * e) * arc[i] * lb[2];
      var w = Math.sin(t * 0.9 + ph[i]) * 0.006 * lb[2];
      x += w; y += Math.cos(t * 0.7 + ph[i]) * 0.006 * lb[2];
      // rotate about the shape centre
      var x2 = x * cyw - z * syw, z2 = x * syw + z * cyw;
      var y2 = y * cp - z2 * sp, z3 = y * sp + z2 * cp;
      pos[i * 3] = cx + x2; pos[i * 3 + 1] = cy + y2; pos[i * 3 + 2] = z3;
      // colour: highlighted particles take the stage colour, the rest a cool white
      var ha = sA[i], hb = sB[i], m = ha + (hb - ha) * e;
      var hr = hA[0] + (hB[0] - hA[0]) * e, hg = hA[1] + (hB[1] - hA[1]) * e, hbl = hA[2] + (hB[2] - hA[2]) * e;
      var wr = 0.62 + tone[i] * 0.25, wg = 0.68 + tone[i] * 0.22, wb = 0.95;
      var o = i * 4, br = 0.8 + tone[i] * 0.5;
      col[o] = (wr + (hr * 1.2 - wr) * m) * br; col[o + 1] = (wg + (hg * 1.2 - wg) * m) * br; col[o + 2] = (wb + (hbl * 1.2 - wb) * m) * br;
      col[o + 3] = size[i] * (1 + m * 0.6);
    }
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, bP); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);
    gl.bindBuffer(gl.ARRAY_BUFFER, bC); gl.bufferSubData(gl.ARRAY_BUFFER, 0, col);
    gl.uniform1f(uO, opacity);
    gl.drawArrays(gl.POINTS, 0, N);
    if (running) { running = false; H.classList.add("machine-on"); }
  }
  requestAnimationFrame(frame);
})();
