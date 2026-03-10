"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL_SELECTOR = "[data-reveal]";

function isInView(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const viewH = window.innerHeight || document.documentElement.clientHeight;
  const viewW = window.innerWidth || document.documentElement.clientWidth;

  const verticallyVisible = rect.bottom > 0 && rect.top < viewH * 0.95;
  const horizontallyVisible = rect.right > 0 && rect.left < viewW;
  return verticallyVisible && horizontallyVisible;
}

export function ScrollRevealProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
    );

    if (elements.length === 0) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    for (const el of elements) {
      el.dataset.mounted = "false";
    }

    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      for (const el of elements) {
        el.dataset.state = "visible";
        el.dataset.mounted = "true";
      }
      return;
    }

    for (const el of elements) {
      if (!isInView(el)) {
        el.dataset.state = "hidden";
      } else {
        el.dataset.state = "visible";
      }
    }

    requestAnimationFrame(() => {
      for (const el of elements) {
        el.dataset.mounted = "true";
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.dataset.state = "visible";

          const once = el.dataset.revealOnce !== "false";
          if (once) observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
    );

    for (const el of elements) observer.observe(el);

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

