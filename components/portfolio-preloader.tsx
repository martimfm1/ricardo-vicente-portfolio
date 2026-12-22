"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { portfolioMedia } from "../config/portfolio-media";

type PortfolioPreloaderProps = {
  onComplete: () => void;
};

const SHUTTER_COUNT = 10;

export default function PortfolioPreloader({ onComplete }: PortfolioPreloaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const progressLabelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const progress = { value: 0 };
    const startedAt = performance.now();

    let cancelled = false;
    let completionStarted = false;
    let minimumHoldTimeout: number | undefined;
    let fallbackTimeout: number | undefined;
    let progressTween: gsap.core.Tween | undefined;
    let revealTween: gsap.core.Tween | undefined;

    document.documentElement.classList.add("rv-is-loading");
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const paintProgress = () => {
      const value = Math.min(100, Math.round(progress.value));
      if (progressRef.current) {
        progressRef.current.style.transform = "scaleX(" + value / 100 + ")";
      }
      if (progressLabelRef.current) {
        progressLabelRef.current.textContent = String(value).padStart(2, "0");
      }
    };

    progressTween = gsap.to(progress, {
      value: 92,
      duration: 1.6,
      ease: "power2.out",
      onUpdate: paintProgress,
    });

    const heroImageReady = new Promise<void>((resolve) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = () => resolve();
      image.onerror = () => resolve();
      image.src = portfolioMedia.hero.src;

      if (image.complete) resolve();
    });

    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const resourcesReady = Promise.allSettled([heroImageReady, fontsReady]);

    const finishLoading = () => {
      if (cancelled || completionStarted) return;
      completionStarted = true;
      if (fallbackTimeout !== undefined) window.clearTimeout(fallbackTimeout);

      const minimumDuration = reducedMotion ? 180 : 680;
      const remaining = Math.max(0, minimumDuration - (performance.now() - startedAt));

      minimumHoldTimeout = window.setTimeout(() => {
        if (cancelled) return;

        progressTween?.kill();
        gsap.to(progress, {
          value: 100,
          duration: reducedMotion ? 0.08 : 0.32,
          ease: "power2.out",
          onUpdate: paintProgress,
          onComplete: () => {
            if (cancelled) return;

            if (reducedMotion) {
              gsap.to(root, {
                autoAlpha: 0,
                duration: 0.16,
                onComplete: () => {
                  if (!cancelled) onComplete();
                },
              });
              return;
            }

            gsap.to(root.querySelector(".preloader-content"), {
              y: -12,
              autoAlpha: 0,
              duration: 0.2,
              ease: "power2.in",
            });

            revealTween = gsap.to(root.querySelectorAll(".preloader-shutter"), {
              yPercent: -105,
              duration: 0.78,
              stagger: { each: 0.055, from: "center" },
              ease: "power4.inOut",
              onComplete: () => {
                if (!cancelled) onComplete();
              },
            });
          },
        });
      }, remaining);
    };

    fallbackTimeout = window.setTimeout(finishLoading, 2200);
    void resourcesReady.then(finishLoading);

    return () => {
      cancelled = true;
      progressTween?.kill();
      revealTween?.kill();
      gsap.killTweensOf(progress);
      if (minimumHoldTimeout !== undefined) window.clearTimeout(minimumHoldTimeout);
      if (fallbackTimeout !== undefined) window.clearTimeout(fallbackTimeout);

      document.documentElement.classList.remove("rv-is-loading");
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="portfolio-preloader"
      role="status"
      aria-live="polite"
      aria-label="A preparar o portefólio de Ricardo Vicente"
    >
      <div className="preloader-shutters" aria-hidden="true">
        {Array.from({ length: SHUTTER_COUNT }, (_, index) => (
          <span
            className="preloader-shutter"
            key={index}
            style={{ left: (index * 100) / SHUTTER_COUNT + "%", width: 100 / SHUTTER_COUNT + "%", transitionDelay: "0ms" }}
          />
        ))}
      </div>

      <div className="preloader-content">
        <div className="preloader-topline">
          <span className="preloader-brand">RV<span>.</span></span>
          <span>PORTO / LISBOA</span>
        </div>

        <div className="preloader-centre">
          <span className="preloader-kicker">PORTFÓLIO · IMAGEM EM MOVIMENTO</span>
          <div className="preloader-name">
            <span>RICARDO</span>
            <em>VICENTE.</em>
          </div>
          <span className="preloader-caption">1.º ASSISTENTE DE CÂMARA · FOQUISTA</span>
        </div>

        <div className="preloader-bottom">
          <span>A PREPARAR A IMAGEM</span>
          <span className="preloader-progress-number"><span ref={progressLabelRef}>00</span><small>%</small></span>
        </div>
      </div>

      <div className="preloader-progress-track" aria-hidden="true">
        <span ref={progressRef} />
      </div>
    </div>
  );
}
