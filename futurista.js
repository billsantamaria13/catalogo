/* Lluvia de código digital para la propuesta futurista (canvas, ligera). */
(function () {
  var host = document.querySelector(".page-bg");
  if (!host) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var canvas = document.createElement("canvas");
  canvas.className = "code-rain";
  host.insertBefore(canvas, document.getElementById("snow"));
  var ctx = canvas.getContext("2d");
  var chars = "01ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿ<>/{}=+*#".split("");
  var size = window.innerWidth < 600 ? 14 : 16;
  var cols, drops, w, h;

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / (size * 1.6));
    drops = [];
    for (var i = 0; i < cols; i++) drops.push(Math.random() * -h / size);
  }
  resize();
  window.addEventListener("resize", resize);

  var last = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    if (t - last < 50) return; // ~20 fps
    last = t;
    ctx.fillStyle = "rgba(0, 0, 0, 0.09)";
    ctx.fillRect(0, 0, w, h);
    ctx.font = size + "px monospace";
    for (var i = 0; i < cols; i++) {
      var x = i * size * 1.6;
      var y = drops[i] * size;
      var ch = chars[(Math.random() * chars.length) | 0];
      ctx.fillStyle = i % 3 === 0 ? "rgba(138, 92, 255, 0.9)" : "rgba(45, 240, 255, 0.9)";
      ctx.fillText(ch, x, y);
      if (y > h && Math.random() > 0.975) drops[i] = 0;
      drops[i] += 0.6 + (i % 5) * 0.12;
    }
  }
  requestAnimationFrame(frame);
})();
