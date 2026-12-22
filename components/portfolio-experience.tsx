"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioMedia } from "../config/portfolio-media";
import PortfolioPreloader from "./portfolio-preloader";

function PortalWord() {
  return (
    <span className="hero-portal-word" aria-label="VICENTE">
      <span className="portal-word-base" aria-hidden="true">VICENTE</span>
      <span
        className="portal-photo-primary"
        aria-hidden="true"
        style={{ backgroundImage: "url(" + portfolioMedia.portal.src + ")" }}
      >
        VICENTE
      </span>
    </span>
  );
}

export default function PortfolioExperience() {
  const root = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPreloading, setIsPreloading] = useState(true);

  useEffect(() => {
    if (!root.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 760px)").matches;

    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(".motion-image, .gallery-image, .cta-image", { clearProps: "all" });
        return;
      }


      const motionImage = root.current?.querySelector<HTMLElement>(".motion-image");
      if (motionImage) {
        gsap.fromTo(
          motionImage,
          { xPercent: 0, yPercent: 0, scale: 1 },
          {
            xPercent: mobile ? 1.2 : 2.5,
            yPercent: mobile ? 2 : 4,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: ".motion-section",
              start: "top top",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      gsap.fromTo(
        ".motion-copy > *",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".motion-copy", start: "top 78%" },
        },
      );

      gsap.utils.toArray<HTMLElement>(".gallery-card").forEach((card, index) => {
        const image = card.querySelector<HTMLElement>(".gallery-image");
        if (!image) return;
        const distance = mobile ? 7 + (index % 2) * 3 : 13 + (index % 3) * 6;

        gsap.fromTo(
          image,
          { yPercent: -distance, scale: 1.12 },
          {
            yPercent: distance,
            scale: 1.04,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.72,
              invalidateOnRefresh: true,
            },
          },
        );

        gsap.fromTo(
          card,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          },
        );
      });

      gsap.fromTo(
        ".cta-content > *",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".contact-section", start: "top 72%" },
        },
      );

      const ctaImage = root.current?.querySelector<HTMLElement>(".cta-image");
      if (ctaImage) {
        gsap.fromTo(
          ctaImage,
          { scale: 1.16, yPercent: -3 },
          {
            scale: 1.04,
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: ".contact-section",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          },
        );
      }
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);
    const resizeObserver = new ResizeObserver(() => ScrollTrigger.refresh());
    if (root.current) resizeObserver.observe(root.current);

    return () => {
      resizeObserver.disconnect();
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (isPreloading || !root.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const portalPhoto = new window.Image();
    let onPointerMove: ((event: PointerEvent) => void) | null = null;
    let onPointerLeave: (() => void) | null = null;

    const context = gsap.context(() => {
      const hero = root.current?.querySelector<HTMLElement>(".hero-stage");
      const heroWord = root.current?.querySelector<HTMLElement>(".hero-portal-word");
      const overlay = root.current?.querySelector<HTMLElement>(".portal-morph-overlay");
      const svg = root.current?.querySelector<SVGSVGElement>(".portal-morph-svg");
      const glyph = root.current?.querySelector<SVGGElement>(".portal-morph-glyph");
      const text = root.current?.querySelector<SVGTextElement>(".portal-morph-text");
      const portalImage = root.current?.querySelector<SVGImageElement>(".portal-morph-image");
      const primaryPhoto = root.current?.querySelector<HTMLElement>(".portal-photo-primary");

      if (!hero || !heroWord || !overlay || !svg || !glyph || !text || !portalImage) return;

      let coverScale = 1;
      let portalPhotoReady = false;
      const pointerState = { x: 0, y: 0 };
      let primaryBackgroundLeft = 0;
      let primaryBackgroundTop = 0;

      // The photograph is a viewport-sized SVG image; only the SVG text mask
      // scales. This keeps the image itself at a constant size throughout.
      const renderPortalImage = () => {
        if (!portalPhotoReady) return;

        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const imageScale = Math.max(
          viewportWidth / portalPhoto.naturalWidth,
          viewportHeight / portalPhoto.naturalHeight,
        );
        const imageWidth = portalPhoto.naturalWidth * imageScale;
        const imageHeight = portalPhoto.naturalHeight * imageScale;
        const imageLeft = (viewportWidth - imageWidth) * 0.5;
        const imageTop = (viewportHeight - imageHeight) * 0.48;

        svg.setAttribute("viewBox", "0 0 " + viewportWidth + " " + viewportHeight);
        portalImage.setAttribute("x", String(imageLeft));
        portalImage.setAttribute("y", String(imageTop));
        portalImage.setAttribute("width", String(imageWidth));
        portalImage.setAttribute("height", String(imageHeight));

        if (primaryPhoto) {
          const wordRect = heroWord.getBoundingClientRect();
          primaryBackgroundLeft = imageLeft - wordRect.left;
          primaryBackgroundTop = imageTop - wordRect.top;
          primaryPhoto.style.backgroundSize = imageWidth + "px " + imageHeight + "px";
          primaryPhoto.style.backgroundPosition =
            (primaryBackgroundLeft + pointerState.x) + "px " +
            (primaryBackgroundTop + pointerState.y) + "px";
        }
      };

      const measurePortal = () => {
        const rect = heroWord.getBoundingClientRect();
        const wordStyle = window.getComputedStyle(heroWord);
        const currentScale = Math.max(Number(gsap.getProperty(glyph, "scale")) || 1, 0.001);

        svg.setAttribute("viewBox", "0 0 " + window.innerWidth + " " + window.innerHeight);
        text.setAttribute("font-family", wordStyle.fontFamily);
        text.setAttribute("font-size", wordStyle.fontSize);
        text.setAttribute("font-weight", wordStyle.fontWeight);
        text.setAttribute("font-style", wordStyle.fontStyle);
        text.setAttribute("letter-spacing", wordStyle.letterSpacing);
        text.setAttribute("x", "0");
        text.setAttribute("y", "0");
        text.setAttribute("textLength", String(rect.width));
        text.setAttribute("lengthAdjust", "spacingAndGlyphs");

        const rawBounds = text.getBBox();
        text.setAttribute("x", String(rect.left - rawBounds.x));
        text.setAttribute("y", String(rect.top - rawBounds.y));

        const bounds = glyph.getBBox();
        const centerX = bounds.x + bounds.width * 0.5;
        const centerY = bounds.y + bounds.height * 0.5;
        coverScale = Math.max(
          (window.innerWidth * 1.18) / Math.max(bounds.width, 1),
          (window.innerHeight * 1.18) / Math.max(bounds.height, 1),
        );

        gsap.set(glyph, {
          svgOrigin: centerX + " " + centerY,
          scale: currentScale,
          force3D: true,
        });
        renderPortalImage();
      };

      portalPhoto.onload = () => {
        portalPhotoReady = true;
        renderPortalImage();
        ScrollTrigger.refresh();
      };
      portalPhoto.src = portfolioMedia.portal.src;

      const updatePointerParallax = () => {
        if (primaryPhoto) {
          primaryPhoto.style.backgroundPosition =
            (primaryBackgroundLeft + pointerState.x) + "px " +
            (primaryBackgroundTop + pointerState.y) + "px";
        }
        gsap.set(portalImage, {
          x: pointerState.x,
          y: pointerState.y,
          force3D: true,
        });
      };
      const setPointerX = gsap.quickTo(pointerState, "x", {
        duration: 0.8,
        ease: "power3.out",
        onUpdate: updatePointerParallax,
      });
      const setPointerY = gsap.quickTo(pointerState, "y", {
        duration: 0.8,
        ease: "power3.out",
        onUpdate: updatePointerParallax,
      });
      const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      onPointerMove = (event: PointerEvent) => {
        if (!supportsHover || event.pointerType !== "mouse") return;
        setPointerX((event.clientX / window.innerWidth - 0.5) * 24);
        setPointerY((event.clientY / window.innerHeight - 0.5) * 18);
      };
      onPointerLeave = () => {
        setPointerX(0);
        setPointerY(0);
      };

      if (supportsHover) {
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("blur", onPointerLeave);
      }

      measurePortal();
      gsap.set(overlay, { opacity: 1 });
      gsap.set(glyph, { scale: 1 });

      const transition = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: () => "+=" + Math.round(hero.offsetHeight),
          pin: hero,
          pinSpacing: false,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
          onRefreshInit: measurePortal,
          onRefresh: renderPortalImage,
        },
      });

      transition
        .to(heroWord, { opacity: 0, ease: "none", duration: 0.025 }, 0)
        .to(glyph, {
          scale: () => coverScale,
          ease: "none",
          duration: 0.94,
        }, 0)
        .to(hero, { opacity: 0, ease: "none", duration: 0.12 }, 0.88)
        .to(overlay, { opacity: 0, ease: "none", duration: 0.06 }, 0.94);
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);

    return () => {
      portalPhoto.onload = null;
      portalPhoto.onerror = null;
      if (onPointerMove) window.removeEventListener("pointermove", onPointerMove);
      if (onPointerLeave) window.removeEventListener("blur", onPointerLeave);
      context.revert();
    };
  }, [isPreloading]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <main ref={root} inert={isPreloading}>
        <div className="portal-morph-overlay" aria-hidden="true">
          <svg className="portal-morph-svg" preserveAspectRatio="none">
            <defs>
              <mask id="portal-morph-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                <rect x="0" y="0" width="100%" height="100%" fill="black" />
                <g className="portal-morph-glyph">
                  <text className="portal-morph-text" fill="white">VICENTE</text>
                </g>
              </mask>
            </defs>
            <image
              className="portal-morph-image"
              href={portfolioMedia.portal.src}
              x="0"
              y="0"
              width="100%"
              height="100%"
              preserveAspectRatio="none"
              mask="url(#portal-morph-mask)"
            />
          </svg>
        </div>
        <section className="hero-journey" id="top" aria-labelledby="hero-title">
          <div className="hero-stage">
            <header className="site-nav">
              <a className="brand-mark" href="#top" aria-label="Ricardo Vicente — início" onClick={closeMenu}>RV<span>.</span></a>
              <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Navegação principal">
                <a href="#work" onClick={closeMenu}>TRABALHOS</a>
                <a href="#motion" onClick={closeMenu}>MOVIMENTO</a>
                <a href="#contact" onClick={closeMenu}>CONTACTO</a>
              </nav>
              <button
                className="menu-toggle"
                type="button"
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span /><span />
              </button>
            </header>

            <div className="hero-background" style={{ backgroundImage: "url(" + portfolioMedia.hero.src + ")" }} />
            <div className="hero-shade" />
            <div className="hero-content">
              <div className="hero-copy">
                <div className="hero-overline">
                  <span>1.º ASSISTENTE DE CÂMARA</span>
                  <span>FOQUISTA · FOTOGRAFIA</span>
                </div>
                <h1 className="hero-title" id="hero-title">
                  <span className="hero-line">RICARDO</span>
                  <span className="hero-line hero-line-second"><PortalWord /><span className="hero-period">.</span></span>
                </h1>
                <div className="hero-foot">
                  <span>PORTO / LISBOA</span>
                  <a href="#motion" className="scroll-link"><span>ENTRAR NO UNIVERSO</span><span className="scroll-arrow">↓</span></a>
                </div>
              </div>
            </div>
            <div className="hero-index" aria-hidden="true"><span>RV — 001</span><span>IMAGEM EM MOVIMENTO</span></div>
          </div>
        </section>

        <section className="motion-section" id="motion">
          <div className="motion-topline"><span>01 / MOVIMENTO</span><span>OBSERVAR · ANTECIPAR · CAPTAR</span></div>
          <div className="motion-stage">
            <img className="motion-image" src={portfolioMedia.portal.src} alt={portfolioMedia.gallery[1].alt} loading="eager" fetchPriority="high" />
            <div className="motion-image-shade" />
            <div className="motion-copy">
              <p>MAIS DO QUE UMA IMAGEM</p>
              <h2>O instante<br /><em>em movimento.</em></h2>
              <span className="motion-caption">CÂMARA · FOCO · NARRATIVA</span>
            </div>
            <div className="motion-bottomline">
              <p>O movimento está nos detalhes.<br />A imagem, na forma como os vemos.</p>
              <span>RICARDO VICENTE — DIRECÇÃO DE IMAGEM</span>
            </div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="work-intro">
            <div className="section-topline"><span>02 / TRABALHOS SELECCIONADOS</span><span>PORTFÓLIO VISUAL</span></div>
            <h2 className="section-heading">Cada imagem<br /><em>conta uma história.</em></h2>
            <p>Uma selecção de imagens, projectos e momentos captados entre diferentes olhares.</p>
          </div>

          <div className="gallery-grid">
            {portfolioMedia.gallery.map((item, index) => (
              <figure className={"gallery-card gallery-card-" + (index + 1)} key={item.src}>
                <div className="gallery-image-wrap">
                  <img className="gallery-image" src={item.src} alt={item.alt} loading="lazy" />
                  <span className="gallery-image-number">0{index + 1}</span>
                </div>
                <figcaption>
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="gallery-endline"><span>FIM DA SELECÇÃO</span><span>CONTINUA A EXPLORAR ↓</span></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="cta-image" style={{ backgroundImage: "url(" + portfolioMedia.gallery[4].src + ")" }} />
          <div className="cta-image-shade" />
          <div className="contact-topline"><span>03 / PRÓXIMO PROJECTO</span><span>PORTO / LISBOA · PORTUGAL</span></div>
          <div className="cta-content">
            <p>UMA IDEIA. UMA EQUIPA. UMA NOVA IMAGEM.</p>
            <h2 className="contact-title">A próxima<br /><em>imagem é tua.</em></h2>
            <div className="cta-bottom">
              <span>DISPONÍVEL PARA NOVOS PROJECTOS<br />E COLABORAÇÕES.</span>
              <a className="contact-action" href={"mailto:" + portfolioMedia.contact.email}>
                <span>VAMOS CONVERSAR</span><span className="contact-action-arrow">↗</span>
              </a>
            </div>
          </div>
          <footer className="site-footer">
            <a href="#top">RICARDO VICENTE<span className="footer-dot">.</span></a>
            <a href={portfolioMedia.contact.instagram} target="_blank" rel="noreferrer">INSTAGRAM ↗</a>
            <span>© {new Date().getFullYear()}</span>
          </footer>
        </section>
      </main>
      {isPreloading ? <PortfolioPreloader onComplete={() => setIsPreloading(false)} /> : null}
    </>
  );
}
