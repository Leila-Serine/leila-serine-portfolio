"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function PortfolioMotion() {
  const path = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ autoRaf: false, stopInertiaOnNavigate: true });
      const frame = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(frame);

      // Restore a direct chapter link after client motion has initialized.
      const restoreHash = () => {
        const target = document.getElementById(location.hash.slice(1));
        if (!target) return;
        lenis.stop();
        ScrollTrigger.refresh();
        target.scrollIntoView({ behavior: "instant", block: "start" });
        lenis.start();
      };
      const syncHash = requestAnimationFrame(restoreHash);
      window.addEventListener("hashchange", restoreHash);

      const animate = (event: MouseEvent) => {
        if (!(event.target instanceof Element) || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest<HTMLAnchorElement>("a[href^='#']");
        if (!link?.hash) return;
        const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        if (!target) return;
        event.preventDefault();
        if (location.hash !== link.hash) history.pushState(history.state, "", link.hash);
        target.focus({ preventScroll: true });
        lenis.scrollTo(target);
      };
      document.addEventListener("click", animate);

      const chapters = document.querySelectorAll<HTMLElement>("[data-optical]");
      function locateLight(this: HTMLElement, event: PointerEvent) {
        if (event.pointerType !== "mouse") return;
        const { left, width } = this.getBoundingClientRect();
        this.style.setProperty("--light-x", ((event.clientX - left) / width * 100) + "%");
      }
      function releaseLight(this: HTMLElement) {
        this.style.removeProperty("--light-x");
      }
      chapters.forEach((chapter) => {
        chapter.addEventListener("pointermove", locateLight, { passive: true });
        chapter.addEventListener("pointerleave", releaseLight);
        gsap.fromTo(chapter, { "--scan-y": "22%", "--art-drift": "10px" }, {
          "--scan-y": "78%", "--art-drift": "-12px", ease: "none",
          scrollTrigger: { trigger: chapter, start: "top bottom", end: "bottom top", scrub: 0.9 },
        });
      });

      document.querySelectorAll<HTMLElement>(".kinetic-title").forEach((title) => {
        gsap.from(title, {
          clipPath: "inset(0% 12% 28% 0%)", x: -16, duration: 0.85, ease: "expo.out",
          clearProps: "clipPath,transform",
          scrollTrigger: { trigger: title, start: "top 93%", once: true },
        });
      });

      const portrait = document.querySelector<HTMLElement>("[data-portrait]");
      if (portrait) {
        const portraitMotion = gsap.timeline({
          scrollTrigger: { trigger: portrait, start: "top 88%", once: true },
          defaults: { ease: "power3.out" },
        });
        portraitMotion.from(portrait, { "--portrait-open": "42%", duration: 1.15, y: 19, clearProps: "transform" });
        portraitMotion.from(portrait, { "--optics-alpha": 0, duration: 0.8 }, "-=0.7");
      }

      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        const parts = element.querySelectorAll<HTMLElement>("[data-reveal-item]");
        const targets = parts.length ? parts : element;
        gsap.from(targets, {
          y: 28, opacity: 0.25, stagger: 0.08, duration: 0.85, ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });
      document.querySelectorAll<HTMLElement>(".timeline-line").forEach((line) => {
        gsap.from(line, {
          scaleY: 0, transformOrigin: "top", ease: "none",
          scrollTrigger: { trigger: line.parentElement, start: "top 78%", end: "bottom 82%", scrub: 0.5 },
        });
      });

      const magnetic = document.querySelectorAll<HTMLElement>("[data-magnetic]");
      function pull(this: HTMLElement, event: PointerEvent) {
        if (event.pointerType !== "mouse") return;
        const box = this.getBoundingClientRect();
        this.style.setProperty("--magnet-x", ((event.clientX - box.left - box.width / 2) * 0.14) + "px");
        this.style.setProperty("--magnet-y", ((event.clientY - box.top - box.height / 2) * 0.21) + "px");
      }
      function settle(this: HTMLElement) {
        this.style.removeProperty("--magnet-x");
        this.style.removeProperty("--magnet-y");
      }
      magnetic.forEach((item) => {
        item.addEventListener("pointermove", pull);
        item.addEventListener("pointerleave", settle);
      });

      return () => {
        cancelAnimationFrame(syncHash);
        window.removeEventListener("hashchange", restoreHash);
        chapters.forEach((chapter) => {
          chapter.removeEventListener("pointermove", locateLight);
          chapter.removeEventListener("pointerleave", releaseLight);
          releaseLight.call(chapter);
        });
        magnetic.forEach((item) => {
          item.removeEventListener("pointermove", pull);
          item.removeEventListener("pointerleave", settle);
          settle.call(item);
        });
        document.removeEventListener("click", animate);
        gsap.ticker.remove(frame);
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, [path]);

  return null;
}

