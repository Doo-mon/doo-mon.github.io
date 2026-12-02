'use strict';
// Original first-person particle manipulators. No assets or runtime libraries required.
(() => {
  const stage = document.querySelector('.hero');
  const canvas = document.querySelector('#robot-arms');
  const ctx = canvas.getContext('2d');
  // The desk never changes between resizes; keep it out of the animation canvas.
  const deskCanvas = document.createElement('canvas');
  deskCanvas.className = 'desk-surface';
  deskCanvas.setAttribute('aria-hidden', 'true');
  canvas.before(deskCanvas);
  const deskContext = deskCanvas.getContext('2d');
  let deskPath = null;
  let stageBounds = null;
  let lastTransform = '', lastRoll = '';
  const tubeCache = new Map();
  const portrait = document.querySelector('#avatar-frame');
  const home = document.querySelector('.portrait-home');
  const reset = document.querySelector('#portrait-reset');
  const hint = document.querySelector('#portrait-hint');
  const status = document.querySelector('#portrait-status');
  if (!ctx) return;

  const TAU = Math.PI * 2;
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const motionAllowed = () => !document.body.classList.contains('motion-paused');
  let width = 1, height = 1, radius = 64, origin = { x: 0, y: 0 };
  let offset = { x: 0, y: 0 }, pointer = null, grip = false, closure = 0;
  let visible = true, frame = 0, last = 0, time = 0, assembly = 0, hovered = false;
  let pointerInside = false, keyboardActive = false;
  let interactionDismissed = false;
  let ball = { x: 0, z: -420, lift: 0, vx: 0, vz: 0, vy: 0, rotation: 0, mode: 'rest' };
  let ballView = { x: 0, y: 0, scale: 1 }, fragments = [];
  let armTarget = { x: 0, y: 0, scale: 1, shadowY: 0 };
  const samples = [];
  let seed = 7219;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let i = 0; i < 4000; i++) {
    samples.push({ u: random(), angle: random() * TAU, noise: random(), size: .55 + random() * .7 });
  }

  const deskLevel = () => width < 700 ? Math.min(height * .72, 550) : height * .72;
  function trackHeldSphere() {
    armTarget = { ...ballView, shadowY: project(ball.x, deskLevel() + ball.z * .55, ball.z).y };
  }
  function trackPointer(event) {
    if (event.pointerType === 'touch' || !event.isPrimary) return;
    const bounds = stageBounds || stage.getBoundingClientRect();
    const inside = event.clientX >= bounds.left && event.clientX <= bounds.right &&
      event.clientY >= bounds.top && event.clientY <= bounds.bottom;
    if (pointerInside !== inside) { pointerInside = inside; syncPresence(); }
    if (grip || !inside || interactionDismissed) return;
    const x = clamp(event.clientX - bounds.left, 0, width);
    const y = clamp(event.clientY - bounds.top, 0, height - 60);
    const back = project(width / 2, deskLevel() - 500 * .55, -500).y;
    const front = project(width / 2, deskLevel() + 110 * .55, 110).y;
    armTarget = { ...armTarget, x, y,
      shadowY: clamp(y + radius * armTarget.scale + 80, back, front) };
    if (!motionAllowed()) requestRender();
  }
  function positionPortrait() {
    ballView = project(ball.x, deskLevel() + ball.z * .55 - radius - ball.lift, ball.z);
    // Only a held sphere drives the arms; otherwise the pointer controls their target.
    if (grip) trackHeldSphere();
    offset = { x: ballView.x - origin.x, y: ballView.y - origin.y };
  }
  function syncPortrait() {
    const transform = `translate(${offset.x}px, ${offset.y}px) scale(${ballView.scale})`;
    const roll = `${ball.rotation}rad`;
    if (transform !== lastTransform) { portrait.style.transform = transform; lastTransform = transform; }
    if (roll !== lastRoll) { portrait.style.setProperty('--ball-roll', roll); lastRoll = roll; }
    if (portrait.dataset.state !== ball.mode) portrait.dataset.state = ball.mode;
  }
  function syncOperating() {
    stage.classList.toggle('is-operating', hovered || grip);
  }
  function syncPresence() {
    // Hiding a focused Reset button must not cancel an independent mouse hover.
    hovered = !interactionDismissed && (pointerInside || keyboardActive);
    syncOperating();
    if (!motionAllowed()) { assembly = Number(hovered || grip); requestRender(); }
  }
  function setGrip(value) {
    if (ball.mode === 'shattered') return;
    grip = value;
    if (value) interactionDismissed = false;
    syncPresence();
    portrait.classList.toggle('is-gripped', value);
    portrait.setAttribute('aria-pressed', String(value));
    if (value) {
      ball.mode = 'held'; ball.vx = 0; ball.vz = 0; ball.vy = 0;
      hint.textContent = 'Drag to lift · release to roll';
    } else {
      ball.mode = 'moving'; hint.textContent = 'Drag the sphere · toss it off the desk';
    }
    if (!motionAllowed()) { closure = Number(value); assembly = Number(hovered || grip); }
    positionPortrait(); requestRender();
  }
  function moveTo(sx, sy) {
    const margin = radius * ballView.scale + 6;
    sx = clamp(sx, margin, width - margin);
    sy = clamp(sy, margin, height - margin - 60);
    let scale = 1100 / (1100 - ball.z);
    const resting = project(ball.x, deskLevel() + ball.z * .55 - radius, ball.z);
    if (sy > resting.y) {
      // Moving down across the surface moves the sphere toward the viewer.
      const d = (sy - height * .43) / 1100;
      ball.z = clamp((1100 * d - (deskLevel() - height * .43 - radius)) / (d + .55), -550, 220);
      scale = 1100 / (1100 - ball.z);
    }
    ball.x = width / 2 + (sx - width / 2) / scale;
    const worldY = height * .43 + (sy - height * .43) / scale;
    ball.lift = Math.max(0, deskLevel() + ball.z * .55 - radius - worldY);
    reset.hidden = false;
    positionPortrait(); requestRender();
  }
  function resetPosition(announce = true) {
    const id = pointer?.id;
    pointer = null;
    if (id !== undefined && portrait.hasPointerCapture(id)) portrait.releasePointerCapture(id);
    ball = { x: width / 2, z: -420, lift: 0, vx: 0, vz: 0, vy: 0, rotation: 0, mode: 'rest' };
    fragments = []; grip = false; closure = 0;
    portrait.style.visibility = '';
    portrait.classList.remove('is-gripped'); portrait.setAttribute('aria-pressed', 'false');
    hint.textContent = 'Drag the sphere · toss it off the desk';
    reset.hidden = true;
    if (announce) status.textContent = 'Portrait sphere restored on the desk.';
    positionPortrait(); trackHeldSphere(); syncOperating(); requestRender();
  }
  reset.addEventListener('click', event => {
    resetPosition();
    if (event.detail === 0) portrait.focus({ preventScroll: true });
  });
  stage.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') {
      interactionDismissed = false;
      trackPointer(event);
      syncPresence();
    }
  });
  stage.addEventListener('pointermove', trackPointer);
  stage.addEventListener('click', event => {
    if (grip || event.target.closest('a, button') || event.detail === 0) return;
    const bounds = stageBounds || stage.getBoundingClientRect();
    const x = event.clientX - bounds.left, y = event.clientY - bounds.top;
    const back = project(width * .08, deskLevel() - 500 * .55, -500);
    const front = project(width * .08, deskLevel() + 110 * .55, 110);
    const depth = clamp((y - back.y) / (front.y - back.y), 0, 1);
    const leftEdge = mix(back.x, front.x, depth);
    if (y < back.y || y > front.y + 20 || x < leftEdge || x > width - leftEdge) return;
    // Stay in reading mode during further pointer movement inside the workspace.
    interactionDismissed = true;
    syncPresence();
    status.textContent = 'Interaction dismissed. Leave and re-enter the workspace, or grab the sphere to resume.';
  });
  stage.addEventListener('pointerleave', () => {
    pointerInside = false; syncPresence();
  });
  stage.addEventListener('focusin', event => {
    keyboardActive = event.target === portrait && portrait.matches(':focus-visible');
    if (keyboardActive) interactionDismissed = false;
    syncPresence();
  });
  stage.addEventListener('focusout', event => {
    keyboardActive = event.relatedTarget === portrait && portrait.matches(':focus-visible');
    syncPresence();
  });
  portrait.addEventListener('dragstart', event => event.preventDefault());
  portrait.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || ball.mode === 'shattered') return;
    event.preventDefault();
    portrait.focus({ preventScroll: true });
    if (event.pointerType === 'touch') { pointerInside = false; keyboardActive = false; syncPresence(); }
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, ox: ballView.x, oy: ballView.y,
      lastX: event.clientX, lastY: event.clientY, lastTime: performance.now(), vx: 0, vy: 0 };
    portrait.setPointerCapture(event.pointerId); setGrip(true);
  });
  portrait.addEventListener('pointermove', event => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const now = performance.now(), dt = Math.max(.008, (now - pointer.lastTime) / 1000);
    pointer.vx = mix(pointer.vx, clamp((event.clientX - pointer.lastX) / dt, -750, 750), .6);
    pointer.vy = mix(pointer.vy, clamp((event.clientY - pointer.lastY) / dt, -750, 750), .6);
    pointer.lastX = event.clientX; pointer.lastY = event.clientY; pointer.lastTime = now;
    moveTo(pointer.ox + event.clientX - pointer.x, pointer.oy + event.clientY - pointer.y);
  });
  function release(event, cancel = false) {
    if (!pointer || (event && event.pointerId !== pointer.id)) return;
    const drag = pointer;
    pointer = null;
    if (portrait.hasPointerCapture(drag.id)) portrait.releasePointerCapture(drag.id);
    setGrip(false);
    if (!cancel && performance.now() - drag.lastTime < 140) {
      ball.vx = drag.vx / ballView.scale * .7;
      ball.vz = drag.vy * .65;
      ball.vy = ball.lift > 0 ? drag.vy * .55 : 0;
    }
    status.textContent = 'Sphere released.';
  }
  portrait.addEventListener('pointerup', event => release(event));
  portrait.addEventListener('pointercancel', event => release(event, true));
  portrait.addEventListener('lostpointercapture', event => release(event, true));
  window.addEventListener('blur', () => {
    release(undefined, true); pointerInside = false; keyboardActive = false; syncPresence();
  });
  portrait.addEventListener('keydown', event => {
    const step = event.shiftKey ? 32 : 12;
    const directions = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (directions[event.key]) {
      event.preventDefault(); setGrip(true);
      moveTo(ballView.x + directions[event.key][0], ballView.y + directions[event.key][1]);
    } else if (event.key === 'Home') {
      event.preventDefault(); resetPosition();
    } else if (event.key === 'Escape') {
      release(undefined, true); if (grip) setGrip(false);
    }
  });
  portrait.addEventListener('keyup', event => { if (event.key.startsWith('Arrow') && grip) setGrip(false); });
  portrait.addEventListener('click', event => { if (event.detail === 0) setGrip(!grip); });
  portrait.addEventListener('blur', () => { if (!pointer && grip) setGrip(false); });

  function shatter() {
    ball.mode = 'shattered'; portrait.dataset.state = ball.mode; portrait.style.visibility = 'hidden';
    grip = false; portrait.classList.remove('is-gripped'); portrait.setAttribute('aria-pressed', 'false');
    reset.hidden = false; hint.textContent = 'Sphere shattered · reset to restore';
    status.textContent = 'The portrait sphere fell off the desk and shattered. Use Reset sphere to restore it.';
    if (document.activeElement === portrait) reset.focus({ preventScroll: true });
    const r = radius * ballView.scale;
    const centerX = clamp(ballView.x, r * .5, width - r * .5);
    const centerY = Math.min(ballView.y, height - r * .6 - 22);
    const addShard = vertices => {
      const center = vertices.reduce((sum, p) => ({ x: sum.x + p.x / 3, y: sum.y + p.y / 3 }), { x: 0, y: 0 });
      fragments.push({ x: centerX + center.x, y: centerY + center.y, cx: center.x, cy: center.y, r,
        vertices: vertices.map(p => ({ x: p.x - center.x, y: p.y - center.y })),
        vx: center.x * 2.3 + ball.vx * .2 + (random() - .5) * 65,
        vy: -80 - random() * 180, angle: 0, spin: (random() - .5) * 7 });
    };
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * TAU, b = (i + 1) / 16 * TAU;
      const innerA = { x: Math.cos(a) * r * .45, y: Math.sin(a) * r * .45 };
      const innerB = { x: Math.cos(b) * r * .45, y: Math.sin(b) * r * .45 };
      const outerA = { x: Math.cos(a) * r, y: Math.sin(a) * r };
      const outerB = { x: Math.cos(b) * r, y: Math.sin(b) * r };
      addShard([{ x: 0, y: 0 }, innerA, innerB]);
      addShard([innerA, outerA, outerB]); addShard([innerA, outerB, innerB]);
    }
  }
  function physics(dt) {
    if (ball.mode === 'moving') {
      const supported = ball.x >= width * .08 && ball.x <= width * .92 && ball.z >= -500 && ball.z <= 110;
      ball.x += ball.vx * dt; ball.z += ball.vz * dt;
      ball.vy += 1150 * dt; ball.lift -= ball.vy * dt;
      if (supported && ball.lift <= 0 && ball.lift > -35) {
        ball.lift = 0;
        ball.vy = ball.vy > 95 ? -ball.vy * .25 : 0;
        ball.vx *= Math.exp(-1.6 * dt); ball.vz *= Math.exp(-1.6 * dt);
      } else {
        ball.vx *= Math.exp(-.4 * dt); ball.vz *= Math.exp(-.4 * dt);
      }
      ball.rotation += ball.vx * dt / radius;
      positionPortrait();
      if (!supported && (ballView.y > height - radius * ballView.scale - 25 || ball.lift < -280)) shatter();
      if (supported && ball.lift === 0 && Math.hypot(ball.vx, ball.vz, ball.vy) < 2) {
        ball.mode = 'rest'; ball.vx = 0; ball.vz = 0; ball.vy = 0; portrait.dataset.state = 'rest';
      }
    }
    for (const piece of fragments) {
      piece.vy += 750 * dt; piece.x += piece.vx * dt; piece.y += piece.vy * dt; piece.angle += piece.spin * dt;
      if (piece.y > height - 25) {
        piece.y = height - 25; piece.vy = Math.abs(piece.vy) > 30 ? -piece.vy * .25 : 0;
        piece.vx *= Math.exp(-8 * dt); piece.spin *= Math.exp(-8 * dt);
      }
      if (piece.x < 8 || piece.x > width - 8) { piece.x = clamp(piece.x, 8, width - 8); piece.vx *= -.3; }
    }
  }
  function drawFragments() {
    const image = portrait.querySelector('img');
    for (const piece of fragments) {
      ctx.save(); ctx.translate(piece.x, piece.y); ctx.rotate(piece.angle);
      ctx.beginPath(); piece.vertices.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath();
      ctx.fillStyle = '#23404b'; ctx.fill();
      if (image?.complete && image.naturalWidth) {
        ctx.save(); ctx.clip();
        const crop = Math.min(image.naturalWidth, image.naturalHeight) / (Number(image.dataset.cropZoom) || 1);
        const cropX = (Number(image.dataset.cropX) || .5) * image.naturalWidth - crop / 2;
        const cropY = (Number(image.dataset.cropY) || .5) * image.naturalHeight - crop / 2;
        ctx.drawImage(image, cropX, cropY, crop, crop,
          -piece.r - piece.cx, -piece.r - piece.cy, piece.r * 2, piece.r * 2); ctx.restore();
      }
      ctx.strokeStyle = '#8de3d9aa'; ctx.lineWidth = .65; ctx.stroke(); ctx.restore();
    }
  }
  function resize() {
    const bounds = stage.getBoundingClientRect(), anchor = home.getBoundingClientRect();
    stageBounds = bounds;
    width = bounds.width; height = bounds.height; radius = anchor.width / 2;
    origin = { x: anchor.left - bounds.left + radius, y: anchor.top - bounds.top + radius };
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const deskDpr = Math.min(devicePixelRatio || 1, 2);
    deskCanvas.width = Math.round(width * deskDpr); deskCanvas.height = Math.round(height * deskDpr);
    deskContext.setTransform(deskDpr, 0, 0, deskDpr, 0, 0);
    paintDesk();
    tubeCache.clear();
    resetPosition(false);
  }

  // Two-link inverse kinematics: each elbow bends toward the outside of the view.
  function elbowFor(base, wrist, side) {
    const dx = wrist.x - base.x, dy = wrist.y - base.y;
    const d = Math.max(1, Math.hypot(dx, dy));
    const link = Math.max(Math.hypot(width * .15, height * .43), d * .515);
    let bend = Math.sqrt(Math.max(0, link * link - d * d * .25));
    const middleX = (base.x + wrist.x) / 2;
    const directionX = side * -dy / d;
    const inset = 25 + 50 * Math.min(1, width / 860);
    // Keep the elbow in view, including narrow screens and extreme reaches.
    if (directionX < -.001) bend = Math.min(bend, Math.max(0, (middleX - inset) / -directionX));
    if (directionX > .001) bend = Math.min(bend, Math.max(0, (width - inset - middleX) / directionX));
    return { x: middleX + directionX * bend,
      y: (base.y + wrist.y) / 2 + side * dx / d * bend, z: 55 };
  }

  function project(x, y, z) {
    const perspective = 1100 / (1100 - z);
    return { x: width / 2 + (x - width / 2) * perspective,
      y: height * .43 + (y - height * .43) * perspective, scale: perspective };
  }

  function tube(a, b, ra, rb, count, metal, part) {
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    const length = Math.max(1, Math.hypot(dx, dy, dz));
    const planar = Math.max(1, Math.hypot(dx, dy));
    const nx = -dy / planar, ny = dx / planar;
    const vx = -dz * ny / length, vy = dz * nx / length, vz = planar / length;
    const key = `${count}:${part}`;
    let points = tubeCache.get(key);
    if (!points) {
      points = [];
      const stride = width < 700 ? 2 : 1;
      for (let i = 0; i < count; i += stride) {
        const p = samples[(i + part * 113) % samples.length];
        const u = i % 6 === 0 ? (p.u < .5 ? .035 : .965) : p.u;
        points.push({ u, c: Math.cos(p.angle), s: Math.sin(p.angle),
          r: i % 6 === 0 ? 1.13 : .95 + .05 * p.noise, size: p.size,
          cloudX: 30 + p.noise * Math.min(120, width * .2), cloudY: 30 + p.u * 105,
          waveS: Math.sin(u * 8), waveC: Math.cos(u * 8) });
      }
      tubeCache.set(key, points);
    }
    const morph = assembly * assembly * (3 - 2 * assembly);
    const cloudC = Math.cos(time * .10), cloudS = Math.sin(time * .10);
    const waveC = Math.cos(part - time * 1.4), waveS = Math.sin(part - time * 1.4);
    const cloudCenter = width * (part < 9 ? .22 : .78);
    const alphaScale = .045 + assembly * .955;
    const pointScale = width < 600 ? .88 : 1;
    ctx.fillStyle = metal ? '#c1e3e7' : '#6fd4c5';
    for (const p of points) {
      const r = mix(ra, rb, p.u) * p.r;
      let x = a.x + dx * p.u + (nx * p.c + vx * p.s) * r;
      let y = a.y + dy * p.u + (ny * p.c + vy * p.s) * r;
      const z = a.z + dz * p.u + vz * p.s * r;
      if (assembly < .999) {
        const cloudX = cloudCenter + (p.c * cloudC - p.s * cloudS) * p.cloudX;
        const cloudY = height * .30 + (p.s * cloudC + p.c * cloudS) * p.cloudY;
        x = mix(cloudX, x, morph); y = mix(cloudY, y, morph);
      }
      const perspective = 1100 / (1100 - z);
      const pulse = Math.max(0, p.waveS * waveC + p.waveC * waveS);
      const squared = pulse * pulse, fourth = squared * squared;
      ctx.globalAlpha = (.30 + .45 * (p.s * .5 + .5) + fourth * fourth * fourth * .17) * alphaScale;
      const size = p.size * perspective * pointScale;
      ctx.fillRect(width / 2 + (x - width / 2) * perspective,
        height * .43 + (y - height * .43) * perspective, size, size);
    }
  }

  function joint(p, r, part) {
    // A short axle across the joint yields visible circular bearing rims.
    tube({ x: p.x, y: p.y - 1, z: p.z - r * .65 },
      { x: p.x, y: p.y + 1, z: p.z + r * .65 }, r, r, 540, true, part);
  }

  function arm(side) {
    const scale = Math.min(1, width / 860);
    const cx = armTarget.x, cy = armTarget.y;
    const gripperRadius = radius * armTarget.scale;
    const gap = mix(14, 0, closure);
    const wrist = { x: cx + side * (gripperRadius + 47 * scale + gap), y: cy, z: 0 };
    const base = { x: width * (side < 0 ? .13 : .87), y: height + 22, z: 155 };
    const elbow = elbowFor(base, wrist, side);
    const part = side < 0 ? 0 : 9;
    tube(base, elbow, 36 * scale, 26 * scale, 3200, false, part);
    joint(elbow, 31 * scale, part + 1);
    tube(elbow, wrist, 24 * scale, 15 * scale, 3000, false, part + 2);
    joint(wrist, 19 * scale, part + 3);
    const palm = { x: wrist.x - side * 18 * scale, y: cy, z: 0 };
    tube(wrist, palm, 13 * scale, 15 * scale, 280, true, part + 4);
    for (const finger of [-1, 1]) {
      const spread = gripperRadius * mix(.61, .38, closure);
      const a = { x: palm.x, y: cy + finger * 13 * scale, z: 0 };
      const b = { x: cx + side * (gripperRadius + 14 * scale + gap), y: cy + finger * spread, z: 0 };
      const c = { x: cx + side * (Math.sqrt(gripperRadius * gripperRadius - spread * spread) + 2 + gap), y: b.y, z: 0 };
      tube(a, b, 5 * scale, 4 * scale, 180, true, part + 5);
      tube(b, c, 4 * scale, 3 * scale, 140, true, part + 6);
    }
  }

  function paintDesk() {
    const ctx = deskContext;
    // The desk is a plane in the same perspective camera as the particle arms.
    const point = (u, depth) => {
      const z = mix(-500, 110, depth);
      return project(width / 2 + u * width * .42, deskLevel() + z * .55, z);
    };
    const backLeft = point(-1, 0), backRight = point(1, 0);
    const frontLeft = point(-1, 1), frontRight = point(1, 1);
    const path = points => {
      ctx.beginPath(); ctx.moveTo(points[0].x, points[0].y);
      points.slice(1).forEach(p => ctx.lineTo(p.x, p.y)); ctx.closePath();
    };
    // A visible front lip distinguishes a solid workbench from an infinite grid.
    path([frontLeft, frontRight, { x: frontRight.x, y: frontRight.y + 20 }, { x: frontLeft.x, y: frontLeft.y + 20 }]);
    ctx.fillStyle = '#0a151e'; ctx.fill();
    ctx.strokeStyle = '#243b49'; ctx.lineWidth = 1; ctx.stroke();
    path([backLeft, backRight, frontRight, frontLeft]);
    const surface = ctx.createLinearGradient(0, backLeft.y, 0, frontLeft.y);
    surface.addColorStop(0, '#10222c'); surface.addColorStop(.55, '#0d1b25'); surface.addColorStop(1, '#142631');
    ctx.fillStyle = surface; ctx.fill();
    ctx.strokeStyle = '#355763'; ctx.stroke();
    ctx.save(); ctx.clip();
    // Spacing grows toward the viewer; far grid lines naturally bunch together.
    ctx.lineWidth = .7; ctx.strokeStyle = '#41637144';
    for (let i = 1; i < 16; i++) {
      const a = point(mix(-1, 1, i / 16), 0), b = point(mix(-1, 1, i / 16), 1);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    for (let i = 1; i < 13; i++) {
      const a = point(-1, i / 13), b = point(1, i / 13);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.restore();
    deskPath = new Path2D();
    deskPath.moveTo(backLeft.x, backLeft.y); deskPath.lineTo(backRight.x, backRight.y);
    deskPath.lineTo(frontRight.x, frontRight.y); deskPath.lineTo(frontLeft.x, frontLeft.y); deskPath.closePath();
    // A narrow highlight catches the front edge of the matte tabletop.
    ctx.beginPath(); ctx.moveTo(frontLeft.x, frontLeft.y); ctx.lineTo(frontRight.x, frontRight.y);
    ctx.strokeStyle = '#52778380'; ctx.lineWidth = 1; ctx.stroke();
  }
  function tabletop() {
    if (!deskPath) return;
    ctx.save(); ctx.clip(deskPath);
    // A soft shadow below the movable portrait anchors it above the desk.
    const cx = ballView.x;
    const foot = project(ball.x, deskLevel() + ball.z * .55, ball.z);
    const shadowY = foot.y;
    ctx.save(); ctx.translate(cx, shadowY); ctx.scale(1, .24);
    const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.65);
    shadow.addColorStop(0, ball.mode === 'shattered' ? '#00000000' : '#0000009c'); shadow.addColorStop(1, '#00000000');
    ctx.fillStyle = shadow; ctx.fillRect(-radius * 2, -radius * 2, radius * 4, radius * 4);
    ctx.strokeStyle = grip ? '#7adfcd66' : '#7adfcd00'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, 0, radius * 1.05, 0, TAU); ctx.stroke(); ctx.restore();
    // Broad, diffuse shadows under each arm reinforce near/far separation.

    for (const side of [-1, 1]) {
      const baseX = width * (side < 0 ? .13 : .87);
      const wristX = armTarget.x + side * (radius * armTarget.scale + 40);

      ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(baseX, project(width / 2, deskLevel() + 110 * .55, 110).y + 10);
      ctx.quadraticCurveTo(baseX, armTarget.shadowY + 85, wristX, armTarget.shadowY); 
      for (const [extra, opacity] of [[22, .025], [12, .045], [0, .075]]) {
        ctx.lineWidth = (width < 600 ? 18 : 34) + extra;
        ctx.strokeStyle = `rgba(3, 9, 16, ${assembly * opacity})`; ctx.stroke();
      }
    }
    ctx.restore();
  }

  function render() {
    syncPortrait();
    ctx.clearRect(0, 0, width, height);
    tabletop();
    ctx.globalCompositeOperation = 'lighter';
    arm(-1); arm(1);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    drawFragments();
  }
  // Pointer events only change state. One display-synchronized frame commits it.
  function requestRender() {
    if (!frame && visible) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    if (!visible) return;
    if (motionAllowed()) {
      const dt = Math.min(Math.max(0, (now - last) / 1000), .06);
      time += dt;
      assembly += (Number(hovered || grip) - assembly) * (1 - Math.exp(-dt * 4));
      const steps = Math.ceil(dt / .008);
      for (let i = 0; i < steps; i++) physics(dt / steps);
      closure += (Number(grip) - closure) * (1 - Math.exp(-dt * 18));
    }
    render(); last = now;
    if (motionAllowed()) requestRender();
  }
  function syncMotion() {
    cancelAnimationFrame(frame); frame = 0;
    if (!motionAllowed()) { assembly = Number(hovered || grip); closure = Number(grip); }
    last = performance.now();
    requestRender();
  }
  window.addEventListener('scroll', () => { stageBounds = stage.getBoundingClientRect(); }, { passive: true });
  new MutationObserver(syncMotion).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting; syncMotion();
  }, { threshold: 0 }).observe(stage);
  new ResizeObserver(resize).observe(stage);
  resize(); syncMotion();
})();
