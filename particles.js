'use strict';
(() => {
  const canvas = document.querySelector('#particle-field');
  const context = canvas.getContext('2d');
  const toggle = document.querySelector('#motion-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = true;
  try { enabled = localStorage.getItem('robotics-motion') !== 'off'; } catch { /* Storage is optional. */ }
  let width = 0;
  let height = 0;
  let particles = [];
  let frame = 0;
  let lastTime = 0;
  const pointer = { x: -1000, y: -1000 };
  const active = () => enabled && !reducedMotion.matches && !document.hidden;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.min(76, Math.max(26, Math.round(width * height / 18000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - .5) * .2,
      vy: (Math.random() - .5) * .2,
      radius: Math.random() * 1.1 + .5,
    }));
    draw(0);
  }

  function draw(step) {
    context.clearRect(0, 0, width, height);
    for (const particle of particles) {
      particle.x += particle.vx * step;
      particle.y += particle.vy * step;
      if (particle.x < 0) particle.x += width;
      if (particle.x > width) particle.x -= width;
      if (particle.y < 0) particle.y += height;
      if (particle.y > height) particle.y -= height;
      context.fillStyle = 'rgba(125, 203, 203, .37)';
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
      if (active()) {
        const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
        if (distance < 180) {
          context.strokeStyle = `rgba(122, 223, 205, ${(1 - distance / 180) * .3})`;
          context.lineWidth = .7;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }
      }
    }
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance < 125) {
          context.strokeStyle = `rgba(114, 168, 190, ${(1 - distance / 125) * .14})`;
          context.lineWidth = .6;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }
    }
  }

  function tick(time) {
    if (!active()) { frame = 0; return; }
    if (time - lastTime >= 1000 / 30) {
      draw(Math.min((time - lastTime) / 16.67, 3));
      lastTime = time;
    }
    frame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    const playing = enabled && !reducedMotion.matches;
    document.body.classList.toggle('motion-paused', !playing || document.hidden);
    toggle.disabled = reducedMotion.matches;
    toggle.setAttribute('aria-pressed', String(playing));
    toggle.setAttribute('aria-label', reducedMotion.matches ? 'Visual effects paused by reduced motion preference' : playing ? 'Pause visual effects' : 'Resume visual effects');
    toggle.querySelector('.motion-label').textContent = reducedMotion.matches ? 'Reduced motion' : playing ? 'Motion on' : 'Motion off';
    toggle.querySelector('.motion-icon').textContent = playing ? 'Ⅱ' : '▷';
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = performance.now();
    if (active()) frame = requestAnimationFrame(tick);
    else draw(0);
  }

  if (!context) {
    toggle.hidden = true;
    document.body.classList.add('motion-paused');
    return;
  }
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    try { localStorage.setItem('robotics-motion', enabled ? 'on' : 'off'); } catch { /* Storage is optional. */ }
    syncMotion();
  });
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', event => { pointer.x = event.clientX; pointer.y = event.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => { pointer.x = -1000; pointer.y = -1000; });
  document.addEventListener('visibilitychange', syncMotion);
  reducedMotion.addEventListener('change', syncMotion);
  // Some browser media emulation / OS transitions update matches without a change event.
  // Reconcile the control as well so the robot simulation shares the same pause state.
  window.setInterval(() => {
    if (!document.hidden && toggle.disabled !== reducedMotion.matches) syncMotion();
  }, 500);
  resize();
  syncMotion();
})();
