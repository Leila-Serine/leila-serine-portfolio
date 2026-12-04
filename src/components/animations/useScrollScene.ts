"use client";

import { useEffect, type RefObject } from "react";

export function useScrollScene(
  section: RefObject<HTMLElement | null>,
  configuration: { start: string; end: string; onProgress: (value: number) => void },
) {
  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let revision = 0;
    let cleanup: (() => void) | undefined;
    const setup = async () => {
      const request = ++revision;
      cleanup?.();
      cleanup = undefined;
      if (preference.matches) {
        configuration.onProgress(0);
        return;
      }
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed || request !== revision) return;
      gsap.registerPlugin(ScrollTrigger);
      const state = { progress: 0 };
      const timeline = gsap.to(state, {
        progress: 1,
        ease: "none",
        onUpdate: () => configuration.onProgress(state.progress),
        scrollTrigger: { trigger: element, start: configuration.start, end: configuration.end, scrub: 0.32 },
      });
      cleanup = () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    };
    void setup();
    preference.addEventListener("change", setup);
    return () => {
      disposed = true;
      preference.removeEventListener("change", setup);
      cleanup?.();
    };
  }, [section, configuration]);
}
