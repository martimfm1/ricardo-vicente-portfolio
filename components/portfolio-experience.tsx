"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioMedia } from "../config/portfolio-media";
import InfiniteGallery from "./infinite-gallery";
import PortfolioPreloader from "./portfolio-preloader";

const morphWords = ["TRABALHOS", "PERCURSO", "CONTACTO"];
const morphTargets = ["#work", "#about", "#contact"];

function ScrollMorphStrip() {
  const [wordIndex, setWordIndex] = useState(0);
  const wordRef = useRef<HTMLSpanElement | null>(null);
  const word = morphWords[wordIndex];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const triggers = morphTargets.map((selector, index) =>
      ScrollTrigger.create({
        trigger: selector,
        start: "top 58%",
        onEnter: () => setWordIndex(index),
        onEnterBack: () => setWordIndex(index),
      }),
    );

    return () => triggers.forEach((trigger) => trigger.kill());
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = wordRef.current?.querySelectorAll<HTMLElement>(".morph-letter");
    if (!letters?.length) return;

    const tween = gsap.fromTo(
      letters,
      { yPercent: 115, opacity: 0, filter: "blur(9px)", rotateX: -45 },
      {
        yPercent: 0,
        opacity: 1,
        filter: "blur(0px)",
        rotateX: 0,
        duration: 0.72,
        stagger: 0.027,
        ease: "power3.out",
      },
    );

    return () => {
      tween.kill();
    };
  }, [wordIndex]);

  return (
    <div className="section-morph-bar" aria-label={"Secção actual: " + word}>
      <span className="morph-brand">RICARDO VICENTE<span>.</span></span>
      <span className="morph-current">
        <span className="morph-current-label">A EXPLORAR</span>
        <span className="morph-word" ref={wordRef} aria-live="polite" aria-label={word}>
          {Array.from(word).map((letter, index) => (
            <span className="morph-letter" key={word + "-" + index}>
              {letter}
            </span>
          ))}
        </span>
      </span>
    </div>
  );
}


function PortalWord() {
  const [active, setActive] = useState(false);

  return (
    <button
      className={"hero-word hero-portal-word" + (active ? " is-engaged" : "")}
      type="button"
      data-portal-text="VICENTE"
      aria-label="VICENTE — explorar o portal fotográfico"
      aria-pressed={active}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") setActive(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") setActive(false);
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) setActive(true);
      }}
      onBlur={() => setActive(false)}
      onClick={() => {
        if (window.matchMedia("(hover: none)").matches) {
          setActive((current) => !current);
        }
      }}
    >
      VICENTE
      <span
        className="portal-photo-layer portal-photo-primary"
        aria-hidden="true"
        style={{ backgroundImage: "url(" + portfolioMedia.portal.src + ")" }}
      >
        VICENTE
      </span>
      {active ? (
        <>
          <span
            className="portal-photo-layer portal-photo-refraction"
            aria-hidden="true"
            style={{ backgroundImage: "url(" + portfolioMedia.gallery[2].src + ")" }}
          >
            VICENTE
          </span>
          <span
            className="portal-photo-layer portal-photo-depth"
            aria-hidden="true"
            style={{ backgroundImage: "url(" + portfolioMedia.portal.src + ")" }}
          >
            VICENTE
          </span>
        </>
      ) : null}
      <span className="portal-energy-layer" aria-hidden="true">VICENTE</span>
      <span className="portal-light-layer" aria-hidden="true">VICENTE</span>
    </button>
  );
}

export default function PortfolioExperience() {
  const root = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPreloading, setIsPreloading] = useState(true);

  useEffect(() => {
    if (!root.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const context = gsap.context(() => {
      const heroStage = root.current?.querySelector<HTMLElement>(".hero-stage");
      const portalWord = root.current?.querySelector<HTMLElement>(".hero-line-second .hero-portal-word");
      const portalImage = root.current?.querySelector<HTMLElement>(".portal-photo-primary");

      if (prefersReducedMotion) {
        gsap.set(".js-reveal, .reveal-up, .reveal-line", { clearProps: "all" });
        if (portalImage) gsap.set(portalImage, { opacity: 0.36 });
        return;
      }

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo(".hero-overline", { y: 20, opacity: 0, filter: "blur(8px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8 })
        .fromTo(
          ".hero-word",
          { yPercent: 112, rotate: 2, opacity: 0, filter: "blur(12px)" },
          { yPercent: 0, rotate: 0, opacity: 1, filter: "blur(0px)", duration: 1.15, stagger: 0.13 },
          "-=0.4",
        )
        .fromTo(".hero-foot", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.5");

      if (heroStage && portalWord && portalImage) {
        gsap.fromTo(
          portalWord,
          { "--portal-scroll-opacity": 0.2 },
          {
            "--portal-scroll-opacity": 0.64,
            ease: "none",
            scrollTrigger: {
              trigger: heroStage,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );

        gsap.fromTo(
          portalImage,
          { backgroundPosition: "50% 44%", scale: 1.045 },
          {
            backgroundPosition: "50% 58%",
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: heroStage,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      gsap.fromTo(
        ".about-image-frame",
        { clipPath: "inset(16% 12% 16% 12%)", scale: 0.95 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.25,
          ease: "power3.inOut",
          scrollTrigger: { trigger: ".about-section", start: "top 68%" },
        },
      );

      gsap.from(".about-copy > *", {
        y: 34,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-copy", start: "top 76%" },
      });

      gsap.from(".contact-main > *", {
        y: 42,
        opacity: 0,
        filter: "blur(8px)",
        duration: 0.9,
        stagger: 0.11,
        ease: "power3.out",
        scrollTrigger: { trigger: ".contact-section", start: "top 72%" },
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);
    window.addEventListener("resize", refresh, { passive: true });

    return () => {
      window.removeEventListener("resize", refresh);
      context.revert();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
    <main ref={root} inert={isPreloading}>
      <section className="hero-journey" id="top" aria-labelledby="hero-title">
        <div className="hero-stage">
          <header className="site-nav">
            <a className="brand-mark" href="#top" aria-label="Ricardo Vicente — início" onClick={closeMenu}>
              RV<span>.</span>
            </a>
            <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Navegação principal">
              <a href="#work" onClick={closeMenu}>TRABALHOS</a>
              <a href="#about" onClick={closeMenu}>PERCURSO</a>
              <a href="#contact" onClick={closeMenu}>CONTACTO</a>
            </nav>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </header>

          <div className="hero-background" style={{ backgroundImage: "url(" + portfolioMedia.hero.src + ")" }} />
          <div className="hero-shade" />
          <div className="hero-grain" />
          <div className="hero-content">
            <div className="hero-overline js-reveal">
              <span>1.º ASSISTENTE DE CÂMARA</span>
              <span>FOQUISTA · FOTOGRAFIA</span>
            </div>
            <h1 className="hero-title" id="hero-title">
              <span className="hero-line"><span className="hero-word">RICARDO</span></span>
              <span className="hero-line hero-line-second">
                <PortalWord /><span className="hero-period">.</span>
              </span>
            </h1>
            <div className="hero-foot js-reveal">
              <p>PORTO / LISBOA</p>
              <a href="#work" className="scroll-link">
                <span>ENTRAR NO PORTFÓLIO</span>
                <span className="scroll-arrow">↓</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      <ScrollMorphStrip />

      <section className="work-section" id="work">
        <div className="section-topline">
          <span>TRABALHOS SELECCIONADOS</span>
          <span>01 — 06</span>
        </div>
        <div className="work-heading-wrap">
          <h2 className="section-heading">Imagem.<br /><em>Em movimento.</em></h2>
        </div>
        <InfiniteGallery items={portfolioMedia.gallery} />
      </section>

      <section className="about-section" id="about">
        <div className="section-topline about-topline">
          <span>PERCURSO</span>
          <span>{portfolioMedia.profile.location}</span>
        </div>
        <div className="about-grid">
          <div className="about-image-column">
            <div className="about-image-frame">
              <img src={portfolioMedia.about.src} alt={portfolioMedia.about.alt} loading="lazy" />
            </div>
          </div>
          <div className="about-copy">
            <p className="about-kicker">{portfolioMedia.profile.role}</p>
            <h2>Por trás<br /><em>da câmara.</em></h2>
            <p>{portfolioMedia.profile.bio}</p>
            <div className="about-specialisms">
              <span>1.º ASSISTENTE DE CÂMARA</span>
              <span>FOQUISTA</span>
              <span>REALIZAÇÃO</span>
              <span>EDIÇÃO</span>
              <span>FOTOGRAFIA</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-topline">
          <span>CONTACTO</span>
          <span>PORTO / LISBOA · PORTUGAL</span>
        </div>
        <div className="contact-main">
          <p>PROJECTOS E COLABORAÇÕES</p>
          <h2 className="contact-title">Vamos trabalhar<br /><em>juntos.</em></h2>
          <div className="contact-links">
            <a href={"mailto:" + portfolioMedia.contact.email}>EMAIL <span>↗</span></a>
            <a href={portfolioMedia.contact.instagram} target="_blank" rel="noreferrer">INSTAGRAM <span>↗</span></a>
          </div>
        </div>
        <footer className="site-footer">
          <span>RICARDO VICENTE<span className="footer-dot">.</span></span>
          <span>© {new Date().getFullYear()}</span>
        </footer>
      </section>
    </main>
    {isPreloading ? <PortfolioPreloader onComplete={() => setIsPreloading(false)} /> : null}
    </>
  );
}
