/* Hero concepts page: switch, flashlight, clocks. Plain JS. */
(function () {
  var D = document, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* A: the switch */
  var a = D.querySelector("[data-hz-switch]"), sw = a && a.querySelector("[data-hz-sw]");
  if (sw) sw.addEventListener("click", function () {
    var on = !a.classList.contains("is-on");
    a.classList.toggle("is-on", on); a.classList.add("was-on");
    sw.setAttribute("aria-checked", String(on));
  });

  /* B: the flashlight */
  var b = D.querySelector("[data-hz-light]");
  if (b) {
    var hint = b.querySelector("[data-hz-light-hint]");
    var tx = 0.5, ty = 0.42, x = tx, y = ty, user = false, t0 = performance.now(), raf = 0, vis = false;
    if (!fine) hint.textContent = "Drag your finger to look around";
    function at(e) {
      var r = b.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height;
      if (!user) { user = true; hint.classList.add("is-gone"); }
    }
    b.addEventListener("pointermove", at);
    b.addEventListener("pointerdown", at);
    function loop(t) {
      if (!user) {
        // until someone takes over, the light wanders on its own so the leaks still get found
        var k = (t - t0) * 0.00042;
        tx = 0.5 + Math.sin(k) * 0.36; ty = 0.48 + Math.sin(k * 1.7 + 1) * 0.24;
      }
      x += (tx - x) * (user ? 0.18 : 0.08); y += (ty - y) * (user ? 0.18 : 0.08);
      b.style.setProperty("--x", (x * 100).toFixed(2) + "%"); b.style.setProperty("--y", (y * 100).toFixed(2) + "%");
      raf = vis ? requestAnimationFrame(loop) : 0;
    }
    if (reduce) { b.style.setProperty("--r", "100vmax"); }
    else new IntersectionObserver(function (es) {
      vis = es[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(loop);
    }).observe(b);
  }

  /* C: the clocks */
  var c = D.querySelector("[data-hz-clocks]");
  if (c) {
    var fmt = {};
    function f(z, sec) {
      var k = z + sec;
      return (fmt[k] = fmt[k] || new Intl.DateTimeFormat("en-AU", { timeZone: z, hour: "numeric", minute: "2-digit", second: sec ? "2-digit" : undefined, hour12: true }));
    }
    var els = [].slice.call(c.querySelectorAll("[data-hz-time]"));
    function tick() {
      var now = new Date();
      els.forEach(function (el) { el.textContent = f(el.dataset.hzTime, el.hasAttribute("data-hz-sec")).format(now).replace(/\s?([ap])m/i, function (m, p) { return " " + p.toUpperCase() + "M"; }); });
    }
    tick(); setInterval(tick, 1000);
    // one row at a time: a new lead arrives, then gets answered
    var rows = [].slice.call(c.querySelectorAll("[data-hz-row]")), last = -1;
    rows.forEach(function (r) { r.dataset.s = "done"; });
    if (!reduce) setInterval(function () {
      if (D.hidden) return;
      var i; do { i = (Math.random() * rows.length) | 0; } while (i === last); last = i;
      var r = rows[i], st = r.querySelector("[data-hz-st]");
      r.classList.add("is-live"); r.dataset.s = "new"; st.textContent = "New lead";
      setTimeout(function () { r.dataset.s = "done"; st.textContent = "Answered"; }, 1600);
      setTimeout(function () { r.classList.remove("is-live"); }, 3200);
    }, 2600);
  }
})();
