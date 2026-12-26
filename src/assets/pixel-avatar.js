/* No libraries. Add data-pixel-avatar to the avatar button. */
(() => {
  "use strict";

  const mounted = new WeakMap();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function mountPixelAvatar(avatar) {
    if (mounted.has(avatar)) return mounted.get(avatar);
    const surface = avatar.querySelector(".pixel-avatar__surface");
    const img = surface?.querySelector("img");
    if (!surface || !img) return null;

    const controller = new AbortController();
    const signal = controller.signal;
    let timer, frame = 0, active = [];
    let lastPointer = null;
    let disposed = false;
    const elements = [];

    // Mask only the sclera and pupil areas. The glasses and reflections stay untouched.
    // Both masks are inserted first, then the movable eyes.
    for (const side of ["left", "right"]) {
      const mask = document.createElement("span");
      mask.className = `pixel-avatar__mask pixel-avatar__mask--${side}`;
      mask.setAttribute("aria-hidden", "true");
      surface.append(mask);
      elements.push(mask);
    }

    const eyes = ["left", "right"].map(side => {
      const opening = document.createElement("span");
      opening.className = `pixel-avatar__eye-opening pixel-avatar__eye-opening--${side}`;
      opening.setAttribute("aria-hidden", "true");
      const pupil = document.createElement("span");
      pupil.className = "pixel-avatar__pupil";
      opening.append(pupil);
      surface.append(opening);
      elements.push(opening);
      return opening;
    });

    function centerEyes() {
      lastPointer = null;
      surface.style.setProperty("--avatar-x", "0%");
      surface.style.setProperty("--avatar-y", "0%");
    }

    function updateEyes() {
      frame = 0;
      if (!lastPointer || reducedMotion.matches || disposed) return;
      const rect = surface.getBoundingClientRect();
      const x = lastPointer.x - (rect.left + rect.width / 2);
      const y = lastPointer.y - (rect.top + rect.height / 2);
      const distance = Math.hypot(x, y);
      const radius = Math.max(rect.width * 0.65, 90);
      const divisor = Math.max(radius, distance);

      // Percentages are relative to the pupil size, not the avatar size.
      // Maximum travel: 44% horizontally, 16% vertically.
      surface.style.setProperty("--avatar-x", `${(x / divisor * 44).toFixed(2)}%`);
      surface.style.setProperty("--avatar-y", `${(y / divisor * 16).toFixed(2)}%`);
    }

    function onPointerMove(event) {
      if (event.pointerType === "touch" || reducedMotion.matches) return;
      lastPointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(updateEyes);
    }

    function cancelAnimations() {
      active.forEach(animation => animation.cancel());
      active = [];
    }

    function animateEyes(targets, duration) {
      cancelAnimations();
      const gentle = reducedMotion.matches;
      const frames = gentle
        ? [
            { transform: "scaleY(0)", offset: 0 },
            { transform: "scaleY(0)", offset: 0.65 },
            { transform: "scaleY(1)", offset: 0.66 },
            { transform: "scaleY(1)", offset: 1 }
          ]
        : [
            { transform: "scaleY(1)", offset: 0,    easing: "ease-out" },
            { transform: "scaleY(0)", offset: 0.28, easing: "linear" },
            { transform: "scaleY(0)", offset: 0.46, easing: "ease-in" },
            { transform: "scaleY(1)", offset: 1 }
          ];
      active = targets.map(eye => eye.animate(frames, {
        duration,
        easing: "linear"
      }));
    }

    function scheduleBlink() {
      clearTimeout(timer);
      if (disposed || reducedMotion.matches || document.hidden) return;
      const delay = 3500 + Math.random() * 5000; // 3.5–8.5 seconds, randomly.
      timer = setTimeout(() => {
        if (!document.hidden && !reducedMotion.matches && !disposed) {
          animateEyes(eyes, 230);
        }
        scheduleBlink();
      }, delay);
    }

    function wink() {
      cancelAnimations();
      if (reducedMotion.matches) { animateEyes([eyes[1]], 360); scheduleBlink(); return; }
      const duration = 360 + (Math.random() - 0.5) * 80;
      // Winking eye: fast close, hold, slow stretch-pop open.
      const winkFrames = [
        { transform: "scaleY(1) translateY(0)",    offset: 0,    easing: "ease-out" },
        { transform: "scaleY(0) translateY(3%)",   offset: 0.22, easing: "linear" },
        { transform: "scaleY(0) translateY(3%)",   offset: 0.48, easing: "ease-in" },
        { transform: "scaleY(1.15) translateY(0)", offset: 0.78, easing: "ease-out" },
        { transform: "scaleY(1) translateY(0)",    offset: 1 }
      ];
      // Other eye: sympathetic squint — narrows slightly as the wink closes.
      const squintFrames = [
        { transform: "scaleY(1)",    offset: 0,    easing: "ease-out" },
        { transform: "scaleY(0.78)", offset: 0.3,  easing: "ease-in-out" },
        { transform: "scaleY(1)",    offset: 0.75, easing: "ease-out" },
        { transform: "scaleY(1)",    offset: 1 }
      ];
      active = [
        eyes[1].animate(winkFrames, { duration, easing: "linear" }),
        eyes[0].animate(squintFrames, { duration, easing: "linear" })
      ];
      scheduleBlink();
    }


    function onMotionPreferenceChange() {
      cancelAnimations();
      centerEyes();
      scheduleBlink();
    }

    avatar.addEventListener("click", wink, { signal });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimations();
        centerEyes();
      }
      scheduleBlink();
    }, { signal });
    reducedMotion.addEventListener("change", onMotionPreferenceChange, { signal });

    scheduleBlink();
    scheduleWink();

    const cleanup = () => {
      disposed = true;
      clearTimeout(timer);
      if (frame) cancelAnimationFrame(frame);
      cancelAnimations();
      controller.abort();
      elements.forEach(element => element.remove());
      centerEyes();
      mounted.delete(avatar);
    };
    mounted.set(avatar, cleanup);
    return cleanup;
  }

  // Expose a mount hook for SPA components or dynamically inserted avatars.
  window.mountPixelAvatar = mountPixelAvatar;

  function init() {
    document.querySelectorAll("[data-pixel-avatar]").forEach(mountPixelAvatar);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
