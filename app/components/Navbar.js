"use client";

import { useEffect, useRef, useState } from "react";
import { navigation, personal, quickMenuGroups } from "@/app/data/portfolio";
import Button from "./Button";
import Icon from "./Icons";

const sectionIds = [
  ...new Set([
    ...navigation.map((item) => item.id),
    ...quickMenuGroups.flatMap((group) =>
      group.items
        .filter((item) => item.href.startsWith("#") && item.href !== "#top")
        .map((item) => item.href.slice(1)),
    ),
  ]),
];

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
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }

        const next = sectionIds.find((id) => visible.has(id));
        if (next) setActiveId(next);
      },
      { rootMargin: "-88px 0px -62% 0px", threshold: 0 },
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

    const onPointerDown = (event) => {
      const target = event.target;
      if (
        !menuRef.current?.contains(target) &&
        !toggleRef.current?.contains(target)
      ) {
        setMenuOpen(false);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      const focusable = [toggleRef.current, ...getFocusable()].filter(Boolean);

      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const items = getFocusable();
        if (!items.length) return;
        event.preventDefault();
        const current = items.indexOf(document.activeElement);
        const step = event.key === "ArrowDown" ? 1 : -1;
        const next =
          current === -1
            ? step === 1
              ? 0
              : items.length - 1
            : (current + step + items.length) % items.length;
        items[next].focus();
        return;
      }

      if (event.key === "Home" && menu?.contains(document.activeElement)) {
        event.preventDefault();
        getFocusable()[0]?.focus();
        return;
      }

      if (event.key === "End" && menu?.contains(document.activeElement)) {
        event.preventDefault();
        getFocusable().at(-1)?.focus();
        return;
      }

      if (event.key === "Tab") {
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

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  let itemIndex = 0;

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
            className="menu-dots"
            aria-expanded={menuOpen}
            aria-controls="quick-navigation"
            aria-haspopup="true"
            aria-label={menuOpen ? "Close quick menu" : "Open quick menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-dots-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </nav>

      <div
        className="quick-menu"
        id="quick-navigation"
        ref={menuRef}
        data-open={menuOpen}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="quick-menu-inner">
          {quickMenuGroups.map((group, groupIndex) => (
            <div className="quick-menu-group" key={group.label}>
              <p className="quick-menu-label">
                {group.label}
                <span aria-hidden="true">
                  {String(groupIndex + 1).padStart(2, "0")}
                </span>
              </p>
              <ul>
                {group.items.map((item) => {
                  const index = itemIndex++;
                  const isActive = item.href.startsWith("#")
                    ? activeId === item.href.slice(1)
                    : false;

                  return (
                    <li key={item.label}>
                      <a
                        className="quick-menu-link"
                        style={{ "--menu-index": index }}
                        href={item.href}
                        download={item.download}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        aria-current={isActive ? "location" : undefined}
                        aria-label={
                          item.external
                            ? `${item.label} (opens in a new tab)`
                            : undefined
                        }
                        onClick={() => setMenuOpen(false)}
                      >
                        <Icon name={item.icon} />
                        <span>{item.label}</span>
                        {isActive ? (
                          <span className="quick-menu-active" aria-hidden="true" />
                        ) : null}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
