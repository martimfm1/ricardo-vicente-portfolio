"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioMedia, type PortfolioGalleryItem } from "../config/portfolio-media";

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

type SpinViewerProps = {
  items: readonly PortfolioGalleryItem[];
};

type DragState = {
  pointerId: number;
  startX: number;
  startRotation: number;
  lastX: number;
  lastTime: number;
  velocity: number;
  moved: boolean;
};

function wrapIndex(value: number, length: number) {
  return ((value % length) + length) % length;
}

function SpinViewer({ items }: SpinViewerProps) {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const motion = useRef({ rotation: 0 });
  const drag = useRef<DragState | null>(null);
  const suppressClick = useRef(false);
  const autoplayTween = useRef<gsap.core.Tween | null>(null);
  const snapTween = useRef<gsap.core.Tween | null>(null);
  const resumeCall = useRef<gsap.core.Tween | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const step = 360 / Math.max(items.length, 1);

  const applyRotation = useCallback(
    (rotation: number) => {
      motion.current.rotation = rotation;
      if (ringRef.current) {
        ringRef.current.style.transform = "rotateY(" + rotation + "deg)";
      }

      const nextIndex = wrapIndex(Math.round(-rotation / step), items.length);
      setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
    },
    [items.length, step],
  );

  const goTo = useCallback(
    (index: number) => {
      if (!items.length) return;
      autoplayTween.current?.pause();
      snapTween.current?.kill();
      resumeCall.current?.kill();

      const safeIndex = wrapIndex(index, items.length);
      const baseAngle = -safeIndex * step;
      const currentAngle = motion.current.rotation;
      const targetAngle = baseAngle + 360 * Math.round((currentAngle - baseAngle) / 360);

      snapTween.current = gsap.to(motion.current, {
        rotation: targetAngle,
        duration: 0.82,
        ease: "power3.out",
        onUpdate: () => applyRotation(motion.current.rotation),
        onComplete: () => {
          applyRotation(targetAngle);
          if (autoplayTween.current) {
            resumeCall.current = gsap.delayedCall(portfolioMedia.spinViewer.resumeDelayMs / 1000, () => {
              autoplayTween.current?.resume();
            });
          }
        },
      });
    },
    [applyRotation, items.length, step],
  );

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smallScreen = window.matchMedia("(max-width: 760px)").matches;

    if (!reduceMotion && !smallScreen && portfolioMedia.spinViewer.autoplay && items.length > 1) {
      autoplayTween.current = gsap.to(motion.current, {
        rotation: -360,
        duration: portfolioMedia.spinViewer.autoplaySeconds,
        repeat: -1,
        ease: "none",
        onUpdate: () => applyRotation(motion.current.rotation),
      });
    }

    return () => {
      autoplayTween.current?.kill();
      snapTween.current?.kill();
      resumeCall.current?.kill();
    };
  }, [applyRotation, items.length]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    autoplayTween.current?.pause();
    snapTween.current?.kill();
    resumeCall.current?.kill();

    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startRotation: motion.current.rotation,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
      moved: false,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const activeDrag = drag.current;
    if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;

    const distance = event.clientX - activeDrag.startX;
    if (Math.abs(distance) > 4) activeDrag.moved = true;

    const now = performance.now();
    const elapsed = Math.max(1, now - activeDrag.lastTime);
    activeDrag.velocity = (event.clientX - activeDrag.lastX) / elapsed;
    activeDrag.lastX = event.clientX;
    activeDrag.lastTime = now;

    applyRotation(activeDrag.startRotation + distance * portfolioMedia.spinViewer.sensitivity);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const activeDrag = drag.current;
    if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;

    suppressClick.current = activeDrag.moved;
    const momentum = activeDrag.velocity * portfolioMedia.spinViewer.sensitivity * 190;
    const projectedRotation = motion.current.rotation + momentum;
    const nextIndex = wrapIndex(Math.round(-projectedRotation / step), items.length);

    drag.current = null;
    goTo(nextIndex);
  };

  const handleCardMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty("--tilt-x", (x * 11) + "deg");
    event.currentTarget.style.setProperty("--tilt-y", (y * -9) + "deg");
    event.currentTarget.style.setProperty("--image-shift-x", (x * -12) + "px");
    event.currentTarget.style.setProperty("--image-shift-y", (y * -12) + "px");
  };

  const resetCardTilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
    event.currentTarget.style.setProperty("--image-shift-x", "0px");
    event.currentTarget.style.setProperty("--image-shift-y", "0px");
  };

  const activeItem = items[activeIndex];

  return (
    <div className="showcase-layout">
      <div className="spin-column">
        <div
          className="spin-stage"
          role="region"
          aria-label="Galeria interactiva. Arrasta na horizontal para rodar os trabalhos."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <svg className="spin-orbit-guide" viewBox="0 0 760 640" fill="none" aria-hidden="true">
            <ellipse cx="380" cy="320" rx="300" ry="118" />
            <ellipse cx="380" cy="320" rx="230" ry="90" />
          </svg>

          <div className="spin-ring" ref={ringRef}>
            {items.map((item, index) => (
              <figure
                className={"spin-card" + (index === activeIndex ? " is-active" : "")}
                key={item.src + "-" + index}
                style={{
                  transform:
                    "translate(-50%, -50%) rotateY(" +
                    index * step +
                    "deg) translateZ(var(--ring-depth, 0px))",
                }}
              >
                <button
                  className="spin-card-button"
                  type="button"
                  aria-label={"Mostrar " + item.title}
                  aria-pressed={index === activeIndex}
                  onClick={() => {
                    if (suppressClick.current) {
                      suppressClick.current = false;
                      return;
                    }
                    goTo(index);
                  }}
                >
                  <span
                    className="spin-card-inner"
                    onPointerMove={handleCardMove}
                    onPointerLeave={resetCardTilt}
                  >
                    <img src={item.src} alt={item.alt} draggable={false} loading="lazy" />
                    <span className="spin-card-index">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                </button>
              </figure>
            ))}
          </div>
          <div className="spin-stage-vignette" aria-hidden="true" />
        </div>

        <div className="spin-caption">
          <span>{portfolioMedia.spinViewer.hint}</span>
          <span>{String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
        </div>

        <div className="spin-active-caption" aria-live="polite">
          <span>{activeItem.category}</span>
          <h3>{activeItem.title}</h3>
        </div>
      </div>

      <aside className="arc-column" aria-label="Índice de trabalhos">
        <div className="arc-list">
          {items.map((item, index) => {
            let distance = index - activeIndex;
            if (distance > items.length / 2) distance -= items.length;
            if (distance < -items.length / 2) distance += items.length;

            const x = Math.sin(distance * 0.42) * 74;
            const y = distance * 72;
            const scale = 1 - Math.min(0.2, Math.abs(distance) * 0.055);
            const opacity = Math.max(0.2, 1 - Math.abs(distance) * 0.22);

            return (
              <button
                className={"arc-list-item" + (index === activeIndex ? " is-active" : "")}
                key={item.src + "-arc-" + index}
                type="button"
                aria-pressed={index === activeIndex}
                style={{
                  transform: "translate(" + x + "px, " + y + "px) scale(" + scale + ")",
                  opacity,
                }}
                onClick={() => goTo(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item.title}</strong>
                <small>{item.category}</small>
              </button>
            );
          })}
        </div>
        <span className="arc-hint">SELECCIONA UM TRABALHO</span>
      </aside>
    </div>
  );
}

export default function PortfolioExperience() {
  const root = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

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

      const spinStage = root.current?.querySelector<HTMLElement>(".spin-stage");
      const spinGuide = root.current?.querySelector<SVGElement>(".spin-orbit-guide");
      const spinGuidePath = root.current?.querySelector<SVGPathElement>(".spin-orbit-guide ellipse:first-child");

      if (spinStage && spinGuide && spinGuidePath) {
        const spread = gsap.timeline({
          scrollTrigger: {
            trigger: spinStage,
            start: "top 78%",
            end: "top 18%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        spread
          .fromTo(
            spinStage,
            { "--ring-depth": "0px", scale: 0.76, autoAlpha: 0.45 },
            { "--ring-depth": portfolioMedia.spinViewer.depth, scale: 1, autoAlpha: 1, ease: "none", duration: 1 },
            0,
          )
          .fromTo(
            spinGuidePath,
            { strokeDasharray: "1 18", strokeDashoffset: 560 },
            { strokeDasharray: "4 9", strokeDashoffset: -560, ease: "none", duration: 1 },
            0,
          )
          .to(spinGuide, { rotation: 180, ease: "none", duration: 1 }, 0);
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
    <main ref={root}>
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
                <span className="hero-word">VICENTE<span className="hero-period">.</span></span>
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
        <SpinViewer items={portfolioMedia.gallery} />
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
  );
}
