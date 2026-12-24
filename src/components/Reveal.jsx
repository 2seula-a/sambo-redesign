import React from "react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function Reveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".reveal"));
    if (!elements.length) return;

    const showAll = () => {
      elements.forEach((element) => {
        element.classList.add("shown");
        element.classList.remove("reveal-ready");
      });
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      showAll();
      return;
    }

    let observer;
    let frame;
    const safetyTimer = window.setTimeout(showAll, 1800);

    try {
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("shown");
              observer?.unobserve(entry.target);
            }
          }),
        { threshold: 0.12 },
      );

      frame = window.requestAnimationFrame(() => {
        elements.forEach((element) => {
          element.classList.remove("shown");
          element.classList.add("reveal-ready");
          observer.observe(element);
        });
      });
    } catch {
      showAll();
    }

    return () => {
      window.clearTimeout(safetyTimer);
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      showAll();
    };
  }, [pathname]);
  return null;
}
