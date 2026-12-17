"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { navItems } from "@/lib/content";
import { site } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Highlight the nav link of the section currently in the middle of the viewport.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-spy]"));
    const navIds = new Set(navItems.map((item) => item.id));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(navIds.has(entry.target.id) ? entry.target.id : "");
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Escape closes the mobile menu and returns focus to its toggle.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, closeMenu]);

  // Collapse the mobile menu when the layout switches to the desktop navigation.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 861px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#home" translate="no" onClick={() => closeMenu()}>
          {site.name}
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.75} aria-hidden="true" />}
        </button>
        <nav id="site-nav" className="site-nav" aria-label="Main" data-open={open ? "true" : "false"}>
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
                  onClick={() => closeMenu()}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-secondary btn-sm" href={site.cv.href} download={site.cv.filename}>
            <Download size={16} strokeWidth={1.75} aria-hidden="true" />
            Download CV
          </a>
        </nav>
      </div>
    </header>
  );
}
