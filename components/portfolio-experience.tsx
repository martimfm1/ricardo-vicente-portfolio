"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioMedia } from "../config/portfolio-media";
import PortfolioPreloader from "./portfolio-preloader";
import TechText from "./tech-text";

function PortalWord() {
  return (
    <span className="hero-portal-word" aria-label="VICENTE">
      VICENTE
    </span>
  );
}

export default function PortfolioExperience() {
  const root = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPreloading, setIsPreloading] = useState(true);
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!root.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 760px)").matches;

    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(".gallery-image, .cta-image", { clearProps: "all" });
        return;
      }




      const motionSection = root.current?.querySelector<HTMLElement>(".motion-section");
      const motionStage = root.current?.querySelector<HTMLElement>(".motion-stage");
      const motionShade = motionStage?.querySelector<HTMLElement>(".motion-image-shade");
      const motionTopline = root.current?.querySelector<HTMLElement>(".motion-topline");
      const motionCopy = root.current?.querySelector<HTMLElement>(".motion-copy");
      const motionIntro = motionCopy?.querySelector<HTMLElement>("p");
      const motionHeadingLineOne = motionCopy?.querySelector<HTMLElement>(".motion-heading-line:first-child");
      const motionHeadingLineTwo = motionCopy?.querySelector<HTMLElement>(".motion-heading-line:nth-child(2)");
      const motionCaption = motionCopy?.querySelector<HTMLElement>(".motion-caption");
      const motionBottomline = root.current?.querySelector<HTMLElement>(".motion-bottomline");
      const motionBottomCopy = motionBottomline?.querySelector<HTMLElement>("p");
      const motionBottomMeta = motionBottomline?.querySelector<HTMLElement>("span");

      if (
        motionSection &&
        motionStage &&
        motionShade &&
        motionTopline &&
        motionIntro &&
        motionHeadingLineOne &&
        motionHeadingLineTwo &&
        motionCaption &&
        motionBottomCopy &&
        motionBottomMeta
      ) {
        // The image is visible as soon as section two arrives. All copy starts
        // hidden and enters in scroll order over the sticky image stage.
        const revealTargets: HTMLElement[] = [
          motionTopline,
          motionIntro,
          motionHeadingLineOne,
          motionHeadingLineTwo,
          motionCaption,
          motionBottomCopy,
          motionBottomMeta,
        ];
        gsap.set(revealTargets, { autoAlpha: 0, y: mobile ? 14 : 26 });
        gsap.set(motionShade, { autoAlpha: 0 });

        const contentReveal = gsap.timeline({
          scrollTrigger: {
            trigger: motionSection,
            start: "top top",
            end: "bottom bottom",
            scrub: mobile ? 0.28 : 0.7,
            invalidateOnRefresh: true,
          },
        });

        contentReveal
          .to(motionTopline, { autoAlpha: 1, y: 0, duration: 0.1, ease: "none" }, mobile ? 0.04 : 0.2)
          .to(motionIntro, { autoAlpha: 1, y: 0, duration: 0.1, ease: "none" }, mobile ? 0.16 : 0.34)
          .to(motionHeadingLineOne, { autoAlpha: 1, y: 0, duration: 0.14, ease: "none" }, mobile ? 0.29 : 0.46)
          .to(motionHeadingLineTwo, { autoAlpha: 1, y: 0, duration: 0.14, ease: "none" }, mobile ? 0.42 : 0.59)
          .to(motionCaption, { autoAlpha: 1, y: 0, duration: 0.1, ease: "none" }, mobile ? 0.56 : 0.73)
          .to(motionShade, { autoAlpha: 1, duration: 0.08, ease: "none" }, mobile ? 0.02 : 0.12)
          .to(motionBottomCopy, { autoAlpha: 1, y: 0, duration: 0.12, ease: "none" }, mobile ? 0.72 : 0.84)
          .to(motionBottomMeta, { autoAlpha: 1, y: 0, duration: 0.1, ease: "none" }, mobile ? 0.84 : 0.94);
      }

      gsap.utils.toArray<HTMLElement>(".gallery-card").forEach((card, index) => {
        const image = card.querySelector<HTMLElement>(".gallery-image");
        if (!image) return;
        const distance = mobile ? 7 + (index % 2) * 3 : 13 + (index % 3) * 6;

        if (!mobile) {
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
        }

        gsap.fromTo(
          card,
          { y: mobile ? 18 : 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: mobile ? 0.45 : 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: mobile ? "top 94%" : "top 88%",
              once: mobile,
            },
          },
        );
      });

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

    const rootElement = root.current;
    const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!supportsFinePointer || reducedMotion) return;

    const targets: Array<{ scope: HTMLElement; layer: HTMLElement; strength: number }> = [];
    const heroScope = rootElement.querySelector<HTMLElement>(".hero-stage");
    const heroImage = rootElement.querySelector<HTMLElement>(".hero-background");
    if (heroScope && heroImage) targets.push({ scope: heroScope, layer: heroImage, strength: 11 });

    rootElement.querySelectorAll<HTMLElement>(".gallery-image-wrap").forEach((scope) => {
      const layer = scope.querySelector<HTMLElement>(".gallery-image");
      if (layer) targets.push({ scope, layer, strength: 14 });
    });

    const resetTargets = () => {
      targets.forEach(({ layer }) => {
        layer.style.setProperty("--pointer-parallax-x", "0px");
        layer.style.setProperty("--pointer-parallax-y", "0px");
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      const eventTarget = event.target;
      const activeTarget = targets.find(({ scope }) =>
        eventTarget instanceof Node && scope.contains(eventTarget),
      );

      targets.forEach(({ scope, layer, strength }) => {
        if (scope !== activeTarget?.scope) {
          layer.style.setProperty("--pointer-parallax-x", "0px");
          layer.style.setProperty("--pointer-parallax-y", "0px");
          return;
        }

        const bounds = scope.getBoundingClientRect();
        const normalizedX = (event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5;
        const normalizedY = (event.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5;

        layer.style.setProperty("--pointer-parallax-x", String(-normalizedX * strength) + "px");
        layer.style.setProperty("--pointer-parallax-y", String(-normalizedY * strength) + "px");
      });
    };

    rootElement.addEventListener("pointermove", handlePointerMove, { passive: true });
    rootElement.addEventListener("pointerleave", resetTargets);

    return () => {
      rootElement.removeEventListener("pointermove", handlePointerMove);
      rootElement.removeEventListener("pointerleave", resetTargets);
      resetTargets();
    };
  }, [isPreloading]);

  useEffect(() => {
    if (isPreloading || !root.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const rootElement = root.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = rootElement.querySelector<HTMLElement>(".hero-stage");
    const heroWord = rootElement.querySelector<HTMLElement>(".hero-portal-word");
    const overlay = rootElement.querySelector<HTMLElement>(".portal-morph-overlay");
    const svg = rootElement.querySelector<SVGSVGElement>(".portal-morph-svg");
    const glyph = rootElement.querySelector<SVGGElement>(".portal-morph-glyph");
    const text = rootElement.querySelector<SVGTextElement>(".portal-morph-text");
    const maskFill = rootElement.querySelector<SVGRectElement>(".portal-morph-mask-fill");
    const portalImage = rootElement.querySelector<SVGImageElement>(".portal-morph-image");
    const motionSection = rootElement.querySelector<HTMLElement>(".motion-section");
    const motionBackground = rootElement.querySelector<HTMLElement>(".motion-background");

    if (!hero || !heroWord || !overlay || !svg || !glyph || !text || !maskFill || !portalImage || !motionSection || !motionBackground) {
      return;
    }

    const portalPhoto = new window.Image();
    let coverScale = 1;
    let portalPhotoReady = false;
    let resizeFrame = 0;

    const getPortalViewport = () => {
      const bounds = overlay.getBoundingClientRect();
      return {
        width: Math.max(1, bounds.width || document.documentElement.clientWidth),
        height: Math.max(1, bounds.height || document.documentElement.clientHeight),
      };
    };

    const renderPortalImage = () => {
      if (!portalPhotoReady) return;

      const viewport = getPortalViewport();
      // Match the section background's cover crop so the hand-off is seamless.
      const imageScale = Math.max(
        viewport.width / portalPhoto.naturalWidth,
        viewport.height / portalPhoto.naturalHeight,
      );
      const imageWidth = portalPhoto.naturalWidth * imageScale;
      const imageHeight = portalPhoto.naturalHeight * imageScale;
      const imageLeft = (viewport.width - imageWidth) * 0.5;
      const imageTop = (viewport.height - imageHeight) * 0.48;

      svg.setAttribute("viewBox", "0 0 " + viewport.width + " " + viewport.height);
      portalImage.setAttribute("x", String(imageLeft));
      portalImage.setAttribute("y", String(imageTop));
      portalImage.setAttribute("width", String(imageWidth));
      portalImage.setAttribute("height", String(imageHeight));
    };

    const measurePortal = () => {
      // Keep measurements in hero-local coordinates. The hero is pinned at
      // viewport origin throughout the transition, so reverse scroll and
      // ScrollTrigger refreshes cannot move the word underneath the mask.
      const viewport = getPortalViewport();
      const heroRect = hero.getBoundingClientRect();
      const rect = heroWord.getBoundingClientRect();
      const wordStyle = window.getComputedStyle(heroWord);
      const localLeft = rect.left - heroRect.left;
      const localTop = rect.top - heroRect.top;

      svg.setAttribute("viewBox", "0 0 " + viewport.width + " " + viewport.height);
      text.setAttribute("font-family", wordStyle.fontFamily);
      text.setAttribute("font-size", wordStyle.fontSize);
      text.setAttribute("font-weight", wordStyle.fontWeight);
      text.setAttribute("font-style", wordStyle.fontStyle);
      text.setAttribute("letter-spacing", wordStyle.letterSpacing);
      text.setAttribute("text-anchor", "start");
      text.setAttribute("dominant-baseline", "hanging");
      text.setAttribute("textLength", String(Math.max(1, rect.width)));
      text.setAttribute("lengthAdjust", "spacingAndGlyphs");
      text.setAttribute("x", "0");
      text.setAttribute("y", "0");

      // Align the SVG's actual glyph bounds to the HTML word rather than
      // assuming the browser's font ascent and line box are identical.
      const textBounds = text.getBBox();
      const alignedTop = localTop + (rect.height - textBounds.height) * 0.5;
      text.setAttribute("x", String(localLeft - textBounds.x));
      text.setAttribute("y", String(alignedTop - textBounds.y));

      const bounds = glyph.getBBox();
      const centerX = bounds.x + bounds.width * 0.5;
      const centerY = bounds.y + bounds.height * 0.5;
      const horizontalReach = Math.max(centerX, viewport.width - centerX);
      const verticalReach = Math.max(centerY, viewport.height - centerY);
      coverScale = Math.max(
        (horizontalReach * 2.08) / Math.max(bounds.width, 1),
        (verticalReach * 2.08) / Math.max(bounds.height, 1),
        1,
      );

      gsap.set(glyph, {
        svgOrigin: centerX + " " + centerY,
        force3D: true,
      });
      renderPortalImage();
    };

    const elementsToFade = [
      rootElement.querySelector<HTMLElement>(".site-nav"),
      rootElement.querySelector<HTMLElement>(".hero-background"),
      rootElement.querySelector<HTMLElement>(".hero-shade"),
      rootElement.querySelector<HTMLElement>(".hero-line:not(.hero-line-second)"),
      rootElement.querySelector<HTMLElement>(".hero-period"),
      rootElement.querySelector<HTMLElement>(".hero-foot"),
      rootElement.querySelector<HTMLElement>(".hero-index"),
    ].filter((element): element is HTMLElement => element !== null);

    const showStaticFallback = () => {
      gsap.set(overlay, { autoAlpha: 0 });
      gsap.set(motionBackground, { autoAlpha: 1 });
      heroWord.style.opacity = "1";
      heroWord.style.color = "var(--paper)";
      heroWord.style.webkitTextFillColor = "var(--paper)";
    };

    // Reduced-motion users still get a visible word and the full section image.
    if (reducedMotion) {
      showStaticFallback();
      return;
    }

    gsap.set(overlay, { autoAlpha: 0 });
    gsap.set(motionBackground, { autoAlpha: 0 });
    portalPhoto.onload = () => {
      portalPhotoReady = true;
      const revealPortal = () => {
        if (!rootElement.isConnected) return;
        measurePortal();
        renderPortalImage();
        gsap.set(overlay, { autoAlpha: 1 });
        ScrollTrigger.refresh();
      };
      document.fonts?.ready.then(revealPortal).catch(revealPortal);
    };
    portalPhoto.onerror = showStaticFallback;
    portalPhoto.src = portfolioMedia.portal.src;

    measurePortal();
    const refreshOnViewportChange = () => {
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        if (portalPhotoReady) ScrollTrigger.refresh();
      });
    };
    window.addEventListener("resize", refreshOnViewportChange, { passive: true });
    window.addEventListener("orientationchange", refreshOnViewportChange);
    window.visualViewport?.addEventListener("resize", refreshOnViewportChange);
    const portalResizeObserver = new ResizeObserver(refreshOnViewportChange);
    portalResizeObserver.observe(hero);
    portalResizeObserver.observe(heroWord);
    portalResizeObserver.observe(overlay);

    const context = gsap.context(() => {
      // The portal starts as photographic lettering. As the letters grow past
    // the viewport, a white mask plate takes over so section two contains only
    // the same full-frame photograph — never oversized, readable lettering.
    maskFill.setAttribute("fill", "white");
    gsap.set(maskFill, { opacity: 0 });

    const transition = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        // The next section starts immediately after the hero. Pin for exactly
        // the hero's rendered height so the hand-off lands on section two.
        end: () => "+=" + Math.max(1, Math.round(hero.getBoundingClientRect().height)),
        pin: hero,
        pinSpacing: false,
        anticipatePin: 1,
        scrub: true,
        invalidateOnRefresh: true,
        onRefreshInit: measurePortal,
        onRefresh: renderPortalImage,
      },
    });

    transition
      .to(glyph, {
        scale: () => coverScale,
        ease: "none",
        duration: 0.9,
      }, 0)
      .to(maskFill, {
        opacity: 1,
        ease: "none",
        duration: 0.12,
      }, 0.82)
      .to(elementsToFade, { opacity: 0, ease: "none", duration: 0.12 }, 0.88)
      .to(hero, { backgroundColor: "rgba(23, 23, 22, 0)", ease: "none", duration: 0.12 }, 0.88)
      // The portal image is handed off to section two's own background.
      // The fixed SVG disappears as the section background fades in.
      .to(motionBackground, { autoAlpha: 1, ease: "none", duration: 0.1 }, 0.9)
      .to(overlay, { autoAlpha: 0, ease: "none", duration: 0.1 }, 0.9);

      document.fonts?.ready.then(refreshOnViewportChange).catch(() => undefined);
    }, rootElement);

    return () => {
      portalPhoto.onload = null;
      portalPhoto.onerror = null;
      window.removeEventListener("resize", refreshOnViewportChange);
      window.removeEventListener("orientationchange", refreshOnViewportChange);
      window.visualViewport?.removeEventListener("resize", refreshOnViewportChange);
      portalResizeObserver.disconnect();
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      context.revert();
    };
  }, [isPreloading]);

  useEffect(() => {
    if (isPreloading || !root.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const rootElement = root.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = rootElement.querySelector<HTMLElement>(".contact-section");
    const image = rootElement.querySelector<HTMLElement>(".cta-image");
    const imageShade = rootElement.querySelector<HTMLElement>(".cta-image-shade");
    const topline = rootElement.querySelector<HTMLElement>(".contact-topline");
    const kicker = rootElement.querySelector<HTMLElement>(".cta-content > p");
    const techLines = Array.from(rootElement.querySelectorAll<HTMLElement>(".cta-tech-line"));
    const bottom = rootElement.querySelector<HTMLElement>(".cta-bottom");
    const footer = rootElement.querySelector<HTMLElement>(".site-footer");

    if (!section || !image || !imageShade || !topline || !kicker || techLines.length !== 1 || !bottom || !footer) return;
    if (reducedMotion) return;

    const targets = [topline, kicker, ...techLines, bottom, footer];
    const media = gsap.matchMedia(rootElement);

    const buildReveal = (mobile: boolean) => {
      gsap.set(targets, { autoAlpha: 0, y: mobile ? 14 : 26 });
      gsap.set(image, { scale: mobile ? 1.07 : 1.16, yPercent: mobile ? -0.5 : -3 });
      gsap.set(imageShade, { autoAlpha: mobile ? 0.78 : 0.68 });

      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: mobile ? "top 82%" : "top top",
          end: mobile ? "bottom 78%" : "bottom bottom",
          scrub: mobile ? 0.42 : 0.8,
          invalidateOnRefresh: true,
        },
      });

      reveal
        .to(image, { scale: mobile ? 1.025 : 1.04, yPercent: mobile ? 0.5 : 3, duration: 1, ease: "none" }, 0)
        .to(imageShade, { autoAlpha: 1, duration: 0.5, ease: "none" }, 0.08)
        .to(topline, { autoAlpha: 1, y: 0, duration: 0.12, ease: "none" }, 0.02)
        .to(kicker, { autoAlpha: 1, y: 0, duration: 0.14, ease: "none" }, 0.14)
        .to(techLines[0], { autoAlpha: 1, y: 0, duration: 0.28, ease: "none" }, 0.3)
        .to(bottom, { autoAlpha: 1, y: 0, duration: 0.18, ease: "none" }, 0.72)
        .to(footer, { autoAlpha: 1, y: 0, duration: 0.12, ease: "none" }, 0.88);

      return () => {
        reveal.scrollTrigger?.kill();
        reveal.kill();
      };
    };

    media.add("(max-width: 760px)", () => buildReveal(true));
    media.add("(min-width: 761px)", () => buildReveal(false));

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);
    const resizeObserver = new ResizeObserver(refresh);
    resizeObserver.observe(section);

    return () => {
      resizeObserver.disconnect();
      media.revert();
    };
  }, [isPreloading]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const menu = root.current?.querySelector<HTMLElement>("#mobile-menu");
    const getMenuItems = () =>
      Array.from(menu?.querySelectorAll<HTMLAnchorElement>('a[href]') ?? [])
        .filter((item) => item.getClientRects().length > 0);

    const firstItem = getMenuItems()[0];
    firstItem?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;
      const items = getMenuItems();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuToggleRef.current?.focus();
  };

  return (
    <>
      <main ref={root} inert={isPreloading}>
        <section className="hero-journey" id="top" aria-labelledby="hero-title">
          <div className="hero-stage">
            <header className="site-nav">
              <a className="brand-mark" href="#top" aria-label="Ricardo Vicente — início" onClick={closeMenu}>RV<span>.</span></a>
              <nav id="mobile-menu" className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Navegação principal">
                <a href="#work" onClick={closeMenu}>TRABALHOS</a>
                <a href="#motion" onClick={closeMenu}>MOVIMENTO</a>
                <a href="#about" onClick={closeMenu}>SOBRE</a>
                <a href="#contact" onClick={closeMenu}>CONTACTO</a>
              </nav>
              <button
                ref={menuToggleRef}
                className="menu-toggle"
                type="button"
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <span /><span />
              </button>
            </header>

            <div className="hero-background" style={{ backgroundImage: "url(" + portfolioMedia.hero.src + ")" }} />
            <div className="hero-shade" />
            <div className="hero-content">
              <div className="hero-copy">
                <h1 className="hero-title" id="hero-title">
                  <span className="hero-line">RICARDO</span>
                  <span className="hero-line hero-line-second"><PortalWord /><span className="hero-period">.</span></span>
                </h1>
                <p className="hero-tagline">{portfolioMedia.profile.role}</p>
                <div className="hero-foot">
                  <span className="hero-location">PORTO / LISBOA</span>
                  <a href="#motion" className="scroll-link"><span>ENTRAR NO UNIVERSO</span><span className="scroll-arrow">↓</span></a>
                </div>
              </div>
            </div>
            <div className="hero-index" aria-hidden="true"><span>RV — 001</span><span>IMAGEM EM MOVIMENTO</span></div>
          </div>
        </section>

        <div className="portal-morph-overlay">
          <svg
            className="portal-morph-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            role="img"
            aria-label={portfolioMedia.gallery[1].alt}
          >
            <defs>
              <mask id="portal-morph-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                <rect className="portal-morph-mask-fill" x="0" y="0" width="100%" height="100%" fill="black" />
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
        <section className="motion-section" id="motion">
          <div className="motion-stage">
            <div className="motion-background" style={{ backgroundImage: "url(" + portfolioMedia.portal.src + ")" }} />
            <div className="motion-image-shade" />
            <div className="motion-topline"><span>01 / MOVIMENTO</span><span>OBSERVAR · ANTECIPAR · CAPTAR</span></div>
            <div className="motion-copy">
              <p>MAIS DO QUE UMA IMAGEM</p>
              <h2><span className="motion-heading-line">O instante</span><span className="motion-heading-line"><em>em movimento.</em></span></h2>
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
              <figure
                className={"gallery-card gallery-card-" + (index + 1)}
                key={item.src}
                aria-label={item.title + " — " + item.category}
              >
                <div className="gallery-image-wrap">
                  <img className="gallery-image" src={item.src} alt={item.alt} loading="lazy" decoding="async" />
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

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-topline"><span>03 / SOBRE</span><span>PORTO / LISBOA</span></div>
          <div className="about-content">
            <p className="about-kicker">POR TRÁS DA CÂMARA</p>
            <h2 id="about-title">O olhar<br /><em>por detrás da imagem.</em></h2>
            <p className="about-bio">{portfolioMedia.profile.bio}</p>
            <a className="about-contact" href={"mailto:" + portfolioMedia.contact.email}>FALAR SOBRE UM PROJECTO <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="cta-image" style={{ backgroundImage: "url(" + portfolioMedia.gallery[4].src + ")" }} />
          <div className="cta-image-shade" />
          <div className="contact-topline"><span>04 / PRÓXIMO PROJECTO</span><span>PORTO / LISBOA · PORTUGAL</span></div>
          <div className="cta-stage">
            <div className="cta-content">
              <p>UMA IDEIA. UMA EQUIPA. UMA NOVA IMAGEM.</p>
              <h2 className="contact-title tech-heading" aria-label="A próxima imagem é tua.">
                <TechText className="cta-tech-line" text={"A PRÓXIMA\nIMAGEM\nÉ TUA."} fontFamily='"DM Mono", monospace'
                  fontWeight={500}
                  letterSpacing={-0.02}
                  accentColor="#c6a77a"
                  reveal="area"
                  reach={200}
                  softness={0.7}
                  dashLength={2}
                  dashGap={2}
                  strokeWidth={1}
                  specks={32}
                  selection={true}
                  labels={true}
                  draggable={true}
                  bounce={0.4}
                  sweep={true}
                  speed={1}
                  clickKick={false}
                  intro="assemble"
                  introDuration={2.2}
                  guides={false}
                  style={{ height: "2.52em" }} />
              </h2>
              <div className="cta-bottom">
                <span>DISPONÍVEL PARA NOVOS PROJECTOS<br />E COLABORAÇÕES.</span>
                <a className="contact-action" href={"mailto:" + portfolioMedia.contact.email}>
                  <span>VAMOS CONVERSAR</span><span className="contact-action-arrow">↗</span>
                </a>
              </div>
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
