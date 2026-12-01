(() => {
  "use strict";
  const story = document.querySelector(".story");
  const film = document.getElementById("film");
  const progressBar = document.getElementById("progressBar");
  const hint = document.getElementById("scrollHint");
  const topMark = document.querySelector(".top-mark");
  const loading = document.getElementById("loading");
  const videoError = document.getElementById("videoError");
  const replay = document.getElementById("replay");

  let duration = 10, ready = false, rafId = 0, lastSeekAt = 0, targetTime = 0;
  const seekInterval = 1000 / 24;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  function progress() {
    const rect = story.getBoundingClientRect();
    const travel = story.offsetHeight - window.innerHeight;
    return travel > 0 ? clamp(-rect.top / travel, 0, 1) : 0;
  }

  function render(now) {
    rafId = 0;
    if (!ready) return;
    // Limit decoder seeks to the source cadence; rapid scroll events are coalesced.
    if (now - lastSeekAt >= seekInterval && !film.seeking) {
      if (Math.abs(film.currentTime - targetTime) > 0.035) {
        film.currentTime = targetTime;
        lastSeekAt = now;
      }
    }
  }

  function update() {
    const p = progress();
    targetTime = clamp(p * Math.max(0, duration - 0.045), 0, duration);
    progressBar.style.width = (p * 100) + "%";
    hint.style.opacity = p < 0.12 ? "1" : "0";
    topMark.style.opacity = p < 0.08 ? "1" : "0";
    if (!rafId) rafId = requestAnimationFrame(render);
  }

  function readyVideo() {
    if (ready) return;
    duration = Number.isFinite(film.duration) ? film.duration : 10;
    ready = true;
    loading.style.opacity = "0";
    update();
  }

  film.addEventListener("loadedmetadata", readyVideo, { once: true });
  film.addEventListener("canplay", () => { loading.style.opacity = "0"; });
  film.addEventListener("error", () => {
    loading.hidden = true;
    videoError.hidden = false;
  });
  if (film.readyState >= HTMLMediaElement.HAVE_METADATA) readyVideo();

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  replay.addEventListener("click", () => {
    window.scrollTo({ top: story.offsetTop, behavior: "smooth" });
  });
  film.load();
  update();
})();