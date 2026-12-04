"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const PortraitOptics = dynamic(() => import("./PortraitOptics"), { ssr: false });
const src = "/about/leila-serine.webp";

export function PortraitStudy() {
  const region = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!region.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: "180px 0px" });
    observer.observe(region.current);
    return () => observer.disconnect();
  }, []);

  return <figure className="portrait-study" data-portrait>
    <div className="portrait-surface" ref={region}>
      <Image src={src} alt="Portrait of Leila Sérine Bourguig surrounded by chrome and glass ribbons"
        fill sizes="(max-width: 760px) 88vw, (max-width: 1200px) 50vw, 610px" />
      {near && <PortraitOptics src={src} region={region} />}
    </div>
  </figure>;
}
