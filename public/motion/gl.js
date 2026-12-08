/*
 * Hero WebGL: the room behind Sufyan ripples and splits colour around the cursor, while he stays sharp
 * (the cut-out photo masks the effect). Desktop only; loaded by engine.js after the page is idle.
 */
(function () {
  var host = document.querySelector("[data-gl]");
  if (!host) return;
  var bg = host.querySelector("img");
  var cutImg = document.querySelector("[data-gl-cut] img");
  if (!bg || !cutImg) return;

  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.2s";
  var gl = canvas.getContext("webgl", { premultipliedAlpha: false, antialias: false });
  if (!gl) return;

  var vs = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}";
  var fs = [
    "precision highp float;",
    "varying vec2 v;",
    "uniform sampler2D t,c;uniform vec2 res,img,m,vel;uniform float time,amt;",
    // object-fit: cover with object-position 70% 50%
    "vec2 cover(vec2 uv){float ra=res.x/res.y,ia=img.x/img.y;vec2 s=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);vec2 o=(1.-s)*vec2(.7,.5);return uv*s+o;}",
    "float cut(vec2 uv){float a=0.;for(int i=0;i<8;i++){float an=float(i)*.785;a=max(a,texture2D(c,uv+vec2(cos(an),sin(an))*.018).a);}return max(a,texture2D(c,uv).a);}",
    "void main(){",
    "  vec2 uv=cover(v);",
    "  vec2 asp=vec2(res.x/res.y,1.);",
    "  vec2 d=(v-m)*asp;float r=length(d);",
    "  float f=smoothstep(.32,0.,r)*amt;",
    "  float w=sin(r*28.-time*3.)*.5+.5;",
    "  vec2 off=normalize(d+1e-5)/asp*f*(.012+.02*w)+vel*f*.06;",
    "  off+=vec2(sin(v.y*9.+time*.6),cos(v.x*7.+time*.5))*.0016;",
    "  float k=1.-cut(uv);off*=k;",
    "  float sp=(length(vel)*.4+.002)*f*k;",
    "  vec3 col=vec3(texture2D(t,cover(v-off)+vec2(sp,0.)).r,texture2D(t,cover(v-off)).g,texture2D(t,cover(v-off)-vec2(sp,0.)).b);",
    "  gl_FragColor=vec4(col,1.);",
    "}",
  ].join("\n");
  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  var pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var U = {};
  ["t", "c", "res", "img", "m", "vel", "time", "amt"].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });

  function tex(unit, im) {
    var tx = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
  }
  function loadImg(src) {
    return new Promise(function (res, rej) { var i = new Image(); i.decoding = "async"; i.onload = function () { res(i); }; i.onerror = rej; i.src = src; });
  }

  Promise.all([loadImg(bg.currentSrc || bg.src), loadImg(cutImg.currentSrc || cutImg.src)]).then(function (ims) {
    tex(0, ims[0]);
    tex(1, ims[1]);
    gl.uniform1i(U.t, 0);
    gl.uniform1i(U.c, 1);
    gl.uniform2f(U.img, ims[0].naturalWidth, ims[0].naturalHeight);
    bg.insertAdjacentElement("afterend", canvas);

    var mx = 0.7, my = 0.4, sx = mx, sy = my, vx = 0, vy = 0, amt = 0, target = 0, visible = true, t0 = performance.now();
    function size() {
      var r = host.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U.res, r.width, r.height);
    }
    size();
    addEventListener("resize", size);
    var section = host.closest("section") || host;
    section.addEventListener("pointermove", function (e) {
      var r = host.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width;
      my = (e.clientY - r.top) / r.height;
      target = 1;
    });
    section.addEventListener("pointerleave", function () { target = 0; });
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(host);
    (function draw(now) {
      requestAnimationFrame(draw);
      if (!visible) return;
      var px = sx, py = sy;
      sx += (mx - sx) * 0.12;
      sy += (my - sy) * 0.12;
      vx = vx * 0.85 + (sx - px) * 0.15 * 10;
      vy = vy * 0.85 + (sy - py) * 0.15 * 10;
      amt += (target - amt) * 0.06;
      gl.uniform2f(U.m, sx, sy);
      gl.uniform2f(U.vel, vx, vy);
      gl.uniform1f(U.amt, amt);
      gl.uniform1f(U.time, (now - t0) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    })(t0);
    requestAnimationFrame(function () { canvas.style.opacity = "1"; });
  }).catch(function () {});
})();
