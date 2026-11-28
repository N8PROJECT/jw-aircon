"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Menu, X } from "lucide-react";

export function StickyHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <header className="site-header" data-scrolled={scrolled}>{children}</header>;
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <MotionConfig reducedMotion="user">
    <motion.div className={className} initial={false} variants={{
      rest: { opacity: 0.72, y: 20, transition: { duration: 0 } },
      entered: { opacity: 1, y: 0, transition: { delay, duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } },
    }} whileInView="entered" animate="rest" viewport={{ once: false, amount: "some" }} data-reveal>
      {children}
    </motion.div>
  </MotionConfig>;
}

export function NavLinks() {
  return <>
    <a href="#about">About</a><a href="#services">Services</a>
    <a href="#testimonials">Reviews</a>
    <a href="#contact">Contact</a>
  </>;
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return <div className="mobile-nav" onKeyDown={(event) => {
    if (event.key === "Escape" && open) { setOpen(false); button.current?.focus(); }
  }}>
    <button ref={button} className="round menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
      {open ? <X /> : <Menu />}
    </button>
    <nav id="mobile-menu" hidden={!open} aria-label="Mobile navigation" onClick={(event) => {
      if ((event.target as HTMLElement).closest("a")) setOpen(false);
    }}>
      <NavLinks /><a className="pill dark" href="#contact">Contact JW Aircon</a>
    </nav>
  </div>;
}
