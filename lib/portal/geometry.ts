import type { PortalWordmark } from "./wordmark";

export type PortalViewport = {
  width: number;
  height: number;
};

export type PortalFrame = {
  progress: number;
  scale: number;
  translateX: number;
  translateY: number;
  anchorX: number;
  anchorY: number;
  initialScale: number;
  finalScale: number;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * Pure portal geometry. The aperture centre remains the invariant point
 * throughout the zoom, including reverse scroll and viewport changes.
 */
export function calculatePortalFrame(
  progress: number,
  viewport: PortalViewport,
  wordmark: PortalWordmark,
): PortalFrame {
  const width = Math.max(1, viewport.width);
  const height = Math.max(1, viewport.height);
  const p = clamp(progress, 0, 1);
  const aperture = wordmark.aperture;

  const focalPoint = {
    x: aperture.x + aperture.width / 2,
    y: aperture.y + aperture.height / 2,
  };

  const initialScale = Math.min(
    (0.92 * width) / wordmark.width,
    (0.5 * height) / wordmark.height,
  );

  const finalScale =
    1.06 * Math.max(width / aperture.width, height / aperture.height);

  const t = clamp((p - 0.04) / 0.92, 0, 1);
  const scale = initialScale * Math.pow(finalScale / initialScale, t);

  const initialAnchor = {
    x: width / 2 + (focalPoint.x - wordmark.width / 2) * initialScale,
    y: height / 2 + (focalPoint.y - wordmark.height / 2) * initialScale,
  };

  const interpolation = finalScale === initialScale
    ? 0
    : (scale - initialScale) / (finalScale - initialScale);

  const anchorX =
    initialAnchor.x + (width / 2 - initialAnchor.x) * interpolation;
  const anchorY =
    initialAnchor.y + (height / 2 - initialAnchor.y) * interpolation;

  return {
    progress: p,
    scale,
    translateX: anchorX - scale * focalPoint.x,
    translateY: anchorY - scale * focalPoint.y,
    anchorX,
    anchorY,
    initialScale,
    finalScale,
  };
}
