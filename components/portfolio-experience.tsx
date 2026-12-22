"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioMedia } from "../config/portfolio-media";
import PortfolioPreloader from "./portfolio-preloader";

function PortalWord() {
  return (
    <span
      className="hero-portal-word"
      aria-label="VICENTE"
      style={{ backgroundImage: "url(" + portfolioMedia.portal.src + ")" }}
    >
      VICENTE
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




      const motionSection = root.current?.querySelector<HTMLElement>(".motion-section");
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
        gsap.set(revealTargets, { autoAlpha: 0, y: 26 });

        const contentReveal = gsap.timeline({
          scrollTrigger: {
            trigger: motionSection,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });

        contentReveal
          .to(motionTopline, { autoAlpha: 1, y: 0, duration: 0.1, ease: "none" }, 0.2)
          .to(motionIntro, { autoAlpha: 1, y: 0, duration: 0.1, ease: "none" }, 0.34)
          .to(motionHeadingLineOne, { autoAlpha: 1, y: 0, duration: 0.14, ease: "none" }, 0.46)
          .to(motionHeadingLineTwo, { autoAlpha: 1, y: 0, duration: 0.14, ease: "none" }, 0.59)
          .to(motionCaption, { autoAlpha: 1, y: 0, duration: 0.1, ease: "none" }, 0.73)
          .to(motionBottomCopy, { autoAlpha: 1, y: 0, duration: 0.12, ease: "none" }, 0.84)
          .to(motionBottomMeta, { autoAlpha: 1, y: 0, duration: 0.1, ease: "none" }, 0.94);
      }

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

    const rootElement = root.current;
    const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!supportsFinePointer || reducedMotion) return;

    const targets: Array<{ scope: HTMLElement; layer: HTMLElement; strength: number }> = [];
    const heroScope = rootElement.querySelector<HTMLElement>(".hero-stage");
    const heroImage = rootElement.querySelector<HTMLElement>(".hero-background");
    const motionScope = rootElement.querySelector<HTMLElement>(".motion-stage");
    const motionImage = rootElement.querySelector<HTMLElement>(".motion-image");

    if (heroScope && heroImage) targets.push({ scope: heroScope, layer: heroImage, strength: 11 });
    if (motionScope && motionImage) targets.push({ scope: motionScope, layer: motionImage, strength: 17 });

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
    if (reducedMotion) return;

    const portalPhoto = new window.Image();

    const context = gsap.context(() => {
      const hero = rootElement.querySelector<HTMLElement>(".hero-stage");
      const heroWord = rootElement.querySelector<HTMLElement>(".hero-portal-word");
      if (!hero || !heroWord) return;

      let coverScale = 1;
      let portalPhotoReady = false;
      let portalAnchor: { left: number; top: number; width: number; height: number } | null = null;

      // Keep the photograph fixed to the viewport while the actual hero word
      // scales. The visible word remains the original second line of the title.
      const updatePhotoMapping = () => {
        if (!portalPhotoReady || !portalAnchor) return;

        const scale = Math.max(Number(gsap.getProperty(heroWord, "scale")) || 1, 0.001);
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
        const localLeft =
          portalAnchor.width * 0.5 +
          (imageLeft - (portalAnchor.left + portalAnchor.width * 0.5)) / scale;
        const localTop =
          portalAnchor.height * 0.5 +
          (imageTop - (portalAnchor.top + portalAnchor.height * 0.5)) / scale;

        heroWord.style.backgroundSize =
          String(imageWidth / scale) + "px " + String(imageHeight / scale) + "px";
        heroWord.style.backgroundPosition =
          String(localLeft) + "px " + String(localTop) + "px";
      };

      const measurePortal = () => {
        const currentScale = Math.max(Number(gsap.getProperty(heroWord, "scale")) || 1, 0.001);

        // Measure the untransformed inline word so its anchor cannot drift as
        // ScrollTrigger refreshes while the page is already part-way through.
        gsap.set(heroWord, { scale: 1 });
        const rect = heroWord.getBoundingClientRect();
        portalAnchor = {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        };

        coverScale = Math.max(
          (window.innerWidth * 1.18) / Math.max(rect.width, 1),
          (window.innerHeight * 1.18) / Math.max(rect.height, 1),
        );
        gsap.set(heroWord, { scale: currentScale });
        updatePhotoMapping();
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

      portalPhoto.onload = () => {
        portalPhotoReady = true;
        updatePhotoMapping();
        ScrollTrigger.refresh();
      };
      portalPhoto.src = portfolioMedia.portal.src;

      measurePortal();

      const transition = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: () => "+=" + Math.round(hero.offsetHeight),
          pin: hero,
          pinSpacing: false,
          anticipatePin: 1,
          scrub: 0.65,
          invalidateOnRefresh: true,
          onRefreshInit: measurePortal,
          onRefresh: updatePhotoMapping,
        },
      });

      transition
        .to(heroWord, {
          scale: () => coverScale,
          ease: "none",
          duration: 0.94,
          onUpdate: updatePhotoMapping,
        }, 0)
        .to(elementsToFade, { opacity: 0, ease: "none", duration: 0.12 }, 0.88)
        .to(hero, { backgroundColor: "rgba(23, 23, 22, 0)", ease: "none", duration: 0.12 }, 0.88)
        .to(heroWord, { opacity: 0, ease: "none", duration: 0.06 }, 0.94);
    }, rootElement);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);

    return () => {
      portalPhoto.onload = null;
      portalPhoto.onerror = null;
      context.revert();
    };
  }, [isPreloading]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <main ref={root} inert={isPreloading}>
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
          <div className="motion-stage">
            <img className="motion-image" src={portfolioMedia.portal.src} alt={portfolioMedia.gallery[1].alt} loading="eager" fetchPriority="high" />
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
