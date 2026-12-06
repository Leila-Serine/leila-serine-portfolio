import Image from "next/image";

const src = "/about/leila-serine.webp";

export function PortraitStudy() {
  return <figure className="portrait-study" data-portrait data-depth>
    <div className="portrait-surface">
      <Image src={src} alt="Portrait of Leila Sérine Bourguig surrounded by chrome and glass ribbons"
        fill sizes="(max-width: 760px) 88vw, (max-width: 1200px) 50vw, 610px" />
    </div>
  </figure>;
}
