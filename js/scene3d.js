/* ==========================================================================
   CYBRIX 3D Engine — Real-Time Perspective Projection & Orbit Controls
   Zero-dependency HiDPI Canvas 3D renderer: Core (Icosahedron), Cube (4D
   Tesseract), and Helix (Dual Neural Strand). Supports drag-to-spin inertia,
   scroll parallax, pointer tilt, and Dark Premium / Light Minimal themes.
   ========================================================================== */

(function () {
  'use strict';

  const canvas = document.getElementById('hero-3d-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = canvas.closest('.hero__visual') || canvas.parentElement;

  /* --- 3D Geometry Generators --- */
  function buildIcosahedron(radius) {
    const phi = (1 + Math.sqrt(5)) / 2;
    const raw = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    const vertices = raw.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: (x / len) * radius, y: (y / len) * radius, z: (z / len) * radius, group: 'core' };
    });

    const edges = [];
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const d = Math.hypot(
          vertices[i].x - vertices[j].x,
          vertices[i].y - vertices[j].y,
          vertices[i].z - vertices[j].z
        );
        if (d < radius * 1.15) edges.push([i, j, 'core']);
      }
    }

    // Dual orbital rings around the portrait
    const addRing = (ringRadius, count, tiltX, tiltZ, group) => {
      const startIdx = vertices.length;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        let x = Math.cos(a) * ringRadius;
        let y = 0;
        let z = Math.sin(a) * ringRadius;

        // Tilt X
        const y1 = y * Math.cos(tiltX) - z * Math.sin(tiltX);
        const z1 = y * Math.sin(tiltX) + z * Math.cos(tiltX);
        // Tilt Z
        const x2 = x * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
        const y2 = x * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);

        vertices.push({ x: x2, y: y2, z: z1, group });
        edges.push([startIdx + i, startIdx + ((i + 1) % count), group]);
      }
    };

    addRing(radius * 1.16, 42, Math.PI * 0.36, -0.28, 'ringA');
    addRing(radius * 1.28, 48, -Math.PI * 0.28, 0.52, 'ringB');

    // Outer ambient constellation nodes
    for (let i = 0; i < 24; i++) {
      const theta = Math.acos(1 - (2 * (i + 0.5)) / 24);
      const phiAngle = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = radius * (1.26 + (i % 3) * 0.08);
      vertices.push({
        x: r * Math.sin(theta) * Math.cos(phiAngle),
        y: r * Math.cos(theta),
        z: r * Math.sin(theta) * Math.sin(phiAngle),
        group: 'spark'
      });
    }

    return { vertices, edges };
  }

  function buildTesseract(size) {
    const vertices = [];
    const edges = [];

    const addCube = (s, group) => {
      const base = vertices.length;
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          for (const sz of [-1, 1]) {
            vertices.push({ x: sx * s, y: sy * s, z: sz * s, group });
          }
        }
      }
      for (let i = 0; i < 8; i++) {
        for (let j = i + 1; j < 8; j++) {
          const diff =
            (vertices[base + i].x !== vertices[base + j].x ? 1 : 0) +
            (vertices[base + i].y !== vertices[base + j].y ? 1 : 0) +
            (vertices[base + i].z !== vertices[base + j].z ? 1 : 0);
          if (diff === 1) edges.push([base + i, base + j, group]);
        }
      }
      return base;
    };

    const outer = addCube(size * 0.92, 'core');
    const inner = addCube(size * 0.52, 'ringA');
    for (let i = 0; i < 8; i++) {
      edges.push([outer + i, inner + i, 'ringB']);
    }

    // Orbiting vertex satellite halo
    const ringStart = vertices.length;
    const count = 36;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const rr = size * 1.44;
      const y = Math.sin(a * 2) * size * 0.16;
      vertices.push({ x: Math.cos(a) * rr, y, z: Math.sin(a) * rr, group: 'spark' });
      edges.push([ringStart + i, ringStart + ((i + 1) % count), 'ringB']);
    }

    return { vertices, edges };
  }

  function buildHelix(radius) {
    const vertices = [];
    const edges = [];
    const steps = 32;
    const height = radius * 2.15;
    const r = radius * 0.98;
    const turns = 2.6;

    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const angle = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * height;

      const idxA = vertices.length;
      vertices.push({ x: Math.cos(angle) * r, y, z: Math.sin(angle) * r, group: 'core' });
      const idxB = vertices.length;
      vertices.push({ x: Math.cos(angle + Math.PI) * r, y, z: Math.sin(angle + Math.PI) * r, group: 'ringA' });

      if (i > 0) {
        edges.push([idxA - 2, idxA, 'core']);
        edges.push([idxB - 2, idxB, 'ringA']);
      }
      if (i % 2 === 0) {
        edges.push([idxA, idxB, 'ringB']);
      }
    }

    // Tilted outer cyber ring
    const ringStart = vertices.length;
    const count = 36;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const rr = radius * 1.24;
      vertices.push({
        x: Math.cos(a) * rr,
        y: Math.sin(a) * rr * 0.35,
        z: Math.sin(a) * rr * 0.93,
        group: 'spark'
      });
      edges.push([ringStart + i, ringStart + ((i + 1) % count), 'ringB']);
    }

    return { vertices, edges };
  }

  /* --- State --- */
  let width = 0;
  let height = 0;
  let dpr = 1;
  let baseRadius = 175;
  let mode = 'core';
  let geometry = buildIcosahedron(baseRadius);
  let rotX = 0.28;
  let rotY = 0.4;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let velX = 0;
  let velY = 0.0042;
  let dragging = false;
  let lastPX = 0;
  let lastPY = 0;
  let isVisible = true;
  let rafId = null;

  function getThemeColors() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return isLight
      ? {
          core: '2, 132, 199',
          ringA: '3, 105, 161',
          ringB: '14, 165, 233',
          spark: '56, 189, 248',
          edgeBoost: 0.72,
          nodeBoost: 0.85
        }
      : {
          core: '56, 189, 248',
          ringA: '125, 211, 252',
          ringB: '14, 165, 233',
          spark: '224, 242, 254',
          edgeBoost: 0.9,
          nodeBoost: 0.98
        };
  }

  function rebuild() {
    if (mode === 'cube') geometry = buildTesseract(baseRadius * 0.95);
    else if (mode === 'helix') geometry = buildHelix(baseRadius * 0.94);
    else geometry = buildIcosahedron(baseRadius);
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    baseRadius = Math.min(width, height) * 0.36;
    rebuild();
    if (REDUCED_MOTION) renderFrame(0);
  }

  function project(v, rx, ry) {
    // Rotate Y
    const cy = Math.cos(ry);
    const sy = Math.sin(ry);
    const x1 = v.x * cy - v.z * sy;
    const z1 = v.x * sy + v.z * cy;

    // Rotate X
    const cx = Math.cos(rx);
    const sx = Math.sin(rx);
    const y2 = v.y * cx - z1 * sx;
    const z2 = v.y * sx + z1 * cx;

    const fov = 720;
    const scale = fov / (fov + z2 + 90);
    return {
      x: width / 2 + x1 * scale,
      y: height / 2 + y2 * scale,
      z: z2,
      scale,
      group: v.group
    };
  }

  function renderFrame(time) {
    ctx.clearRect(0, 0, width, height);
    const colors = getThemeColors();
    const scrollShift = Math.min(1.5, window.scrollY / 900);

    const rx = rotX + targetTiltX + scrollShift * 0.45;
    const ry = rotY + targetTiltY + scrollShift * 0.3;

    const projected = geometry.vertices.map((v) => project(v, rx, ry));

    // Draw depth-aware edges
    const sortedEdges = geometry.edges
      .map(([a, b, group]) => ({
        pa: projected[a],
        pb: projected[b],
        z: (projected[a].z + projected[b].z) / 2,
        group
      }))
      .sort((e1, e2) => e2.z - e1.z);

    for (const e of sortedEdges) {
      const depth = Math.max(0.08, Math.min(1, (baseRadius * 1.4 - e.z) / (baseRadius * 2.8)));
      const rgb = colors[e.group] || colors.core;
      const baseAlpha = e.group === 'core' ? 0.56 : e.group === 'ringA' ? 0.42 : 0.34;
      const alpha = Math.min(0.92, baseAlpha * depth * colors.edgeBoost);
      ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = e.group === 'core' ? Math.max(0.8, 1.55 * depth) : Math.max(0.65, 1.15 * depth);
      ctx.beginPath();
      ctx.moveTo(e.pa.x, e.pa.y);
      ctx.lineTo(e.pb.x, e.pb.y);
      ctx.stroke();
    }

    // Draw depth-sorted glowing vertices
    const pulse = 1 + Math.sin(time * 0.0022) * 0.14;
    const sortedNodes = projected.slice().sort((a, b) => b.z - a.z);

    for (const p of sortedNodes) {
      if (p.group === 'ringA' && mode === 'core' && Math.abs(p.x - width / 2) < baseRadius * 0.1) {
        /* keep rings clean */
      }
      const depth = Math.max(0.12, Math.min(1, (baseRadius * 1.4 - p.z) / (baseRadius * 2.8)));
      const rgb = colors[p.group] || colors.core;
      const alpha = Math.min(0.98, depth * (p.group === 'spark' ? 0.85 : 0.72) * colors.nodeBoost);
      const r =
        p.group === 'spark'
          ? 2.8 * depth * pulse
          : p.group === 'core'
            ? (mode === 'helix' ? 3.2 : 3.6) * depth
            : 1.85 * depth;

      if (p.group === 'core' || p.group === 'spark') {
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4.2);
        glow.addColorStop(0, `rgba(${rgb}, ${(alpha * 0.5).toFixed(3)})`);
        glow.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop(time) {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }

    if (!dragging) {
      rotY += velY;
      rotX += velX;
      // Smoothly ease drag momentum back to graceful cruise speed
      velY += (0.0044 - velY) * 0.03;
      velX *= 0.94;
      rotX += (0.28 - rotX) * 0.006;
    }

    renderFrame(time);
    rafId = window.requestAnimationFrame(loop);
  }

  function start() {
    if (!REDUCED_MOTION && !rafId && isVisible && !document.hidden) {
      rafId = window.requestAnimationFrame(loop);
    }
  }

  /* --- Pointer Tilt & Drag-to-Orbit --- */
  const hero = canvas.closest('.hero') || stage;

  if (window.matchMedia('(pointer: fine)').matches && !REDUCED_MOTION) {
    hero.addEventListener('pointermove', (e) => {
      if (dragging) return;
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltY = nx * 0.42;
      targetTiltX = -ny * 0.28;
    }, { passive: true });
  }

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a')) return;
    dragging = true;
    lastPX = e.clientX;
    lastPY = e.clientY;
    stage.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastPX;
    const dy = e.clientY - lastPY;
    lastPX = e.clientX;
    lastPY = e.clientY;
    rotY += dx * 0.009;
    rotX += dy * 0.007;
    velY = dx * 0.0014;
    velX = dy * 0.001;
  }, { passive: true });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  /* --- Mode Switcher Pill --- */
  const switcherButtons = document.querySelectorAll('[data-3d-mode]');
  switcherButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.dataset['3dMode'];
      if (!nextMode || nextMode === mode) return;
      mode = nextMode;
      switcherButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      // Give a stylish kinetic spin impulse when morphing!
      velY = 0.075;
      rebuild();
      if (REDUCED_MOTION) renderFrame(0);
    });
  });

  /* --- Observers & Theme Reactivity --- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible) start();
    }, { threshold: 0.05 });
    io.observe(hero);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });

  const themeObs = new MutationObserver(() => {
    if (REDUCED_MOTION) renderFrame(0);
  });
  themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  }, { passive: true });

  resize();
  start();
})();
