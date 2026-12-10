/*
 * Hero core: thousands of short light needles swirling around a sphere, drawn in one instanced WebGL2 call.
 * All motion runs in the vertex shader from a handful of uniforms, so nothing is uploaded per frame.
 * Drag to spin. Hold to charge (it tightens, spins faster and warms to amber). Release to blast it apart;
 * it pulls itself back together. A quick tap sends a small pulse and asks the page for the next headline word.
 * window.__core3d(canvas, { still }) returns false when WebGL2 is missing, so the caller can fall back.
 */
(function () {
  var VS = [
    "#version 300 es",
    "precision highp float;",
    "in vec2 aCorner; in vec3 aHome; in vec4 aRnd;",
    "uniform mat3 uRot; uniform vec2 uCenter, uMouse; uniform vec3 uBlastDir;",
    "uniform float uTime, uCharge, uBlastT, uBlastK, uPulseT, uScroll, uIntro, uScale, uFocal, uAspect, uLine, uMouseOn;",
    "out float vA; out vec3 vC; out float vX;",
    "vec3 proj(vec3 p) { float z = uFocal - p.z; vec2 s = p.xy * (uFocal / z) * uScale; return vec3(s.x / uAspect + uCenter.x, s.y + uCenter.y, z); }",
    "void main() {",
    "  float r = length(aHome); vec3 n = aHome / r; float halo = step(1.2, r);",
    "  float rr = r * (1.0 + 0.035 * sin(uTime * 0.9 + aRnd.x * 6.2832)) * (1.0 - 0.24 * uCharge * (1.0 - halo));",
    "  float b = uBlastK * (1.0 - exp(-7.0 * uBlastT)) * exp(-1.15 * uBlastT);",
    "  float pu = 0.16 * sin(clamp(uPulseT * 3.2 - (1.0 - n.y) * 1.2, 0.0, 3.1416)) * step(0.0, uPulseT);",
    "  vec3 nw = uRot * n; vec3 p = nw * (rr + pu * (1.0 - halo));",
    "  float face = 0.5 + 0.5 * max(dot(nw, uBlastDir), 0.0);",
    "  p += nw * b * (0.4 + 1.3 * aRnd.y) * face + (aRnd.zwy - 0.5) * b * 0.5;",
    "  p += nw * (uScroll * (0.3 + aRnd.y * 1.4) + uIntro * (0.4 + 2.0 * aRnd.y));",
    "  p.z = min(p.z, uFocal - 1.6);",
    "  vec3 ax = normalize(vec3(sin(uTime * 0.13) * 0.5, 1.0, cos(uTime * 0.11) * 0.4));",
    "  vec3 t = normalize(cross(nw, ax) + 1e-4);",
    "  t = normalize(t + 0.45 * cross(nw, t) * sin(aRnd.x * 11.0 + uTime * 0.45 + n.y * 3.0));",
    "  vec3 sp = proj(p); vec2 d = (sp.xy - uMouse) * vec2(uAspect, 1.0); float md = length(d);",
    "  float f = uMouseOn * smoothstep(0.42, 0.0, md);",
    "  p += nw * f * (0.22 + 0.45 * uCharge) * (1.0 - halo * 0.6);",
    "  vec3 sw = normalize(vec3(-d.y, d.x, 0.15) + 1e-4);",
    "  t = normalize(mix(t, sw, f * 0.85));",
    "  float len = (0.016 + 0.028 * aRnd.z) * (1.0 + f * 1.4 + b * 0.5 + uCharge * 0.6) * (1.0 + halo * 0.4);",
    "  vec3 a = proj(p - t * len), c = proj(p + t * len);",
    "  vec3 e = aCorner.x < 0.0 ? a : c;",
    "  vec2 dir = (c.xy - a.xy) * vec2(uAspect, 1.0);",
    "  vec2 nr = normalize(vec2(-dir.y, dir.x) + 1e-6); nr.x /= uAspect;",
    "  gl_Position = vec4(e.xy + nr * aCorner.y * uLine, 0.0, 1.0);",
    "  float depth = clamp((e.z - (uFocal - 1.1)) / 2.2, 0.0, 1.0);",
    "  float al = mix(0.9, 0.12, depth) * mix(1.0, 0.32, halo);",
    "  al = min(1.0, al + f * 0.45) * (1.0 - min(0.92, uScroll * 0.9)) * (1.0 - uIntro * 0.85);",
    "  float amb = step(aRnd.w, 0.03) + uCharge * step(aRnd.w, 0.3) * (1.0 - depth) + f * step(aRnd.w, 0.12);",
    "  vC = mix(vec3(0.914, 0.914, 0.902), vec3(1.0, 0.624, 0.18), clamp(amb, 0.0, 1.0));",
    "  vA = al; vX = aCorner.y;",
    "}"
  ].join("\n");
  var FS = [
    "#version 300 es",
    "precision mediump float;",
    "in float vA; in vec3 vC; in float vX; out vec4 o;",
    "void main() { float k = vA * (1.0 - abs(vX) * 0.55); o = vec4(vC * k, k); }"
  ].join("\n");

  function sh(gl, type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  }

  window.__core3d = function (cv, opt) {
    opt = opt || {};
    var small0 = matchMedia("(max-width: 767px)").matches;
    var gl = cv.getContext("webgl2", { antialias: !small0, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
    if (!gl) return false;
    var vs = sh(gl, gl.VERTEX_SHADER, VS), fs = sh(gl, gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return false;
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
    gl.useProgram(pr);

    var host = cv.parentElement, D = document, W = window;
    var small = matchMedia("(max-width: 767px)").matches, desk = matchMedia("(min-width: 1024px)").matches;
    var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    var N = small ? 2600 : desk ? 9000 : 6000;

    // needle homes: most on a thick spherical shell, some in a loose halo for depth
    var home = new Float32Array(N * 3), rnd = new Float32Array(N * 4);
    for (var i = 0; i < N; i++) {
      var u = Math.random() * 2 - 1, th = Math.random() * 6.2832, s = Math.sqrt(1 - u * u);
      var r = Math.random() < 0.86 ? 0.86 + Math.random() * 0.14 : 1.3 + Math.pow(Math.random(), 1.6) * 1.9;
      home[i * 3] = s * Math.cos(th) * r; home[i * 3 + 1] = u * r; home[i * 3 + 2] = s * Math.sin(th) * r;
      rnd[i * 4] = Math.random(); rnd[i * 4 + 1] = Math.random(); rnd[i * 4 + 2] = Math.random(); rnd[i * 4 + 3] = Math.random();
    }
    var vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    function attr(name, data, size, inst) {
      var loc = gl.getAttribLocation(pr, name), b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      if (inst) gl.vertexAttribDivisor(loc, 1);
    }
    attr("aCorner", new Float32Array([-1, -1, -1, 1, 1, -1, 1, 1]), 2, false);
    attr("aHome", home, 3, true);
    attr("aRnd", rnd, 4, true);
    var U = {};
    ["uRot", "uCenter", "uMouse", "uBlastDir", "uTime", "uCharge", "uBlastT", "uBlastK", "uPulseT", "uScroll", "uIntro", "uScale", "uFocal", "uAspect", "uLine", "uMouseOn"].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.uniform1f(U.uFocal, 3.4);

    var w = 0, h = 0, dpr = Math.min(W.devicePixelRatio || 1, small ? 1.25 : 2), cx = 0, cy = 0, sc = 0.5;
    function size() {
      var r = host.getBoundingClientRect(); w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      // where the core sits: right of the headline on desktop, below it on phones
      if (w >= 1024) { cx = 0.44; cy = -0.04; sc = Math.min(0.58, 0.58 * (w / h) / 1.6); }
      else if (w >= 768) { cx = 0.2; cy = -0.18; sc = 0.46; }
      else { cx = 0; cy = -0.05; sc = Math.min(0.3, 0.75 * (w / h)); }
      gl.uniform1f(U.uAspect, w / h); gl.uniform2f(U.uCenter, cx, cy); gl.uniform1f(U.uScale, sc);
      gl.uniform1f(U.uLine, (small ? 0.75 : 0.65) * 2 / h);
    }
    size();

    // interaction state
    var yaw = 0, pitch = 0.32, vyaw = 0, vpitch = 0, mx = 9, my = 9, tmx = 9, tmy = 9, mOn = 0, tOn = 0;
    var down = false, dragging = false, downAt = 0, sx = 0, sy = 0, lx = 0, ly = 0, charge = 0;
    var blastAt = -99, blastK = 0, bdir = [0, 0, 1], pulseAt = -99, t0 = performance.now(), last = t0, intro = opt.still ? 0 : 1;

    function ndc(e) { var r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1)]; }
    function blast(k, at) {
      blastK = k; blastAt = performance.now();
      var dx = (at[0] - cx) * (w / h) / sc, dy = (at[1] - cy) / sc, l = Math.sqrt(dx * dx + dy * dy + 0.5);
      bdir = [dx / l, dy / l, 0.7 / l];
    }
    if (!opt.still) {
      host.addEventListener("pointermove", function (e) {
        var p = ndc(e); tmx = p[0]; tmy = p[1]; tOn = 1;
        if (down) {
          var ddx = e.clientX - lx, ddy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
          if (!dragging && Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 8) { dragging = true; charge = 0; }
          if (dragging) { vyaw = ddx * 0.0045; vpitch = ddy * 0.003; yaw += vyaw; pitch = Math.max(-1.1, Math.min(1.1, pitch + vpitch)); }
        }
      });
      host.addEventListener("pointerleave", function () { tOn = 0; down = false; dragging = false; charge = 0; });
      host.addEventListener("pointerdown", function (e) {
        if (e.target.closest("a, button")) return;
        down = true; dragging = false; downAt = performance.now(); sx = lx = e.clientX; sy = ly = e.clientY;
        var p = ndc(e); tmx = mx = p[0]; tmy = my = p[1]; tOn = 1;
      });
      var up = function (e) {
        if (!down) return; down = false;
        if (dragging) { dragging = false; return; }
        var p = e && e.clientX != null ? ndc(e) : [mx, my];
        if (performance.now() - downAt < 260) { blast(0.22, p); host.dispatchEvent(new CustomEvent("x-next")); }
        else { blast(0.4 + charge * 0.85, p); host.dispatchEvent(new CustomEvent("x-launch")); }
        charge = 0;
        if (!fine) tOn = 0;
      };
      host.addEventListener("pointerup", up);
      host.addEventListener("pointercancel", function () { down = false; dragging = false; charge = 0; });
      host.addEventListener("x-word", function () { pulseAt = performance.now(); });
    }

    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var t = (now - t0) / 1000;
      if (down && !dragging && now - downAt > 200) charge = Math.min(1, charge + dt * 0.9);
      host.__charge = charge;
      mx += (tmx - mx) * 0.12; my += (tmy - my) * 0.12; mOn += (tOn - mOn) * 0.08;
      if (!dragging) { vyaw *= 0.95; vpitch *= 0.9; yaw += vyaw; }
      yaw += dt * (0.11 + charge * 1.6);
      var py = pitch + (fine ? -my * 0.12 * mOn : 0), yy = yaw + (fine ? mx * 0.25 * mOn : 0);
      var cy_ = Math.cos(yy), sy_ = Math.sin(yy), cp = Math.cos(py), sp = Math.sin(py);
      // R = Rx(pitch) * Ry(yaw), column-major
      gl.uniformMatrix3fv(U.uRot, false, [cy_, sp * sy_, -cp * sy_, 0, cp, sp, sy_, -sp * cy_, cp * cy_]);
      intro = Math.max(0, intro - dt * 0.55);
      var ie = intro * intro * (3 - 2 * intro);
      var scr = Math.max(0, Math.min(1, (W.scrollY || 0) / (h || 1)));
      gl.uniform1f(U.uTime, t); gl.uniform1f(U.uCharge, charge); gl.uniform1f(U.uIntro, ie); gl.uniform1f(U.uScroll, scr);
      gl.uniform1f(U.uBlastT, (now - blastAt) / 1000); gl.uniform1f(U.uBlastK, blastK); gl.uniform3fv(U.uBlastDir, bdir);
      gl.uniform1f(U.uPulseT, (now - pulseAt) / 1000 > 2 ? -1 : (now - pulseAt) / 1000);
      gl.uniform2f(U.uMouse, mx, my); gl.uniform1f(U.uMouseOn, mOn);
      gl.uniform2f(U.uCenter, cx, cy + scr * 0.25);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N);
    }

    if (opt.still) { frame(t0 + 1); return true; }
    var on = false, raf = 0;
    var lastF = 0;
    // phones draw every other frame (30fps): the motion reads the same and the CPU/GPU does half the work
    function loop(now) { if (!small || now - lastF > 30) { lastF = now; frame(now); } raf = on ? requestAnimationFrame(loop) : 0; }
    function start() { if (!on && !D.hidden) { on = true; last = performance.now(); raf = requestAnimationFrame(loop); } }
    function stop() { on = false; cancelAnimationFrame(raf); }
    new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }).observe(host);
    D.addEventListener("visibilitychange", function () { D.hidden ? stop() : start(); });
    var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 150); });
    return true;
  };
})();
