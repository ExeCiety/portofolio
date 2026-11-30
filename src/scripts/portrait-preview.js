const stage = document.querySelector('[data-portrait-stage]');
const tilt = document.querySelector('[data-portrait-tilt]');

if (stage && tilt) mountPortrait(stage, tilt);

function mountPortrait(stage, tilt) {
  const image = stage.querySelector('img');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const canvas = document.createElement('canvas');
  canvas.className = 'portrait-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const entranceDuration = 650;
  let scene;
  let loading = false;
  let failed = false;
  let inView = false;
  let needsResize = true;
  let frame = 0;
  let lastTime;
  let entranceTime = 0;
  let pitch = 0;
  let yaw = 0;
  let targetPitch = 0;
  let targetYaw = 0;
  let pinned = false;
  let drag;

  function canDraw() {
    return inView && !document.hidden && !reducedMotion.matches && !failed;
  }

  function scheduleDraw() {
    if (scene && canDraw() && !frame) frame = requestAnimationFrame(draw);
  }

  function draw(time) {
    frame = 0;
    if (!canDraw()) return;

    const elapsed = lastTime === undefined ? 16 : Math.min(time - lastTime, 100);
    lastTime = time;
    entranceTime = Math.min(entranceDuration, entranceTime + elapsed);
    const progress = entranceTime / entranceDuration;
    const swing = Math.sin(Math.PI * progress) * (1 - progress);
    const blend = 1 - Math.exp(-elapsed / 55);
    pitch += (targetPitch - pitch) * blend;
    yaw += (targetYaw - yaw) * blend;
    if (Math.abs(targetPitch - pitch) < .002) pitch = targetPitch;
    if (Math.abs(targetYaw - yaw) < .002) yaw = targetYaw;

    try {
      if (needsResize) {
        const { clientWidth: width, clientHeight: height } = stage;
        if (!width || !height) return;
        scene.resize(width, height, Math.min(window.devicePixelRatio || 1, 1.5));
        needsResize = false;
      }
      scene.draw(pitch + swing * .25, yaw + swing * .5);
      stage.setAttribute('data-rendered', '');
      tilt.hidden = false;
    } catch {
      showFallback();
      return;
    }

    if (entranceTime < entranceDuration || pitch !== targetPitch || yaw !== targetYaw) {
      scheduleDraw();
    } else {
      lastTime = undefined;
    }
  }

  function stopDrawing() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = undefined;
  }

  function showPoster() {
    stage.removeAttribute('data-rendered');
    canvas.hidden = true;
    tilt.hidden = true;
  }

  function showFallback() {
    failed = true;
    stopDrawing();
    showPoster();
    canvas.remove();
    scene?.dispose();
  }

  async function sync() {
    if (reducedMotion.matches) {
      showPoster();
      drag = undefined;
      pitch = targetPitch = 0;
      yaw = targetYaw = 0;
      pinned = false;
      tilt.setAttribute('aria-pressed', 'false');
      if (scene) entranceTime = entranceDuration;
    }
    if (!canDraw()) {
      stopDrawing();
      return;
    }

    canvas.hidden = false;
    if (!scene && !loading) {
      loading = true;
      try {
        const [{ createPortraitScene }] = await Promise.all([
          import('./portrait-scene.js'),
          image.decode(),
        ]);
        if (canDraw()) {
          scene = createPortraitScene(canvas, image);
          stage.append(canvas);
        }
      } catch {
        showFallback();
      } finally {
        loading = false;
      }
    }
    scheduleDraw();
  }

  function resetTilt() {
    targetPitch = 0;
    targetYaw = pinned ? .94 : 0;
    scheduleDraw();
  }

  const clamp = value => Math.max(-1, Math.min(1, value));
  stage.addEventListener('pointerdown', event => {
    if (!canDraw() || !stage.hasAttribute('data-rendered') || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove', event => {
    if (!canDraw()) return;
    const bounds = stage.getBoundingClientRect();
    if (drag?.id === event.pointerId) {
      targetYaw = clamp((event.clientX - drag.x) / (bounds.width * .34));
      targetPitch = clamp((event.clientY - drag.y) / (bounds.height * .37));
    } else if (!drag && !pinned && finePointer.matches && event.pointerType === 'mouse') {
      targetYaw = clamp(((event.clientX - bounds.left) / bounds.width - .5) * 2);
      targetPitch = clamp(((event.clientY - bounds.top) / bounds.height - .5) * 2);
    } else {
      return;
    }
    scheduleDraw();
  });
  stage.addEventListener('pointerleave', () => { if (!drag) resetTilt(); });
  stage.addEventListener('lostpointercapture', event => {
    if (drag?.id !== event.pointerId) return;
    drag = undefined;
    resetTilt();
  });
  tilt.addEventListener('click', () => {
    pinned = !pinned;
    tilt.setAttribute('aria-pressed', String(pinned));
    resetTilt();
  });

  canvas.addEventListener('webglcontextlost', showFallback);
  finePointer.addEventListener('change', resetTilt);
  reducedMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  new ResizeObserver(() => {
    needsResize = true;
    scheduleDraw();
  }).observe(stage);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (!inView) resetTilt();
    sync();
  }).observe(stage);
}
