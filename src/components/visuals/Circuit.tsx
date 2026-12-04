"use client";

import { useEffect, useRef, type CSSProperties } from "react";

export type Point = [number, number];

export const center: Point = [361, 245];
export const initialPoints: Point[] = [[167, 121], [538, 109], [565, 369], [148, 386]];
export const organizedPoints: Point[] = [[156, 146], [558, 146], [558, 348], [156, 348]];
const direction = [1, -1, -1, 1];

export function getPoints(progress: number, count: number): Point[] {
  if (count === 4) return initialPoints.map(([x, y], index) => [
    x + (organizedPoints[index][0] - x) * progress,
    y + (organizedPoints[index][1] - y) * progress,
  ]);
  return Array.from({length: count}, (_, index) => {
    const angle = -Math.PI * 0.75 + index * Math.PI * 2 / count;
    const radius = 155 + 22 * progress;
    return [center[0] + Math.cos(angle) * radius * 1.32, center[1] + Math.sin(angle) * radius * 0.78];
  });
}

export function circuitPath([x, y]: Point, index: number, progress: number) {
  const side = x < center[0] ? 1 : -1;
  const vertical = y < center[1] ? 1 : -1;
  const offset = 36 + index % 3 * 12;
  const bend = x + side * (offset + (direction[index % 4] || 1) * progress * 9);
  const inner = center[0] - side * (90 + (index % 2) * 18);
  const innerY = center[1] - vertical * (52 - (index % 2) * 19);
  return `M ${x} ${y} H ${bend} L ${bend + 36 * side} ${y + 36 * vertical} H ${inner} L ${inner + 38 * side} ${innerY} L ${center[0]} ${center[1]}`;
}

const contour = "M-22 54V-9C-22-36 0-56 26-56S72-36 72-9v61l-10 15m-99-15V-9c0-36 27-63 63-63s63 27 63 63v54l-14 24m-127-22V-9c0-45 34-79 78-79s79 36 79 79v49L87 69m-155-26V-9c0-54 41-95 94-95S121-61 121-9v47l-20 31m-185-30V-9c0-62 49-111 110-111s110 50 110 111v45l-21 33m-215-34V-9c0-71 56-127 126-127s126 57 126 127v44l-18 30";

export function Circuit({ count, active }: { count: number; active: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const artwork = svg.current;
    const context = element?.getContext("2d");
    if (!element || !artwork || !context) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const paths = Array.from(artwork.querySelectorAll<SVGPathElement>(".signal-wire"));
    let visible = false;
    let frame = 0;
    let previous = 0;
    let width = 0;
    let height = 0;
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = element.width = Math.round(element.clientWidth * ratio);
      height = element.height = Math.round(element.clientHeight * ratio);
    });
    resize.observe(element);

    function animate(time: number) {
      frame = requestAnimationFrame(animate);
      if (!context || !width || time - previous < 33) return;
      previous = time;
      context.clearRect(0, 0, width, height);
      context.save();
      context.scale(width / 720, height / 490);
      paths.forEach((path, index) => {
        const length = path.getTotalLength();
        const phase = (time / 3600 + index * 0.23) % 1;
        const position = length * phase;
        const bold = index === active;
        context.fillStyle = bold ? "#c9edff" : "#77b2ff";
        context.shadowColor = bold ? "#43a4ff" : "#4d6ed4";
        context.shadowBlur = bold ? 15 : 6;
        for (let tail = 6; tail >= 0; tail--) {
          const point = path.getPointAtLength(Math.max(0, position - tail * 3));
          context.globalAlpha = (1 - tail / 7) * (bold ? 0.94 : 0.45) * Math.min(phase * 10, (1 - phase) * 18, 1);
          context.beginPath();
          context.arc(point.x, point.y, Math.max(0.8, (bold ? 2.3 : 1.6) - tail * 0.18), 0, Math.PI * 2);
          context.fill();
        }
      });
      context.restore();
    }

    const sync = () => {
      cancelAnimationFrame(frame);
      if (visible && !preference.matches && !document.hidden) frame = requestAnimationFrame(animate);
      else context.clearRect(0, 0, width, height);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [active, count]);

  const points = getPoints(0, count);

  return <>
    <svg ref={svg} className="circuit-svg" viewBox="0 0 720 490" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="field-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="#91a9ff" strokeOpacity=".13"/></pattern>
        <radialGradient id="field-fade"><stop offset="13%" stopColor="#fff"/><stop offset="100%" stopColor="#fff" stopOpacity="0"/></radialGradient>
        <mask id="field-mask"><rect width="720" height="490" fill="url(#field-fade)"/></mask>
        <linearGradient id="stamp-ink" x2="80%" y2="100%"><stop offset="0%" stopColor="#d1e7ff"/><stop offset="50%" stopColor="#81a4ff"/><stop offset="100%" stopColor="#4464ff"/></linearGradient>
        <radialGradient id="core-wash"><stop offset="0%" stopColor="#4964ff" stopOpacity=".38"/><stop offset="100%" stopColor="#4865ff" stopOpacity="0"/></radialGradient>
      </defs>
      <rect className="circuit-grid" width="720" height="490" fill="url(#field-grid)" mask="url(#field-mask)"/>
      <ellipse cx="360" cy="251" rx="242" ry="217" fill="url(#core-wash)"/>
      <g className="circuit-guides" fill="none">
        <circle cx="361" cy="245" r="178"/><circle cx="361" cy="245" r="161" strokeDasharray="1 6"/>
        <path d="M361 27V463M67 245h586M116 190v-64h75m340 0h75v64M116 302v64h75m340 0h75v-64"/>
        <path d="M337 67h48m-48 356h48M183 221v48m356-48v48M218 102l286 286m0-286L218 388" opacity=".5"/>
      </g>
      {points.map((point, index) => <g className={index === active ? "wire-group is-active" : "wire-group"} key={index} style={{"--wire-order": index} as CSSProperties}>
        <path className="signal-wire" data-wire={index} d={circuitPath(point,index,0)} pathLength="1"/>
      </g>)}
      <g className="circuit-stamp" transform="translate(335 253)" fill="none" stroke="url(#stamp-ink)" strokeWidth="1.4">
        <path d={contour}/><path d="M-7 47V-9c0-18 15-31 33-31s31 13 31 31v49l-14 15v31M8 56V-9c0-10 8-17 18-17s17 7 17 17v39L29 44v50M24 27v-37m-48 82v24m-14-36v24m-17-24v12m124 9v16m17-24v16m17-20v8"/>
        <path className="stamp-highlight" d={contour} pathLength="1" stroke="#c1e9ff" strokeWidth="2"/>
        <path d="M-3 105h57M-46-114l-14-14m160 14 14-14M-117-7h-13m312 0h-15" opacity=".6"/>
      </g>
      <g className="circuit-marks">
        {[[85,80],[635,80],[85,410],[635,410],[251,88],[471,411],[589,222],[127,270]].map(([x,y], index) =>
          <path key={index} d={`M${x-4} ${y}h8m-4-4v8`}/>)}
      </g>
    </svg>
    <canvas ref={canvas} className="circuit-sparks" aria-hidden="true"/>
  </>;
}
