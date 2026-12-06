"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionEnabled } from "./motionPreference";

function stageChapters() {
  document.querySelectorAll<HTMLElement>(".chapter[data-optical]").forEach((chapter) => {
    gsap.fromTo(chapter, { "--chapter-entry": 0, "--scan-y": "23%" }, {
      "--chapter-entry": 1, "--scan-y": "73%", ease: "none",
      scrollTrigger: { trigger: chapter, start: "top 98%", end: "top 23%", scrub: 0.5 },
    });
  });

  const about = document.getElementById("about");
  const portrait = about?.querySelector<HTMLElement>("[data-portrait]");
  if (about && portrait) {
    gsap.timeline({
      scrollTrigger: { trigger: portrait, start: "top 94%", end: "top 39%", scrub: 0.42 },
      defaults: { ease: "none" },
    })
      .fromTo(portrait, { "--portrait-open": "23%", "--portrait-y": "13px" }, {
        "--portrait-open": "0%", "--portrait-y": "0px", duration: 1, ease: "power2.out",
      }, 0)
      .fromTo(about, { "--portrait-copy": "21px" }, {
        "--portrait-copy": "0px", duration: 0.8, ease: "power2.out",
      }, 0.16);
  }

  const exhibition = document.querySelector<HTMLElement>(".work-deck");
  if (exhibition) {
    gsap.fromTo(exhibition, { "--exhibition-light": 0 }, {
      "--exhibition-light": 1, ease: "none",
      scrollTrigger: { trigger: exhibition, start: "top 99%", end: "top 40%", scrub: 0.42 },
    });
  }

  document.querySelectorAll<HTMLElement>(".timeline-line").forEach((line) => {
    gsap.from(line, {
      scaleY: 0, transformOrigin: "top", ease: "none",
      scrollTrigger: { trigger: line.parentElement, start: "top 78%", end: "bottom 82%", scrub: 0.5 },
    });
  });
}

function trackPointer(element: HTMLElement, magnetic: boolean) {
  let frame = 0;
  let x = 0;
  let y = 0;
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    x = event.clientX;
    y = event.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const bounds = element.getBoundingClientRect();
      const u = gsap.utils.clamp(0, 1, (x - bounds.left) / bounds.width);
      const v = gsap.utils.clamp(0, 1, (y - bounds.top) / bounds.height);
      if (magnetic) {
        element.style.setProperty("--magnet-x", ((u - 0.5) * 7) + "px");
        element.style.setProperty("--magnet-y", ((v - 0.5) * 6) + "px");
      } else {
        element.style.setProperty("--light-x", (u * 100) + "%");
        element.style.setProperty("--light-y", (v * 100) + "%");
        if (element.hasAttribute("data-depth")) {
          element.style.setProperty("--surface-x", ((v - 0.5) * -4) + "deg");
          element.style.setProperty("--surface-y", ((u - 0.5) * 5) + "deg");
        }
      }
    });
  };
  const reset = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    for (const name of magnetic ? ["--magnet-x", "--magnet-y"] :
      ["--light-x", "--light-y", "--surface-x", "--surface-y"]) element.style.removeProperty(name);
  };
  element.addEventListener("pointermove", move, { passive: true });
  element.addEventListener("pointerleave", reset);
  element.addEventListener("pointercancel", reset);
  return () => {
    reset();
    element.removeEventListener("pointermove", move);
    element.removeEventListener("pointerleave", reset);
    element.removeEventListener("pointercancel", reset);
  };
}

export function PortfolioMotion() {
  const path = usePathname();
  const enabled = useMotionEnabled();

  useEffect(() => {
    if (!enabled) return;
    gsap.registerPlugin(ScrollTrigger);
    // Wheel, touch and dragging remain native. Lenis only eases intentional chapter links.
    const lenis = new Lenis({ autoRaf: false, smoothWheel: false, stopInertiaOnNavigate: true });
    const frame = (seconds: number) => lenis.raf(seconds * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(frame);

    const animate = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || event.defaultPrevented || event.button ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href^='#']");
      if (!link?.hash) return;
      let id: string;
      try {
        id = decodeURIComponent(link.hash.slice(1));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(history.state, "", link.hash);
      target.focus({ preventScroll: true });
      lenis.scrollTo(target, { duration: 0.85 });
    };
    document.addEventListener("click", animate);
    const scene = gsap.context(stageChapters);
    const media = gsap.matchMedia();
    media.add("(hover: hover) and (pointer: fine)", () => {
      const surfaces = document.querySelectorAll<HTMLElement>("[data-optical], [data-depth], [data-magnetic]");
      const cleanups = Array.from(surfaces, (node) => trackPointer(node, node.hasAttribute("data-magnetic")));
      return () => cleanups.forEach((cleanup) => cleanup());
    });

    return () => {
      scene.revert();
      media.revert();
      document.removeEventListener("click", animate);
      gsap.ticker.remove(frame);
      lenis.destroy();
    };
  }, [enabled, path]);

  return null;
}

