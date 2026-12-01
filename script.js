(() => {
  const story = document.querySelector('.story');
  const film = document.getElementById('film');
  const progressBar = document.getElementById('progressBar');
  const hint = document.getElementById('scrollHint');
  const topMark = document.querySelector('.top-mark');
  const loading = document.getElementById('loading');
  const videoError = document.getElementById('videoError');
  const replay = document.getElementById('replay');
  let duration = 10, targetTime = 0, raf = 0, ready = false;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const getProgress = () => {
    const rect = story.getBoundingClientRect();
    const total = story.offsetHeight - window.innerHeight;
    return total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
  };
  function render() {
    raf = 0;
    if (!ready) return;
    if (Math.abs(film.currentTime - targetTime) > 0.035 && !film.seeking) {
      try { film.currentTime = targetTime; } catch (_) {}
    }
  }
  function update() {
    const p = getProgress();
    targetTime = clamp(p * Math.max(0, duration - 0.04), 0, duration);
    progressBar.style.width = `${p * 100}%`;
    hint.style.opacity = String(p < 0.12 ? 1 : 0);
    topMark.style.opacity = String(p < 0.08 ? 1 : 0);
    if (!raf) raf = requestAnimationFrame(render);
  }
  function onReady() {
    duration = Number.isFinite(film.duration) ? film.duration : 10;
    ready = true; loading.style.opacity = '0'; film.pause(); update();
  }
  film.addEventListener('loadedmetadata', onReady, { once: true });
  film.addEventListener('canplay', () => loading.style.opacity = '0');
  film.addEventListener('error', () => {
    loading.hidden = true; videoError.hidden = false;
  });
  if (film.readyState >= 1) onReady();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  replay.addEventListener('click', () => window.scrollTo({ top: story.offsetTop, behavior: 'smooth' }));
  update();
})();