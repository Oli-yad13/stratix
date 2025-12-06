"use client";

import { useRef, useEffect, ReactNode } from "react";
import { RefObject } from "react";

interface FontVariation {
  name: string;
  min: number;
  max: number;
}

interface VariableFontAndCursorProps {
  children: ReactNode;
  className?: string;
  containerRef: RefObject<HTMLElement | null>;
  fontVariationMapping?: {
    x?: FontVariation;
    y?: FontVariation;
  };
}

export default function VariableFontAndCursor({
  children,
  className = "",
  containerRef,
  fontVariationMapping = {
    y: { name: "wght", min: 100, max: 900 },
    x: { name: "slnt", min: 0, max: -10 },
  },
}: VariableFontAndCursorProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;
    if (!containerRef || !containerRef.current) return;

    const textElement = textRef.current;
    const container = containerRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      if (!textElement || !container) return;

      const rect = container.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

      // Map mouse position to font variations
      const xVariation = fontVariationMapping.x
        ? fontVariationMapping.x.min +
        (fontVariationMapping.x.max - fontVariationMapping.x.min) * (1 - x)
        : 0;

      const yVariation = fontVariationMapping.y
        ? fontVariationMapping.y.min +
        (fontVariationMapping.y.max - fontVariationMapping.y.min) * (1 - y)
        : 0;

      // Apply font variations (if font supports it)
      if (fontVariationMapping.x || fontVariationMapping.y) {
        const variations: string[] = [];
        if (fontVariationMapping.x) {
          variations.push(`"${fontVariationMapping.x.name}" ${xVariation}`);
        }
        if (fontVariationMapping.y) {
          variations.push(`"${fontVariationMapping.y.name}" ${yVariation}`);
        }
        textElement.style.fontVariationSettings = variations.join(", ");
      }

      // Fallback: Use transform for visual effect (works with all fonts)
      // Apply subtle scale and skew based on mouse position
      const scaleX = 1 + (x - 0.5) * 0.15;
      const scaleY = 1 + (y - 0.5) * 0.15;
      const skewX = (x - 0.5) * 8;

      textElement.style.transform = `scale(${scaleX}, ${scaleY}) skewX(${skewX}deg)`;
    };

    container.addEventListener("mousemove", handleMouseMove);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
    };
  }, [containerRef, fontVariationMapping]);

  return (
    <div ref={textRef} className={className} style={{ transition: "transform 0.1s ease-out, font-variation-settings 0.1s ease-out" }}>
      {children}
    </div>
  );
}

