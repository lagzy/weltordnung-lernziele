(function () {
  'use strict';

  const root = document.getElementById('cartoon');
  if (!root) return;

  const scenesHost = document.getElementById('toon-scenes');
  if (scenesHost && window.TOON_SCENES_HTML) {
    scenesHost.innerHTML = window.TOON_SCENES_HTML;
  }

  const scenes = Array.from(root.querySelectorAll('.toon-scene'));
  if (!scenes.length) return;

  const COUNT = scenes.length;

  /* Ein durchgehender Film:
     - 9 Sekunden pro Kapitel, davon 6.6s Kamera-Halt und 2.4s Schwenk zum nächsten Kapitel.
     - Jede Szene ist eine Zone in einer langen Bildwelt, die Kamera fährt kontinuierlich durch.
     - Alle Animationen werden über eine Master-Uhr gesteuert und sind dadurch spulbar. */
  const SLOT = 9000;
  const TRAVEL = 2400;
  const HOLD = SLOT - TRAVEL;
  const LEAD = 1200;
  const LOCAL_DURATION = 9600;
  const DRIFT = 0.035;
  const TOTAL = COUNT * SLOT;

  const stage = document.getElementById('toon-stage');
  const toggle = document.getElementById('toon-toggle');
  const caption = document.getElementById('toon-caption');
  const scrubber = document.getElementById('toon-scrubber');
  const timeLabel = document.getElementById('toon-time');
  const reducedQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  if (!stage || !scenesHost || !toggle || !scrubber) return;

  scenesHost.style.width = (COUNT * 100) + '%';
  scenesHost.style.setProperty('--toon-count', String(COUNT));

  const captions = scenes.map(function (scene) {
    const bubble = scene.querySelector('.toon-bubble');
    const html = bubble ? bubble.innerHTML : '';
    scene.classList.add('is-active');
    scene.setAttribute('aria-hidden', 'false');
    if (bubble) bubble.remove();
    return html;
  });

  /* WAAPI-Bewegungen aller Zonen anlegen. Die CSS-Animationen kommen beim ersten
     sichtbaren Betreten dazu, weil der Browser sie erst dann erzeugt. */
  const motionBanks = [];
  const sceneAnimations = [];
  for (let i = 0; i < COUNT; i++) {
    const motion = (!reducedQuery.matches && window.ToonMotion)
      ? (window.ToonMotion.create(scenes[i], i, LOCAL_DURATION) || [])
      : [];
    motion.forEach(function (animation) {
      try { animation.pause(); } catch (error) { /* ignore */ }
    });
    motionBanks.push(motion);
    sceneAnimations.push(motion.slice());
  }

  let elapsed = 0;
  let playing = false;
  let rafId = null;
  let lastFrame = 0;
  let scrubbing = false;
  let captionIndex = -1;
  let captured = false;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function easeInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function formatTime(ms) {
    const totalSeconds = Math.max(0, Math.round(ms / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return minutes + ':' + (seconds < 10 ? '0' : '') + seconds;
  }

  function cameraAt(t) {
    if (t <= 0) return 0;
    if (t >= TOTAL) return COUNT - 1;
    const chapter = Math.min(COUNT - 1, Math.floor(t / SLOT));
    const within = t - chapter * SLOT;

    /* Letztes Kapitel: sanft bis ganz ans Ende gleiten. */
    if (chapter === COUNT - 1) {
      return chapter - DRIFT + DRIFT * clamp(within / SLOT, 0, 1);
    }

    /* Während des Haltens driftet die Kamera langsam weiter,
       danach schwenkt sie ohne Schnitt ins nächste Kapitel. */
    if (within <= HOLD) {
      const start = chapter === 0 ? 0 : chapter - DRIFT;
      const end = chapter + DRIFT;
      return start + (end - start) * easeInOut(clamp(within / HOLD, 0, 1));
    }

    const from = chapter + DRIFT;
    const to = chapter + 1 - DRIFT;
    return from + (to - from) * easeInOut(clamp((within - HOLD) / TRAVEL, 0, 1));
  }

  function sceneStart(i) {
    return i === 0 ? 0 : i * SLOT - LEAD;
  }

  function localTimeFor(i) {
    return Math.max(0, elapsed - sceneStart(i));
  }

  function setSceneTime(i, t) {
    const list = sceneAnimations[i];
    for (let j = 0; j < list.length; j++) {
      try { list[j].currentTime = t; } catch (error) { /* ignore */ }
    }
  }

  function captureAnimations() {
    void root.offsetWidth;
    for (let i = 0; i < COUNT; i++) {
      const scene = scenes[i];
      const live = scene.getAnimations ? scene.getAnimations({ subtree: true }) : [];
      const unique = new Set(live);
      const bank = motionBanks[i] || [];
      for (let j = 0; j < bank.length; j++) unique.add(bank[j]);
      const list = Array.from(unique);
      for (let j = 0; j < list.length; j++) {
        try { list[j].pause(); } catch (error) { /* ignore */ }
      }
      sceneAnimations[i] = list;
      const t = localTimeFor(i);
      for (let j = 0; j < list.length; j++) {
        try { list[j].currentTime = t; } catch (error) { /* ignore */ }
      }
    }
    captured = true;
  }

  function showCaption(i) {
    if (i === captionIndex || !caption) return;
    captionIndex = i;
    caption.innerHTML = captions[i];
    caption.classList.remove('is-changing');
    void caption.offsetWidth;
    caption.classList.add('is-changing');
  }

  function isEnded() {
    return elapsed >= TOTAL - 1;
  }

  function updateToggle() {
    toggle.classList.toggle('is-playing', playing);
    toggle.classList.toggle('is-paused', !playing);
    toggle.setAttribute('aria-label', playing ? 'Film pausieren' : (isEnded() ? 'Film von vorne abspielen' : 'Film abspielen'));
  }

  function render(full) {
    const cam = cameraAt(elapsed);
    scenesHost.style.transform = 'translate3d(' + (-cam / COUNT * 100) + '%, 0, 0)';

    if (full) {
      for (let i = 0; i < COUNT; i++) setSceneTime(i, localTimeFor(i));
    } else {
      const from = Math.max(0, Math.floor(cam));
      const to = Math.min(COUNT - 1, Math.ceil(cam));
      for (let i = from; i <= to; i++) setSceneTime(i, localTimeFor(i));
    }

    showCaption(clamp(Math.round(cam), 0, COUNT - 1));

    const fraction = clamp(elapsed / TOTAL, 0, 1);
    if (!scrubbing) scrubber.value = String(Math.round(fraction * 1000));
    scrubber.style.setProperty('--progress', (fraction * 100).toFixed(2) + '%');
    scrubber.setAttribute('aria-valuetext', formatTime(elapsed) + ' von ' + formatTime(TOTAL));
    if (timeLabel) timeLabel.textContent = formatTime(elapsed) + ' / ' + formatTime(TOTAL);
    updateToggle();
  }

  function frame(now) {
    if (!playing) return;
    if (!lastFrame) lastFrame = now;
    const delta = Math.min(now - lastFrame, 250);
    lastFrame = now;
    if (!scrubbing) {
      elapsed = Math.min(TOTAL, elapsed + delta);
      if (elapsed >= TOTAL) {
        elapsed = TOTAL;
        playing = false;
        rafId = null;
        render(true);
        return;
      }
    }
    render(false);
    rafId = window.requestAnimationFrame(frame);
  }

  function playMovie() {
    if (playing) return;
    if (isEnded()) elapsed = 0;
    if (!captured) captureAnimations();
    render(true);
    playing = true;
    lastFrame = 0;
    if (rafId === null) rafId = window.requestAnimationFrame(frame);
    updateToggle();
  }

  function pauseMovie() {
    if (!playing) return;
    playing = false;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    updateToggle();
  }

  function seek(ms) {
    elapsed = clamp(ms, 0, TOTAL);
    if (!captured) captureAnimations();
    render(true);
  }

  toggle.addEventListener('click', function () {
    if (playing) pauseMovie();
    else playMovie();
  });

  scrubber.addEventListener('pointerdown', function () {
    scrubbing = true;
  });

  scrubber.addEventListener('input', function () {
    seek((Number(scrubber.value) / 1000) * TOTAL);
  });

  scrubber.addEventListener('change', function () {
    scrubbing = false;
  });

  window.addEventListener('pointerup', function () {
    if (scrubbing) {
      scrubbing = false;
      if (playing) lastFrame = performance.now();
    }
  });

  window.addEventListener('pointercancel', function () {
    scrubbing = false;
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) pauseMovie();
  });

  root.addEventListener('keydown', function (event) {
    const target = event.target;
    if (target && target.closest && target.closest('input, button, a')) return;
    if (event.key === ' ' || event.key === 'k') {
      event.preventDefault();
      if (playing) pauseMovie();
      else playMovie();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      seek(elapsed - 5000);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      seek(elapsed + 5000);
    }
  });

  function enter() {
    captureAnimations();
    if (reducedQuery.matches) {
      render(true);
      return;
    }
    if (isEnded()) elapsed = 0;
    render(true);
    playMovie();
  }

  function leave() {
    pauseMovie();
    captured = false;
  }

  render(true);

  if (document.body.dataset.view === 'cartoon' || window.location.hash === '#cartoon') {
    enter();
  }

  window.Toon = {
    enter: enter,
    leave: leave,
    play: playMovie,
    pause: pauseMovie,
    seek: seek
  };
})();
