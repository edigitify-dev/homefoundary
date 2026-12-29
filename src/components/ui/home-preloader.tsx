"use client";

import { useLayoutEffect } from "react";

export function HomePreloader() {
  useLayoutEffect(() => {
    const hero = document.querySelector<HTMLElement>(".home-hero");
    const photo = hero?.querySelector<HTMLElement>(".hero-photo-reveal");
    const image = photo?.querySelector("img");
    if (!hero || !photo || !image) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (window.scrollY > 0 || (window.location.hash && window.location.hash !== "#top")) {
      hero.dataset.intro = "skipped";
      return;
    }

    let timeout: number | undefined;

    function resume() {
      if (hero?.dataset.intro === "waiting") delete hero.dataset.intro;
    }

    function stopListening() {
      window.clearTimeout(timeout);
      image?.removeEventListener("load", resume);
      image?.removeEventListener("error", resume);
      photo?.removeEventListener("animationend", onAnimationEnd);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", skip);
    }

    function skip() {
      if (hero) hero.dataset.intro = "skipped";
      stopListening();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" || event.key === "Tab") skip();
    }

    function onAnimationEnd(event: AnimationEvent) {
      if (event.target === photo && event.animationName === "hero-photo-open") stopListening();
    }

    photo.addEventListener("animationend", onAnimationEnd);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", skip);

    if (!image.complete) {
      hero.dataset.intro = "waiting";
      image.addEventListener("load", resume, { once: true });
      image.addEventListener("error", resume, { once: true });
      timeout = window.setTimeout(resume, 1200);
    }

    return () => {
      stopListening();
      resume();
    };
  }, []);

  return null;
}
