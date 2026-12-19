/* ==========================================================================
   CYBRIX Hero Constellation Canvas
   Lightweight, retina-crisp, pointer-reactive ambient network.
   Respects prefers-reduced-motion, tab visibility, and Light/Dark themes.
   ========================================================================== */

(function () {
  'use strict';

  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;
  let isVisible = true;
  const pointer = { x: -9999, y: -9999, active: false };

  function getPalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return isLight
      ? { node: '2, 132, 199', nodeAlt: '3, 105, 161', line: '2, 132, 199', lineAlpha: 0.13, nodeAlpha: 0.36 }
      : { node: '56, 189, 248', nodeAlt: '125, 211, 252', line: '56, 189, 248', lineAlpha: 0.16, nodeAlpha: 0.5 };
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(54, Math.max(20, Math.floor((width * height) / 23000)));
    particles = Array.from({ length: targetCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: Math.random() * 1.9 + 1.1,
      alt: i % 3 === 0
    }));
  }

  function draw() {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }

    const palette = getPalette();
    ctx.clearRect(0, 0, width, height);

    const linkDist = 132;
    const pointerDist = 155;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < pointerDist) {
          const force = (1 - dist / pointerDist) * 0.015;
          p.x += dx * force;
          p.y += dy * force;
        }
      }
    }

    // Draw connecting edges
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * palette.lineAlpha;
          ctx.strokeStyle = `rgba(${palette.line}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      if (pointer.active) {
        const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pd < pointerDist) {
          const alpha = (1 - pd / pointerDist) * (palette.lineAlpha * 1.45);
          ctx.strokeStyle = `rgba(${palette.nodeAlt}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    for (const p of particles) {
      const rgb = p.alt ? palette.nodeAlt : palette.node;
      ctx.fillStyle = `rgba(${rgb}, ${palette.nodeAlpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(draw);
  }

  function start() {
    if (!rafId && isVisible && !document.hidden) {
      rafId = window.requestAnimationFrame(draw);
    }
  }

  const heroSection = canvas.parentElement;
  if (window.matchMedia('(pointer: fine)').matches) {
    heroSection.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }, { passive: true });

    heroSection.addEventListener('pointerleave', () => {
      pointer.active = false;
    });
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible) start();
    }, { threshold: 0.05 });
    io.observe(heroSection);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  }, { passive: true });

  resize();
  start();
})();
