import test from "node:test";
import assert from "node:assert/strict";
import { calculatePortalFrame } from "../lib/portal/geometry";
import { getPortalWordmark } from "../lib/portal/wordmark";

const viewports = [
  { width: 320, height: 640 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
  { width: 844, height: 390 },
  { width: 932, height: 430 },
];

test("the wordmark fits its initial viewport on every target size", () => {
  for (const viewport of viewports) {
    const wordmark = getPortalWordmark(viewport.width, viewport.height);
    const frame = calculatePortalFrame(0, viewport, wordmark);
    const wordWidth = wordmark.width * frame.scale;
    const wordHeight = wordmark.height * frame.scale;

    assert.ok(wordWidth <= viewport.width * 0.92 + 0.01);
    assert.ok(wordHeight <= viewport.height * 0.5 + 0.01);
    assert.ok(frame.translateX >= -0.01);
    assert.ok(frame.translateY >= -0.01);
    assert.ok(frame.translateX + wordWidth <= viewport.width + 0.01);
    assert.ok(frame.translateY + wordHeight <= viewport.height + 0.01);
  }
});

test("the middle-E aperture covers all four viewport edges at the end", () => {
  for (const viewport of viewports) {
    const wordmark = getPortalWordmark(viewport.width, viewport.height);
    const frame = calculatePortalFrame(1, viewport, wordmark);
    const aperture = wordmark.aperture;
    const left = frame.translateX + frame.scale * aperture.x;
    const top = frame.translateY + frame.scale * aperture.y;
    const right = left + frame.scale * aperture.width;
    const bottom = top + frame.scale * aperture.height;

    assert.ok(left <= 0.01, "left edge covered at " + viewport.width + "x" + viewport.height);
    assert.ok(top <= 0.01, "top edge covered at " + viewport.width + "x" + viewport.height);
    assert.ok(right >= viewport.width - 0.01, "right edge covered at " + viewport.width + "x" + viewport.height);
    assert.ok(bottom >= viewport.height - 0.01, "bottom edge covered at " + viewport.width + "x" + viewport.height);
  }
});

test("the hold and expansion thresholds match the brief", () => {
  const viewport = { width: 1440, height: 900 };
  const wordmark = getPortalWordmark(viewport.width, viewport.height);
  const start = calculatePortalFrame(0, viewport, wordmark);
  const hold = calculatePortalFrame(0.04, viewport, wordmark);
  const full = calculatePortalFrame(0.96, viewport, wordmark);
  const end = calculatePortalFrame(1, viewport, wordmark);

  assert.ok(Math.abs(start.scale - hold.scale) < 1e-9);
  assert.ok(Math.abs(full.scale - end.scale) < 1e-9);
  assert.ok(full.scale > hold.scale);
});

test("the same scroll progress renders identical geometry in either direction", () => {
  const viewport = { width: 390, height: 844 };
  const wordmark = getPortalWordmark(viewport.width, viewport.height);
  const progressValues = [0, 0.04, 0.18, 0.25, 0.5, 0.75, 0.96, 1];
  const forward = progressValues.map((progress) =>
    calculatePortalFrame(progress, viewport, wordmark),
  );
  const reverse = [...progressValues]
    .reverse()
    .map((progress) => calculatePortalFrame(progress, viewport, wordmark))
    .reverse();

  assert.deepEqual(reverse, forward);
});

test("the aperture centre follows the prescribed anchor interpolation", () => {
  const viewport = { width: 1440, height: 900 };
  const wordmark = getPortalWordmark(viewport.width, viewport.height);
  const frame = calculatePortalFrame(0.63, viewport, wordmark);
  const aperture = wordmark.aperture;
  const apertureCenter = {
    x: aperture.x + aperture.width / 2,
    y: aperture.y + aperture.height / 2,
  };

  assert.ok(Math.abs(frame.translateX + frame.scale * apertureCenter.x - frame.anchorX) < 0.000001);
  assert.ok(Math.abs(frame.translateY + frame.scale * apertureCenter.y - frame.anchorY) < 0.000001);
});
