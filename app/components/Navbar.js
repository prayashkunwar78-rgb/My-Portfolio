"use client";

import { useEffect, useRef, useState } from "react";
import { navigation, personal } from "@/app/data/portfolio";
import Button from "./Button";
import Icon from "./Icons";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }

        const next = navigation.find((item) => visible.has(item.id));
        if (next) setActiveId(next.id);
      },
      { rootMargin: "-88px 0px -65% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const menu = menuRef.current;
    const getFocusable = () =>
      menu
        ? Array.from(
            menu.querySelectorAll('a[href], button:not([disabled])'),
          )
        : [];

    getFocusable()[0]?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key === "Tab") {
        const focusable = [toggleRef.current, ...getFocusable()].filter(Boolean);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className="navbar"
      data-scrolled={scrolled}
      data-menu-open={menuOpen}
    >
      <nav className="container nav-inner" aria-label="Main navigation">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            {personal.initials}
          </span>
          <span className="brand-name">{personal.name}</span>
        </a>

        <div className="nav-desktop">
          <ul className="nav-list">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  className="nav-link"
                  href={item.href}
                  aria-current={activeId === item.id ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="nav-actions">
          <Button
            href={personal.cv.path}
            download={personal.cv.filename}
            variant="secondary"
            compact
            icon="download"
            className="nav-resume-btn"
            aria-label="Download Résumé (PDF)"
          >
            <span className="nav-resume-label">Résumé</span>
          </Button>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-navigation" : undefined}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle-bars" aria-hidden="true">
              <span className="menu-toggle-bar" />
              <span className="menu-toggle-bar" />
              <span className="menu-toggle-bar" />
            </span>
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div
          className="mobile-menu"
          id="mobile-navigation"
          ref={menuRef}
        >
          <nav className="container" aria-label="Mobile navigation">
            <ul>
              {navigation.map((item, index) => (
                <li key={item.id}>
                  <a
                    className="mobile-nav-link"
                    href={item.href}
                    aria-current={activeId === item.id ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                    <span className="mobile-nav-meta" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-menu-cta">
              <Button
                href={personal.cv.path}
                download={personal.cv.filename}
                variant="primary"
                icon="download"
                onClick={() => setMenuOpen(false)}
              >
                Download Résumé
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
