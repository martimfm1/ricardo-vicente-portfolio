import { calculatePortalFrame } from "./geometry";
import { getPortalWordmark, type PortalWordmark } from "./wordmark";

export type PortalRenderResult = {
  frame: ReturnType<typeof calculatePortalFrame>;
  wordmark: PortalWordmark;
  devicePixelRatio: number;
};

/**
 * Paints one black plate and removes the vector wordmark with destination-out.
 * The canvas is viewport-sized and its backing store is capped at 2x DPR.
 */
export function drawPortalCanvas(
  canvas: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
  path: Path2D,
  progress: number,
  viewportWidth: number,
  viewportHeight: number,
  requestedDpr: number,
): PortalRenderResult {
  const width = Math.max(1, viewportWidth);
  const height = Math.max(1, viewportHeight);
  const devicePixelRatio = Math.min(2, Math.max(1, requestedDpr || 1));
  const pixelWidth = Math.max(1, Math.round(width * devicePixelRatio));
  const pixelHeight = Math.max(1, Math.round(height * devicePixelRatio));

  if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight;

  const wordmark = getPortalWordmark(width, height);
  const frame = calculatePortalFrame(progress, { width, height }, wordmark);

  context.save();
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, pixelWidth, pixelHeight);
  context.fillStyle = "#000000";
  context.fillRect(0, 0, pixelWidth, pixelHeight);

  context.globalCompositeOperation = "destination-out";
  context.setTransform(
    devicePixelRatio * frame.scale * wordmark.pathScale.x,
    0,
    0,
    devicePixelRatio * frame.scale * wordmark.pathScale.y,
    devicePixelRatio * frame.translateX,
    devicePixelRatio * frame.translateY,
  );
  context.fill(path, "nonzero");
  context.restore();

  return { frame, wordmark, devicePixelRatio };
}
