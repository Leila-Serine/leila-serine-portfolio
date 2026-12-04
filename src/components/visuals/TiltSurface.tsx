"use client";

import type { PointerEvent, ReactNode } from "react";

export function TiltSurface({ className, children }: { className: string; children: ReactNode }) {
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const surface = event.currentTarget;
    const bounds = surface.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    surface.style.setProperty("--tilt-x", (-y * 9) + "deg");
    surface.style.setProperty("--tilt-y", (x * 12) + "deg");
  }

  return <div className={className} onPointerMove={tilt} onPointerLeave={(event) => {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  }}>{children}</div>;
}
