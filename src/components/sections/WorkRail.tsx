"use client";

import { useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function WorkRail({ children, count }: { children: ReactNode; count: number }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function positions() {
    const scroller = viewport.current;
    const strip = track.current;
    if (!scroller || !strip) return [];
    const max = scroller.scrollWidth - scroller.clientWidth;
    return Array.from(strip.children, card => Math.max(0, Math.min((card as HTMLElement).offsetLeft, max)));
  }

  function update() {
    const left = viewport.current?.scrollLeft ?? 0;
    setActive(positions().reduce((nearest, offset, index, points) =>
      Math.abs(left - offset) < Math.abs(left - points[nearest]) ? index : nearest, 0));
  }

  function go(index: number) {
    const left = positions()[index];
    if (left === undefined) return;
    viewport.current?.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <div className="work-deck">
    <div ref={viewport} className="work-viewport" onScroll={update} data-lenis-prevent-horizontal>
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
