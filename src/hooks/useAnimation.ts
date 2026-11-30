import { useRef, useEffect } from "react";

/**
 * Attaches a one-shot IntersectionObserver reveal that never hides content
 * when scrolling back up and respects prefers-reduced-motion.
 */
export function useInViewReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-visible", "true");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.setAttribute("data-visible", "true");
      return;
    }

    el.setAttribute("data-reveal", "ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.setAttribute("data-visible", "true");
            observer.unobserve(el);
          }
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

export function useRevealAnimation<T extends HTMLElement>() {
  return useInViewReveal<T>();
}

export function useStaggerAnimation<T extends HTMLElement>() {
  return useInViewReveal<T>();
}
