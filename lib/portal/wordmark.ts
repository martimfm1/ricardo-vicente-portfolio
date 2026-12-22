/**
 * Temporary vector master for the portal prototype.
 *
 * The path is deliberately independent of runtime font loading. Its final
 * production outline should be regenerated from Archivo 900 at wdth 125;
 * the tall cut uses the same outline compressed to the brief's wdth 75.
 */
export type PortalWordmark = {
  id: "wide" | "tall";
  width: number;
  height: number;
  aperture: { x: number; y: number; width: number; height: number };
  pathScale: { x: number; y: number };
  widthAxis: 125 | 75;
};

export const PORTAL_WORDMARK_PATH =
  "M694 10 460 724H233L0 10H217L314 372Q319 392 326 424Q333 456 339.5 488Q346 520 347 540Q349 520 354.5 488.5Q360 457 366.5 425.5Q373 394 379 374L478 0Z " +
  "M1135 724H763V614L852 580V153L763 120V10H1135V120L1046 153V580L1135 614Z " +
  "M1599 158Q1531 148 1492 214Q1453 270 1453 370Q1453 471 1492 523.5Q1531 576 1610 576Q1657 576 1701.5 563Q1746 550 1791 531V694Q1744 715 1694.5 724.5Q1645 734 1589 734Q1473 734 1399 688Q1325 642 1290 559.5Q1255 477 1255 369Q1255 261 1295 178Q1335 95 1412.5 47.5Q1490 0 1601 0Q1653 0 1710 12Q1767 24 1822 50L1763 202Q1724 183 1684 170.5Q1644 158 1599 158Z " +
  "M2389 724H1965V10H2389V165H2158V277H2372V432H2158V567H2389Z " +
  "M3229 724H2976L2715 221H2711Q2713 244 2715 276.5Q2717 309 2718.5 342Q2720 375 2720 402V724H2549V10H2801L3061 506H3064Q3063 483 3061 452Q3059 421 3058 389Q3057 357 3057 333V10H3229Z " +
  "M3733 724H3540V168H3366V10H3907V168H3733Z " +
  "M4468 724H4044V10H4468V165H4237V277H4451V432H4237V567H4468Z";

export const WIDE_WORDMARK: PortalWordmark = {
  id: "wide",
  width: 4516,
  height: 734,
  aperture: { x: 1971, y: 16, width: 181, height: 702 },
  pathScale: { x: 1, y: 1 },
  widthAxis: 125,
};

export const TALL_WORDMARK: PortalWordmark = {
  id: "tall",
  width: 2980.56,
  height: 895.48,
  aperture: { x: 1300.86, y: 19.52, width: 119.46, height: 856.44 },
  pathScale: { x: 0.66, y: 1.22 },
  widthAxis: 75,
};

export function getPortalWordmark(viewportWidth: number, viewportHeight: number) {
  return viewportWidth / Math.max(1, viewportHeight) <= 0.8
    ? TALL_WORDMARK
    : WIDE_WORDMARK;
}
