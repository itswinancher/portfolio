(function () {
  var canvas = document.getElementById("abstract-bg");
  if (!canvas) return;

  var ctx = canvas.getContext("2d");
  var w = 0;
  var h = 0;
  var t = 0;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var raf = 0;

  function resize() {
    w = canvas.width = window.innerWidth * devicePixelRatio;
    h = canvas.height = window.innerHeight * devicePixelRatio;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  function waveY(x, base, spread, phase) {
    return (
      base +
      Math.sin(x * 0.006 + phase) * 36 +
      Math.sin(x * 0.014 + phase * 1.7) * 18 +
      Math.cos(x * 0.003 + phase * 0.4) * 24
    );
  }

  function draw() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, vw, vh);

    var bundles = [
      { base: vh * 0.22, lines: 14, spread: 7, alpha: 0.11, phase: t },
      { base: vh * 0.48, lines: 18, spread: 6, alpha: 0.08, phase: t * 1.3 + 2 },
      { base: vh * 0.72, lines: 12, spread: 8, alpha: 0.06, phase: t * 0.8 + 4 },
    ];

    bundles.forEach(function (bundle) {
      ctx.strokeStyle = "rgba(245, 245, 220, " + bundle.alpha + ")";
      ctx.lineWidth = 1;

      for (var i = 0; i < bundle.lines; i++) {
        ctx.beginPath();
        var offset = i * bundle.spread;
        for (var x = -40; x <= vw + 40; x += 5) {
          var y = waveY(x, bundle.base + offset, bundle.spread, bundle.phase + i * 0.08);
          if (x === -40) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    });

    /* halo discret — ref. néon image 3 */
    var g = ctx.createRadialGradient(vw * 0.78, vh * 0.28, 0, vw * 0.78, vh * 0.28, vh * 0.42);
    g.addColorStop(0, "rgba(255, 60, 180, 0.07)");
    g.addColorStop(0.45, "rgba(80, 200, 255, 0.04)");
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, vw, vh);

    if (!reduced) {
      t += 0.004;
      raf = requestAnimationFrame(draw);
    }
  }

  resize();
  window.addEventListener("resize", function () {
    resize();
    if (reduced) draw();
  });

  draw();
})();
