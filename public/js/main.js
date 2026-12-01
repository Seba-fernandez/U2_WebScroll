(() => {
  "use strict";

  const story = document.querySelector(".story");
  const film = document.getElementById("film");
  const progressBar = document.getElementById("progressBar");
  const hint = document.getElementById("scrollHint");
  const topMark = document.getElementById("topMark");
  const loading = document.getElementById("loading");
  const videoError = document.getElementById("videoError");
  const replay = document.getElementById("replay");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!story || !film || !progressBar || !replay) return;

  const SEEK_INTERVAL = 1000 / 24;
  const SEEK_EPSILON = 0.035;
  let duration = 10;
  let ready = false;
  let frameId = 0;
  let lastSeekAt = -Infinity;
  let targetTime = 0;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function getProgress() {
    const travel = story.offsetHeight - window.innerHeight;
    return travel > 0 ? clamp(-story.getBoundingClientRect().top / travel, 0, 1) : 0;
  }

  function paint(timestamp) {
    frameId = 0;
    if (!ready || reduceMotion.matches) return;
    if (film.seeking) return;
    if (timestamp - lastSeekAt < SEEK_INTERVAL) return;

    if (Math.abs(film.currentTime - targetTime) > SEEK_EPSILON) {
      try {
        film.currentTime = targetTime;
        lastSeekAt = timestamp;
      } catch (_) {
        // A browser may temporarily reject a seek before media ranges are ready.
      }
    }
  }

  function schedulePaint() {
    if (!frameId) frameId = requestAnimationFrame(paint);
  }

  function update() {
    const progress = getProgress();
    targetTime = clamp(progress * Math.max(0, duration - 0.045), 0, duration);
    progressBar.style.transform = `scaleX(${progress})`;
    if (hint) hint.style.opacity = progress < 0.12 ? "1" : "0";
    if (topMark) topMark.style.opacity = progress < 0.08 ? "1" : "0";
    schedulePaint();
  }

  function markReady() {
    if (ready) return;
    duration = Number.isFinite(film.duration) ? film.duration : duration;
    ready = true;
    if (loading) loading.hidden = true;
    update();
  }

  function showVideoError() {
    if (loading) loading.hidden = true;
    if (videoError) videoError.hidden = false;
    film.hidden = true;
  }

  function applyMotionPreference() {
    if (reduceMotion.matches) {
      film.pause();
      film.hidden = true;
      story.classList.add("reduced-motion");
      if (loading) loading.hidden = true;
    } else {
      film.hidden = false;
      story.classList.remove("reduced-motion");
      update();
    }
  }

  film.addEventListener("loadedmetadata", markReady, { once: true });
  film.addEventListener("canplay", () => { if (loading) loading.hidden = true; });
  film.addEventListener("seeked", schedulePaint);
  film.addEventListener("error", showVideoError);

  if (film.readyState >= HTMLMediaElement.HAVE_METADATA) markReady();

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  replay.addEventListener("click", () => {
    window.scrollTo({ top: story.offsetTop, behavior: reduceMotion.matches ? "auto" : "smooth" });
  });
  reduceMotion.addEventListener?.("change", applyMotionPreference);

  applyMotionPreference();
  if (!reduceMotion.matches) film.load();
  update();
})();
