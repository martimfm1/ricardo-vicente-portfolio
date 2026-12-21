"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const images = {
  hero: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=2400&q=88",
  portal: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1800&q=88",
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
  { title: "Light / after hours", kind: "Visual study", year: "01", position: { x: -300, y: -235 } },
  { title: "Quiet landscapes", kind: "Photography", year: "02", position: { x: -45, y: -310 } },
  { title: "Between scenes", kind: "Moving image", year: "03", position: { x: 260, y: -205 } },
  { title: "A different gaze", kind: "Portrait study", year: "04", position: { x: 320, y: 105 } },
  { title: "The last light", kind: "Film study", year: "05", position: { x: 55, y: 300 } },
  { title: "Fragments of now", kind: "Photography", year: "06", position: { x: -285, y: 185 } },
];

export default function PortfolioExperience() {
  const root = useRef<HTMLElement | null>(null);
  const portalOverlay = useRef<HTMLDivElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);

  useEffect(() => {
    if (!root.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(".js-reveal", { clearProps: "all" });
        return;
      }

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo(".hero-overline", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
        .fromTo(
          ".hero-word",
          { yPercent: 115, rotate: 2, opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, duration: 1.15, stagger: 0.13 },
          "-=0.42",
        )
        .fromTo(".hero-foot", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.55");

      gsap.to(".hero-background", {
        scale: 1.16,
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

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

      gsap.to(".portal-letter", {
        scale: 1.18,
        yPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: ".portal-section", start: "top bottom", end: "bottom top", scrub: true },
      });

      gsap.to(".portal-image-wash", {
        scale: 1.2,
        ease: "none",
        scrollTrigger: { trigger: ".portal-section", start: "top bottom", end: "bottom top", scrub: true },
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
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-copy", start: "top 76%" },
      });

      gsap.to(".metamorph-shape", {
        borderRadius: "18% 82% 66% 34% / 32% 28% 72% 68%",
        rotate: 24,
        scale: 1.08,
        ease: "none",
        scrollTrigger: { trigger: ".metamorph-section", start: "top bottom", end: "bottom top", scrub: true },
      });

      gsap.from(".contact-title span", {
        yPercent: 110,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: ".contact-section", start: "top 72%" },
      });
    }, root);

    return () => context.revert();
  }, []);

  useEffect(() => {
    const overlay = portalOverlay.current;
    if (!portalOpen || !overlay) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        overlay,
        { clipPath: "circle(0% at 50% 52%)", opacity: 0.8 },
        { clipPath: "circle(150% at 50% 52%)", opacity: 1, duration: 1.15, ease: "power4.inOut" },
      );
      gsap.fromTo(
        ".portal-overlay-content > *",
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, delay: 0.5, ease: "power3.out" },
      );
    }, overlay);
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPortalOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      context.revert();
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [portalOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={root}>
      <header className="site-nav">
        <a className="brand-mark" href="#top" aria-label="Ricardo Vicente home" onClick={closeMenu}>
          RV<span>.</span>
        </a>
        <div className="nav-center">
          <span>IMAGE MAKER</span>
          <i />
          <span>PORTO / LISBON</span>
        </div>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>WORK</a>
          <a href="#about" onClick={closeMenu}>ABOUT</a>
          <a href="#contact" onClick={closeMenu}>CONTACT</a>
          <a className="nav-instagram" href="https://www.instagram.com/ricardoviiicente/" target="_blank" rel="noreferrer" onClick={closeMenu}>IG ↗</a>
        </nav>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-background" style={{ backgroundImage: `url(${images.hero})` }} />
        <div className="hero-shade" />
        <div className="hero-grain" />
        <div className="hero-content">
          <div className="hero-overline js-reveal">
            <span>INDEPENDENT IMAGE MAKER</span>
            <span>PORTUGAL · 2026</span>
          </div>
          <h1 className="hero-title" id="hero-title">
            <span className="hero-line"><span className="hero-word">RICARDO</span></span>
            <span className="hero-line hero-line-second"><span className="hero-word">VICENTE<span className="hero-period">.</span></span></span>
          </h1>
          <div className="hero-foot js-reveal">
            <p>CINEMATOGRAPHY<br />PHOTOGRAPHY<br />POST-PRODUCTION</p>
            <a href="#work" className="scroll-link">
              <span>SCROLL TO EXPLORE</span>
              <span className="scroll-arrow">↓</span>
            </a>
            <p className="hero-note">A STUDY OF LIGHT,<br />TIME &amp; EVERYTHING BETWEEN.</p>
          </div>
        </div>
        <div className="hero-index">01 — 06</div>
      </section>

      <section className="intro-strip" aria-label="Introduction">
        <p>THE ART OF PAYING ATTENTION.</p>
        <span className="intro-line" />
        <p>STORIES, IN EVERY FRAME.</p>
      </section>

      <section className="work-section" id="work">
        <div className="section-topline">
          <span className="section-index">01 / SELECTED WORK</span>
          <span className="section-aside">STILLS · MOTION · EXPERIMENTS</span>
        </div>
        <div className="work-heading-wrap">
          <h2 className="section-heading work-heading">A few things<br /><em>worth keeping.</em></h2>
          <p className="work-description">A collection of moments, movements and details.<br />Somewhere between what happened and how it felt.</p>
        </div>
        <div className="spiral-stage" aria-label="Selected visual studies gallery">
          <svg className="spiral-guide" viewBox="0 0 1160 860" fill="none" aria-hidden="true">
            <path d="M580 430 C690 430 690 320 580 320 C430 320 430 510 580 555 C760 610 860 430 780 285 C680 105 400 135 315 335 C210 585 430 785 665 735" />
          </svg>
          <div className="spiral-center">
            <span>THE FRAME</span>
            <b>IS<br /><em>NEVER</em><br />STILL.</b>
            <small>SELECTED STUDIES</small>
          </div>
          {projects.map((project, index) => (
            <figure
              className={`project-card project-card-${index + 1}`}
              key={project.year}
              style={{ left: `calc(50% + ${project.position.x}px)`, top: `calc(50% + ${project.position.y}px)` }}
            >
              <div className="project-image-wrap">
                <img src={images.work[index]} alt="Temporary editorial image placeholder" loading="lazy" />
                <span className="project-hover">VIEW FRAME ↗</span>
              </div>
              <figcaption>
                <span>{project.year} / {project.kind}</span>
                <b>{project.title}</b>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="gallery-footnote">
          <span>PREVIEW LAYOUT</span>
          <span>IMAGE PLACEHOLDERS — TO BE REPLACED WITH AUTHORISED WORKS</span>
        </div>
      </section>

      <section className="portal-section" aria-labelledby="portal-heading">
        <div className="portal-backdrop" />
        <div className="portal-topline">
          <span>02 / STEP INSIDE</span>
          <span>AN IMAGE IS A PLACE.</span>
        </div>
        <div className="portal-composition">
          <div className="portal-letter-wrap" aria-hidden="true">
            <span className="portal-letter">R</span>
            <div className="portal-image-wash" style={{ backgroundImage: `url(${images.portal})` }} />
          </div>
          <div className="portal-copy">
            <p className="portal-kicker">BEYOND THE SURFACE</p>
            <h2 id="portal-heading">Look closer.<br /><em>Go further.</em></h2>
            <p className="portal-description">A frame can be a window, a memory, or a world waiting to be entered. Take a closer look at the way I see things.</p>
            <button type="button" className="portal-button" onClick={() => setPortalOpen(true)}>
              <span>ENTER THE FRAME</span>
              <span className="button-circle">↗</span>
            </button>
          </div>
        </div>
        <div className="portal-caption"><span>R / 001</span><span>AN OPENING, NOT AN ENDING.</span></div>
      </section>

      <section className="metamorph-section" aria-label="Image and movement">
        <div className="metamorph-meta"><span>03 / IMAGE IN MOTION</span><span>ONE THING BECOMES ANOTHER</span></div>
        <div className="metamorph-layout">
          <div className="metamorph-title">
            <span>STILL</span>
            <div className="metamorph-shape" aria-hidden="true"><i /></div>
            <span className="metamorph-last">MOVING<span>.</span></span>
          </div>
          <div className="metamorph-copy">
            <p>THE SPACE BETWEEN</p>
            <h2>Light changes.<br /><em>Meaning follows.</em></h2>
            <span>From a single frame to a sequence of moments. Interested in the rhythm, texture and emotion that live between images.</span>
          </div>
        </div>
        <div className="metamorph-bottom"><span>PHOTOGRAPHY</span><span>↔</span><span>CINEMATOGRAPHY</span></div>
      </section>

      <section className="about-section" id="about">
        <div className="section-topline about-topline">
          <span className="section-index">04 / A LITTLE ABOUT ME</span>
          <span className="section-aside">THE PERSON BEHIND THE FRAME</span>
        </div>
        <div className="about-grid">
          <div className="about-image-column">
            <div className="about-image-frame">
              <img src={images.about} alt="Analogue camera and photographic equipment, temporary image placeholder" loading="lazy" />
            </div>
            <div className="about-image-caption"><span>TOOLS OF THE TRADE</span><span>35MM / SUPER 16</span></div>
          </div>
          <div className="about-copy">
            <p className="about-kicker">HELLO, I'M RICARDO.</p>
            <h2>Curious by nature.<br /><em>Focused by craft.</em></h2>
            <p className="about-lead">I work with images, stories and the details that make them feel real.</p>
            <p>First Assistant Camera and music video director. Editor by default. Analogue film enthusiast with a natural inclination towards photography.</p>
            <p>From distant cities to crowded arenas, I have always been drawn to framing and focus — in every sense of the words. My work moves between music videos, live concerts, short films and the quiet practice of observing the world.</p>
            <div className="about-facts">
              <div><span>BASED BETWEEN</span><b>PORTO &amp; LISBON</b></div>
              <div><span>WORKING WITH</span><b>FILM / DIGITAL / MOTION</b></div>
              <div><span>ALWAYS EXPLORING</span><b>LIGHT, PEOPLE &amp; PLACES</b></div>
            </div>
          </div>
        </div>
      </section>

      <section className="credits-section">
        <div className="credits-title"><span>05 / WHAT I DO</span><h2>Different roles.<br /><em>One point of view.</em></h2></div>
        <div className="credits-list">
          <div><span>01</span><b>First Assistant Camera</b><i>01</i></div>
          <div><span>02</span><b>Focus Puller</b><i>02</i></div>
          <div><span>03</span><b>Music Video Direction</b><i>03</i></div>
          <div><span>04</span><b>Editing &amp; Post-production</b><i>04</i></div>
          <div><span>05</span><b>Photography</b><i>05</i></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-topline"><span>06 / LET'S MAKE SOMETHING</span><span>COLLABORATIONS / ENQUIRIES</span></div>
        <div className="contact-main">
          <p>HAVE A STORY IN MIND?</p>
          <h2 className="contact-title"><span>LET'S</span><span>FRAME</span><span><em>IT.</em></span></h2>
          <a className="contact-email" href="https://www.instagram.com/ricardoviiicente/" target="_blank" rel="noreferrer">START A CONVERSATION ON INSTAGRAM <span>↗</span></a>
        </div>
        <div className="contact-bottom">
          <a href="https://www.instagram.com/ricardoviiicente/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a>
          <span>PORTO / LISBON · PORTUGAL</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </section>

      <footer className="site-footer">
        <span>RICARDO VICENTE<span className="footer-dot">.</span></span>
        <span>IMAGE, IN MOTION.</span>
        <span>© {new Date().getFullYear()}</span>
      </footer>

      {portalOpen && (
        <div className="portal-overlay" ref={portalOverlay} role="dialog" aria-modal="true" aria-label="Enter the frame">
          <div className="portal-overlay-image" style={{ backgroundImage: `url(${images.portal})` }} />
          <div className="portal-overlay-shade" />
          <button type="button" className="portal-close" onClick={() => setPortalOpen(false)}>CLOSE <span>×</span></button>
          <div className="portal-overlay-content">
            <span>AN IMAGE IS A PLACE.</span>
            <h2>Stay a little<br /><em>longer.</em></h2>
            <p>Every story begins with looking. The rest is a matter of timing, trust and light.</p>
            <a href="#work" onClick={() => setPortalOpen(false)}>EXPLORE THE WORK ↓</a>
          </div>
          <span className="portal-overlay-index">RV / PORTFOLIO STUDY — 2026</span>
        </div>
      )}
    </main>
  );
}
