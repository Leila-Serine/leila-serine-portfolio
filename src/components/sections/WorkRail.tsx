"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motionIsEnabled, useMotionEnabled } from "@/components/animations/motionPreference";

export function WorkRail({ children, count }: { children: ReactNode; count: number }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const motionEnabled = useMotionEnabled();
  const positions = useRef<number[]>([]);
  const desktop = useRef(false);

  useEffect(() => {
    const scroller = viewport.current;
    const strip = track.current;
    if (!scroller || !strip) return;
    const cards = Array.from(strip.children) as HTMLElement[];
    const horizontal = matchMedia("(min-width: 761px)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (!desktop.current) return;
      const x = scroller.scrollLeft;
      const width = Math.max(1, scroller.clientWidth);
      const points = positions.current;
      let nearest = 0;
      cards.forEach((card, index) => {
        const delta = (points[index] - x) / width;
        if (Math.abs(x - points[index]) < Math.abs(x - points[nearest])) nearest = index;
        if (!motionEnabled) return;
        const turn = Math.min(1, Math.max(-1, delta));
        card.style.setProperty("--rail-depth", (Math.abs(turn) * -29) + "px");
        card.style.setProperty("--rail-yaw", (turn * -7) + "deg");
        card.style.setProperty("--rail-light", (1 - Math.abs(turn)) + "");
        card.style.setProperty("--rail-copy", (turn * 17) + "px");
      });
      setActive(nearest);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const measure = () => {
      desktop.current = horizontal.matches;
      const max = scroller.scrollWidth - scroller.clientWidth;
      positions.current = cards.map((card) => Math.max(0, Math.min(card.offsetLeft, max)));
      if (!desktop.current) cards.forEach(clearDepth);
      schedule();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(scroller);
    resize.observe(strip);
    horizontal.addEventListener("change", measure);
    scroller.addEventListener("scroll", schedule, { passive: true });
    measure();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      horizontal.removeEventListener("change", measure);
      scroller.removeEventListener("scroll", schedule);
      cards.forEach(clearDepth);
    };
  }, [motionEnabled]);

  function go(index: number) {
    const left = positions.current[index];
    if (left === undefined) return;
    viewport.current?.scrollTo({ left, behavior: motionIsEnabled() ? "smooth" : "instant" });
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (!desktop.current || event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return;
    const index = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: count - 1 }[event.key];
    if (index === undefined) return;
    event.preventDefault();
    go(index);
  }

  return <div className="work-deck">
    <div ref={viewport} className="work-viewport" role="region" aria-label="Featured projects"
      tabIndex={0} onKeyDown={keyboard} data-lenis-prevent-horizontal>
      <div ref={track} className="work-track">{children}</div>
    </div>
    <div className="work-controls">
      <p className="work-count eyebrow" aria-live="polite"><span className="sr-only">Featured project </span>{String(active + 1).padStart(2, "0")} <span aria-hidden="true">/</span><span className="sr-only"> of </span> {String(count).padStart(2, "0")}</p>
      <div className="work-progress" aria-hidden="true"><span style={{ width: ((active + 1) / count * 100) + "%" }} /></div>
      <button type="button" className="icon-button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous featured project"><ArrowLeft size={19} /></button>
      <button type="button" className="icon-button" onClick={() => go(active + 1)} disabled={active === count - 1} aria-label="Next featured project"><ArrowRight size={19} /></button>
    </div>
  </div>;
}

function clearDepth(card: HTMLElement) {
  for (const property of ["--rail-depth", "--rail-yaw", "--rail-light", "--rail-copy"]) card.style.removeProperty(property);
}
