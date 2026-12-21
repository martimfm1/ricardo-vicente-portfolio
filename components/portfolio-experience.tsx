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
<<<<<<< HEAD
=======
  const portalReveal = useRef<HTMLDivElement | null>(null);
>>>>>>> 99b4ede3fb56e49d90ce6750662f3fd986ef62fe
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const rootElement = root.current;
    if (!rootElement) return;

    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const context = gsap.context(() => {
      const heroStage = root.current?.querySelector<HTMLElement>(".hero-stage");
      const heroJourney = root.current?.querySelector<HTMLElement>(".hero-journey");
      const portalLetter = root.current?.querySelector<HTMLElement>(".portal-e");
      const portalReveal = root.current?.querySelector<HTMLElement>(".scroll-portal");

      if (prefersReducedMotion) {
        gsap.set(".js-reveal, .reveal-up, .reveal-line", { clearProps: "all" });
        if (portalReveal) gsap.set(portalReveal, { clipPath: "circle(0px at 50% 50%)" });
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

<<<<<<< HEAD
      if (heroStage && heroJourney && portalLetter && portalReveal) {
        const getPortalGeometry = () => {
          const stageRect = heroStage.getBoundingClientRect();
          const letterRect = portalLetter.getBoundingClientRect();
          const x = letterRect.left + letterRect.width / 2 - stageRect.left;
          const y = letterRect.top + letterRect.height / 2 - stageRect.top;
          const radius = Math.max(
            Math.hypot(x, y),
            Math.hypot(stageRect.width - x, y),
            Math.hypot(x, stageRect.height - y),
            Math.hypot(stageRect.width - x, stageRect.height - y),
          ) * 1.08;
          const scale = Math.max(stageRect.width / portalLetter.offsetWidth, stageRect.height / portalLetter.offsetHeight) * 1.18;
          return { x, y, radius, scale };
        };

        const initialGeometry = getPortalGeometry();
        gsap.set(portalReveal, {
          clipPath: `circle(0px at ${initialGeometry.x}px ${initialGeometry.y}px)`,
        });
        gsap.set(portalLetter, { transformOrigin: "50% 50%" });

        const portalTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: heroJourney,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 1.72)}`,
            scrub: 0.85,
            pin: heroStage,
            anticipatePin: 1,
            invalidateOnRefresh: true,
=======
      const heroElement = rootElement.querySelector<HTMLElement>(".hero");
      const titleElement = rootElement.querySelector<HTMLElement>(".hero-title");
      const wordElement = rootElement.querySelector<HTMLElement>(".hero-line-second .hero-word");
      const portalElement = portalReveal.current;
      let introFinished = false;

      const measurePortalOrigin = () => {
        if (!introFinished || !heroElement || !titleElement || !wordElement || !portalElement) return;

        const textNode = Array.from(wordElement.childNodes).find(
          (node): node is Text => node.nodeType === Node.TEXT_NODE && Boolean(node.textContent?.includes("VICENTE")),
        );
        if (!textNode) return;

        const eIndex = textNode.textContent?.indexOf("E") ?? -1;
        if (eIndex < 0) return;

        // Measure the actual glyph with a Range so the word stays a single, untouched text run.
        const glyphRange = document.createRange();
        glyphRange.setStart(textNode, eIndex);
        glyphRange.setEnd(textNode, eIndex + 1);
        const letterRect = glyphRange.getBoundingClientRect();

        const heroRect = heroElement.getBoundingClientRect();
        const titleRect = titleElement.getBoundingClientRect();
        // The reveal begins at the centre of the E's vertical stem.
        const stemOffset = Math.max(2, letterRect.width * 0.055);
        const originX = letterRect.left - heroRect.left + stemOffset;
        const originY = letterRect.top - heroRect.top + letterRect.height / 2;

        gsap.set(portalElement, { left: originX, top: originY });
        gsap.set(titleElement, {
          transformOrigin: `${letterRect.left - titleRect.left + stemOffset}px ${letterRect.top - titleRect.top + letterRect.height / 2}px`,
        });
      };

      intro.eventCallback("onComplete", () => {
        introFinished = true;
        measurePortalOrigin();
        ScrollTrigger.refresh();
      });

      if (heroElement && titleElement && portalElement) {
        gsap.set(portalElement, { width: 2, height: 0, autoAlpha: 0 });
        const portalTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: heroElement,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 2.1)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefreshInit: measurePortalOrigin,
>>>>>>> 99b4ede3fb56e49d90ce6750662f3fd986ef62fe
          },
        });

        portalTimeline
<<<<<<< HEAD
          .to(".hero-background", { scale: 1.22, yPercent: 8, duration: 1, ease: "none" }, 0)
          .to(".site-nav", { y: -18, opacity: 0, duration: 0.2, ease: "power2.in" }, 0.02)
          .to(".hero-index", { opacity: 0, duration: 0.15 }, 0)
          .to(
            portalLetter,
            {
              scale: () => getPortalGeometry().scale,
              duration: 0.76,
              ease: "none",
            },
            0.12,
          )
          .to(
            portalReveal,
            {
              clipPath: () => {
                const geometry = getPortalGeometry();
                return `circle(${geometry.radius}px at ${geometry.x}px ${geometry.y}px)`;
              },
              duration: 0.76,
              ease: "none",
            },
            0.12,
          )
          .fromTo(
            ".portal-reveal-copy > *",
            { y: 34, opacity: 0, filter: "blur(8px)" },
            { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.18, stagger: 0.045, ease: "power2.out" },
            0.67,
          )
          .fromTo(".portal-progress-fill", { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, 0);
      }

      gsap.from(".intro-strip > *", {
        y: 24,
        opacity: 0,
        duration: 0.8,
=======
          .to(titleElement, { scale: 4.65, opacity: 0, duration: 0.3 }, 0)
          .to(".hero-overline, .hero-foot, .hero-index, .site-nav", { autoAlpha: 0, y: -18, duration: 0.16 }, 0)
          .set(portalElement, { autoAlpha: 1 }, 0.16)
          // Phase 1: the slit opens vertically from the E's stem.
          .to(portalElement, { height: "140svh", duration: 0.3, ease: "power2.inOut" }, 0.16)
          // Phase 2: the vertical slit expands horizontally across the viewport.
          .to(portalElement, { width: "260vw", duration: 0.39, ease: "power3.inOut" }, 0.46)
          .to(".hero-portal-image", { scale: 1.18, duration: 0.84 }, 0.16);
      }

      gsap.from(".section-heading", {
        y: 70,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: "#work", start: "top 74%" },
      });

      gsap.from(".project-card", {
        y: 90,
        opacity: 0,
        scale: 0.92,
        duration: 1.05,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".spiral-stage", start: "top 72%" },
      });

      gsap.to(".visual-interlude-image", {
        scale: 1.12,
        yPercent: 5,
        ease: "none",
        scrollTrigger: { trigger: ".visual-interlude", start: "top bottom", end: "bottom top", scrub: true },
      });

      gsap.from(".about-image-frame", {
        clipPath: "inset(12% 12% 12% 12%)",
        scale: 0.92,
        duration: 1.2,
        ease: "power3.inOut",
        scrollTrigger: { trigger: ".about-section", start: "top 72%" },
      });

      gsap.from(".about-copy > *", {
        y: 35,
        opacity: 0,
        duration: 0.85,
>>>>>>> 99b4ede3fb56e49d90ce6750662f3fd986ef62fe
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

      gsap.fromTo(
        ".spiral-guide path",
        { strokeDasharray: "1 15", strokeDashoffset: 170 },
        {
          strokeDasharray: "4 9",
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: ".spiral-stage", start: "top 85%", end: "bottom 30%", scrub: true },
        },
      );

      gsap.fromTo(
        ".project-card",
        { y: 105, opacity: 0, rotate: (index) => (index % 2 === 0 ? -7 : 7), scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          scale: 1,
          duration: 1.15,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".spiral-stage", start: "top 73%" },
        },
      );

      gsap.to(".spiral-stage", {
        rotate: 3,
        yPercent: -3,
        ease: "none",
        scrollTrigger: { trigger: ".work-section", start: "top bottom", end: "bottom top", scrub: true },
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
    const fontReady = document.fonts?.ready;
    fontReady?.then(() => {
      const letter = root.current?.querySelector<HTMLElement>(".portal-e");
      const stage = root.current?.querySelector<HTMLElement>(".hero-stage");
      const reveal = root.current?.querySelector<HTMLElement>(".scroll-portal");
      if (letter && stage && reveal && !prefersReducedMotion) {
        const stageRect = stage.getBoundingClientRect();
        const letterRect = letter.getBoundingClientRect();
        const x = letterRect.left + letterRect.width / 2 - stageRect.left;
        const y = letterRect.top + letterRect.height / 2 - stageRect.top;
        gsap.set(reveal, { clipPath: `circle(0px at ${x}px ${y}px)` });
      }
      refresh();
    }).catch(() => undefined);
    window.addEventListener("resize", refresh, { passive: true });

<<<<<<< HEAD
    return () => {
      window.removeEventListener("resize", refresh);
      context.revert();
    };
  }, []);

=======
>>>>>>> 99b4ede3fb56e49d90ce6750662f3fd986ef62fe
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
                <span className="hero-word">VIC<span className="portal-e" aria-label="E">E</span>NTE<span className="hero-period">.</span></span>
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
<<<<<<< HEAD
=======
        <div className="hero-index">01 — 06</div>
        <div className="hero-portal-reveal" ref={portalReveal} aria-hidden="true">
          <div className="hero-portal-image" style={{ backgroundImage: `url(${images.portal})` }} />
        </div>
>>>>>>> 99b4ede3fb56e49d90ce6750662f3fd986ef62fe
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

<<<<<<< HEAD
      <section className="metamorph-section" aria-labelledby="metamorph-heading">
        <div className="metamorph-meta"><span>02 / IMAGEM EM TRANSFORMAÇÃO</span><span>UMA COISA TORNA-SE OUTRA</span></div>
=======
      <section className="visual-interlude" aria-label="An image is a place">
        <div className="visual-interlude-image" style={{ backgroundImage: `url(${images.portal})` }} />
        <div className="visual-interlude-shade" />
        <div className="visual-interlude-meta">
          <span>02 / BETWEEN FRAMES</span>
          <span>AN IMAGE IS A PLACE.</span>
        </div>
        <div className="visual-interlude-copy">
          <p>OBSERVE. FRAME. FEEL.</p>
          <h2>Every image<br /><em>opens a world.</em></h2>
        </div>
        <div className="visual-interlude-caption">
          <span>LIGHT / TIME / PERSPECTIVE</span>
          <span>ONE FRAME AT A TIME.</span>
        </div>
      </section>

      <section className="metamorph-section" aria-label="Image and movement">
        <div className="metamorph-meta"><span>03 / IMAGE IN MOTION</span><span>ONE THING BECOMES ANOTHER</span></div>
>>>>>>> 99b4ede3fb56e49d90ce6750662f3fd986ef62fe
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
<<<<<<< HEAD
            <p className="about-kicker">OLÁ, SOU O RICARDO.</p>
            <h2>Curioso por natureza.<br /><em>Preciso por ofício.</em></h2>
            <p className="about-lead">Trabalho com imagem, histórias e os pequenos detalhes que lhes dão vida.</p>
            <p>Sou 1.º assistente de câmara e foquista, realizador de videoclipes e editor. A película analógica e a fotografia acompanham a minha curiosidade natural por tudo o que envolve imagem.</p>
            <p>De cidades distantes a arenas cheias, sempre me interessaram o enquadramento e o foco — em todos os sentidos. Participei em produções de videoclipes, concertos ao vivo, curtas-metragens em Super 16 mm e numa série televisiva de seis episódios.</p>
=======
            <p className="about-kicker">HELLO, I&apos;M RICARDO.</p>
            <h2>Curious by nature.<br /><em>Focused by craft.</em></h2>
            <p className="about-lead">I work with images, stories and the details that make them feel real.</p>
            <p>First Assistant Camera and music video director. Editor by default. Analogue film enthusiast with a natural inclination towards photography.</p>
            <p>From distant cities to crowded arenas, I have always been drawn to framing and focus — in every sense of the words. My work moves between music videos, live concerts, short films and the quiet practice of observing the world.</p>
>>>>>>> 99b4ede3fb56e49d90ce6750662f3fd986ef62fe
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
<<<<<<< HEAD
        <div className="contact-topline"><span>05 / VAMOS CRIAR ALGO?</span><span>COLABORAÇÕES · PROJETOS · CONVERSAS</span></div>
        <div className="contact-main">
          <p>TENS UMA HISTÓRIA PARA CONTAR?</p>
          <h2 className="contact-title"><span>VAMOS</span><span>CRIAR</span><span><em>JUNTOS.</em></span></h2>
          <a className="contact-email" href={`mailto:${contactEmail}`}>ENVIAR UM EMAIL <span>↗</span></a>
=======
        <div className="contact-topline"><span>06 / LET&apos;S MAKE SOMETHING</span><span>COLLABORATIONS / ENQUIRIES</span></div>
        <div className="contact-main">
          <p>HAVE A STORY IN MIND?</p>
          <h2 className="contact-title"><span>LET&apos;S</span><span>FRAME</span><span><em>IT.</em></span></h2>
          <a className="contact-email" href="https://www.instagram.com/ricardoviiicente/" target="_blank" rel="noreferrer">START A CONVERSATION ON INSTAGRAM <span>↗</span></a>
>>>>>>> 99b4ede3fb56e49d90ce6750662f3fd986ef62fe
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
<<<<<<< HEAD
=======

>>>>>>> 99b4ede3fb56e49d90ce6750662f3fd986ef62fe
    </main>
  );
}
