/* Pause / play control for the hero's background video (WCAG 2.2.2: moving content that starts
   automatically and lasts over five seconds needs a way to pause it).
   The renderer's backgroundVideo has no control of its own, and a script cannot live in a block,
   so the button is added here. It is attached only if the clip exists. */
(function () {
  var hero = document.querySelector('[data-bz-node="hero"]');
  var video = hero && hero.querySelector('.bz-section__bgvideo');
  if (!video) return;

  var PAUSE = '<svg class="etm-icon-pause" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
  var PLAY = '<svg class="etm-icon-play" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 4v16l13-8z"/></svg>';

  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'etm-hero-toggle';
  button.innerHTML = PAUSE + PLAY;
  hero.appendChild(button);

  function sync() {
    var paused = video.paused;
    button.setAttribute('data-state', paused ? 'paused' : 'playing');
    button.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
  }

  button.addEventListener('click', function () {
    if (video.paused) {
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    } else {
      video.pause();
    }
  });
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);

  /* A visitor on a data-saver or very slow connection starts with the still photo, not the clip. */
  var conn = navigator.connection;
  if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))) video.pause();

  sync();
})();
