"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { drawPortalCanvas } from "@/lib/portal/render";
import { PORTAL_WORDMARK_PATH } from "@/lib/portal/wordmark";
import { portfolioContent } from "@/config/portfolio-content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function PortalPrototype() {
  const rootRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const firstFrameRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      if (!root || !stage || !canvas) return;

      ScrollTrigger.config({ ignoreMobileResize: true });

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const context = canvas.getContext("2d", {
          alpha: true,
          desynchronized: true,
        });
        if (!context) return;

        const path = new Path2D(PORTAL_WORDMARK_PATH);
        const firstFrame = firstFrameRef.current;
        const captions = root.querySelector<HTMLElement>(".rv-portal__captions");
        const staticPlates = Array.from(
          root.querySelectorAll<SVGSVGElement>(".rv-portal__static-plate"),
        );

        const draw = (progress: number) => {
          const width = Math.max(1, stage.clientWidth);
          const height = Math.max(1, stage.clientHeight);
          drawPortalCanvas(
            canvas,
            context,
            path,
            progress,
            width,
            height,
            window.devicePixelRatio || 1,
          );

          const complete = progress >= 0.96;
          canvas.style.visibility = complete ? "hidden" : "visible";
          staticPlates.forEach((plate) => {
            plate.style.visibility = "hidden";
          });

          if (captions) {
            captions.style.opacity = String(
              Math.max(0, 1 - Math.max(0, progress) / 0.12),
            );
          }
          if (firstFrame) firstFrame.inert = !complete;
        };

        let resizeFrame = 0;
        const refresh = () => {
          if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
          resizeFrame = window.requestAnimationFrame(() => {
            resizeFrame = 0;
            ScrollTrigger.refresh();
          });
        };

        const trigger = ScrollTrigger.create({
          id: "ricardo-vicente-portal",
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => draw(self.progress),
          onRefresh: (self) => draw(self.progress),
        });

        const resizeObserver = new ResizeObserver(refresh);
        resizeObserver.observe(stage);
        window.addEventListener("resize", refresh, { passive: true });
        window.addEventListener("orientationchange", refresh);
        window.visualViewport?.addEventListener("resize", refresh);

        ScrollTrigger.refresh();
        draw(trigger.progress);

        return () => {
          trigger.kill();
          resizeObserver.disconnect();
          window.removeEventListener("resize", refresh);
          window.removeEventListener("orientationchange", refresh);
          window.visualViewport?.removeEventListener("resize", refresh);
          if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
        };
      });

      return () => media.revert();
    },
    { scope: rootRef },
  );

  return (
    <main className="rv-portal" ref={rootRef}>
      <h1 className="rv-portal__sr-only">
        {portfolioContent.identity.name}, {portfolioContent.identity.role}
      </h1>

      <section
        className="rv-portal__journey"
        aria-label="Portal VICENTE e imagem de abertura"
        id="top"
      >
        <div className="rv-portal__stage" ref={stageRef}>
          <div
            className="rv-portal__first-frame"
            ref={firstFrameRef}
            role="img"
            aria-label="Espaço reservado para a imagem de abertura. A fotografia, o enquadramento e o crédito ainda aguardam confirmação."
          >
            <span className="rv-portal__frame-label rv-portal__frame-label--top">
              01 / IMAGEM DE ABERTURA
            </span>
            <div className="rv-portal__frame-copy">
              <span>IMAGEM DE ABERTURA</span>
              <p>A aguardar fotografia, enquadramento e crédito de produção aprovados.</p>
            </div>
            <span className="rv-portal__frame-label rv-portal__frame-label--bottom">
              IMAGEM PROVISÓRIA / DIREITOS POR CONFIRMAR
            </span>
          </div>

          <canvas
            className="rv-portal__canvas"
            ref={canvasRef}
            aria-hidden="true"
          />

          <svg
            className="rv-portal__static-plate rv-portal__static-plate--wide"
            viewBox="0 0 3340 1000"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <mask id="rv-portal-mask-wide" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
                <rect x="0" y="0" width="3340" height="1000" fill="#ffffff" />
                <path
                  d={PORTAL_WORDMARK_PATH}
                  transform="translate(133.6 250.15) scale(0.680247)"
                  fill="#000000"
                  fillRule="nonzero"
                />
              </mask>
            </defs>
            <rect
              x="0"
              y="0"
              width="3340"
              height="1000"
              fill="#000000"
              mask="url(#rv-portal-mask-wide)"
            />
          </svg>

          <svg
            className="rv-portal__static-plate rv-portal__static-plate--tall"
            viewBox="0 0 1000 1250"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <mask id="rv-portal-mask-tall" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
                <rect x="0" y="0" width="1000" height="1250" fill="#ffffff" />
                <path
                  d={PORTAL_WORDMARK_PATH}
                  transform="translate(40 487) scale(0.30866) scale(0.66 1.22)"
                  fill="#000000"
                  fillRule="nonzero"
                />
              </mask>
            </defs>
            <rect
              x="0"
              y="0"
              width="1000"
              height="1250"
              fill="#000000"
              mask="url(#rv-portal-mask-tall)"
            />
          </svg>

          <div className="rv-portal__captions" aria-hidden="true">
            <span className="rv-portal__name">{portfolioContent.identity.name.split(" ")[0]}</span>
            <span className="rv-portal__role">
              {portfolioContent.identity.role}
            </span>
            <span className="rv-portal__location">{portfolioContent.identity.location}</span>
            <span className="rv-portal__scroll">Desliza</span>
          </div>

          <div className="rv-portal__reduced-hero">
            <div className="rv-portal__reduced-lockup">
              <span>{portfolioContent.identity.name}</span>
              <svg
                className="rv-portal__reduced-wordmark rv-portal__reduced-wordmark--wide"
                viewBox="0 0 4516 734"
                aria-hidden="true"
              >
                <path d={PORTAL_WORDMARK_PATH} fill="currentColor" />
              </svg>
              <svg
                className="rv-portal__reduced-wordmark rv-portal__reduced-wordmark--tall"
                viewBox="0 0 2980.56 895.48"
                aria-hidden="true"
              >
                <path
                  d={PORTAL_WORDMARK_PATH}
                  transform="scale(0.66 1.22)"
                  fill="currentColor"
                />
              </svg>
              <span>{portfolioContent.identity.role}</span>
            </div>
          </div>
        </div>
        <span className="rv-portal__end-sentinel" aria-hidden="true" />
      </section>
    </main>
  );
}
