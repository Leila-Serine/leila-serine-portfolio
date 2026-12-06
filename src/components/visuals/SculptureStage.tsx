"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { useMotionEnabled } from "@/components/animations/motionPreference";
import { useScrollScene } from "@/components/animations/useScrollScene";

const ChromeSculpture = dynamic(() => import("./ChromeSculpture"), { ssr: false });

export function SculptureStage({ section, variant = "hero" }: {
  section: RefObject<HTMLElement | null>;
  variant?: "hero" | "contact";
}) {
  const stage = useRef<HTMLDivElement>(null);
  const scroll = useRef(0);
  const enabled = useMotionEnabled();
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const scrollScene = useMemo(() => ({
    start: "top 64px",
    end: "bottom 21%",
    onProgress: (value: number) => {
      scroll.current = value;
      // The WebGL camera, the metal shader and the next chapter share one scroll clock.
      section.current?.parentElement?.style.setProperty("--hero-transfer", value.toFixed(4));
    },
  }), [section]);
  useScrollScene(section, scrollScene, enabled && variant === "hero");

  useEffect(() => {
    const node = stage.current;
    if (!node || !enabled || failed) return;
    let intersects = false;
    const update = () => {
      const next = intersects && !document.hidden;
      setVisible(next);
      if (!next) setReady(false);
    };
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      update();
    }, { rootMargin: "28px 0px" });
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [enabled, failed]);

  const live = enabled && visible && !failed;

  return <div ref={stage} className="sculpture-stage" aria-hidden="true" data-sculpture={variant}
    data-renderer={live && ready ? "webgl" : "poster"}>
    <Image className="sculpture-poster" src={`/chrome-${variant}.webp`} alt="" fill
      sizes={variant === "hero" ? "(max-width: 820px) 95vw, 58vw" : "(max-width: 760px) 80vw, 37vw"}
      preload={variant === "hero"} />
    {live && <ChromeSculpture section={section} scroll={scroll} variant={variant} onReady={setReady} onFailure={setFailed} />}
  </div>;
}
