"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!(target instanceof HTMLElement) || target.dataset.revealState === "visible") continue;

        target.dataset.revealState = isIntersecting ? "visible" : "pending";
        if (isIntersecting) observer.unobserve(target);
      }
    }, { rootMargin: "-104px 0px -40px" });

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      elements.forEach((element) => delete element.dataset.revealState);
    };
  }, []);

  return null;
}
