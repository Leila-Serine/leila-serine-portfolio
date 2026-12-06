"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, portfolio } from "@/data/portfolio";
import { useContactDialog } from "./ContactDialog";
import { useMotionEnabled } from "@/components/animations/motionPreference";

export function LSMark() {
  return <svg viewBox="0 0 30 30" width="29" height="29" fill="none" aria-hidden="true"><path d="M5 6v19h11m0-19h9m-9 0v9h9v10h-5" stroke="currentColor" strokeWidth="1.75"/><path d="M3 4h4v4H3zm20 19h4v4h-4z" fill="currentColor"/></svg>;
}

export function Navbar() {
  const openContact = useContactDialog();
  const onHome = usePathname() === "/";
  const motionEnabled = useMotionEnabled();
  const [active, setActive] = useState("home");
  const dialog = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const destination = useRef<string | null>(null);

  useEffect(() => {
    if (!onHome) return;
    let frame = 0;
    const sections = [...navigation.map(({ id }) => id), "contact"];
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const nearest = sections.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.43);
        setActive(nearest ?? "home");
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onHome]);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 761px)");
    const closeOnDesktop = () => { if (desktop.matches) dialog.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const href = (id: string) => (onHome ? "" : "/") + "#" + id;
  const current = onHome ? active : "projects";
  const NavLink = onHome ? "a" : Link;

  function select(id: string) {
    if (onHome) destination.current = id;
    dialog.current?.close();
  }

  function restoreFocus() {
    const id = destination.current;
    destination.current = null;
    if (id) document.getElementById(id)?.focus({ preventScroll: true });
    else if (menu.current?.getClientRects().length) menu.current.focus({ preventScroll: true });
  }

  return <header className="nav-float">
    <div className="site-width nav-layout">
      <NavLink href={href("home")} className="nav-brand" aria-label={portfolio.displayName + " home"}><LSMark /></NavLink>
      <nav className="nav-pill" aria-label="Primary">
        {navigation.map(({ id, label }) => <NavLink key={id} href={href(id)} aria-current={current === id ? "location" : undefined} data-magnetic>
          {current === id && <motion.i aria-hidden="true" className="nav-active" layoutId={motionEnabled ? "active-chapter" : undefined}
            transition={{ type: "spring", stiffness: 430, damping: 35 }} />}
          <span className="magnetic-text">{label}</span>
        </NavLink>)}
      </nav>
      <button type="button" className="nav-contact" aria-haspopup="dialog" aria-controls="contact-dialog" data-magnetic onClick={(event) => openContact(event.currentTarget)}>
        <span className="magnetic-text">Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></span>
      </button>
      <button type="button" ref={menu} className="nav-menu-button" aria-haspopup="dialog" aria-controls="mobile-navigation"
        aria-label="Open navigation" onClick={() => dialog.current?.showModal()}><Menu size={21} aria-hidden="true" /></button>
    </div>
    <dialog ref={dialog} id="mobile-navigation" className="mobile-navigation" aria-label="Navigation" onClose={restoreFocus}>
      <button className="nav-menu-button" type="button" aria-label="Close navigation" onClick={() => dialog.current?.close()}><X size={22} aria-hidden="true" /></button>
      <nav aria-label="Mobile">
        {navigation.map(({ id, label }) => <NavLink key={id} href={href(id)} aria-current={current === id ? "location" : undefined} onClick={() => select(id)}>
          {label}<ArrowUpRight size={23} aria-hidden="true" />
        </NavLink>)}
        <button type="button" className="mobile-contact-trigger" aria-haspopup="dialog" aria-controls="contact-dialog" onClick={() => {
          dialog.current?.close();
          openContact(menu.current);
        }}>Let’s talk<ArrowUpRight size={23} aria-hidden="true" /></button>
      </nav>
    </dialog>
  </header>;
}
