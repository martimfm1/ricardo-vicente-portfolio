"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { portfolioMedia } from "../config/portfolio-media";

type PortfolioPreloaderProps = {
  onComplete: () => void;
};

const SHUTTER_COUNT = 10;

const preloadImage = (src: string) =>
  new Promise<void>((resolve) => {
    const image = new Image();
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const decode = () => {
      if (typeof image.decode === "function") {
        void image.decode().catch(() => undefined).finally(finish);
      } else {
        finish();
      }
    };

    image.decoding = "async";
    image.onload = decode;
    image.onerror = finish;
    image.src = src;

    if (image.complete) {
      if (image.naturalWidth > 0) decode();
      else finish();
    }
  });

// Keep the preloader wall and loading gate in sync with every image used
// across the live portfolio: hero, portal transition and all gallery work.
const preloaderImages = [
  ...new Set([
    portfolioMedia.hero.src,
    portfolioMedia.portal.src,
    ...portfolioMedia.gallery.map((item) => item.src),
  ]),
];
const createPhotoTiles = (columns: number, rows: number) =>
  Array.from({ length: columns * rows }, (_, index) => ({
    id: index,
    image: preloaderImages[(index + Math.floor(index / columns)) % preloaderImages.length],
    column: index % columns,
    row: Math.floor(index / columns),
  }));

const DESKTOP_PHOTO_TILES = createPhotoTiles(16, 10);
const MOBILE_PHOTO_TILES = createPhotoTiles(10, 8);

export default function PortfolioPreloader({ onComplete }: PortfolioPreloaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const progressLabelRef = useRef<HTMLSpanElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const photoTiles = isMobile ? MOBILE_PHOTO_TILES : DESKTOP_PHOTO_TILES;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 760px)");
    const updateViewport = () => setIsMobile(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", ((event.clientX - bounds.left) / bounds.width) * 100 + "%");
    event.currentTarget.style.setProperty("--pointer-y", ((event.clientY - bounds.top) / bounds.height) * 100 + "%");
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const progress = { value: 0 };
    const startedAt = performance.now();

    let cancelled = false;
    let completionStarted = false;
    let minimumHoldTimeout: number | undefined;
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

    const progressTween = gsap.to(progress, {
      value: 92,
      duration: 1.6,
      ease: "power2.out",
      onUpdate: paintProgress,
    });

    // The hero and the section-two portal are both critical to the opening
    // experience. Decode them before revealing the page so the scroll mask
    // never exposes an empty background while portal.webp is still loading.
    let assetTimeout: number | undefined;
    const criticalImagesReady = Promise.all([
      preloadImage(portfolioMedia.hero.src),
      preloadImage(portfolioMedia.portal.src),
    ]).then(() => undefined);
    const resourcesReady = Promise.race([
      criticalImagesReady,
      new Promise<void>((resolve) => {
        assetTimeout = window.setTimeout(resolve, 3000);
      }),
    ]);
    void resourcesReady.then(() => {
      if (assetTimeout !== undefined) window.clearTimeout(assetTimeout);
    });

    const finishLoading = () => {
      if (cancelled || completionStarted) return;
      completionStarted = true;
      const minimumDuration = reducedMotion ? 180 : mobile ? 650 : 800;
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
              duration: mobile ? 0.5 : 0.78,
              stagger: { each: mobile ? 0.025 : 0.055, from: "center" },
              ease: "power4.inOut",
              onComplete: () => {
                if (!cancelled) onComplete();
              },
            });
          },
        });
      }, remaining);
    };

    void resourcesReady.then(finishLoading);

    return () => {
      cancelled = true;
      progressTween?.kill();
      revealTween?.kill();
      gsap.killTweensOf(progress);
      if (minimumHoldTimeout !== undefined) window.clearTimeout(minimumHoldTimeout);

      document.documentElement.classList.remove("rv-is-loading");
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="portfolio-preloader"
      onPointerMove={handlePointerMove}
      role="status"
      aria-live="polite"
      aria-label="A preparar o portefólio de Ricardo Vicente"
    >
      <div className="preloader-photo-wall" aria-hidden="true">
        <div className="preloader-photo-grid">
          {photoTiles.map((tile) => (
            <span
              className="preloader-photo-tile"
              key={tile.id}
              style={{
                backgroundImage: "url(" + tile.image + ")",
                "--tile-index": tile.id,
                "--tile-column": tile.column,
                "--tile-row": tile.row,
              } as React.CSSProperties}
            />
          ))}
        </div>
        <div className="preloader-photo-spotlight" />
      </div>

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
          <span className="preloader-caption">{portfolioMedia.profile.role}</span>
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
