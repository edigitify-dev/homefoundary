import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Native `scrollTo({ behavior: "smooth" })` can be interrupted and left
 * stranded mid-page when the scroll path crosses large `position: sticky`
 * sections (a real Chromium quirk), so this drives the scroll manually.
 */
export function smoothScrollTo(top: number, duration = 800) {
  const start = window.scrollY;
  const change = top - start;
  const startTime = performance.now();
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo(0, start + change * easeOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}
