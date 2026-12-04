"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Command, Search, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navigation, portfolio } from "@/data/portfolio";

export function Navbar({ resume }: { resume: string | null }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [section, setSection] = useState("home");
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const onHome = pathname === "/";
  const items = [
    ...navigation.map((entry) => ({ ...entry, href: `${onHome ? "" : "/"}#${entry.id}`, external: false })),
    { id: "playground", label: "Playground", href: `${onHome ? "" : "/"}#playground`, external: false },
    { id: "education", label: "Education", href: `${onHome ? "" : "/"}#education`, external: false },
    ...(portfolio.github ? [{ id: "github", label: "GitHub", href: portfolio.github, external: true }] : []),
    ...(portfolio.linkedin ? [{ id: "linkedin", label: "LinkedIn", href: portfolio.linkedin, external: true }] : []),
    ...(resume ? [{ id: "resume", label: "Résumé", href: resume, external: true }] : []),
  ].filter(({ label }) => label.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (!onHome) return;
    const ids = navigation.map(({id}) => id);
    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const active = ids.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.37);
        const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
        setSection(end ? "contact" : active ?? "home");
      });
    };
    sync();
    window.addEventListener("scroll", sync, {passive: true});
    window.addEventListener("resize", sync);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", sync); window.removeEventListener("resize", sync); };
  }, [onHome]);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      const element = dialog.current;
      if (element?.open) element.close();
      else {
        setQuery("");
        element?.showModal();
        input.current?.focus();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  function navigate(id: string, external: boolean) {
    dialog.current?.close();
    if (!external && onHome) requestAnimationFrame(() => {
      const destination = document.getElementById(id);
      destination?.setAttribute("tabindex", "-1");
      destination?.focus({preventScroll: true});
    });
  }

  return <header className="site-header">
    <div className="site-width nav-inner">
      <Link href={onHome ? "#home" : "/"} className="site-brand" aria-label={`${portfolio.displayName} home`}>
        <svg viewBox="0 0 30 30" width="29" height="29" fill="none" aria-hidden="true"><path d="M5 6v19h11m0-19h9m-9 0v9h9v10h-5" stroke="currentColor" strokeWidth="1.75"/><path d="M3 4h4v4H3zm20 19h4v4h-4z" fill="currentColor"/></svg>
        <span>Leila <b>Sérine</b></span>
      </Link>
      <nav className="site-nav" aria-label="Primary">
        {navigation.map(({id,label}) => {
          const active = onHome ? section === id : id === "projects";
          return <Link href={`${onHome ? "" : "/"}#${id}`} key={id} aria-current={active ? "location" : undefined}>
            {label}{active && <motion.i className="nav-marker" layoutId={reduced ? undefined : "current-section"} transition={{type:"spring", bounce:0, duration:0.35}}/>}
          </Link>;
        })}
      </nav>
      <button ref={launcher} className="command-open" type="button" aria-label="Open quick navigation" aria-keyshortcuts="Control+k Meta+k" onClick={() => {
        setQuery(""); dialog.current?.showModal(); input.current?.focus();
      }}><Command size={16}/><span>Quick jump</span><kbd>Ctrl K</kbd></button>
    </div>
    <dialog ref={dialog} className="command-dialog" aria-label="Quick navigation" onClose={() => launcher.current?.focus({preventScroll: true})}>
      <div className="command-search"><Search size={17}/><input ref={input} type="search" aria-label="Filter destinations" placeholder="Jump to a section…" value={query} onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") { event.preventDefault(); dialog.current?.querySelector<HTMLAnchorElement>(".command-results a")?.focus(); }
          if (event.key === "Enter") dialog.current?.querySelector<HTMLAnchorElement>(".command-results a")?.click();
        }}/><button type="button" onClick={() => dialog.current?.close()} aria-label="Close quick navigation"><X size={18}/></button></div>
      <ul className="command-results">
        {items.map(({id,label,href,external}) => <li key={id}>{external ? <a href={href} onClick={() => navigate(id,true)}>{label}<ArrowUpRight size={15}/></a>
          : <Link href={href} onClick={() => navigate(id,false)}>{label}<ArrowUpRight size={15}/></Link>}</li>)}
      </ul>
      {items.length === 0 && <p className="command-empty">No matching destinations.</p>}
    </dialog>
  </header>;
}
