/*
 * Frutiger Aero motion layer.
 * Vanilla-JS port of two frutiger-js React components (MIT License, Copyright (c) 2026 Biagio Scaglia):
 *   - AeroBackgroundFX  (bubbles, sparkles, click ripples)  -> bubbles over the whole page
 *   - GrassField        (wind-swayed blades, dew, daisies)  -> swaying grass strip at the foot of the page
 * Starts and stops itself whenever <html data-theme> changes. Does nothing under reduced motion.
 */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = !!(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  var stopCurrent = function () {};

  function pixelRatio() {
    return Math.min(window.devicePixelRatio || 1, 1.5);
  }

  // Sizes a canvas to its element's box and returns the CSS-pixel size.
  function fitCanvas(canvas, ctx, box) {
    var rect = box.getBoundingClientRect();
    var scale = pixelRatio();
    canvas.width = Math.max(1, Math.round(rect.width * scale));
    canvas.height = Math.max(1, Math.round(rect.height * scale));
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    return { w: rect.width, h: rect.height };
  }

  // Runs fn once the element matching selector exists (React renders after this script runs).
  function whenPresent(selector, fn) {
    var found = document.querySelector(selector);
    if (found) {
      fn(found);
      return function () {};
    }
    var observer = new MutationObserver(function () {
      var el = document.querySelector(selector);
      if (el) {
        observer.disconnect();
        fn(el);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return function () {
      observer.disconnect();
    };
  }

  // Shared start/pause logic: runs step(now) every animation frame, pauses while hidden.
  function createLoop(step, extraPause) {
    var frame = 0;
    function loop(now) {
      frame = requestAnimationFrame(loop);
      step(now);
    }
    function play() {
      if (!frame && !document.hidden && !(extraPause && extraPause())) {
        frame = requestAnimationFrame(loop);
      }
    }
    function pause() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
    return { play: play, pause: pause };
  }

  /* ------------------------------------------------------------------ Aero */

  function startAero() {
    var canvas = document.createElement("canvas");
    canvas.className = "fx-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var size = { w: 0, h: 0 };
    var particles = [];
    var lastBubble = 0;
    var lastSparkle = 0;

    function resize() {
      size = fitCanvas(canvas, ctx, canvas);
    }

    function spawnBubble(x, y, now, ambient) {
      particles.push({
        kind: "bubble",
        x: x,
        y: y,
        r: ambient ? Math.random() * 8 + 4 : Math.random() * 6 + 3,
        vx: ambient ? (Math.random() - 0.5) * 0.6 : (Math.random() - 0.5) * 1.6,
        vy: ambient ? -(Math.random() * 1.2 + 0.6) : -(Math.random() * 2.2 + 1.2),
        alpha: ambient ? 0.6 : 0.85,
        wob: Math.random() * 0.06 + 0.03,
        amp: Math.random() * 1.4 + 0.5,
        born: now,
        life: ambient ? 6000 : 1400 + Math.random() * 800,
      });
    }

    function spawnSparkle(x, y, now) {
      particles.push({
        kind: "sparkle",
        x: x,
        y: y,
        r: Math.random() * 4 + 3,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(Math.random() * 0.4 + 0.2),
        rot: 0,
        alpha: 0.8,
        wob: 0.06,
        amp: 0.8,
        born: now,
        life: 2800,
      });
    }

    function burst(x, y) {
      var now = performance.now();
      particles.push({
        kind: "ripple",
        x: x,
        y: y,
        r: 2,
        max: Math.min(size.w, size.h) * 0.22 + 40,
        alpha: 0.8,
        born: now,
        life: 1500,
      });
      var count = 3 + Math.floor(Math.random() * 3);
      for (var i = 0; i < count; i++) {
        spawnBubble(x + (Math.random() - 0.5) * 18, y + (Math.random() - 0.5) * 18, now, false);
      }
    }

    function drawBubble(p, a) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(224, 242, 254, " + a * 0.45 + ")";
      ctx.fill();
      ctx.strokeStyle = "rgba(56, 189, 248, " + a * 0.75 + ")";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, " + a * 0.9 + ")";
      ctx.fill();
    }

    function drawSparkle(p, a) {
      var r = p.r;
      p.rot += 0.02;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.quadraticCurveTo(0, 0, 0, r);
      ctx.quadraticCurveTo(0, 0, -r, 0);
      ctx.quadraticCurveTo(0, 0, 0, -r);
      ctx.closePath();
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 8;
      ctx.fillStyle = "rgba(255, 255, 255, " + a * 0.95 + ")";
      ctx.fill();
      ctx.restore();
    }

    function drawRipple(p) {
      p.r += 3.2;
      p.alpha *= 0.945;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(56, 189, 248, " + p.alpha * 0.75 + ")";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 0.95, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(14, 165, 233, " + p.alpha + ")";
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    function step(now) {
      ctx.clearRect(0, 0, size.w, size.h);
      if (now - lastBubble > 1500) {
        lastBubble = now;
        spawnBubble(Math.random() * size.w, size.h + 10, now, true);
      }
      if (now - lastSparkle > 2400) {
        lastSparkle = now;
        spawnSparkle(Math.random() * size.w, Math.random() * size.h * 0.7, now);
      }
      for (var i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        var age = now - p.born;
        if (age >= p.life || p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }
        if (p.kind === "ripple") {
          if (p.r >= p.max || p.alpha <= 0.02) {
            particles.splice(i, 1);
            continue;
          }
          drawRipple(p);
          continue;
        }
        p.x += p.vx + Math.sin(age * p.wob) * p.amp * 0.5;
        p.y += p.vy;
        var a = Math.max(0, 1 - age / p.life) * p.alpha;
        if (p.kind === "bubble") drawBubble(p, a);
        else drawSparkle(p, a);
      }
    }

    var motion = createLoop(step);
    function onVisibility() {
      if (document.hidden) motion.pause();
      else motion.play();
    }
    function onPointerDown(e) {
      burst(e.clientX, e.clientY);
    }

    resize();
    motion.play();
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return function stop() {
      motion.pause();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.remove();
    };
  }

  /* ----------------------------------------------------------------- Grass */

  // "lush" colour scheme from GrassField
  var GRASS = {
    back: ["#14532d", "#15803d"],
    mid: ["#166534", "#22c55e"],
    front: ["#15803d", "#4ade80"],
    highlight: "rgba(255, 255, 255, 0.35)",
  };

  function startGrass(host) {
    var canvas = document.createElement("canvas");
    canvas.className = "fx-grass";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var size = { w: 0, h: 0 };
    var blades = [];
    var layerGradients = [];
    var mouse = { x: -1000, y: -1000, active: false };
    var inView = true;

    function buildGradients(h) {
      function gradient(stops) {
        var g = ctx.createLinearGradient(0, h, 0, 0);
        g.addColorStop(0, stops[0]);
        g.addColorStop(1, stops[1]);
        return g;
      }
      layerGradients = [gradient(GRASS.back), gradient(GRASS.mid), gradient(GRASS.front)];
    }

    function makeBlades(w, h) {
      var list = [];
      var count = Math.floor(w * 0.65);
      for (var i = 0; i < count; i++) {
        var layer = Math.random() < 0.35 ? 0 : Math.random() < 0.7 ? 1 : 2;
        var height =
          layer === 0
            ? h * (0.6 + Math.random() * 0.25)
            : layer === 1
              ? h * (0.75 + Math.random() * 0.2)
              : h * (0.85 + Math.random() * 0.15);
        var lean = (Math.random() - 0.5) * 16;
        list.push({
          x: Math.random() * w,
          height: height,
          width: layer === 0 ? 3.5 : layer === 1 ? 4.5 : 5.5,
          layer: layer,
          baseLean: lean,
          lean: lean,
          phase: Math.random() * Math.PI * 2,
          dew: Math.random() < 0.22,
          dewPos: 0.4 + Math.random() * 0.45,
          dewSize: Math.random() * 2.5 + 2,
          flower: Math.random() < 0.012,
          daisy: Math.random() < 0.65,
          flowerSize: Math.random() * 3 + 4.5,
        });
      }
      list.sort(function (a, b) {
        return a.layer - b.layer;
      });
      return list;
    }

    function resize() {
      size = fitCanvas(canvas, ctx, canvas);
      buildGradients(size.h);
      blades = makeBlades(size.w, size.h);
    }

    function drawDew(b, dewX, dewY) {
      ctx.beginPath();
      ctx.arc(dewX, dewY, b.dewSize, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.fill();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.7)";
      ctx.lineWidth = 0.75;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(dewX - b.dewSize * 0.35, dewY - b.dewSize * 0.35, b.dewSize * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    }

    function drawFlower(b, x, y) {
      if (b.daisy) {
        ctx.fillStyle = "#ffffff";
        for (var p = 0; p < 6; p++) {
          var angle = (p * Math.PI) / 3;
          ctx.beginPath();
          ctx.arc(
            x + Math.cos(angle) * b.flowerSize,
            y + Math.sin(angle) * b.flowerSize,
            b.flowerSize * 0.45,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(x, y, b.flowerSize * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = "#facc15";
        ctx.fill();
      } else {
        ctx.fillStyle = "#4ade80";
        for (var q = 0; q < 3; q++) {
          var a2 = (q * 2 * Math.PI) / 3;
          ctx.beginPath();
          ctx.arc(
            x + Math.cos(a2) * (b.flowerSize * 0.7),
            y + Math.sin(a2) * (b.flowerSize * 0.7),
            b.flowerSize * 0.4,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }
    }

    function step(now) {
      var h = size.h;
      ctx.clearRect(0, 0, size.w, h);
      for (var i = 0; i < blades.length; i++) {
        var b = blades[i];
        var wind =
          Math.sin(now * 0.0025 + b.x * 0.006 + b.phase) *
          16 *
          (b.layer === 0 ? 0.6 : b.layer === 1 ? 0.85 : 1.1);
        var push = 0;
        if (mouse.active) {
          var dx = b.x - mouse.x;
          var dy = h - mouse.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            var force = (1 - dist / 90) * 38;
            push = dx > 0 ? force : -force;
          }
        }
        b.lean += (b.baseLean + wind + push - b.lean) * 0.14;

        var tipX = b.x + b.lean;
        var tipY = h - b.height;
        var ctrlX = b.x + b.lean * 0.45;
        var ctrlY = h - b.height * 0.55;

        ctx.beginPath();
        ctx.moveTo(b.x - b.width * 0.5, h);
        ctx.quadraticCurveTo(ctrlX - b.width * 0.25, ctrlY, tipX, tipY);
        ctx.quadraticCurveTo(ctrlX + b.width * 0.25, ctrlY, b.x + b.width * 0.5, h);
        ctx.closePath();
        ctx.fillStyle = layerGradients[b.layer];
        ctx.fill();

        if (b.layer === 2) {
          ctx.beginPath();
          ctx.moveTo(ctrlX, ctrlY);
          ctx.lineTo(tipX, tipY);
          ctx.strokeStyle = GRASS.highlight;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        if (b.dew) {
          var t = b.dewPos;
          var dewX = (1 - t) * (1 - t) * b.x + 2 * (1 - t) * t * ctrlX + t * t * tipX;
          var dewY = (1 - t) * (1 - t) * h + 2 * (1 - t) * t * ctrlY + t * t * tipY;
          drawDew(b, dewX, dewY);
        }

        if (b.flower) drawFlower(b, tipX, tipY + 2);
      }
    }

    var motion = createLoop(step, function () {
      return !inView;
    });

    function onVisibility() {
      if (document.hidden) motion.pause();
      else motion.play();
    }
    function onPointerMove(e) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = mouse.y > -40 && mouse.y < rect.height + 40;
    }
    function onPointerOut(e) {
      if (!e.relatedTarget) mouse.active = false;
    }

    var observer = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        function (entries) {
          inView = entries[0] ? entries[0].isIntersecting : true;
          if (inView) motion.play();
          else motion.pause();
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    }

    resize();
    motion.play();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mouseout", onPointerOut);
    document.addEventListener("visibilitychange", onVisibility);

    return function stop() {
      motion.pause();
      if (observer) observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mouseout", onPointerOut);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.remove();
    };
  }

  /* ------------------------------------------------------------- Switching */

  function activate(theme) {
    stopCurrent();
    stopCurrent = function () {};
    if (reduceMotion || theme !== "aero") return;

    // Bubbles and the grass strip run together in the Frutiger Aero theme.
    var stopAero = startAero();
    var stopGrass = null;
    var cancelWait = whenPresent(".aero-flowers", function (host) {
      if (root.getAttribute("data-theme") === "aero") stopGrass = startGrass(host);
    });
    stopCurrent = function () {
      cancelWait();
      if (stopGrass) stopGrass();
      stopAero();
    };
  }

  new MutationObserver(function () {
    activate(root.getAttribute("data-theme") || "");
  }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  activate(root.getAttribute("data-theme") || "");
})();
