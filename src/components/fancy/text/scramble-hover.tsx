"use client";

import { useState, useEffect } from "react";
import React from "react";

interface ScrambleHoverProps {
  text: string;
  scrambleSpeed?: number;
  sequential?: boolean;
  revealDirection?: "start" | "end" | "center";
  useOriginalCharsOnly?: boolean;
  className?: string;
  scrambleOnLoad?: boolean;
  style?: React.CSSProperties;
  characters?: string;
}

export default function ScrambleHover({
  text,
  scrambleSpeed = 40,
  sequential = false,
  revealDirection = "start",
  useOriginalCharsOnly = false,
  className = "",
  scrambleOnLoad = false,
  style,
  characters = "abcdefghijklmnopqrstuvwxyz!@#$%^&*()_+-=[]{}|;':\,./<>?",
}: ScrambleHoverProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);

  const scramble = () => {
    if (isScrambling) return;
    setIsScrambling(true);

    let iteration = 0;
    const maxIterations = sequential ? text.length : 10;

    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";

            if (sequential) {
              let shouldReveal = false;
              if (revealDirection === "start") {
                shouldReveal = index < iteration;
              } else if (revealDirection === "end") {
                shouldReveal = index >= text.length - iteration;
              } else if (revealDirection === "center") {
                const center = Math.floor(text.length / 2);
                const offset = Math.floor(iteration / 2);
                shouldReveal = index >= center - offset && index <= center + offset;
              }

              if (shouldReveal) {
                return text[index];
              }
            } else {
              // All letters scramble at once
              if (iteration >= maxIterations) {
                return text[index];
              }
            }

            // Scramble
            if (useOriginalCharsOnly) {
              return text[Math.floor(Math.random() * text.length)];
            }
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join("")
      );

      iteration++;

      if (iteration > maxIterations) {
        clearInterval(interval);
        setDisplayText(text);
        setIsScrambling(false);
      }
    }, scrambleSpeed);
  };

  useEffect(() => {
    if (scrambleOnLoad) {
      scramble();
    }
  }, []);

  return (
    <span className={className} onMouseEnter={scramble} style={style}>
      {displayText}
    </span>
  );
}
