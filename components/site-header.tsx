"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioContent } from "@/config/portfolio-content";

const navigation = [
  { label: "Trabalhos", href: "#work" },
  { label: "Sobre", href: "#about" },
  { label: "Créditos", href: "#credits" },
  { label: "Contacto", href: "#contact" },
] as const;

export default function SiteHeader() {
  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [pastPortal, setPastPortal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);

  useEffect(() => {
    headerRef.current?.setAttribute("data-enhanced", "true");
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const sentinel = document.querySelector<HTMLElement>(".rv-portal__end-sentinel");
    if (!header || !sentinel || !("IntersectionObserver" in window)) return;
    let observer: IntersectionObserver | null = null;

    const observeSentinel = () => {
      observer?.disconnect();
      const headerBottom = Math.round(header.getBoundingClientRect().height);
      const bottomInset = Math.max(0, window.innerHeight - headerBottom - 1);
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) setPastPortal(entry.boundingClientRect.top <= headerBottom);
        },
        { rootMargin: `-${headerBottom}px 0px -${bottomInset}px 0px`, threshold: 0 },
      );
      observer.observe(sentinel);
    };

    observeSentinel();
    window.addEventListener("resize", observeSentinel, { passive: true });
    window.addEventListener("orientationchange", observeSentinel);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeSentinel);
      window.removeEventListener("orientationchange", observeSentinel);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) {
      dialog.showModal();
      const frame = window.requestAnimationFrame(() => {
        dialog.querySelector<HTMLAnchorElement>(".rv-site-header__dialog-link")?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    if (!menuOpen && dialog.open) dialog.close();
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const scrollY = window.scrollY;
    const previousHash = window.location.hash;
    const body = document.body;
    const previousPosition = body.style.position;
    const previousTop = body.style.top;
    const previousLeft = body.style.left;
    const previousRight = body.style.right;
    const previousWidth = body.style.width;
    const previousOverflow = body.style.overflow;
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    return () => {
      body.style.position = previousPosition;
      body.style.top = previousTop;
      body.style.left = previousLeft;
      body.style.right = previousRight;
      body.style.width = previousWidth;
      body.style.overflow = previousOverflow;
      const nextHash = window.location.hash;
      if (nextHash === previousHash) window.scrollTo(0, scrollY);
      else {
        const target = document.getElementById(nextHash.slice(1));
        if (target) window.requestAnimationFrame(() => target.scrollIntoView({ block: "start", behavior: "auto" }));
        else window.scrollTo(0, scrollY);
      }
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const renderLinks = (dialog = false) => navigation.map((item, index) => {
    const current = activeHref === item.href;
    return (
      <a
        className={[
          dialog ? "rv-site-header__dialog-link" : "rv-site-header__link",
          current ? "is-current" : "",
        ].filter(Boolean).join(" ")}
        href={item.href}
        key={item.href}
        aria-current={current ? "location" : undefined}
        onClick={(event) => {
          setActiveHref(item.href);
          if (dialog) {
            // Prevent the browser's native anchor jump while the body is locked.
            // The scroll-lock cleanup restores the page and scrolls to this hash.
            event.preventDefault();
            if (window.location.hash !== item.href) {
              window.history.pushState(null, "", item.href);
            }
          }
          closeMenu();
        }}
        data-order={index + 1}
      >
        {item.label}
      </a>
    );
  });

  return (
    <header className="rv-site-header" ref={headerRef} data-theme={pastPortal ? "solid" : "portal"} data-enhanced="false">
      <div className="rv-page-shell rv-site-header__inner">
        <a className="rv-site-header__brand" href="#top" aria-label="Ricardo Vicente — início">
          {portfolioContent.identity.name}
        </a>
        <nav className="rv-site-header__nav" aria-label="Navegação principal">{renderLinks()}</nav>
        <button
          className="rv-site-header__menu-button"
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Menu"}
          aria-expanded={menuOpen}
          aria-controls="rv-mobile-navigation"
          onClick={() => setMenuOpen(true)}
        >
          <span className="rv-site-header__menu-lines" aria-hidden="true"><span /><span /></span>
          <span className="rv-site-header__menu-label">{menuOpen ? "Fechar" : "Menu"}</span>
        </button>
      </div>
      <dialog
        className="rv-menu-overlay"
        id="rv-mobile-navigation"
        ref={dialogRef}
        aria-label="Navegação principal"
        onClose={() => {
          setMenuOpen(false);
          window.requestAnimationFrame(() => menuButtonRef.current?.focus());
        }}
      >
        <div className="rv-menu-overlay__inner">
          <div className="rv-menu-overlay__top">
            <a href="#top" className="rv-menu-overlay__brand" onClick={closeMenu}>{portfolioContent.identity.name}</a>
            <button type="button" className="rv-menu-overlay__close" onClick={closeMenu}>
              <span>Fechar</span><span aria-hidden="true">×</span>
            </button>
          </div>
          <nav className="rv-menu-overlay__nav" aria-label="Navegação móvel">{renderLinks(true)}</nav>
          <p className="rv-menu-overlay__role">{portfolioContent.identity.role}</p>
        </div>
      </dialog>
    </header>
  );
}
