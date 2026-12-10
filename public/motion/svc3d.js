/* Service pages: one 3D dot object per service, drawn on a 2D canvas (no WebGL, no library).
   Same language as the homepage core: depth-shaded dots, amber for leads.
   <canvas data-svc3d="scan|radar|network|pipeline|helix|neural|layers|funnel|stairs" data-svc3d-theme="dark|light" [data-svc3d-scroll]>
   Also drives the scroll progress line on "How it works" steps. */
(function () {
  var W = window, D = document;
  if (W.__svc3d) return;
  W.__svc3d = 1;
  var reduce = W.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = W.matchMedia && matchMedia("(pointer: fine)").matches;
  var Q = innerWidth < 768 ? 0.6 : 1; // fewer dots on phones
  var PI = Math.PI, TAU = PI * 2;

  function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
  function n(k) { return Math.max(6, Math.round(k * Q)); }
  function frac(x) { return x - Math.floor(x); }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function knn(P, k) {
    var E = [], seen = {};
    for (var i = 0; i < P.length; i++) {
      var d = [];
      for (var j = 0; j < P.length; j++) if (j !== i) {
        var dx = P[i][0] - P[j][0], dy = P[i][1] - P[j][1], dz = P[i][2] - P[j][2];
        d.push([dx * dx + dy * dy + dz * dz, j]);
      }
      d.sort(function (a, b) { return a[0] - b[0]; });
      for (var m = 0; m < k; m++) { var a = Math.min(i, d[m][1]), b = Math.max(i, d[m][1]), key = a + "-" + b; if (!seen[key]) { seen[key] = 1; E.push([a, b]); } }
    }
    return E;
  }
  // points along a rectangle in the plane z = z0
  function rect(out, x0, y0, w, h, z0, step) {
    var nx = Math.max(2, Math.round(w / step)), ny = Math.max(2, Math.round(h / step)), i;
    for (i = 0; i < nx; i++) { out.push([x0 + (w * i) / nx, y0, z0]); out.push([x0 + w - (w * i) / nx, y0 + h, z0]); }
    for (i = 0; i < ny; i++) { out.push([x0 + w, y0 + (h * i) / ny, z0]); out.push([x0, y0 + h - (h * i) / ny, z0]); }
  }
  function line(out, a, b, k) { for (var i = 0; i <= k; i++) { var f = i / k; out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]); } }

  /* ---------- the shapes. draw(t, dot, seg): dot(x,y,z, amber, size, alpha), seg(a, b, amber, alpha) ---------- */
  var SHAPES = {
    // Free audit: a website page, a scan beam running down it and a lens stopping on each lead leak
    scan: function () {
      var P = [], C = [], W0 = 1.5, H0 = 1.9, x0 = -W0 / 2, y0 = -H0 / 2, i, j, R = rng(7);
      rect(P, x0, y0, W0, H0, 0, 0.05);                                    // the page
      line(P, [x0, y0 + 0.2, 0], [x0 + W0, y0 + 0.2, 0], n(30));           // browser bar
      for (i = 0; i < 3; i++) P.push([x0 + 0.08 + i * 0.07, y0 + 0.1, 0]);
      rect(P, x0 + 0.12, y0 + 0.34, W0 - 0.24, 0.42, 0, 0.06);             // hero block
      // content rows: short dashed lines, the copy and forms of the page
      for (j = 0; j < 7; j++) {
        var yy = y0 + 0.9 + j * 0.13, len = (0.5 + R() * 0.7) * (W0 - 0.24);
        for (i = 0; i < n(len * 26); i++) C.push([x0 + 0.12 + (len * i) / n(len * 26), yy, 0]);
      }
      var leaks = [[x0 + 0.95, y0 + 0.55], [x0 + 0.4, y0 + 1.16], [x0 + 1.1, y0 + 1.55]];
      return {
        tilt: 0.42, yaw: function (t) { return -0.42 + Math.sin(t * 0.00025) * 0.22; },
        draw: function (t, dot) {
          var u = frac(t * 0.00018), by = y0 + u * H0, i;
          for (i = 0; i < P.length; i++) dot(P[i][0], P[i][1], P[i][2], 0, 1, 0.75);
          for (i = 0; i < C.length; i++) { var d = Math.abs(C[i][1] - by); dot(C[i][0], C[i][1], 0, d < 0.06 ? 1 : 0, d < 0.06 ? 1.5 : 1, d < 0.06 ? 1 : 0.45); }
          // the beam, floating just above the page
          for (i = 0; i <= n(44); i++) dot(x0 + (W0 * i) / n(44), by, 0.05, 1, 1.1, 0.9);
          // each leak lights up once the beam has passed it, and the lens rests on the latest one
          var last = -1;
          leaks.forEach(function (l, q) {
            if (by > l[1]) { last = q; var b = 0.6 + 0.4 * Math.sin(t * 0.006 + q); dot(l[0], l[1], 0.02, 1, 2.6 * b + 1, 1); }
          });
          if (last >= 0) {
            var L = leaks[last], m = n(36), rr = 0.17;
            for (i = 0; i < m; i++) { var a = (i / m) * TAU; dot(L[0] + Math.cos(a) * rr, L[1] + Math.sin(a) * rr, 0.14, 1, 1, 0.85); }
            for (i = 1; i <= 8; i++) dot(L[0] + rr * 0.7 + i * 0.025, L[1] + rr * 0.7 + i * 0.025, 0.14, 1, 1.1, 0.85);
          }
        },
      };
    },
    // Google Ads: a radar target, a pulse sweeping out and a lead dropping onto the bullseye
    radar: function () {
      var P = [], Y = -0.2, i, r;
      for (r = 1; r <= 6; r++) { var rr = r / 6, m = n(18 + rr * 60); for (i = 0; i < m; i++) { var a = (i / m) * TAU; P.push([Math.cos(a) * rr, Y, Math.sin(a) * rr]); } }
      for (i = -12; i <= 12; i++) { if (i) { P.push([i / 12, Y, 0]); P.push([0, Y, i / 12]); } }
      for (i = 0; i < 16; i++) P.push([0, Y + 0.08 + i * 0.065, 0]);
      var hits = [[0.5, 0.33], [-0.66, 0.5], [0.16, -0.83], [-0.4, -0.5]];
      return {
        tilt: 0.62, yaw: function (t) { return t * 0.00012; },
        draw: function (t, dot) {
          for (var i = 0; i < P.length; i++) dot(P[i][0], P[i][1], P[i][2]);
          var u = frac(t * 0.00032), pr = u * 1.08, m = n(60);
          for (var j = 0; j < m; j++) { var a = (j / m) * TAU; dot(Math.cos(a) * pr, Y, Math.sin(a) * pr, 1, 0.9, (1 - u) * 0.85); }
          var f = frac(t * 0.00045), y = Y + 1.1 - ease(f / 0.8) * 1.1;
          dot(0, y, 0, 1, 3.2, f < 0.92 ? 1 : (1 - f) / 0.08);
          for (var k = 1; k < 6; k++) dot(0, y + k * 0.04, 0, 1, 1.4, (1 - k / 6) * 0.6);
          hits.forEach(function (h, q) { var b = frac(t * 0.0004 + q * 0.27); dot(h[0], Y, h[1], 1, 2 + b * 2, b < 0.5 ? b * 2 : (1 - b) * 2); });
        },
      };
    },
    // Meta Ads: an audience network, signals running along the connections
    network: function () {
      var R = rng(7), P = [], i;
      while (P.length < n(80)) { var x = R() * 2 - 1, y = R() * 2 - 1, z = R() * 2 - 1, d = x * x + y * y + z * z; if (d < 1 && d > 0.08) P.push([x * 1.02, y * 0.9, z * 1.02]); }
      var E = knn(P, 2);
      return {
        tilt: 0.2, yaw: function (t) { return t * 0.00014; },
        draw: function (t, dot, seg) {
          for (i = 0; i < E.length; i++) seg(P[E[i][0]], P[E[i][1]], 0, 0.16);
          for (i = 0; i < P.length; i++) dot(P[i][0], P[i][1], P[i][2], 0, 1.7);
          for (var k = 0; k < 9; k++) {
            var s = t / 900 + k * 0.41, slot = Math.floor(s), f = frac(s), e = E[(slot * 31 + k * 17) % E.length], a = P[e[0]], b = P[e[1]];
            seg(a, b, 1, (1 - f) * 0.55);
            dot(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, 1, 2.6);
            if (f > 0.85) dot(b[0], b[1], b[2], 1, 3.4, (f - 0.85) / 0.15);
          }
        },
      };
    },
    // GoHighLevel: a five-stage pipeline, leads moving from stage to stage
    pipeline: function () {
      var P = [], i, S = 5, X = function (s) { return -1 + s * 0.5; };
      for (i = 0; i < S; i++) {
        rect(P, X(i) - 0.19, -0.62, 0.38, 1.24, 0, 0.07 / Q);
        for (var c2 = 0; c2 < 4; c2++) { var y = 0.42 - c2 * 0.3; line(P, [X(i) - 0.13, y, 0.06], [X(i) + 0.13, y, 0.06], n(6)); }
      }
      return {
        tilt: 0.18, yaw: function (t) { return Math.sin(t * 0.00028) * 0.55; },
        draw: function (t, dot) {
          for (var i = 0; i < P.length; i++) dot(P[i][0], P[i][1], P[i][2], 0, 0.9);
          for (var k = 0; k < 8; k++) {
            var u = frac(t * 0.00011 + k / 8) * S, s = Math.floor(u), f = u - s, hop = ease((f - 0.62) / 0.38);
            var x = X(s) + (s < S - 1 ? hop * 0.5 : 0), y = 0.42 - (k % 4) * 0.3 + Math.sin(hop * PI) * 0.12;
            var a = s === S - 1 ? 1 - ease((f - 0.5) / 0.5) : 1;
            dot(x, y, 0.12, 1, 3, a);
            dot(x - 0.05, y, 0.12, 1, 1.4, a * 0.4);
          }
        },
      };
    },
    // Automation: a double helix turning, follow-ups running along it
    helix: function () {
      // upright, DNA-style: x below is the height along the axis
      var m = n(110), Rr = 0.42, TW = 3.6;
      function at(x, st, ph) { var a = x * TW + ph + st * PI; return [Math.cos(a) * Rr, x, Math.sin(a) * Rr]; }
      return {
        tilt: 0.16, yaw: function () { return 0; },
        draw: function (t, dot) {
          var ph = t * 0.0008, i, s, p;
          for (s = 0; s < 2; s++) for (i = 0; i < m; i++) { p = at(-1 + (i * 2) / (m - 1), s, ph); dot(p[0], p[1], p[2], 0, 1.25); }
          // rungs as short dotted bridges between the two strands
          for (i = 2; i < m; i += 6) {
            var x = -1 + (i * 2) / (m - 1), a = at(x, 0, ph), b = at(x, 1, ph);
            for (var q = 1; q < 6; q++) { var f = q / 6; dot(a[0] + (b[0] - a[0]) * f, x, a[2] + (b[2] - a[2]) * f, 0, 0.7, 0.7); }
          }
          // follow-ups running along the strands, each with a short trail
          for (var k = 0; k < 4; k++) {
            var px = -1 + frac(t * 0.0002 + k / 4) * 2, st = k % 2;
            for (var r = 0; r < 8; r++) { p = at(px - r * 0.025, st, ph); dot(p[0], p[1], p[2], 1, r ? 1.5 : 3, 1 - r / 8); }
          }
        },
      };
    },
    // AI Solutions: a neural sphere, thoughts firing across it
    neural: function () {
      var P = [], C = [], R = rng(11), m = n(150), i;
      for (i = 0; i < m; i++) { var y = 1 - (i / (m - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996; P.push([Math.cos(th) * r * 0.98, y * 0.98, Math.sin(th) * r * 0.98]); }
      for (i = 0; i < n(46); i++) { var a = R() * TAU, b = Math.acos(R() * 2 - 1), rr = 0.12 + R() * 0.2; C.push([Math.sin(b) * Math.cos(a) * rr, Math.cos(b) * rr, Math.sin(b) * Math.sin(a) * rr]); }
      var E = knn(P, 3);
      return {
        tilt: 0.3, yaw: function (t) { return t * 0.00015; },
        draw: function (t, dot, seg) {
          for (i = 0; i < E.length; i++) seg(P[E[i][0]], P[E[i][1]], 0, 0.1);
          for (i = 0; i < P.length; i++) dot(P[i][0], P[i][1], P[i][2], 0, 1.1);
          var pulse = 0.75 + Math.sin(t * 0.003) * 0.25;
          for (i = 0; i < C.length; i++) dot(C[i][0], C[i][1], C[i][2], 1, 1.2, pulse * 0.8);
          for (var k = 0; k < 12; k++) {
            var s = t / 650 + k * 0.29, slot = Math.floor(s), f = frac(s), e = E[(slot * 53 + k * 29) % E.length], a2 = P[e[0]], b2 = P[e[1]];
            seg(a2, b2, 1, (1 - f) * 0.7);
            dot(a2[0], a2[1], a2[2], 1, 2.4, 1 - f);
            if (k % 3 === 0) seg([0, 0, 0], a2, 1, (1 - f) * 0.18);
          }
        },
      };
    },
    // Websites: page layers drifting apart, a cursor heading for the button
    layers: function () {
      var planes = [], i;
      for (i = 0; i < 4; i++) {
        var p = [], st = 0.075 / Q;
        rect(p, -0.75, -0.55, 1.5, 1.1, 0, st);
        line(p, [-0.75, 0.42, 0], [0.75, 0.42, 0], n(22));
        if (i === 3) {
          line(p, [-0.6, 0.22, 0], [0.25, 0.22, 0], n(14));
          line(p, [-0.6, 0.1, 0], [0.05, 0.1, 0], n(10));
          rect(p, 0.2, -0.42, 0.42, 0.42, 0, st);
          line(p, [-0.6, -0.08, 0], [0.0, -0.08, 0], n(9));
        } else {
          line(p, [-0.6, 0.18, 0], [0.4, 0.18, 0], n(14));
          line(p, [-0.6, -0.05, 0], [0.2, -0.05, 0], n(12));
        }
        planes.push(p);
      }
      var btn = []; rect(btn, -0.6, -0.4, 0.42, 0.14, 0, 0.04 / Q);
      return {
        tilt: 0.32, yaw: function (t) { return -0.6 + Math.sin(t * 0.00025) * 0.3; },
        draw: function (t, dot) {
          var sep = 0.3 + Math.sin(t * 0.0008) * 0.1;
          for (var k = 0; k < 4; k++) { var z = (k - 1.5) * sep, p = planes[k]; for (var j = 0; j < p.length; j++) dot(p[j][0], p[j][1], z, 0, k === 3 ? 1.1 : 0.8); }
          var zf = 1.5 * sep, u = frac(t * 0.00028), g = ease(u / 0.7), cx = 0.5 + (-0.4 - 0.5) * g, cy = 0.3 + (-0.33 - 0.3) * g;
          var lit = u > 0.7 ? 1 - (u - 0.7) / 0.3 : 0.25;
          for (var b = 0; b < btn.length; b++) dot(btn[b][0], btn[b][1], zf, 1, 1.4, 0.35 + lit * 0.65);
          dot(cx, cy, zf + 0.02, 1, 3.2, 1);
          for (var q = 1; q < 6; q++) { var gg = ease(Math.max(0, u - q * 0.02) / 0.7); dot(0.5 + (-0.9) * gg, 0.3 + (-0.63) * gg, zf + 0.02, 1, 1.3, (1 - q / 6) * 0.5); }
        },
      };
    },
    // Lead generation: a funnel, many visitors in, qualified leads out of the bottom
    funnel: function () {
      var P = [], i, rad = function (y) { return 0.16 + 0.86 * Math.pow(Math.max(0, (y + 0.55) / 1.45), 1.25); };
      for (i = 0; i < 11; i++) { var y = 0.9 - i * 0.145, r = rad(y), m = n(14 + r * 64); for (var j = 0; j < m; j++) { var a = (j / m) * TAU; P.push([Math.cos(a) * r, y, Math.sin(a) * r]); } }
      for (i = 0; i < 3; i++) { var ys = -0.7 - i * 0.12, mm = n(16); for (var q = 0; q < mm; q++) { var aa = (q / mm) * TAU; P.push([Math.cos(aa) * 0.16, ys, Math.sin(aa) * 0.16]); } }
      var N = n(34);
      return {
        tilt: 0.42, yaw: function (t) { return t * 0.00016; },
        draw: function (t, dot) {
          for (var i = 0; i < P.length; i++) dot(P[i][0], P[i][1], P[i][2], 0, 0.95);
          for (var k = 0; k < N; k++) {
            var u = frac(t * 0.00016 + k / N), y = 1.15 - u * 2.1, keep = k % 4 === 0;
            if (!keep && y < -0.5) continue;
            var r = (y > 0.9 ? 1.05 : rad(Math.max(-0.55, y)) * 0.8), a = k * 2.4 + u * 9;
            var al = y > 0.9 ? (1.15 - y) / 0.25 : !keep && y < -0.35 ? (y + 0.5) / 0.15 : 1;
            dot(Math.cos(a) * r, y, Math.sin(a) * r, keep && y < 0.2 ? 1 : 0, keep && y < 0.2 ? 3 : 2, al);
          }
        },
      };
    },
    // Consulting: audit, plan, train, review, a lead climbing step by step
    stairs: function () {
      var C = [], plat = [], i;
      for (i = 0; i < 4; i++) {
        var c = [-0.66 + i * 0.44, -0.5 + i * 0.34, 0], p = [], m = n(10);
        for (var j = 0; j < m; j++) { var f = j / m; p.push([c[0] - 0.21 + 0.42 * f, c[1], c[2] - 0.21]); p.push([c[0] + 0.21, c[1], c[2] - 0.21 + 0.42 * f]); p.push([c[0] + 0.21 - 0.42 * f, c[1], c[2] + 0.21]); p.push([c[0] - 0.21, c[1], c[2] + 0.21 - 0.42 * f]); }
        line(p, [c[0] - 0.15, c[1], c[2]], [c[0] + 0.15, c[1], c[2]], 6);
        line(p, [c[0], c[1], c[2] - 0.15], [c[0], c[1], c[2] + 0.15], 6);
        C.push(c); plat.push(p);
      }
      var rise = [];
      for (i = 0; i < 3; i++) line(rise, [C[i][0] + 0.21, C[i][1], 0], [C[i][0] + 0.21, C[i + 1][1], 0], 7);
      return {
        tilt: 0.5, yaw: function (t) { return -0.3 + Math.sin(t * 0.0002) * 0.25; },
        draw: function (t, dot) {
          var u = frac(t * 0.00012) * 4.6, s = Math.min(3, Math.floor(u)), f = u - Math.floor(u);
          for (var k = 0; k < 4; k++) { var on = k < s || (k === s && f > 0.15) || u >= 4; for (var j = 0; j < plat[k].length; j++) dot(plat[k][j][0], plat[k][j][1], plat[k][j][2], on ? 1 : 0, on ? 1.2 : 1, on ? 0.9 : 1); }
          for (var r = 0; r < rise.length; r++) dot(rise[r][0], rise[r][1], rise[r][2], 0, 0.8, 0.6);
          var a = C[s], b = C[Math.min(3, s + 1)], g = s < 3 && u < 4 ? ease((f - 0.55) / 0.45) : 0;
          var x = a[0] + (b[0] - a[0]) * g, y = a[1] + (b[1] - a[1]) * g + Math.sin(g * PI) * 0.22;
          dot(x, y + 0.07, 0, 1, 3.4, u >= 4 ? 1 - (u - 4) / 0.6 : 1);
        },
      };
    },
  };

  /* ---------- renderer ---------- */
  function mount(cv) {
    var make = SHAPES[cv.getAttribute("data-svc3d")];
    if (!make || cv.__on) return;
    cv.__on = 1;
    var sh = make(), ctx = cv.getContext("2d"), dpr = Math.min(W.devicePixelRatio || 1, 2), w = 0, h = 0;
    var light = cv.getAttribute("data-svc3d-theme") === "light", INK = light ? "22,24,28" : "236,236,233", AMB = "255,159,46";
    var useScroll = cv.hasAttribute("data-svc3d-scroll"), host = cv.closest("header") || cv.parentNode;
    var px = 0, py = 0, tx = 0, ty = 0, sc = 0, on = false, raf = 0;
    var yaw = 0, cy = 1, sy = 0, cp = 1, sp = 0, R = 1, ox = 0, oy = 0, ds = 1;
    function size() { w = cv.clientWidth; h = cv.clientHeight; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); R = Math.min(w, h) * 0.4; ox = w / 2; oy = h / 2; ds = Math.max(0.7, Math.min(1.4, Math.min(w, h) / 420)); }
    function proj(x, y, z, o) {
      var X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y * cp - Z * sp; Z = y * sp + Z * cp;
      var f = 3.4 / (3.4 - Z);
      o[0] = ox + X * R * f; o[1] = oy - Y * R * f; o[2] = Math.max(0, Math.min(1, (Z + 1.2) / 2.4)); o[3] = f;
    }
    var A = [0, 0, 0, 0], B = [0, 0, 0, 0];
    function dot(x, y, z, amber, size, alpha) {
      proj(x, y, z, A);
      var k = A[2], al = alpha == null ? 1 : alpha;
      if (al <= 0.01) return;
      var r = (amber ? (size || 2) : (0.45 + k * 1.05) * (size || 1)) * ds * A[3] * 0.9;
      if (amber) {
        ctx.fillStyle = "rgba(" + AMB + "," + (al * (0.45 + k * 0.55)).toFixed(3) + ")";
        if (size > 2.2) { ctx.globalAlpha = 0.18 * al; ctx.beginPath(); ctx.arc(A[0], A[1], r * 3, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
      } else ctx.fillStyle = "rgba(" + INK + "," + (al * (light ? 0.12 + k * 0.6 : 0.08 + k * 0.72)).toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(A[0], A[1], r, 0, TAU); ctx.fill();
    }
    function seg(a, b, amber, alpha) {
      proj(a[0], a[1], a[2], A); proj(b[0], b[1], b[2], B);
      var k = (A[2] + B[2]) / 2;
      ctx.strokeStyle = "rgba(" + (amber ? AMB : INK) + "," + ((alpha == null ? 0.2 : alpha) * (0.35 + k * 0.65)).toFixed(3) + ")";
      ctx.lineWidth = amber ? 1.1 : 0.7;
      ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
    }
    function frame(t) {
      if (!w) return;
      px += (tx - px) * 0.06; py += (ty - py) * 0.06;
      yaw = sh.yaw(t) + px * 0.5 + sc * 1.6;
      var pitch = sh.tilt + py * 0.25;
      cy = Math.cos(yaw); sy = Math.sin(yaw); cp = Math.cos(pitch); sp = Math.sin(pitch);
      ctx.clearRect(0, 0, w, h);
      sh.draw(t, dot, seg);
    }
    function loop(t) { frame(t); if (on) raf = requestAnimationFrame(loop); }
    function start() { if (!on && !D.hidden) { on = true; raf = requestAnimationFrame(loop); } }
    function stop() { on = false; cancelAnimationFrame(raf); }
    size();
    var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { size(); if (!on) frame(4200); }, 150); });
    if (reduce) { frame(4200); return; }
    if (fine && !useScroll && host) {
      host.addEventListener("pointermove", function (e) { var r = cv.getBoundingClientRect(); tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width))); ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height))); });
      host.addEventListener("pointerleave", function () { tx = ty = 0; });
    }
    if (useScroll) {
      var upd = function () { var m = D.documentElement.scrollHeight - innerHeight; sc = m > 0 ? scrollY / m : 0; };
      addEventListener("scroll", upd, { passive: true }); upd();
    }
    new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }).observe(cv);
    D.addEventListener("visibilitychange", function () { D.hidden ? stop() : (cv.getBoundingClientRect().bottom > 0 && start()); });
  }

  /* ---------- "How it works" steps: an amber line fills as you read ---------- */
  function steps(ol) {
    ol.setAttribute("data-steps-on", "");
    var lis = [].slice.call(ol.children);
    if (reduce) { ol.style.setProperty("--p", "1"); lis.forEach(function (li) { li.classList.add("is-on"); }); return; }
    var vis = false;
    function upd() {
      if (!vis) return;
      var r = ol.getBoundingClientRect(), mark = innerHeight * 0.62;
      ol.style.setProperty("--p", Math.max(0, Math.min(1, (mark - r.top) / r.height)).toFixed(3));
      lis.forEach(function (li) { var b = li.getBoundingClientRect(); li.classList.toggle("is-on", b.top + 14 < mark); });
    }
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; upd(); }).observe(ol);
    addEventListener("scroll", upd, { passive: true });
    addEventListener("resize", upd);
  }

  function boot() {
    [].forEach.call(D.querySelectorAll("canvas[data-svc3d]"), function (cv) { if (cv.offsetParent !== null) mount(cv); });
    [].forEach.call(D.querySelectorAll(".x-doc-article .x-doc-steps"), steps);
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", boot); else boot();
})();
