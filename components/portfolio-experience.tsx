"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const images = {
  hero: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=2400&q=88",
  portal: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2400&q=90",
  about: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1500&q=88",
  work: [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1100&q=85",
  ],
};

const projects = [
  { title: "Luz depois da hora", kind: "Estudo visual", number: "01", position: { x: -300, y: -235 } },
  { title: "Silêncio em movimento", kind: "Fotografia", number: "02", position: { x: -45, y: -310 } },
  { title: "Entre planos", kind: "Imagem em movimento", number: "03", position: { x: 260, y: -205 } },
  { title: "Outro ponto de vista", kind: "Estudo de retrato", number: "04", position: { x: 320, y: 105 } },
  { title: "A última luz", kind: "Estudo de luz", number: "05", position: { x: 55, y: 300 } },
  { title: "Fragmentos do presente", kind: "Fotografia", number: "06", position: { x: -285, y: 185 } },
];

const instagramUrl = "https://www.instagram.com/ricardoviiicente/";
const contactEmail = "ricardoviiicente@gmail.com";

export default function PortfolioExperience() {
  const root = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!root.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const galleryMedia = gsap.matchMedia();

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
        .fromTo(".hero-foot", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.5")
        .fromTo(".hero-index", { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.45");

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

          // Measure the real glyph with a Range. This keeps the E typographically identical to its neighbours.
          const glyphRange = document.createRange();
          glyphRange.setStart(textNode, eIndex);
          glyphRange.setEnd(textNode, eIndex + 1);
          const glyphRect = glyphRange.getBoundingClientRect();
          const stageRect = heroStage.getBoundingClientRect();
          const titleRect = heroTitle.getBoundingClientRect();

          if (!stageRect.width || !stageRect.height || !glyphRect.width || !glyphRect.height) return null;

          // Start at the vertical stem, just inside the left edge of the E.
          const stemX = glyphRect.left - stageRect.left + glyphRect.width * 0.12;
          const stemY = glyphRect.top - stageRect.top + glyphRect.height / 2;
          const x = Math.min(99.5, Math.max(0.5, (stemX / stageRect.width) * 100));
          const y = Math.min(99.5, Math.max(0.5, (stemY / stageRect.height) * 100));
          const halfStem = Math.max(0.08, (Math.max(3, glyphRect.width * 0.1) / stageRect.width) * 50);
          const left = Math.max(0, x - halfStem);
          const right = Math.min(100, x + halfStem);

          return {
            collapsed: `polygon(${x}% ${y}%, ${x}% ${y}%, ${x}% ${y}%, ${x}% ${y}%)`,
            vertical: `polygon(${left}% 0%, ${right}% 0%, ${right}% 100%, ${left}% 100%)`,
            open: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            titleOrigin: `${glyphRect.left - titleRect.left + glyphRect.width * 0.12}px ${glyphRect.top - titleRect.top + glyphRect.height / 2}px`,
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
              end: () => `+=${Math.round(window.innerHeight * 1.72)}`,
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
            .to(".site-nav, .hero-overline, .hero-foot, .hero-index", {
              y: -18,
              autoAlpha: 0,
              duration: 0.2,
              ease: "power2.in",
            }, 0)
            .to(heroTitle, { scale: 4.6, autoAlpha: 0, duration: 0.36, ease: "none" }, 0.02)
            // Phase 1: the E's vertical stem opens into a narrow full-height slit.
            .fromTo(
              portalReveal,
              { clipPath: () => getGeometry()?.collapsed ?? "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)" },
              { clipPath: () => getGeometry()?.vertical ?? "polygon(49.8% 0%, 50.2% 0%, 50.2% 100%, 49.8% 100%)", duration: 0.3, ease: "power2.inOut" },
              0.16,
            )
            // Phase 2: the vertical slit expands horizontally across the entire screen.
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

      gsap.from(".intro-strip > *", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".intro-strip", start: "top 82%" },
      });

      gsap.from(".section-heading, .work-description", {
        y: 65,
        opacity: 0,
        filter: "blur(8px)",
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: "#work", start: "top 72%" },
      });

      // Desktop gallery: photographs begin stacked, then unfold in a scroll-driven spiral.
      galleryMedia.add("(min-width: 761px)", () => {
        const spiralStage = root.current?.querySelector<HTMLElement>(".spiral-stage");
        const guide = root.current?.querySelector<SVGSVGElement>(".spiral-guide");
        const guidePath = root.current?.querySelector<SVGPathElement>(".spiral-guide path");
        const center = root.current?.querySelector<HTMLElement>(".spiral-center");
        const cards = gsap.utils.toArray<HTMLElement>(".project-card", root.current);

        if (!spiralStage || !guide || !guidePath || !center || cards.length !== projects.length) return;

        gsap.set(spiralStage, { transformPerspective: 1600, transformStyle: "preserve-3d" });
        gsap.set(cards, {
          x: (index) => -projects[index].position.x,
          y: (index) => -projects[index].position.y,
          z: (index) => 150 + index * 16,
          rotationX: (index) => index % 2 === 0 ? -15 : 15,
          rotationY: (index) => index % 2 === 0 ? 19 : -19,
          rotation: (index) => (index - 2.5) * 7,
          scale: 0.58,
          autoAlpha: 0,
          transformOrigin: "50% 50%",
        });
        gsap.set(center, { autoAlpha: 0, scale: 0.72, rotation: -18 });
        gsap.set(guide, { rotation: -150, scale: 0.76, transformOrigin: "50% 50%" });

        const spiralTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: spiralStage,
            start: "top 78%",
            end: "bottom 14%",
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, index) => {
          const point = projects[index].position;
          const angle = -Math.PI * 0.39;
          const radius = 0.56;
          const orbitX = (point.x * Math.cos(angle) - point.y * Math.sin(angle)) * radius;
          const orbitY = (point.x * Math.sin(angle) + point.y * Math.cos(angle)) * radius;
          const offset = index * 0.018;

          // Phase 1: fan out from the centre into an exploded orbit.
          spiralTimeline.to(card, {
            x: orbitX - point.x,
            y: orbitY - point.y,
            z: (index - 2.5) * 34,
            rotationX: index % 2 === 0 ? 5 : -5,
            rotationY: index % 2 === 0 ? -7 : 7,
            rotation: (index - 2.5) * 2.5,
            scale: 0.82,
            autoAlpha: 1,
            duration: 0.42,
            ease: "none",
          }, offset);

          // Phase 2: settle each photograph into its place along the spiral.
          spiralTimeline.to(card, {
            x: 0,
            y: 0,
            z: 0,
            rotationX: 0,
            rotationY: 0,
            rotation: index % 2 === 0 ? -1.2 : 1.2,
            scale: 1,
            duration: 0.48,
            ease: "none",
          }, offset + 0.42);
        });

        // The guide makes one full turn while the photographs expand and settle.
        spiralTimeline.to(guide, {
          rotation: 210,
          scale: 1.12,
          duration: 1,
          ease: "none",
        }, 0);
        spiralTimeline.fromTo(
          guidePath,
          { strokeDasharray: "1 15", strokeDashoffset: 180 },
          { strokeDasharray: "4 9", strokeDashoffset: -780, duration: 1, ease: "none" },
          0,
        );
        spiralTimeline.to(center, {
          autoAlpha: 1,
          scale: 1,
          rotation: 0,
          duration: 0.44,
          ease: "none",
        }, 0.46);
        spiralTimeline.to(spiralStage, {
          rotation: 2.5,
          yPercent: -2,
          duration: 1,
          ease: "none",
        }, 0);

        return () => {
          gsap.set(cards, { clearProps: "transform,opacity,visibility" });
          gsap.set([spiralStage, guide, center], { clearProps: "transform,opacity,visibility" });
          gsap.set(guidePath, { clearProps: "strokeDasharray,strokeDashoffset" });
        };
      });

      gsap.from(".metamorph-title > span, .metamorph-copy > *", {
        y: 45,
        opacity: 0,
        duration: 0.95,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".metamorph-section", start: "top 70%" },
      });

      gsap.to(".metamorph-shape", {
        borderRadius: "18% 82% 66% 34% / 32% 28% 72% 68%",
        rotate: 38,
        scale: 1.16,
        xPercent: 11,
        ease: "none",
        scrollTrigger: { trigger: ".metamorph-section", start: "top bottom", end: "bottom top", scrub: true },
      });

      gsap.fromTo(
        ".about-image-frame",
        { clipPath: "inset(14% 12% 14% 12%)", scale: 0.94 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.25,
          ease: "power3.inOut",
          scrollTrigger: { trigger: ".about-section", start: "top 68%" },
        },
      );

      gsap.from(".about-copy > *", {
        y: 38,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-copy", start: "top 75%" },
      });

      gsap.from(".credits-list > div", {
        x: 55,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: ".credits-list", start: "top 78%" },
      });

      gsap.from(".contact-title span", {
        yPercent: 115,
        opacity: 0,
        stagger: 0.09,
        duration: 1.05,
        ease: "power4.out",
        scrollTrigger: { trigger: ".contact-section", start: "top 72%" },
      });

      gsap.from(".contact-email, .contact-bottom", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".contact-section", start: "top 62%" },
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);
    window.addEventListener("resize", refresh, { passive: true });

    return () => {
      window.removeEventListener("resize", refresh);
      galleryMedia.revert();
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
            <div className="nav-center">
              <span>IMAGEM EM MOVIMENTO</span>
              <i />
              <span>PORTO / LISBOA</span>
            </div>
            <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Navegação principal">
              <a href="#work" onClick={closeMenu}>TRABALHOS</a>
              <a href="#about" onClick={closeMenu}>PERCURSO</a>
              <a href="#contact" onClick={closeMenu}>CONTACTO</a>
              <a className="nav-instagram" href={instagramUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>INSTAGRAM ↗</a>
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

          <div className="hero-background" style={{ backgroundImage: `url(${images.hero})` }} />
          <div className="hero-shade" />
          <div className="hero-grain" />
          <div className="hero-content">
            <div className="hero-overline js-reveal">
              <span>1.º ASSISTENTE DE CÂMARA · FOTOGRAFIA</span>
              <span>PORTUGAL · DESDE O PRIMEIRO PLANO</span>
            </div>
            <h1 className="hero-title" id="hero-title">
              <span className="hero-line"><span className="hero-word">RICARDO</span></span>
              <span className="hero-line hero-line-second">
                <span className="hero-word">VICENTE<span className="hero-period">.</span></span>
              </span>
            </h1>
            <div className="hero-foot js-reveal">
              <p>ASSISTÊNCIA DE CÂMARA<br />FOQUISTA<br />REALIZAÇÃO · EDIÇÃO · FOTOGRAFIA</p>
              <a href="#work" className="scroll-link">
                <span>DESLIZA PARA ENTRAR</span>
                <span className="scroll-arrow">↓</span>
              </a>
              <p className="hero-note">A LUZ MUDA.<br />A HISTÓRIA FICA.</p>
            </div>
          </div>
          <div className="hero-index"><span>01</span> — <span>06</span></div>

          <div className="scroll-portal" aria-hidden="true" style={{ backgroundImage: `url(${images.portal})` }}>
            <div className="scroll-portal-shade" />
            <div className="portal-reveal-copy">
              <span>RICARDO VICENTE · PORTFÓLIO</span>
              <h2>O olhar<br /><em>continua.</em></h2>
              <p>Entre o foco, a luz e tudo o que acontece entre imagens.</p>
              <span className="portal-reveal-hint">CONTINUA A DESCER ↓</span>
            </div>
            <div className="portal-progress"><span className="portal-progress-fill" /></div>
          </div>
        </div>
      </section>

      <section className="intro-strip" aria-label="Introdução">
        <p>OLHAR ATENTO.</p>
        <span className="intro-line" />
        <p>IMAGENS COM INTENÇÃO.</p>
      </section>

      <section className="work-section" id="work">
        <div className="section-topline">
          <span className="section-index">01 / UNIVERSO VISUAL</span>
          <span className="section-aside">FOTOGRAFIA · CINEMA · MOVIMENTO</span>
        </div>
        <div className="work-heading-wrap">
          <h2 className="section-heading">Fragmentos que<br /><em>merecem ficar.</em></h2>
          <p className="work-description">A imagem vive nos detalhes, nos gestos<br />e no intervalo entre um plano e o seguinte.</p>
        </div>
        <div className="spiral-stage" aria-label="Galeria visual de demonstração">
          <svg className="spiral-guide" viewBox="0 0 1160 860" fill="none" aria-hidden="true">
            <path d="M580 430 C690 430 690 320 580 320 C430 320 430 510 580 555 C760 610 860 430 780 285 C680 105 400 135 315 335 C210 585 430 785 665 735" />
          </svg>
          <div className="spiral-center">
            <span>UM OLHAR</span>
            <b>EM<br /><em>VÁRIAS</em><br />FORMAS.</b>
            <small>ESTUDOS VISUAIS</small>
          </div>
          {projects.map((project, index) => (
            <figure
              className={`project-card project-card-${index + 1}`}
              key={project.number}
              style={{ left: `calc(50% + ${project.position.x}px)`, top: `calc(50% + ${project.position.y}px)` }}
            >
              <div className="project-image-wrap">
                <img src={images.work[index]} alt={`Imagem temporária de demonstração — ${project.kind.toLowerCase()}`} loading="lazy" />
                <span className="project-hover">VER IMAGEM ↗</span>
              </div>
              <figcaption>
                <span>{project.number} / {project.kind}</span>
                <b>{project.title}</b>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="gallery-footnote">
          <span>ESTRUTURA DE PORTFÓLIO</span>
          <span>IMAGENS DE DEMONSTRAÇÃO — A SUBSTITUIR POR TRABALHOS AUTORIZADOS</span>
        </div>
      </section>

      <section className="metamorph-section" aria-labelledby="metamorph-heading">
        <div className="metamorph-meta"><span>02 / IMAGEM EM TRANSFORMAÇÃO</span><span>UMA COISA TORNA-SE OUTRA</span></div>
        <div className="metamorph-layout">
          <div className="metamorph-title" aria-hidden="true">
            <span>IMAGEM</span>
            <div className="metamorph-shape"><i /></div>
            <span className="metamorph-last">MOVIMENTO<span>.</span></span>
          </div>
          <div className="metamorph-copy">
            <p>O ESPAÇO ENTRE PLANOS</p>
            <h2 id="metamorph-heading">A luz transforma.<br /><em>O olhar interpreta.</em></h2>
            <span>Da fotografia à imagem em movimento, interessa-me o ritmo, a textura e a emoção que vivem entre cada frame.</span>
          </div>
        </div>
        <div className="metamorph-bottom"><span>FOTOGRAFIA</span><span>↔</span><span>CINEMATOGRAFIA</span></div>
      </section>

      <section className="about-section" id="about">
        <div className="section-topline about-topline">
          <span className="section-index">03 / POR TRÁS DA CÂMARA</span>
          <span className="section-aside">O PERCURSO, O PROCESSO, O OLHAR</span>
        </div>
        <div className="about-grid">
          <div className="about-image-column">
            <div className="about-image-frame">
              <img src={images.about} alt="Câmara fotográfica — imagem temporária de demonstração" loading="lazy" />
            </div>
            <div className="about-image-caption"><span>FERRAMENTAS DE TRABALHO</span><span>PELÍCULA / DIGITAL</span></div>
          </div>
          <div className="about-copy">
            <p className="about-kicker">OLÁ, SOU O RICARDO.</p>
            <h2>Curioso por natureza.<br /><em>Preciso por ofício.</em></h2>
            <p className="about-lead">Trabalho com imagem, histórias e os pequenos detalhes que lhes dão vida.</p>
            <p>Sou 1.º assistente de câmara e foquista, realizador de videoclipes e editor. A película analógica e a fotografia acompanham a minha curiosidade natural por tudo o que envolve imagem.</p>
            <p>De cidades distantes a arenas cheias, sempre me interessaram o enquadramento e o foco — em todos os sentidos. Participei em produções de videoclipes, concertos ao vivo, curtas-metragens em Super 16 mm e numa série televisiva de seis episódios.</p>
            <div className="about-facts">
              <div><span>BASE</span><b>PORTO E LISBOA</b></div>
              <div><span>FORMATOS</span><b>PELÍCULA · DIGITAL · MOVIMENTO</b></div>
              <div><span>INTERESSES</span><b>LUZ · PESSOAS · LUGARES</b></div>
            </div>
          </div>
        </div>
      </section>

      <section className="credits-section" aria-labelledby="credits-heading">
        <div className="credits-title">
          <span>04 / ÁREAS DE TRABALHO</span>
          <h2 id="credits-heading">Diferentes funções.<br /><em>O mesmo olhar.</em></h2>
        </div>
        <div className="credits-list">
          <div><span>01</span><b>1.º Assistente de Câmara</b><i>↗</i></div>
          <div><span>02</span><b>Foquista</b><i>↗</i></div>
          <div><span>03</span><b>Realização de videoclipes</b><i>↗</i></div>
          <div><span>04</span><b>Edição e pós-produção</b><i>↗</i></div>
          <div><span>05</span><b>Fotografia</b><i>↗</i></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-topline"><span>05 / VAMOS CRIAR ALGO?</span><span>COLABORAÇÕES · PROJETOS · CONVERSAS</span></div>
        <div className="contact-main">
          <p>TENS UMA HISTÓRIA PARA CONTAR?</p>
          <h2 className="contact-title"><span>VAMOS</span><span>CRIAR</span><span><em>JUNTOS.</em></span></h2>
          <a className="contact-email" href={`mailto:${contactEmail}`}>ENVIAR UM EMAIL <span>↗</span></a>
        </div>
        <div className="contact-bottom">
          <a href={instagramUrl} target="_blank" rel="noreferrer">INSTAGRAM ↗</a>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <span>PORTO / LISBOA · PORTUGAL</span>
          <a href="#top">VOLTAR AO INÍCIO ↑</a>
        </div>
      </section>

      <footer className="site-footer">
        <span>RICARDO VICENTE<span className="footer-dot">.</span></span>
        <span>IMAGEM EM MOVIMENTO.</span>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
