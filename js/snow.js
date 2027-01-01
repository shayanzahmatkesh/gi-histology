/* ==========================================================================
   Christmas snowfall — HOMEPAGE ONLY (restored v11, team J)
   Restored from site-backup-pre-v10-20261229/js/app.js initSnowfall()
   (same canvas/button ids, localStorage key 'gi_histology_snow_mode' (migrated from 'gi_snow_mode'),
   same warm-brown flakes (light-brown theme)), extracted to its own file so app.js is
   untouched, plus: pause when the tab is hidden, DPR cap 1.5,
   debounced resize, and a few ❄ glyph flakes for the Christmas feel.

   Behaviour:
   - Default ON, unless prefers-reduced-motion (then default OFF).
   - Toggle persisted in localStorage; an explicit choice wins over
     the reduced-motion default on later visits.
   - Runs only while body.on-home (homepage view); opening a chapter
     stops the animation loop, returning home resumes it.
   - Pauses when the tab is hidden (visibilitychange).
   ========================================================================== */
(function () {
  'use strict';

  function initSnowfall() {
    var canvas = document.getElementById('snowCanvas');
    var snowBtn = document.getElementById('snowToggleBtn');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var motionPref = window.matchMedia('(prefers-reduced-motion: reduce)');
    var stored = null;
    try { stored = localStorage.getItem('gi_histology_snow_mode') || localStorage.getItem('gi_snow_mode'); } catch (_) {}
    var snowEnabled = stored ? stored === 'on' : !motionPref.matches;

    var rafId = null;
    var flakes = [];
    var W = window.innerWidth;
    var H = window.innerHeight;

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (var i = 0; i < flakes.length; i++) {
        if (flakes[i].x > W) flakes[i].x = Math.random() * W;
        if (flakes[i].y > H) flakes[i].y = Math.random() * H;
      }
    }

    function seed() {
      /* Light: 26–60 flakes depending on viewport width (as before). */
      var count = Math.min(60, Math.max(26, Math.floor(W / 28)));
      flakes = [];
      for (var i = 0; i < count; i++) {
        flakes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 1.6 + Math.random() * 2.9,
          vy: 0.42 + Math.random() * 0.85,
          vx: (Math.random() - 0.5) * 0.45,
          a: 0.35 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          /* v12: EVERY flake is a snowflake glyph (Shayan: no circles),
             varied shape/size/rotation like the ❄ in his screenshot. */
          glyph: ['\u2744', '\u2745', '\u2746'][i % 3],
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.01
        });
      }
    }

    function onHome() {
      return document.body.classList.contains('on-home');
    }

    function draw() {
      rafId = null;
      if (!snowEnabled || !onHome() || document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.y * 0.015 + f.phase) * 0.28;
        if (f.y > H + 8) { f.y = -8; f.x = Math.random() * W; }
        if (f.x > W + 8) f.x = -8;
        if (f.x < -8) f.x = W + 8;
        /* All flakes drawn as rotating snowflake glyphs, never circles. */
        f.rot += f.vr;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.font = (f.r * 4.6).toFixed(1) + 'px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isDark
          ? 'rgba(253, 232, 204, ' + (f.a * 0.75).toFixed(3) + ')'
          : 'rgba(146, 64, 14, ' + (f.a * 0.7).toFixed(3) + ')';
        ctx.fillText(f.glyph, 0, 0);
        ctx.restore();
      }
      rafId = requestAnimationFrame(draw);
    }

    function start() {
      if (snowEnabled && onHome() && !document.hidden && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    }

    function stop() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      ctx.clearRect(0, 0, W, H);
    }

    function syncBtn() {
      if (snowBtn) {
        snowBtn.classList.toggle('active', snowEnabled);
        snowBtn.setAttribute('aria-pressed', String(snowEnabled));
      }
      canvas.style.display = snowEnabled ? '' : 'none';
      if (snowEnabled) start(); else stop();
    }

    if (snowBtn) {
      snowBtn.addEventListener('click', function () {
        snowEnabled = !snowEnabled;
        try { localStorage.setItem('gi_histology_snow_mode', snowEnabled ? 'on' : 'off'); } catch (_) {}
        syncBtn();
      });
    }

    /* Pause in background tabs; resume on return. */
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    /* Chapter open/close toggles body.on-home (app.js). */
    new MutationObserver(function () {
      if (onHome()) start(); else stop();
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

    /* If the OS switches to reduced-motion and the user never chose
       explicitly, turn the snow off. */
    if (motionPref.addEventListener) {
      motionPref.addEventListener('change', function (e) {
        var s = null;
        try { s = localStorage.getItem('gi_histology_snow_mode') || localStorage.getItem('gi_snow_mode'); } catch (_) {}
        if (e.matches && !s && snowEnabled) {
          snowEnabled = false;
          syncBtn();
        }
      });
    }

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { resize(); start(); }, 150);
    }, { passive: true });

    resize();
    seed();
    syncBtn();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSnowfall);
  } else {
    initSnowfall();
  }
})();
