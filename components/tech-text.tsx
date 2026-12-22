"use client";

import type { PointerEvent } from "react";

type TechTextProps = {
  text: string;
  className?: string;
};

export default function TechText({ text, className = "" }: TechTextProps) {
  const handlePointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / Math.max(bounds.width, 1)) * 100;
    const y = ((event.clientY - bounds.top) / Math.max(bounds.height, 1)) * 100;
    event.currentTarget.style.setProperty("--tech-x", x + "%");
    event.currentTarget.style.setProperty("--tech-y", y + "%");
  };

  const handlePointerLeave = (event: PointerEvent<HTMLSpanElement>) => {
    event.currentTarget.style.setProperty("--tech-x", "-1000px");
    event.currentTarget.style.setProperty("--tech-y", "-1000px");
  };

  return (
    <span
      className={"tech-text " + className}
      aria-label={text}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span className="tech-text-solid" aria-hidden="true">{text}</span>
      <svg className="tech-text-vector" viewBox="0 0 1000 180" preserveAspectRatio="none" aria-hidden="true">
        <text
          x="500"
          y="137"
          textAnchor="middle"
          textLength="970"
          lengthAdjust="spacingAndGlyphs"
        >
          {text}
        </text>
      </svg>
    </span>
  );
}
