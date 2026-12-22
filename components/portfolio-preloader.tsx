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

}
