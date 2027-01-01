/* Scroll-linked playback for the decorative homepage film.
   The video is silent, never autoplayed, and is loaded only near its section. */
(() => {
  const section = document.querySelector("[data-scroll-video-section]");
  if (!section) return;

  const stage = section.querySelector("[data-scroll-video-stage]");
  const video = section.querySelector("[data-scroll-video]");
  const source = video?.querySelector("source[data-src]");
  if (!stage || !video || !source) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) return;

  let loaded = false;
  let animationFrame = 0;
  let lastTarget = -1;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const loadVideo = () => {
    if (loaded) return;
    loaded = true;
    source.src = source.dataset.src;
    video.load();
  };

  const updateFrame = () => {
    animationFrame = 0;
    if (!loaded || !Number.isFinite(video.duration) || video.duration <= 0) return;

    const sectionTop = section.getBoundingClientRect().top;
    const stageTop = Number.parseFloat(window.getComputedStyle(stage).top) || 0;
    const scrollDistance = Math.max(1, section.offsetHeight - stage.offsetHeight);
    const progress = clamp((stageTop - sectionTop) / scrollDistance, 0, 1);
    const targetTime = progress * video.duration;

    if (video.seeking) {
      lastTarget = targetTime;
      return;
    }

    if (lastTarget < 0 || Math.abs(targetTime - video.currentTime) > 0.045) {
      lastTarget = targetTime;
      try {
        video.currentTime = targetTime;
      } catch (_) {
        /* Keep the poster visible if seeking is not yet available. */
      }
    }
  };

  const requestFrameUpdate = () => {
    if (animationFrame) return;
    animationFrame = window.requestAnimationFrame(updateFrame);
  };

  video.addEventListener("loadedmetadata", requestFrameUpdate);
  video.addEventListener("seeked", () => {
    lastTarget = -1;
    requestFrameUpdate();
  });
  video.addEventListener("error", () => {
    section.classList.add("av-cinematic-video-fallback");
  });

  section.classList.add("is-scroll-ready");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        loadVideo();
        observer.disconnect();
      }
    }, { rootMargin: "500px 0px" });
    observer.observe(section);
  } else {
    loadVideo();
  }

  window.addEventListener("scroll", requestFrameUpdate, { passive: true });
  window.addEventListener("resize", requestFrameUpdate, { passive: true });
  requestFrameUpdate();
})();
