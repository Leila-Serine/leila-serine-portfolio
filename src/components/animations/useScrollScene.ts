"use client";

import { useEffect, type RefObject } from "react";

export function useScrollScene(
  section: RefObject<HTMLElement | null>,
  configuration: { start: string; end: string; onProgress: (value: number) => void },
  enabled: boolean,
) {
  useEffect(() => {
    const element = section.current;
    if (!element || !enabled) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const setup = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed) return;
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
    return () => {
      disposed = true;
      cleanup?.();
      configuration.onProgress(0);
    };
  }, [section, configuration, enabled]);
}
