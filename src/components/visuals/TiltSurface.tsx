"use client";

import type { ReactNode } from "react";

export function TiltSurface({ className, children }: { className: string; children: ReactNode }) {
  return <div className={className} data-depth>{children}</div>;
}
