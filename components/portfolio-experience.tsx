"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioMedia, type PortfolioGalleryItem } from "../config/portfolio-media";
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

type GalleryProps = {
  items: readonly PortfolioGalleryItem[];
};

function PortfolioGallery({ items }: GalleryProps) {
  return (
    <div className="gallery-viewport" aria-label="Galeria de trabalhos">
      <div className="gallery-track">
        {items.map((item, index) => (
          <figure className="gallery-slide" key={item.src + "-" + index}>
            <div className="gallery-image-wrap">
              <img src={item.src} alt={item.alt} loading={index < 2 ? "eager" : "lazy"} draggable={false} />
              <span className="gallery-slide-number">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <figcaption className="gallery-slide-caption">
              <span>{item.category}</span>
              <h3>{item.title}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="gallery-progress" aria-hidden="true"><span className="gallery-progress-fill" /></div>
      <span className="gallery-scroll-hint">CONTINUA A DESCER PARA EXPLORAR</span>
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
        style={{ backgroundImage: "url(" + portfolioMedia.gallery[0].src + ")" }}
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
      const heroJourney = root.current?.querySelector<HTMLElement>(".hero-journey");
      const portalWord = root.current?.querySelector<HTMLElement>(".hero-line-second .hero-word");
      const portalReveal = root.current?.querySelector<HTMLElement>(".scroll-portal");
      const heroTitle = root.current?.querySelector<HTMLElement>(".hero-title");

      if (prefersReducedMotion) {
        gsap.set(".js-reveal, .reveal-up, .reveal-line", { clearProps: "all" });
        if (portalReveal) gsap.set(portalReveal, { autoAlpha: 0 });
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

      if (heroStage && heroJourney && portalWord && portalReveal && heroTitle) {
        type PortalGeometry = {
          collapsed: string;
          vertical: string;
          open: string;
          titleOrigin: string;
        };

        const measurePortalGeometry = (): PortalGeometry | null => {
          const textNode = Array.from(portalWord.childNodes).find(
            (node): node is Text =>
              node.nodeType === Node.TEXT_NODE && Boolean(node.textContent?.includes("VICENTE")),
          );
          if (!textNode) return null;

          const eIndex = textNode.textContent?.indexOf("E") ?? -1;
          if (eIndex < 0) return null;

          const glyphRange = document.createRange();
          glyphRange.setStart(textNode, eIndex);
          glyphRange.setEnd(textNode, eIndex + 1);
          const glyphRect = glyphRange.getBoundingClientRect();
          const stageRect = heroStage.getBoundingClientRect();
          const titleRect = heroTitle.getBoundingClientRect();

          if (!stageRect.width || !stageRect.height || !glyphRect.width || !glyphRect.height) return null;

          const stemX = glyphRect.left - stageRect.left + glyphRect.width * 0.12;
          const stemY = glyphRect.top - stageRect.top + glyphRect.height / 2;
          const x = Math.min(99.5, Math.max(0.5, (stemX / stageRect.width) * 100));
          const y = Math.min(99.5, Math.max(0.5, (stemY / stageRect.height) * 100));
          const halfStem = Math.max(0.08, (Math.max(3, glyphRect.width * 0.1) / stageRect.width) * 50);
          const left = Math.max(0, x - halfStem);
          const right = Math.min(100, x + halfStem);

          return {
            collapsed: "polygon(" + x + "% " + y + "%, " + x + "% " + y + "%, " + x + "% " + y + "%, " + x + "% " + y + "%)",
            vertical: "polygon(" + left + "% 0%, " + right + "% 0%, " + right + "% 100%, " + left + "% 100%)",
            open: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            titleOrigin:
              (glyphRect.left - titleRect.left + glyphRect.width * 0.12) +
              "px " +
              (glyphRect.top - titleRect.top + glyphRect.height / 2) +
              "px",
          };
        };

        let portalGeometry = measurePortalGeometry();
        let portalTimelineCreated = false;

        const createPortalTimeline = () => {
          if (portalTimelineCreated) return;
          portalGeometry = measurePortalGeometry() ?? portalGeometry;
          if (!portalGeometry) return;

          portalTimelineCreated = true;
          gsap.set(portalReveal, { clipPath: portalGeometry.collapsed });
          gsap.set(heroTitle, { transformOrigin: portalGeometry.titleOrigin });

          const getGeometry = () => {
            portalGeometry = measurePortalGeometry() ?? portalGeometry;
            return portalGeometry;
          };

          const portalTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: heroJourney,
              start: "top top",
              end: () => "+=" + Math.round(window.innerHeight * 1.72),
              scrub: 0.85,
              pin: heroStage,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefreshInit: () => {
                const nextGeometry = measurePortalGeometry();
                if (nextGeometry) {
                  portalGeometry = nextGeometry;
                  gsap.set(heroTitle, { transformOrigin: nextGeometry.titleOrigin });
                }
              },
            },
          });

          portalTimeline
            .to(".hero-background", { scale: 1.22, yPercent: 8, duration: 1, ease: "none" }, 0)
            .to(".site-nav, .hero-overline, .hero-foot", {
              y: -18,
              autoAlpha: 0,
              duration: 0.2,
              ease: "power2.in",
            }, 0)
            .to(heroTitle, { scale: 4.6, autoAlpha: 0, duration: 0.36, ease: "none" }, 0.02)
            .fromTo(
              portalReveal,
              { clipPath: () => getGeometry()?.collapsed ?? "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)" },
              { clipPath: () => getGeometry()?.vertical ?? "polygon(49.8% 0%, 50.2% 0%, 50.2% 100%, 49.8% 100%)", duration: 0.3, ease: "power2.inOut" },
              0.16,
            )
            .to(
              portalReveal,
              { clipPath: () => getGeometry()?.open ?? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", duration: 0.42, ease: "power3.inOut" },
              0.46,
            )
            .to(".scroll-portal", { backgroundPosition: "center 55%", duration: 0.72, ease: "none" }, 0.16)
            .fromTo(
              ".portal-reveal-copy > *",
              { y: 34, opacity: 0, filter: "blur(8px)" },
              { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.18, stagger: 0.045, ease: "power2.out" },
              0.7,
            )
            .fromTo(".portal-progress-fill", { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, 0);
        };

        intro.eventCallback("onComplete", () => {
          portalGeometry = measurePortalGeometry() ?? portalGeometry;
          createPortalTimeline();
          ScrollTrigger.refresh();
        });

        document.fonts?.ready.then(() => {
          if (intro.progress() === 1) createPortalTimeline();
          ScrollTrigger.refresh();
        }).catch(() => undefined);
      }

      const galleryViewport = root.current?.querySelector<HTMLElement>(".gallery-viewport");
      const galleryTrack = root.current?.querySelector<HTMLElement>(".gallery-track");
      const galleryProgress = root.current?.querySelector<HTMLElement>(".gallery-progress-fill");

      if (galleryViewport && galleryTrack && galleryProgress && !window.matchMedia("(max-width: 760px)").matches) {
        const getTravel = () => Math.max(0, galleryTrack.scrollWidth - galleryViewport.clientWidth);
        const galleryTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: galleryViewport,
            start: "top top+=58",
            end: () => "+=" + getTravel(),
            scrub: 0.9,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        galleryTimeline
          .to(galleryTrack, { x: () => -getTravel(), ease: "none", duration: 1 }, 0)
          .fromTo(
            galleryProgress,
            { scaleX: 0 },
            { scaleX: 1, ease: "none", duration: 1 },
            0,
          );

        galleryTrack.querySelectorAll<HTMLElement>(".gallery-slide").forEach((slide, index) => {
          const image = slide.querySelector<HTMLElement>(".gallery-image-wrap img");
          const caption = slide.querySelector<HTMLElement>(".gallery-slide-caption");
          if (!image || !caption || index === 0) return;

          gsap.fromTo(
            image,
            { scale: 1.12, clipPath: "inset(5% 5% 5% 5%)" },
            {
              scale: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: slide,
                containerAnimation: galleryTimeline,
                start: "left 88%",
                end: "left 35%",
                scrub: true,
              },
            },
          );
          gsap.fromTo(
            caption,
            { y: 22, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              ease: "none",
              scrollTrigger: {
                trigger: slide,
                containerAnimation: galleryTimeline,
                start: "left 78%",
                end: "left 48%",
                scrub: true,
              },
            },
          );
        });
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

          <div className="scroll-portal" aria-hidden="true" style={{ backgroundImage: "url(" + portfolioMedia.portal.src + ")" }}>
            <div className="scroll-portal-shade" />
            <div className="portal-reveal-copy">
              <h2>O OLHAR<br /><em>EM MOVIMENTO.</em></h2>
              <span className="portal-reveal-hint">CONTINUA A DESCER ↓</span>
            </div>
            <div className="portal-progress"><span className="portal-progress-fill" /></div>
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
        <PortfolioGallery items={portfolioMedia.gallery} />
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
