"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioMedia } from "../config/portfolio-media";
import PortfolioPreloader from "./portfolio-preloader";


function PortalWord() {
  return (
    <span className="hero-portal-word" aria-label="RICARDO VICENTE">
      <span className="hero-portal-line">RICARDO</span>
      <span className="hero-portal-line">VICENTE</span>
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
      const sharedBackground = root.current?.querySelector<HTMLElement>(".hero-background");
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
        gsap.set(revealTargets, { autoAlpha: 0, y: mobile ? 8 : 16 });
        gsap.set(motionShade, { autoAlpha: 0 });
        if (sharedBackground) gsap.set(sharedBackground, { scale: 1.12, transformOrigin: "50% 50%" });

        const contentReveal = gsap.timeline({
          scrollTrigger: {
            trigger: motionSection,
            start: "top top",
            end: "bottom bottom",
            scrub: mobile ? 0.75 : 1.1,
            invalidateOnRefresh: true,
          },
        });

        if (sharedBackground) {
          contentReveal.to(
            sharedBackground,
            { scale: 1, yPercent: -1.5, filter: "brightness(0.88)", ease: "none", duration: 0.72 },
            0,
          );
        }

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


      // Scroll-linked typographic morph for editorial headings outside the hero.
      // Keep the original DOM structure (including emphasis and line breaks), but
      // split text nodes into glyphs so each letter can transform independently.
      const morphHeadings = gsap.utils.toArray<HTMLElement>(
        ".motion-copy h2, .section-heading, .about-content h2, .contact-title",
      );
      morphHeadings.forEach((heading) => {
        if (heading.dataset.morphReady === "true") return;
        const accessibleText = heading.textContent?.replace(/\s+/g, " ").trim() ?? "";
        if (!accessibleText) return;
        heading.setAttribute("aria-label", accessibleText);
        heading.dataset.morphReady = "true";

        const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
        const textNodes: Text[] = [];
        while (walker.nextNode()) {
          const node = walker.currentNode;
          if (node instanceof Text && node.textContent) textNodes.push(node);
        }

        textNodes.forEach((node) => {
          const fragment = document.createDocumentFragment();
          Array.from(node.textContent ?? "").forEach((character) => {
            const glyph = document.createElement("span");
            glyph.className = character.trim() ? "scroll-morph-glyph" : "scroll-morph-space";
            glyph.setAttribute("aria-hidden", "true");
            glyph.textContent = character === " " ? "\u00a0" : character;
            fragment.appendChild(glyph);
          });
          node.parentNode?.replaceChild(fragment, node);
        });

        const glyphs = heading.querySelectorAll<HTMLElement>(".scroll-morph-glyph");
        if (!glyphs.length) return;
        gsap.fromTo(
          glyphs,
          {
            autoAlpha: 0.5,
            yPercent: 16,
            scaleX: 0.78,
            scaleY: 0.94,
            rotateX: -18,
            filter: "blur(2px)",
            transformOrigin: "50% 85%",
          },
          {
            autoAlpha: 1,
            yPercent: 0,
            scaleX: 1,
            scaleY: 1,
            rotateX: 0,
            filter: "blur(0px)",
            ease: "none",
            stagger: { each: mobile ? 0.012 : 0.018, from: "start" },
            scrollTrigger: {
              trigger: heading,
              start: mobile ? "top 88%" : "top 82%",
              end: mobile ? "top 48%" : "top 42%",
              scrub: mobile ? 0.75 : 1,
              invalidateOnRefresh: true,
            },
          },
        );
      });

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
          { y: mobile ? 12 : 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: mobile ? 0.6 : 0.9,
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

    gsap.registerPlugin(ScrollTrigger);
    const rootElement = root.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = rootElement.querySelector<HTMLElement>(".hero-stage");
    const heroWord = rootElement.querySelector<HTMLElement>(".hero-portal-word");
    const svg = rootElement.querySelector<SVGSVGElement>(".portal-mask-defs");
    const glyph = rootElement.querySelector<SVGGElement>(".portal-morph-glyph");
    const text = rootElement.querySelector<SVGTextElement>(".portal-morph-text");
    const overlay = rootElement.querySelector<HTMLElement>(".hero-shade");

    if (!hero || !heroWord || !svg || !glyph || !text || !overlay) return;

    let coverScale = 1;
    let portalCenterX = 0;
    let portalCenterY = 0;
    let resizeFrame = 0;
    const scaleState = { value: 1 };

    const applyPortalScale = () => {
      // Use an explicit SVG matrix: unlike CSS transform-origin/svgOrigin this
      // cannot drift toward a corner when the SVG viewBox or viewport changes.
      const scale = scaleState.value;
      glyph.setAttribute(
        "transform",
        "translate(" + portalCenterX + " " + portalCenterY + ") scale(" + scale + ") translate(" + -portalCenterX + " " + -portalCenterY + ")",
      );
    };

    const measurePortal = () => {
      const width = Math.max(1, hero.clientWidth);
      const height = Math.max(1, hero.clientHeight);
      const heroRect = hero.getBoundingClientRect();
      const lines = Array.from(heroWord.querySelectorAll<HTMLElement>(".hero-portal-line"));
      const maskLines = Array.from(text.querySelectorAll<SVGTSpanElement>("tspan"));
      const style = window.getComputedStyle(heroWord);

      svg.setAttribute("viewBox", "0 0 " + width + " " + height);
      svg.setAttribute("width", String(width));
      svg.setAttribute("height", String(height));
      text.setAttribute("font-family", style.fontFamily);
      text.setAttribute("font-weight", style.fontWeight);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "central");

      lines.forEach((line, index) => {
        const maskLine = maskLines[index];
        if (!maskLine) return;
        const rect = line.getBoundingClientRect();
        const lineStyle = window.getComputedStyle(line);
        maskLine.textContent = line.textContent?.trim() ?? "";
        maskLine.setAttribute("font-size", lineStyle.fontSize);
        maskLine.setAttribute("letter-spacing", lineStyle.letterSpacing);
        maskLine.setAttribute("x", String(rect.left - heroRect.left + rect.width * 0.5));
        maskLine.setAttribute("y", String(rect.top - heroRect.top + rect.height * 0.5));
        maskLine.setAttribute("textLength", String(Math.max(1, rect.width)));
        maskLine.setAttribute("lengthAdjust", "spacingAndGlyphs");
      });

      const bounds = glyph.getBBox();
      // Anchor the expansion to the centre of the middle letter in VICENTE,
      // rather than the centre of the viewport. The aperture grows out from
      // that exact glyph point and is measured far enough to cover every edge.
      const focusLine = maskLines[1] ?? maskLines[0];
      const focusText = focusLine?.textContent?.trim() ?? "";
      const focusIndex = Math.floor(focusText.length / 2);
      const focusBounds = focusLine && focusText.length
        ? focusLine.getExtentOfChar(focusIndex)
        : bounds;
      portalCenterX = focusBounds.x + focusBounds.width * 0.5;
      portalCenterY = focusBounds.y + focusBounds.height * 0.5;
      const leftReach = Math.max(1, portalCenterX - bounds.x);
      const rightReach = Math.max(1, bounds.x + bounds.width - portalCenterX);
      const topReach = Math.max(1, portalCenterY - bounds.y);
      const bottomReach = Math.max(1, bounds.y + bounds.height - portalCenterY);
      coverScale = Math.max(
        portalCenterX / leftReach,
        (width - portalCenterX) / rightReach,
        portalCenterY / topReach,
        (height - portalCenterY) / bottomReach,
        1,
      ) * 1.16;
      scaleState.value = 1;
      glyph.removeAttribute("transform");
      applyPortalScale();
    };

    measurePortal();
    const refreshOnViewportChange = () => {
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener("resize", refreshOnViewportChange, { passive: true });
    window.addEventListener("orientationchange", refreshOnViewportChange);
    window.visualViewport?.addEventListener("resize", refreshOnViewportChange);
    const observer = new ResizeObserver(refreshOnViewportChange);
    observer.observe(hero);
    observer.observe(heroWord);

    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(overlay, { autoAlpha: 0 });
        return;
      }

      const motionSection = rootElement.querySelector<HTMLElement>(".motion-section");
      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          // Use the exact same scroll window as the second section's entrance.
          // This keeps the portal expansion tied to that section instead of an
          // arbitrary viewport multiplier.
          // Keep the entire reveal inside one predictable scroll interval.
          // The image should fill the viewport exactly as the pin releases,
          // with no long black tail after the letters have expanded.
          end: () => "+=" + Math.round(window.innerHeight * 2.4),
          pin: hero,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: window.matchMedia("(max-width: 760px)").matches ? 0.9 : 1.1,
          invalidateOnRefresh: true,
          onRefreshInit: measurePortal,
        },
      });

      gsap.set(overlay, { autoAlpha: 1 });
      reveal.to(
        scaleState,
        {
          value: () => coverScale,
          ease: "none",
          duration: 1,
          onUpdate: applyPortalScale,
        },
        0,
      );

    }, rootElement);

    document.fonts?.ready.then(refreshOnViewportChange).catch(() => undefined);

    return () => {
      window.removeEventListener("resize", refreshOnViewportChange);
      window.removeEventListener("orientationchange", refreshOnViewportChange);
      window.visualViewport?.removeEventListener("resize", refreshOnViewportChange);
      observer.disconnect();
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      context.revert();
    };
  }, [isPreloading]);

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
    const section = rootElement.querySelector<HTMLElement>(".contact-section");
    const image = rootElement.querySelector<HTMLElement>(".cta-image");
    const imageShade = rootElement.querySelector<HTMLElement>(".cta-image-shade");
    const topline = rootElement.querySelector<HTMLElement>(".contact-topline");
    const kicker = rootElement.querySelector<HTMLElement>(".cta-content > p");
    const contactTitle = rootElement.querySelector<HTMLElement>(".contact-title");
    const bottom = rootElement.querySelector<HTMLElement>(".cta-bottom");

    if (!section || !image || !imageShade || !topline || !kicker || !contactTitle || !bottom) return;
    if (reducedMotion) return;

    const targets = [topline, kicker, contactTitle, bottom];
    const media = gsap.matchMedia(rootElement);

    const buildReveal = (mobile: boolean) => {
      gsap.set(targets, { autoAlpha: 0, y: mobile ? 8 : 16 });
      gsap.set(image, { scale: mobile ? 1.035 : 1.08, yPercent: mobile ? -0.25 : -1.5 });
      gsap.set(imageShade, { autoAlpha: mobile ? 0.78 : 0.68 });

      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: mobile ? "top 82%" : "top top",
          end: mobile ? "bottom 78%" : "bottom bottom",
          scrub: mobile ? 0.8 : 1.1,
          invalidateOnRefresh: true,
        },
      });

      reveal
        .to(image, { scale: mobile ? 1.01 : 1.02, yPercent: mobile ? 0.25 : 1.5, duration: 1, ease: "none" }, 0)
        .to(imageShade, { autoAlpha: 1, duration: 0.5, ease: "none" }, 0.08)
        .to(topline, { autoAlpha: 1, y: 0, duration: 0.12, ease: "none" }, 0.02)
        .to(kicker, { autoAlpha: 1, y: 0, duration: 0.14, ease: "none" }, 0.14)
        .to(contactTitle, { autoAlpha: 1, y: 0, duration: 0.28, ease: "none" }, 0.3)
        .to(bottom, { autoAlpha: 1, y: 0, duration: 0.18, ease: "none" }, 0.72);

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
    if (isPreloading || !root.current) return;

    const section = root.current.querySelector<HTMLElement>(".contact-section");
    const image = root.current.querySelector<HTMLElement>(".cta-image");
    if (!section || !image) return;

    const loadImage = () => {
      const source = image.dataset.imageSource;
      if (source) image.style.backgroundImage = 'url("' + source + '")';
    };

    if (!("IntersectionObserver" in window)) {
      loadImage();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        loadImage();
        observer.disconnect();
      }
    }, { rootMargin: "500px 0px" });

    observer.observe(section);
    return () => observer.disconnect();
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
        <div className="hero-background" aria-hidden="true" />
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

            <div className="hero-shade" />
            <div className="hero-content">
              <div className="hero-copy">
                <h1 className="hero-title" id="hero-title">
                  <span className="hero-line"><PortalWord /></span>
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

        <svg className="portal-mask-defs" aria-hidden="true" focusable="false">
          <defs>
            <mask id="portal-hero-mask" maskUnits="userSpaceOnUse" mask-type="luminance" x="0" y="0" width="100%" height="100%">
              <rect x="0" y="0" width="100%" height="100%" fill="white" />
              <g className="portal-morph-glyph">
                <text className="portal-morph-text" fill="black">
                  <tspan>RICARDO</tspan>
                  <tspan>VICENTE</tspan>
                </text>
              </g>
            </mask>
          </defs>
        </svg>

        <section className="motion-section" id="motion">
          <div className="motion-stage">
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
                  <Image
                    className="gallery-image"
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 760px) 90vw, (max-width: 1100px) 48vw, 42vw"
                    loading="lazy"
                    decoding="async"
                  />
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
          <div className="cta-image" data-image-source={portfolioMedia.gallery[4].src} />
          <div className="cta-image-shade" />
          <div className="contact-topline"><span>04 / PRÓXIMO PROJECTO</span><span>PORTO / LISBOA · PORTUGAL</span></div>
          <div className="cta-stage">
            <div className="cta-content">
              <p>UMA IDEIA. UMA EQUIPA. UMA NOVA IMAGEM.</p>
              <h2 className="contact-title">
                TENS UMA HISTÓRIA.<br /><em>VAMOS DAR-LHE IMAGEM.</em>
              </h2>
              <div className="cta-bottom">
                <span>DISPONÍVEL PARA NOVOS PROJECTOS<br />E COLABORAÇÕES.</span>
                <a className="contact-action" href={"mailto:" + portfolioMedia.contact.email}>
                  <span>VAMOS CONVERSAR</span><span className="contact-action-arrow">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <footer className="site-footer" aria-label="Rodapé do site">
          <div className="footer-main">
            <div className="footer-identity">
              <span className="footer-eyebrow">RICARDO VICENTE · DIREÇÃO DE FOTOGRAFIA</span>
              <a className="footer-word" href="#top" aria-label="Ricardo Vicente — voltar ao início">VICENTE<span>.</span></a>
              <p>IMAGEM COM INTENÇÃO.<br />HISTÓRIAS COM IDENTIDADE.</p>
            </div>
            <div className="footer-connect">
              <span className="footer-eyebrow">CONTINUAMOS A CONVERSA?</span>
              <a className="footer-email" href={"mailto:" + portfolioMedia.contact.email}>DIZ-ME OLÁ <span>↗</span></a>
              <div className="footer-links">
                <a href="#work">PROJECTOS</a>
                <a href="#about">SOBRE</a>
                <a href={portfolioMedia.contact.instagram} target="_blank" rel="noreferrer">INSTAGRAM ↗</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>PORTO / LISBOA · PORTUGAL</span>
            <span>© {new Date().getFullYear()} RICARDO VICENTE</span>
            <a href="#top">VOLTAR AO INÍCIO ↑</a>
          </div>
        </footer>
      </main>
      {isPreloading ? <PortfolioPreloader onComplete={() => setIsPreloading(false)} /> : null}
    </>
  );
}
