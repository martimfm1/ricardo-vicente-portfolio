"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type WheelEvent as ReactWheelEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { portfolioMedia, type PortfolioGalleryItem } from "../config/portfolio-media";

type GalleryProps = {
  items: readonly PortfolioGalleryItem[];
};

type Vec2 = { x: number; y: number };
type Camera = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  targetX: number;
  targetY: number;
  targetZ: number;
};

type Texture = {
  image: HTMLImageElement;
  width: number;
  height: number;
  ready: boolean;
};

type ProjectedPoint = { x: number; y: number };

type GalleryCard = {
  id: string;
  index: number;
  x: number;
  y: number;
  z: number;
  width: number;
  height: number;
  yaw: number;
  pitch: number;
  depth: number;
  opacity: number;
  corners: [ProjectedPoint, ProjectedPoint, ProjectedPoint, ProjectedPoint];
  center: ProjectedPoint;
};

type PointerState = {
  id: number;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  lastTime: number;
  moved: boolean;
  dragging: boolean;
  pointerType: string;
};

const GALLERY_CONFIG = portfolioMedia.infiniteGallery;
const CELL_SIZE = GALLERY_CONFIG.cellSize;
const IMAGE_SIZE = GALLERY_CONFIG.imageSize;
const DENSITY = GALLERY_CONFIG.density;
const FOG_NEAR = GALLERY_CONFIG.fogNear;
const FOG_FAR = GALLERY_CONFIG.fogFar;
const CAMERA_DISTANCE = GALLERY_CONFIG.cameraDistance;
const DRAG_SPEED = GALLERY_CONFIG.dragSpeed;
const FRICTION = GALLERY_CONFIG.friction;
const FOCUS_DISTANCE = GALLERY_CONFIG.focusDistance;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function hash(x: number, y: number, z: number, seed: number) {
  let value = Math.imul(x ^ seed, 0x45d9f3b);
  value = Math.imul(value ^ y, 0x45d9f3b);
  value = Math.imul(value ^ z, 0x45d9f3b);
  value = (value ^ (value >>> 16)) >>> 0;
  return value / 4294967295;
}

function drawTriangle(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  source: [Vec2, Vec2, Vec2],
  destination: [ProjectedPoint, ProjectedPoint, ProjectedPoint],
) {
  const [s0, s1, s2] = source;
  const [d0, d1, d2] = destination;
  const denominator = s0.x * (s1.y - s2.y) + s1.x * (s2.y - s0.y) + s2.x * (s0.y - s1.y);
  if (Math.abs(denominator) < 0.0001) return;

  const a = (d0.x * (s1.y - s2.y) + d1.x * (s2.y - s0.y) + d2.x * (s0.y - s1.y)) / denominator;
  const c = (d0.x * (s2.x - s1.x) + d1.x * (s0.x - s2.x) + d2.x * (s1.x - s0.x)) / denominator;
  const e = (d0.x * (s1.x * s2.y - s2.x * s1.y) + d1.x * (s2.x * s0.y - s0.x * s2.y) + d2.x * (s0.x * s1.y - s1.x * s0.y)) / denominator;
  const b = (d0.y * (s1.y - s2.y) + d1.y * (s2.y - s0.y) + d2.y * (s0.y - s1.y)) / denominator;
  const d = (d0.y * (s2.x - s1.x) + d1.y * (s0.x - s2.x) + d2.y * (s1.x - s0.x)) / denominator;
  const f = (d0.y * (s1.x * s2.y - s2.x * s1.y) + d1.y * (s2.x * s0.y - s0.x * s2.y) + d2.y * (s0.x * s1.y - s1.x * s0.y)) / denominator;

  context.save();
  context.beginPath();
  context.moveTo(d0.x, d0.y);
  context.lineTo(d1.x, d1.y);
  context.lineTo(d2.x, d2.y);
  context.closePath();
  context.clip();
  context.transform(a, b, c, d, e, f);
  context.drawImage(image, 0, 0);
  context.restore();
}

function drawImagePlane(context: CanvasRenderingContext2D, image: HTMLImageElement, card: GalleryCard) {
  const [topLeft, topRight, bottomRight, bottomLeft] = card.corners;
  const sourceTopLeft = { x: 0, y: 0 };
  const sourceTopRight = { x: image.width, y: 0 };
  const sourceBottomRight = { x: image.width, y: image.height };
  const sourceBottomLeft = { x: 0, y: image.height };

  drawTriangle(context, image, [sourceTopLeft, sourceTopRight, sourceBottomRight], [topLeft, topRight, bottomRight]);
  drawTriangle(context, image, [sourceTopLeft, sourceBottomRight, sourceBottomLeft], [topLeft, bottomRight, bottomLeft]);

  context.save();
  context.strokeStyle = "rgba(235, 226, 211, 0.24)";
  context.lineWidth = 0.8;
  context.beginPath();
  context.moveTo(topLeft.x, topLeft.y);
  context.lineTo(topRight.x, topRight.y);
  context.lineTo(bottomRight.x, bottomRight.y);
  context.lineTo(bottomLeft.x, bottomLeft.y);
  context.closePath();
  context.stroke();
  context.restore();
}

export default function InfiniteGallery({ items }: GalleryProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneRef = useRef<GalleryCard[]>([]);
  const cameraRef = useRef<Camera>({
    x: 0,
    y: 0,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    targetX: 0,
    targetY: 0,
    targetZ: 0,
  });
  const pointerRef = useRef<PointerState | null>(null);
  const touchPointsRef = useRef<Map<number, Vec2>>(new Map());
  const pinchRef = useRef<{ distance: number; centerX: number; centerY: number } | null>(null);
  const hoverRef = useRef<Vec2>({ x: 0, y: 0 });
  const focusIdRef = useRef<string | null>(null);
  const returnCameraRef = useRef<{ x: number; y: number; z: number } | null>(null);
  const returningRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [loadedCount, setLoadedCount] = useState(0);
  const [canvasAvailable, setCanvasAvailable] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false, desynchronized: true });
    if (!canvas || !context) {
      setCanvasAvailable(false);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.matchMedia("(max-width: 760px)").matches;
    const viewRangeXY = isSmallScreen ? GALLERY_CONFIG.mobileViewRange : GALLERY_CONFIG.viewRange;
    const viewRangeZ = isSmallScreen ? GALLERY_CONFIG.mobileViewRange : GALLERY_CONFIG.viewRange;
    const density = isSmallScreen ? GALLERY_CONFIG.mobileDensity : DENSITY;
    const textures: Texture[] = items.map((item) => {
      const image = new Image();
      let counted = false;
      const texture: Texture = { image, width: 4, height: 3, ready: false };

      const markLoaded = () => {
        if (counted) return;
        counted = true;
        setLoadedCount((current) => current + 1);
      };

      image.decoding = "async";
      image.crossOrigin = "anonymous";
      image.onload = () => {
        texture.ready = true;
        texture.width = image.naturalWidth || 4;
        texture.height = image.naturalHeight || 3;
        markLoaded();
      };
      image.onerror = markLoaded;

      // The gallery is below the fold: don't compete with hero assets during initial load.
      texture.image.dataset.source = item.src;
      return texture;
    });

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let animationFrame = 0;
    let lastFrameTime = 0;
    let disposed = false;
    let isInViewport = false;
    let pageVisible = !document.hidden;
    let texturesStarted = false;
    let vignetteGradient: CanvasGradient | null = null;
    const frameInterval = reducedMotion ? 1000 / 18 : (isSmallScreen ? 1000 / 30 : 1000 / 45);

    const startTextureLoading = () => {
      if (texturesStarted || disposed) return;
      texturesStarted = true;
      textures.forEach((texture) => {
        const source = texture.image.dataset.source;
        if (!source) return;
        texture.image.src = source;
        delete texture.image.dataset.source;
      });
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const nextWidth = Math.max(1, bounds.width);
      const nextHeight = Math.max(1, bounds.height);
      if (nextWidth === width && nextHeight === height && canvas.width > 0) return;

      width = nextWidth;
      height = nextHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, isSmallScreen ? GALLERY_CONFIG.mobileDpr : GALLERY_CONFIG.desktopDpr);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      vignetteGradient = context.createRadialGradient(
        width * 0.5,
        height * 0.48,
        height * 0.08,
        width * 0.5,
        height * 0.48,
        Math.max(width, height) * 0.72,
      );
      vignetteGradient.addColorStop(0, "rgba(18,18,16,0)");
      vignetteGradient.addColorStop(1, "rgba(3,4,4,0.78)");
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const project = (
      worldX: number,
      worldY: number,
      worldZ: number,
      localX: number,
      localY: number,
      yaw: number,
      pitch: number,
      focal: number,
    ): ProjectedPoint | null => {
      const camera = cameraRef.current;
      const rotatedX = Math.cos(yaw) * localX;
      const depthOffset = Math.sin(yaw) * localX + Math.sin(pitch) * localY;
      const rotatedY = Math.cos(pitch) * localY;
      const depth = worldZ + depthOffset - camera.z + CAMERA_DISTANCE;
      if (depth < 28) return null;
      const scale = focal / depth;

      return {
        x: width / 2 + (worldX + rotatedX - camera.x) * scale,
        y: height / 2 + (worldY + rotatedY - camera.y) * scale,
      };
    };

    const buildCards = (focal: number) => {
      const camera = cameraRef.current;
      const cellX = Math.floor(camera.x / CELL_SIZE);
      const cellY = Math.floor(camera.y / CELL_SIZE);
      const cellZ = Math.floor(camera.z / CELL_SIZE);
      const cards: GalleryCard[] = [];

      for (let zCell = cellZ - viewRangeZ; zCell <= cellZ + viewRangeZ; zCell += 1) {
        for (let yCell = cellY - viewRangeXY; yCell <= cellY + viewRangeXY; yCell += 1) {
          for (let xCell = cellX - viewRangeXY; xCell <= cellX + viewRangeXY; xCell += 1) {
            for (let slot = 0; slot < density; slot += 1) {
              const seed = slot + 17;
              const rx = hash(xCell, yCell, zCell, seed);
              const ry = hash(yCell, zCell, xCell, seed + 13);
              const rz = hash(zCell, xCell, yCell, seed + 29);
              const sizeRandom = hash(xCell + slot, yCell - slot, zCell, seed + 47);
              const itemRandom = hash(xCell, yCell + slot, zCell - slot, seed + 71);
              const imageIndex = Math.min(items.length - 1, Math.floor(itemRandom * Math.max(items.length, 1)));
              const item = items[imageIndex];
              const texture = textures[imageIndex];
              if (!item || !texture?.ready) continue;

              const worldX = (xCell + 0.12 + rx * 0.76) * CELL_SIZE;
              const worldY = (yCell + 0.12 + ry * 0.76) * CELL_SIZE;
              const worldZ = (zCell + 0.12 + rz * 0.76) * CELL_SIZE;
              const depth = worldZ - camera.z + CAMERA_DISTANCE;
              if (depth < 30 || depth > FOG_FAR + 70) continue;

              const aspect = clamp(texture.width / Math.max(texture.height, 1), 0.58, 1.78);
              const size = IMAGE_SIZE * (0.72 + sizeRandom * 0.64);
              const imageHeight = size;
              const imageWidth = size * aspect;
              const yaw = (hash(xCell, slot, zCell, seed + 103) - 0.5) * 0.2;
              const pitch = (hash(yCell, slot, zCell, seed + 131) - 0.5) * 0.14;
              const halfWidth = imageWidth / 2;
              const halfHeight = imageHeight / 2;

              const p0 = project(worldX, worldY, worldZ, -halfWidth, -halfHeight, yaw, pitch, focal);
              const p1 = project(worldX, worldY, worldZ, halfWidth, -halfHeight, yaw, pitch, focal);
              const p2 = project(worldX, worldY, worldZ, halfWidth, halfHeight, yaw, pitch, focal);
              const p3 = project(worldX, worldY, worldZ, -halfWidth, halfHeight, yaw, pitch, focal);
              if (!p0 || !p1 || !p2 || !p3) continue;

              const center = project(worldX, worldY, worldZ, 0, 0, yaw, pitch, focal);
              if (!center) continue;
              const margin = Math.max(width, height) * 0.45;
              if (
                center.x < -margin || center.x > width + margin ||
                center.y < -margin || center.y > height + margin
              ) continue;

              const fog = 1 - clamp((depth - FOG_NEAR) / (FOG_FAR - FOG_NEAR), 0, 1);
              const isFocused = focusIdRef.current === xCell + ":" + yCell + ":" + zCell + ":" + slot;
              const opacity = fog * (focusIdRef.current && !isFocused ? 0.16 : 1);

              cards.push({
                id: xCell + ":" + yCell + ":" + zCell + ":" + slot,
                index: imageIndex,
                x: worldX,
                y: worldY,
                z: worldZ,
                width: imageWidth,
                height: imageHeight,
                yaw,
                pitch,
                depth,
                opacity,
                corners: [p0, p1, p2, p3],
                center,
              });
            }
          }
        }
      }

      cards.sort((left, right) => right.depth - left.depth);
      sceneRef.current = cards;
      return cards;
    };

    const render = (time: number) => {
      animationFrame = 0;
      if (disposed || !isInViewport || !pageVisible || !width || !height) return;
      if (lastFrameTime && time - lastFrameTime < frameInterval) {
        animationFrame = window.requestAnimationFrame(render);
        return;
      }
      const elapsed = lastFrameTime ? Math.min((time - lastFrameTime) / 16.67, 2.5) : 1;
      lastFrameTime = time;

      const camera = cameraRef.current;
      const pointer = hoverRef.current;
      if (!reducedMotion && !pointerRef.current?.dragging && !focusIdRef.current) {
        camera.targetX = pointer.x * GALLERY_CONFIG.driftAmount;
        camera.targetY = pointer.y * GALLERY_CONFIG.driftAmount * 0.7;
      }

      if (focusIdRef.current || returningRef.current) {
        const easing = reducedMotion ? 1 : 0.075 * elapsed;
        camera.x += (camera.targetX - camera.x) * easing;
        camera.y += (camera.targetY - camera.y) * easing;
        camera.z += (camera.targetZ - camera.z) * easing;
        if (
          returningRef.current &&
          Math.abs(camera.targetX - camera.x) < 0.35 &&
          Math.abs(camera.targetY - camera.y) < 0.35 &&
          Math.abs(camera.targetZ - camera.z) < 0.35
        ) {
          camera.x = camera.targetX;
          camera.y = camera.targetY;
          camera.z = camera.targetZ;
          returningRef.current = false;
        }
      } else {
        const drift = reducedMotion || pointerRef.current?.dragging ? 0 : 0.006 * elapsed;
        camera.x += camera.vx * elapsed + (camera.targetX - camera.x) * drift;
        camera.y += camera.vy * elapsed + (camera.targetY - camera.y) * drift;
        camera.z += camera.vz * elapsed;
        camera.vx *= Math.pow(FRICTION, elapsed);
        camera.vy *= Math.pow(FRICTION, elapsed);
        camera.vz *= Math.pow(FRICTION, elapsed);
      }

      const focal = Math.max(width, height) * 0.9;
      const cards = buildCards(focal);

      context.fillStyle = "#090a09";
      context.fillRect(0, 0, width, height);

      if (vignetteGradient) {
        context.fillStyle = vignetteGradient;
        context.fillRect(0, 0, width, height);
      }

      for (const card of cards) {
        const texture = textures[card.index];
        if (!texture?.ready) continue;
        context.save();
        context.globalAlpha = card.opacity;
        const isFocused = focusIdRef.current === card.id;
        context.shadowColor = isFocused ? "rgba(198,167,122,.32)" : "transparent";
        context.shadowBlur = isFocused ? (isSmallScreen ? 8 : 14) : 0;
        context.shadowOffsetY = isFocused ? 4 : 0;
        drawImagePlane(context, texture.image, card);
        context.restore();
      }

      animationFrame = window.requestAnimationFrame(render);
    };

    const startRendering = () => {
      if (disposed || !isInViewport || !pageVisible || animationFrame) return;
      lastFrameTime = 0;
      animationFrame = window.requestAnimationFrame(render);
    };

    const stopRendering = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      lastFrameTime = 0;
    };

    const intersectionObserver = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(
          ([entry]) => {
            isInViewport = entry.isIntersecting;
            if (isInViewport) {
              startTextureLoading();
              startRendering();
            } else {
              stopRendering();
            }
          },
          { rootMargin: "180px 0px", threshold: 0 },
        )
      : null;

    if (intersectionObserver) {
      intersectionObserver.observe(canvas);
    } else {
      isInViewport = true;
      startTextureLoading();
      startRendering();
    }

    const handleVisibilityChange = () => {
      pageVisible = !document.hidden;
      if (pageVisible) startRendering();
      else stopRendering();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      disposed = true;
      stopRendering();
      intersectionObserver?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      textures.forEach((texture) => {
        texture.image.onload = null;
        texture.image.onerror = null;
      });
    };
  }, [items]);

  const returnFromFocus = () => {
    const camera = cameraRef.current;
    focusIdRef.current = null;
    setActiveIndex(null);
    const origin = returnCameraRef.current;
    if (origin) {
      returningRef.current = true;
      camera.targetX = origin.x;
      camera.targetY = origin.y;
      camera.targetZ = origin.z;
    } else {
      returningRef.current = false;
      camera.targetX = camera.x;
      camera.targetY = camera.y;
      camera.targetZ = camera.z;
    }
    camera.vx = 0;
    camera.vy = 0;
    camera.vz = 0;
    returnCameraRef.current = null;
  };

  const focusCard = (card: GalleryCard) => {
    const camera = cameraRef.current;
    if (focusIdRef.current === card.id) {
      returnFromFocus();
      return;
    }

    if (!focusIdRef.current) {
      returnCameraRef.current = { x: camera.x, y: camera.y, z: camera.z };
    }
    returningRef.current = false;
    focusIdRef.current = card.id;
    setActiveIndex(card.index);
    camera.targetX = card.x;
    camera.targetY = card.y;
    camera.targetZ = card.z - FOCUS_DISTANCE;
    camera.vx = 0;
    camera.vy = 0;
    camera.vz = 0;
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const isMouse = event.pointerType === "mouse";

    if (!isMouse) {
      touchPointsRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (touchPointsRef.current.size >= 2) {
        const points = Array.from(touchPointsRef.current.values());
        const first = points[0];
        const second = points[1];
        pinchRef.current = {
          distance: Math.hypot(second.x - first.x, second.y - first.y),
          centerX: (first.x + second.x) / 2,
          centerY: (first.y + second.y) / 2,
        };
        pointerRef.current = null;
        touchPointsRef.current.forEach((_, pointerId) => {
          if (event.currentTarget.hasPointerCapture(pointerId)) return;
          try {
            event.currentTarget.setPointerCapture(pointerId);
          } catch {
            // The pointer may already have been cancelled by the browser.
          }
        });
        return;
      }
    }

    pointerRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      lastTime: performance.now(),
      moved: false,
      dragging: isMouse,
      pointerType: event.pointerType,
    };
    if (isMouse) event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    hoverRef.current = {
      x: (event.clientX - bounds.left) / Math.max(bounds.width, 1) * 2 - 1,
      y: (event.clientY - bounds.top) / Math.max(bounds.height, 1) * 2 - 1,
    };

    if (event.pointerType !== "mouse" && touchPointsRef.current.size >= 2) {
      touchPointsRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      const points = Array.from(touchPointsRef.current.values());
      const first = points[0];
      const second = points[1];
      const distance = Math.hypot(second.x - first.x, second.y - first.y);
      const centerX = (first.x + second.x) / 2;
      const centerY = (first.y + second.y) / 2;
      const previous = pinchRef.current;

      if (previous) {
        const camera = cameraRef.current;
        const worldScale = clamp(CELL_SIZE / Math.max(140, bounds.width * 0.42), 0.45, 1.25);
        camera.vz += (distance - previous.distance) * 0.04;
        camera.x -= (centerX - previous.centerX) * DRAG_SPEED * worldScale * 0.55;
        camera.y -= (centerY - previous.centerY) * DRAG_SPEED * worldScale * 0.55;
        camera.targetX = camera.x;
        camera.targetY = camera.y;
        focusIdRef.current = null;
        returnCameraRef.current = null;
        returningRef.current = false;
        setActiveIndex(null);
      }

      pinchRef.current = { distance, centerX, centerY };
      return;
    }

    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;

    const totalX = event.clientX - pointer.startX;
    const totalY = event.clientY - pointer.startY;
    if (!pointer.dragging && Math.abs(totalY) > 7 && Math.abs(totalY) >= Math.abs(totalX)) {
      pointer.moved = true;
      return;
    }
    if (!pointer.dragging && Math.abs(totalX) > 7 && Math.abs(totalX) > Math.abs(totalY) * 1.15) {
      pointer.dragging = true;
      pointer.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (!pointer.dragging) return;

    if (focusIdRef.current || returningRef.current) {
      focusIdRef.current = null;
      returnCameraRef.current = null;
      returningRef.current = false;
      setActiveIndex(null);
    }

    const deltaX = event.clientX - pointer.lastX;
    const deltaY = event.clientY - pointer.lastY;
    const elapsed = Math.max(1, performance.now() - pointer.lastTime);
    pointer.moved = pointer.moved || Math.abs(totalX) > 4 || Math.abs(totalY) > 4;

    const camera = cameraRef.current;
    const worldScale = clamp(CELL_SIZE / Math.max(140, bounds.width * 0.42), 0.45, 1.25);
    camera.vx = -deltaX * DRAG_SPEED * worldScale * (16.67 / elapsed);
    camera.vy = -deltaY * DRAG_SPEED * worldScale * (16.67 / elapsed);
    camera.vz = 0;
    camera.x += -deltaX * DRAG_SPEED * worldScale;
    camera.y += -deltaY * DRAG_SPEED * worldScale;
    camera.targetX = camera.x;
    camera.targetY = camera.y;

    pointer.lastX = event.clientX;
    pointer.lastY = event.clientY;
    pointer.lastTime = performance.now();
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const wasPinching = pinchRef.current !== null;
    if (event.pointerType !== "mouse") {
      touchPointsRef.current.delete(event.pointerId);
      if (wasPinching) {
        pinchRef.current = null;
        pointerRef.current = null;
        return;
      }
    }

    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;

    if (!pointer.moved) {
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const nearest = sceneRef.current
        .map((card) => ({
          card,
          distance: Math.hypot(card.center.x - x, card.center.y - y),
        }))
        .filter((entry) => entry.distance < Math.max(70, Math.min(bounds.width, bounds.height) * 0.13))
        .sort((left, right) => left.distance - right.distance)[0];
      if (nearest) focusCard(nearest.card);
      else if (focusIdRef.current) returnFromFocus();
    }

    if (pointer.dragging && pointer.pointerType !== "mouse") {
      cameraRef.current.vx *= 0.86;
      cameraRef.current.vy *= 0.86;
    }
    pointerRef.current = null;
  };

  const handlePointerCancel = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    touchPointsRef.current.delete(event.pointerId);
    pinchRef.current = null;
    pointerRef.current = null;
  };

  const handleWheel = (event: ReactWheelEvent<HTMLCanvasElement>) => {
    if (!event.shiftKey && !event.ctrlKey) return;
    event.preventDefault();
    cameraRef.current.vz += event.deltaY * 0.035;
    focusIdRef.current = null;
    returnCameraRef.current = null;
    returningRef.current = false;
    setActiveIndex(null);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLCanvasElement>) => {
    const camera = cameraRef.current;
    const step = CELL_SIZE * 0.55;

    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        camera.vx -= step * 0.12;
        break;
      case "ArrowRight":
        event.preventDefault();
        camera.vx += step * 0.12;
        break;
      case "ArrowUp":
        event.preventDefault();
        camera.vy -= step * 0.12;
        break;
      case "ArrowDown":
        event.preventDefault();
        camera.vy += step * 0.12;
        break;
      case "w":
      case "W":
      case "+":
      case "=":
        event.preventDefault();
        camera.vz += step * 0.12;
        break;
      case "s":
      case "S":
      case "-":
        event.preventDefault();
        camera.vz -= step * 0.12;
        break;
      case "Enter": {
        event.preventDefault();
        const canvas = canvasRef.current;
        if (!canvas) return;
        const bounds = canvas.getBoundingClientRect();
        const center = { x: bounds.width / 2, y: bounds.height / 2 };
        const nearest = sceneRef.current
          .map((card) => ({ card, distance: Math.hypot(card.center.x - center.x, card.center.y - center.y) }))
          .sort((left, right) => left.distance - right.distance)[0];
        if (nearest) focusCard(nearest.card);
        break;
      }
      case "Escape":
        if (focusIdRef.current) {
          event.preventDefault();
          returnFromFocus();
        }
        break;
      default:
        break;
    }
  };

  const activeItem = activeIndex === null ? null : items[activeIndex];
  const loadedPercent = items.length ? Math.round((loadedCount / items.length) * 100) : 100;

  return (
    <div className="infinite-gallery-shell">
      <div className="infinite-gallery-stage">
        {canvasAvailable ? (
          <canvas
            ref={canvasRef}
            className="infinite-gallery-canvas"
            role="application"
            aria-label="Galeria fotográfica tridimensional. Arrasta para explorar; usa as setas para navegar, W e S para avançar ou recuar, Enter para focar uma fotografia e Escape para regressar."
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onPointerLeave={() => {
              hoverRef.current = { x: 0, y: 0 };
              if (pointerRef.current?.pointerType === "mouse") pointerRef.current = null;
            }}
            onWheel={handleWheel}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <div className="infinite-gallery-fallback">
            {items.map((item, index) => (
              <figure key={item.src}>
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>{String(index + 1).padStart(2, "0")} · {item.title}</figcaption>
              </figure>
            ))}
          </div>
        )}

        {canvasAvailable && loadedPercent < 100 ? (
          <span className="infinite-gallery-loading" aria-live="polite">A PREPARAR IMAGENS · {loadedPercent}%</span>
        ) : null}

        <div className="infinite-gallery-topline" aria-hidden="true">
          <span>CAMPO FOTOGRÁFICO</span>
          <span>{String(items.length).padStart(2, "0")} IMAGENS</span>
        </div>

        <div className="infinite-gallery-bottomline">
          <div className="infinite-gallery-current" aria-live="polite">
            <span>{activeItem ? activeItem.category : "EXPLORA O ESPAÇO"}</span>
            <strong>{activeItem ? activeItem.title : "Imagem em todas as direcções."}</strong>
          </div>
          <span className="infinite-gallery-controls">ARRASTA · CLIQUE PARA FOCAR · SHIFT + SCROLL PARA AVANÇAR</span>
          <div className="infinite-gallery-count">
            {activeIndex === null ? "∞" : String(activeIndex + 1).padStart(2, "0")}
            <span>/ {String(items.length).padStart(2, "0")}</span>
          </div>
        </div>

        {activeIndex !== null ? (
          <button
            className="infinite-gallery-reset"
            type="button"
            onClick={() => {
              returnFromFocus();
            }}
          >
            <span>×</span> REGRESSAR AO ESPAÇO
          </button>
        ) : null}
      </div>
      <p className="infinite-gallery-accessibility">
        Usa as setas do teclado para explorar, Enter para focar uma imagem e Escape para voltar.
      </p>
    </div>
  );
}
