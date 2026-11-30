// Hero video: plays on its own unless the visitor asks for reduced motion,
// and always has a pause/play button (looping motion must be stoppable).
(() => {
  const video = document.querySelector("[data-hero-video]");
  const toggle = document.querySelector("[data-video-toggle]");
  if (!video || !toggle) return;

  const update = () => {
    const paused = video.paused;
    toggle.dataset.state = paused ? "paused" : "playing";
    toggle.setAttribute("aria-label", paused ? "Play video" : "Pause video");
  };

  toggle.addEventListener("click", () => {
    if (video.paused) video.play().catch(update);
    else video.pause();
  });
  video.addEventListener("play", update);
  video.addEventListener("pause", update);

  toggle.hidden = false;
  update();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) video.play().catch(update);
})();
