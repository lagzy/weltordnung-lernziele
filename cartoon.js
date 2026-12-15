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

  const DURATIONS = [10500, 11000, 10500, 11000, 11000, 11500, 13000, 10500, 10500, 11000, 11500, 9500];
  const COUNT = scenes.length;
  const scenesTitles = scenes.map(function (scene, i) {
    const title = scene.querySelector('.toon-scene-title');
    return title ? title.textContent.trim() : 'Szene ' + (i + 1);
  });

  const stage = document.getElementById('toon-stage');
  const sceneLabel = document.getElementById('toon-scene-label');
  const sceneName = document.getElementById('toon-scene-name');
  const playButton = document.getElementById('toon-play');
  const playIcon = document.getElementById('toon-play-icon');
  const playLabel = document.getElementById('toon-play-label');
  const prevButton = document.getElementById('toon-prev');
  const nextButton = document.getElementById('toon-next');
  const restartButton = document.getElementById('toon-restart');
  const progress = document.getElementById('toon-progress');
  const progressFill = document.getElementById('toon-progress-fill');
  const dotsHost = document.getElementById('toon-dots');
  const pausedBadge = document.getElementById('toon-paused-badge');
  const reducedQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  if (!stage || !playButton || !progressFill) return;

  let index = 0;
  let playing = false;
  let elapsed = 0;
  let startedAt = 0;
  let sceneTimer = null;
  let progressTimer = null;
  let entered = false;
  let hasStarted = false;
  let complete = false;
  const dots = [];

  function durationFor(i) {
    return DURATIONS[i] || 10000;
  }

  function clearTimers() {
    if (sceneTimer !== null) {
      window.clearTimeout(sceneTimer);
      sceneTimer = null;
    }
    if (progressTimer !== null) {
      window.clearInterval(progressTimer);
      progressTimer = null;
    }
  }

  function updatePlayButton() {
    if (playing) {
      if (playIcon) playIcon.textContent = '❚❚';
      if (playLabel) playLabel.textContent = 'Pause';
      playButton.setAttribute('aria-label', 'Cartoon pausieren');
    } else if (complete) {
      if (playIcon) playIcon.textContent = '↺';
      if (playLabel) playLabel.textContent = 'Nochmal';
      playButton.setAttribute('aria-label', 'Cartoon von vorne abspielen');
    } else {
      if (playIcon) playIcon.textContent = '▶';
      if (playLabel) playLabel.textContent = 'Play';
      playButton.setAttribute('aria-label', 'Cartoon abspielen');
    }
  }

  function updateBadge() {
    if (!pausedBadge) return;
    if (complete) {
      pausedBadge.hidden = false;
      pausedBadge.textContent = 'Fertig!';
    } else if (!playing && hasStarted && entered) {
      pausedBadge.hidden = false;
      pausedBadge.textContent = 'Pause';
    } else {
      pausedBadge.hidden = true;
      pausedBadge.textContent = '';
    }
  }

  function currentElapsed() {
    const dur = durationFor(index);
    const value = playing ? elapsed + (performance.now() - startedAt) : elapsed;
    return Math.max(0, Math.min(dur, value));
  }

  function updateProgress() {
    const dur = durationFor(index);
    const withinScene = currentElapsed() / dur;
    const percent = complete ? 100 : ((index + withinScene) / COUNT) * 100;
    progressFill.style.width = percent.toFixed(2) + '%';
    progress.setAttribute('aria-valuenow', String(Math.round(percent)));
  }

  function updateLabels() {
    if (sceneLabel) sceneLabel.textContent = 'Szene ' + (index + 1) + ' / ' + COUNT;
    if (sceneName) sceneName.textContent = scenesTitles[index];
    dots.forEach(function (dot, i) {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  function finish() {
    clearTimers();
    playing = false;
    complete = true;
    elapsed = durationFor(index);
    stage.classList.add('is-paused');
    updatePlayButton();
    updateBadge();
    updateProgress();
  }

  function handleSceneEnd() {
    if (!playing) return;
    if (index < COUNT - 1) {
      selectScene(index + 1, true);
    } else {
      finish();
    }
  }

  function scheduleSceneEnd(remaining) {
    if (sceneTimer !== null) window.clearTimeout(sceneTimer);
    sceneTimer = window.setTimeout(handleSceneEnd, Math.max(0, remaining));
  }

  function startProgressLoop() {
    if (progressTimer !== null) window.clearInterval(progressTimer);
    progressTimer = window.setInterval(updateProgress, 100);
  }

  function play() {
    if (playing) return;
    if (complete) {
      selectScene(0, true);
      return;
    }
    const dur = durationFor(index);
    if (elapsed >= dur) elapsed = 0;
    playing = true;
    hasStarted = true;
    startedAt = performance.now() - elapsed;
    stage.classList.remove('is-paused');
    scheduleSceneEnd(dur - elapsed);
    startProgressLoop();
    updatePlayButton();
    updateBadge();
    updateProgress();
  }

  function pause() {
    if (!playing) {
      updateBadge();
      return;
    }
    elapsed = currentElapsed();
    playing = false;
    clearTimers();
    stage.classList.add('is-paused');
    updatePlayButton();
    updateBadge();
    updateProgress();
  }

  function selectScene(nextIndex, autoplay) {
    clearTimers();
    index = ((nextIndex % COUNT) + COUNT) % COUNT;
    elapsed = 0;
    playing = false;
    complete = false;

    /* Erst entfernen, dann Reflow erzwingen: so starten die CSS-Animationen neu. */
    scenes.forEach(function (scene, i) {
      scene.classList.remove('is-active');
      scene.setAttribute('aria-hidden', i === index ? 'false' : 'true');
    });
    void stage.offsetWidth;
    scenes[index].classList.add('is-active');

    stage.classList.remove('is-paused');
    updateLabels();
    updatePlayButton();
    updateBadge();
    updateProgress();

    if (autoplay) {
      play();
    }
  }

  function manualSelect(nextIndex) {
    selectScene(nextIndex, !reducedQuery.matches);
  }

  function buildDots() {
    if (!dotsHost) return;
    dotsHost.innerHTML = '';
    scenes.forEach(function (scene, i) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'toon-dot';
      button.textContent = String(i + 1);
      button.setAttribute('aria-label', 'Szene ' + (i + 1) + ' von ' + COUNT + ': ' + scenesTitles[i]);
      button.addEventListener('click', function () {
        manualSelect(i);
      });
      dotsHost.appendChild(button);
      dots.push(button);
    });
  }

  function enter() {
    entered = true;
    if (reducedQuery.matches) {
      selectScene(complete ? 0 : index, false);
    } else {
      selectScene(complete ? 0 : index, true);
    }
  }

  function leave() {
    entered = false;
    if (playing) {
      elapsed = currentElapsed();
      playing = false;
      clearTimers();
      stage.classList.add('is-paused');
    }
    updatePlayButton();
    updateBadge();
  }

  playButton.addEventListener('click', function () {
    if (playing) pause();
    else play();
  });

  if (prevButton) {
    prevButton.addEventListener('click', function () {
      manualSelect(index - 1);
    });
  }

  if (nextButton) {
    nextButton.addEventListener('click', function () {
      manualSelect(index + 1);
    });
  }

  if (restartButton) {
    restartButton.addEventListener('click', function () {
      manualSelect(0);
    });
  }

  root.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      manualSelect(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      manualSelect(index + 1);
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden && playing) pause();
  });

  buildDots();
  selectScene(0, false);

  if (document.body.dataset.view === 'cartoon' || window.location.hash === '#cartoon') {
    enter();
  }

  window.Toon = {
    enter: enter,
    leave: leave,
    play: play,
    pause: pause
  };
})();
