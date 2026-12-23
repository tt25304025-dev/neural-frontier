/**
 * Neural Frontier — Interactive Scientific Visualizations
 *
 * Includes:
 * 1. Hero 3D-projected Neural Intelligence Network (Canvas)
 * 2. Five Track-specific interactive visualizations (Agentic, LLM, Data, Supercomputing, Quantum)
 *
 * Performance & Accessibility:
 * - Respects `prefers-reduced-motion: reduce` (renders crisp static frame)
 * - Pauses offscreen canvases via IntersectionObserver
 * - Pauses all loops when document.hidden is true
 * - Scales cleanly for devicePixelRatio
 */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isLowPowerDevice = () => {
  if (typeof navigator === 'undefined') return false;
  const cores = navigator.hardwareConcurrency || 4;
  return cores <= 2;
};

/**
 * Hero 3D Neural Intelligence Network
 * Blends seamlessly into #06080D without any rectangular border.
 */
export function initHeroNeuralCanvas(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = prefersReducedMotion();
  const lowPower = isLowPowerDevice();
  const nodeCount = lowPower ? 30 : 48;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let isVisible = true;
  let angleY = 0.4;
  let angleX = 0.18;

  const pointer = { x: 0, y: 0, active: false };

  // Deterministic-feeling organic distribution on a 3D sphere shell + core
  const nodes = Array.from({ length: nodeCount }, (_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const radius = i % 5 === 0 ? 0.55 : 0.95 + (i % 3) * 0.08;
    return {
      ox: Math.sin(phi) * Math.cos(theta) * radius,
      oy: Math.sin(phi) * Math.sin(theta) * radius,
      oz: Math.cos(phi) * radius,
      px: 0,
      py: 0,
      pz: 0,
      scale: 1,
      accent: i % 3 === 0 ? 'violet' : 'cyan',
      pulse: 0
    };
  });

  // Precompute neighbor pairs for clean, stable topology
  const edges = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].ox - nodes[j].ox;
      const dy = nodes[i].oy - nodes[j].oy;
      const dz = nodes[i].oz - nodes[j].oz;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < 0.72) {
        edges.push([i, j, dist]);
      }
    }
  }

  // Travelling signal pulses along edges
  const signals = Array.from({ length: lowPower ? 6 : 12 }, (_, i) => {
    const edgeIndex = (i * 7) % Math.max(1, edges.length);
    return {
      edgeIndex,
      t: (i * 0.17) % 1,
      speed: 0.0045 + (i % 4) * 0.0014,
      reverse: i % 2 === 1
    };
  });

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(280, rect.width);
    height = Math.max(280, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function emitBurstFrom(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;
    let closest = 0;
    let bestDist = Infinity;
    nodes.forEach((n, idx) => {
      const d = Math.hypot(n.px - mx, n.py - my);
      if (d < bestDist) {
        bestDist = d;
        closest = idx;
      }
    });
    nodes[closest].pulse = 1;
    edges.forEach(([a, b], idx) => {
      if (a === closest || b === closest) {
        signals.push({
          edgeIndex: idx,
          t: a === closest ? 0 : 1,
          speed: 0.016,
          reverse: b === closest,
          transient: true
        });
      }
    });
    if (signals.length > 28) {
      signals.splice(12, signals.length - 28);
    }
  }

  function projectAndDraw() {
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.48;
    const spread = Math.min(width, height) * 0.43;
    const fov = 3.2;

    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);
    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);

    // Subtle atmospheric radial aura behind the network
    const aura = ctx.createRadialGradient(cx, cy, 10, cx, cy, spread * 1.45);
    aura.addColorStop(0, 'rgba(56, 217, 255, 0.11)');
    aura.addColorStop(0.45, 'rgba(139, 124, 255, 0.06)');
    aura.addColorStop(1, 'rgba(6, 8, 13, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, width, height);

    for (const n of nodes) {
      // Rotate Y then X
      const x1 = n.ox * cosY - n.oz * sinY;
      const z1 = n.ox * sinY + n.oz * cosY;
      const y2 = n.oy * cosX - z1 * sinX;
      const z2 = n.oy * sinX + z1 * cosX;

      const scale = fov / (fov + z2 + 1.4);
      n.px = cx + x1 * spread * scale;
      n.py = cy + y2 * spread * scale;
      n.pz = z2;
      n.scale = scale;
      n.pulse *= 0.94;

      if (pointer.active) {
        const pd = Math.hypot(n.px - pointer.x, n.py - pointer.y);
        if (pd < 110) {
          const force = (1 - pd / 110) * 0.25;
          n.pulse = Math.max(n.pulse, force * 2.4);
        }
      }
    }

    // Draw edges sorted back-to-front by average Z
    ctx.lineWidth = 1;
    for (const [i, j] of edges) {
      const a = nodes[i];
      const b = nodes[j];
      const depthAlpha = Math.max(0.05, Math.min(0.42, (a.scale + b.scale) * 0.22 - 0.1));
      const boost = Math.max(a.pulse, b.pulse) * 0.45;
      const isViolet = a.accent === 'violet' && b.accent === 'violet';
      ctx.strokeStyle = isViolet
        ? `rgba(139, 124, 255, ${depthAlpha + boost})`
        : `rgba(56, 217, 255, ${depthAlpha + boost})`;
      ctx.beginPath();
      ctx.moveTo(a.px, a.py);
      ctx.lineTo(b.px, b.py);
      ctx.stroke();
    }

    // Draw travelling signals
    for (let sIdx = signals.length - 1; sIdx >= 0; sIdx--) {
      const sig = signals[sIdx];
      const edge = edges[sig.edgeIndex];
      if (!edge) continue;
      const a = nodes[edge[0]];
      const b = nodes[edge[1]];

      if (!reduced) {
        sig.t += sig.reverse ? -sig.speed : sig.speed;
        if (sig.t > 1 || sig.t < 0) {
          if (sig.transient) {
            signals.splice(sIdx, 1);
            continue;
          }
          sig.t = sig.reverse ? 1 : 0;
          sig.edgeIndex = (sig.edgeIndex + 3) % edges.length;
        }
      }

      const sx = a.px + (b.px - a.px) * sig.t;
      const sy = a.py + (b.py - a.py) * sig.t;
      const r = 2.1 * ((a.scale + b.scale) * 0.5);

      ctx.fillStyle = sig.reverse ? 'rgba(139, 124, 255, 0.95)' : 'rgba(56, 217, 255, 0.95)';
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw nodes back-to-front
    const sorted = [...nodes].sort((a, b) => b.pz - a.pz);
    for (const n of sorted) {
      const alpha = Math.max(0.22, Math.min(0.95, n.scale * 0.85));
      const radius = (1.9 + n.pulse * 2.2) * n.scale;
      const color = n.accent === 'violet' ? `rgba(139, 124, 255, ${alpha})` : `rgba(56, 217, 255, ${alpha})`;

      if (n.scale > 0.82 || n.pulse > 0.2) {
        ctx.fillStyle = n.accent === 'violet' ? 'rgba(139, 124, 255, 0.16)' : 'rgba(56, 217, 255, 0.16)';
        ctx.beginPath();
        ctx.arc(n.px, n.py, radius * 2.7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(n.px, n.py, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function tick() {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }
    angleY += 0.0022;
    angleX = 0.18 + Math.sin(angleY * 0.6) * 0.08;
    if (pointer.active) {
      const nx = (pointer.x / Math.max(1, width) - 0.5) * 0.24;
      const ny = (pointer.y / Math.max(1, height) - 0.5) * 0.18;
      angleY += nx * 0.015;
      angleX += ny * 0.015;
    }
    projectAndDraw();
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (reduced) {
      projectAndDraw();
      return;
    }
    if (!rafId && isVisible && !document.hidden) {
      rafId = requestAnimationFrame(tick);
    }
  }

  resize();
  start();

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
    if (reduced) projectAndDraw();
  });

  canvas.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  canvas.addEventListener('click', (e) => {
    emitBurstFrom(e.clientX, e.clientY);
    if (reduced) projectAndDraw();
  });

  window.addEventListener('resize', () => {
    resize();
    if (reduced) projectAndDraw();
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) start();
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
  }
}

/**
 * Initialize Track Scientific Visualizations
 */
export function initTrackVisualizations() {
  const canvases = document.querySelectorAll('[data-track-viz]');
  const reduced = prefersReducedMotion();

  canvases.forEach((canvas) => {
    const type = canvas.getAttribute('data-track-viz');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let t = 0;
    let hovered = false;
    let visible = true;
    let rafId = null;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(200, rect.width);
      h = Math.max(120, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const speedBoost = hovered ? 1.8 : 1;

      if (type === 'agentic') {
        drawAgenticNetwork(ctx, w, h, t * speedBoost);
      } else if (type === 'llm') {
        drawTransformerAttention(ctx, w, h, t * speedBoost);
      } else if (type === 'data') {
        drawDataDistribution(ctx, w, h, t * speedBoost);
      } else if (type === 'supercomputing') {
        drawParallelGrid(ctx, w, h, t * speedBoost);
      } else if (type === 'quantum') {
        drawBlochSphere(ctx, w, h, t * speedBoost);
      }
    }

    function loop() {
      if (!visible || document.hidden) {
        rafId = null;
        return;
      }
      t += 0.018;
      draw();
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (reduced) {
        draw();
        return;
      }
      if (!rafId && visible && !document.hidden) {
        rafId = requestAnimationFrame(loop);
      }
    }

    resize();
    draw();
    start();

    const card = canvas.closest('.track-card');
    if (card) {
      card.addEventListener('pointerenter', () => { hovered = true; });
      card.addEventListener('pointerleave', () => { hovered = false; });
      card.addEventListener('focusin', () => { hovered = true; });
      card.addEventListener('focusout', () => { hovered = false; });
    }

    window.addEventListener('resize', () => {
      resize();
      if (reduced) draw();
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) start();
    });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible) start();
        },
        { threshold: 0.05 }
      );
      obs.observe(canvas);
    }
  });
}

function drawAgenticNetwork(ctx, w, h, t) {
  const nodes = [
    { x: w * 0.14, y: h * 0.52, label: 'GOAL' },
    { x: w * 0.34, y: h * 0.28, label: 'OBSERVE' },
    { x: w * 0.52, y: h * 0.66, label: 'REASON' },
    { x: w * 0.72, y: h * 0.30, label: 'TOOLS' },
    { x: w * 0.87, y: h * 0.56, label: 'VERIFY' }
  ];
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1], [0, 2]];

  ctx.lineWidth = 1.2;
  links.forEach(([a, b]) => {
    ctx.strokeStyle = 'rgba(56, 217, 255, 0.22)';
    ctx.beginPath();
    ctx.moveTo(nodes[a].x, nodes[a].y);
    ctx.lineTo(nodes[b].x, nodes[b].y);
    ctx.stroke();
  });

  // Travelling packet along main loop
  const cycle = [0, 1, 2, 3, 4];
  const seg = Math.floor(t * 0.8) % (cycle.length - 1);
  const prog = (t * 0.8) % 1;
  const pA = nodes[cycle[seg]];
  const pB = nodes[cycle[seg + 1]];
  const px = pA.x + (pB.x - pA.x) * prog;
  const py = pA.y + (pB.y - pA.y) * prog;

  ctx.fillStyle = '#38D9FF';
  ctx.beginPath();
  ctx.arc(px, py, 3.2, 0, Math.PI * 2);
  ctx.fill();

  nodes.forEach((n, idx) => {
    const active = idx === cycle[seg] || idx === cycle[seg + 1];
    ctx.fillStyle = active ? 'rgba(56, 217, 255, 0.2)' : 'rgba(56, 217, 255, 0.08)';
    ctx.beginPath();
    ctx.arc(n.x, n.y, active ? 11 : 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = active ? '#38D9FF' : 'rgba(241, 245, 249, 0.72)';
    ctx.beginPath();
    ctx.arc(n.x, n.y, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(155, 169, 189, 0.85)';
    ctx.textAlign = 'center';
    ctx.fillText(n.label, n.x, n.y + 18);
  });
}

function drawTransformerAttention(ctx, w, h, t) {
  const count = 6;
  const topY = h * 0.25;
  const botY = h * 0.75;
  const padX = w * 0.14;
  const step = (w - padX * 2) / (count - 1);

  const activeQuery = Math.floor(t * 0.65) % count;

  for (let i = 0; i < count; i++) {
    const x1 = padX + i * step;
    for (let j = 0; j < count; j++) {
      const x2 = padX + j * step;
      const weight = 0.2 + 0.8 * Math.abs(Math.sin(i * 1.3 + j * 0.9 + t * 0.3));
      const isFocus = i === activeQuery;
      ctx.strokeStyle = isFocus
        ? `rgba(139, 124, 255, ${0.22 + weight * 0.55})`
        : `rgba(139, 124, 255, ${0.06 + weight * 0.08})`;
      ctx.lineWidth = isFocus ? 1.4 : 0.8;
      ctx.beginPath();
      ctx.moveTo(x1, topY);
      ctx.bezierCurveTo(x1, h * 0.5, x2, h * 0.5, x2, botY);
      ctx.stroke();
    }
  }

  for (let i = 0; i < count; i++) {
    const x = padX + i * step;
    ctx.fillStyle = i === activeQuery ? '#8B7CFF' : 'rgba(241, 245, 249, 0.65)';
    ctx.beginPath();
    ctx.arc(x, topY, i === activeQuery ? 4.2 : 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(139, 124, 255, 0.75)';
    ctx.beginPath();
    ctx.arc(x, botY, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawDataDistribution(ctx, w, h, t) {
  const padX = 24;
  const baseY = h * 0.78;
  const plotW = w - padX * 2;

  // Baseline axis
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padX, baseY);
  ctx.lineTo(w - padX, baseY);
  ctx.stroke();

  // Gaussian curve
  ctx.beginPath();
  const meanShift = Math.sin(t * 0.6) * 0.06;
  for (let i = 0; i <= 60; i++) {
    const u = i / 60;
    const x = padX + u * plotW;
    const z = (u - (0.5 + meanShift)) / 0.18;
    const y = baseY - Math.exp(-0.5 * z * z) * (h * 0.52);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = '#34D399';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Scatter sample points
  for (let i = 0; i < 16; i++) {
    const u = (i + 0.5) / 16;
    const x = padX + u * plotW;
    const jitter = Math.sin(i * 2.7 + t * 0.9) * 14;
    const z = (u - (0.5 + meanShift)) / 0.22;
    const y = Math.min(baseY - 4, baseY - Math.exp(-0.5 * z * z) * (h * 0.44) + jitter);
    ctx.fillStyle = 'rgba(52, 211, 153, 0.72)';
    ctx.beginPath();
    ctx.arc(x, y, 2.3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawParallelGrid(ctx, w, h, t) {
  const cols = 8;
  const rows = 4;
  const padX = 24;
  const padY = 20;
  const cellW = (w - padX * 2) / cols;
  const cellH = (h - padY * 2) / rows;
  const wave = (t * 2.2) % (cols + rows);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const dist = Math.abs((c + r) - wave);
      const intensity = Math.max(0.12, 1 - dist * 0.36);
      const x = padX + c * cellW + 3;
      const y = padY + r * cellH + 3;
      ctx.fillStyle = `rgba(245, 158, 11, ${intensity * 0.65})`;
      ctx.strokeStyle = `rgba(245, 158, 11, ${0.15 + intensity * 0.45})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, y, cellW - 6, cellH - 6, 3);
      ctx.fill();
      ctx.stroke();
    }
  }
}

function drawBlochSphere(ctx, w, h, t) {
  const cx = w * 0.5;
  const cy = h * 0.5;
  const r = Math.min(w, h) * 0.34;

  // Outer sphere
  ctx.strokeStyle = 'rgba(99, 102, 241, 0.38)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  // Equator ellipse
  ctx.strokeStyle = 'rgba(99, 102, 241, 0.25)';
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.ellipse(cx, cy, r, r * 0.32, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Z-axis
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.moveTo(cx, cy - r - 8);
  ctx.lineTo(cx, cy + r + 8);
  ctx.stroke();

  // Statevector |ψ⟩
  const theta = 0.72 + Math.sin(t * 0.7) * 0.35;
  const phi = t * 1.1;
  const vx = cx + r * Math.sin(theta) * Math.cos(phi);
  const vy = cy - r * Math.cos(theta) + r * 0.16 * Math.sin(theta) * Math.sin(phi);

  ctx.strokeStyle = '#8B7CFF';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(vx, vy);
  ctx.stroke();

  ctx.fillStyle = '#38D9FF';
  ctx.beginPath();
  ctx.arc(vx, vy, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '600 9px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(155, 169, 189, 0.85)';
  ctx.textAlign = 'center';
  ctx.fillText('|0⟩', cx, cy - r - 12);
  ctx.fillText('|1⟩', cx, cy + r + 18);
}
