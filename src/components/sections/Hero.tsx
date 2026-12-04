"use client";

import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { portfolio } from "@/data/portfolio";
import { MetalType } from "@/components/visuals/MetalType";
import styles from "./Hero.module.css";

const ChromeSculpture = dynamic(() => import("@/components/visuals/ChromeSculpture"), { ssr: false });

export function Hero({ resume }: { resume: string | null }) {
  const hero = useRef<HTMLElement>(null);

  return <section id="home" className={styles.hero} ref={hero} aria-labelledby="name-heading" tabIndex={-1} data-optical>
    <div className={`site-width ${styles.layout}`}>
      <div className={styles.heading}>
        <p className={styles.role}>{portfolio.positioning} <span aria-hidden="true">/</span> {portfolio.schoolShort} Algiers</p>
        <h1 id="name-heading">
          <span><MetalType>{portfolio.givenName}</MetalType></span>
          <span><MetalType>{portfolio.familyName}</MetalType></span>
        </h1>
      </div>
      <div className={styles.visual}>
        <div className={styles.mount}><ChromeSculpture hero={hero} /></div>
      </div>
      <div className={styles.details}>
        <p className={styles.description}>{portfolio.introduction}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#projects" data-magnetic><span className="magnetic-text">View my work <ArrowDownRight size={18} aria-hidden="true" /></span></a>
          <a className={styles.secondary} href={resume ?? portfolio.github} target="_blank" rel="noopener noreferrer">
            {resume ? "Résumé" : "GitHub"} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </section>;
}
