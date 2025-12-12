"use client";

import React, { useRef, useEffect, useState, memo } from "react";
import Link from "next/link";
import gsap from "gsap";

// Isolated scramble component - completely self-contained unit
const ScrambleText = memo(function ScrambleText({ text }: { text: string }) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const isAnimatingRef = useRef(false);
  const widthRef = useRef<number | null>(null);
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  // Capture width on first render
  useEffect(() => {
    if (containerRef.current && widthRef.current === null) {
      widthRef.current = containerRef.current.offsetWidth;
      containerRef.current.style.width = `${widthRef.current}px`;
    }
  }, []);

  const handleMouseEnter = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAnimatingRef.current || !textRef.current) return;
    isAnimatingRef.current = true;

    let iteration = 0;
    const maxIterations = 8;
    const span = textRef.current;
    const originalText = text;

    const interval = setInterval(() => {
      const scrambled = originalText
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (iteration >= maxIterations) return originalText[index];
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join("");

      span.textContent = scrambled;
      iteration++;

      if (iteration > maxIterations) {
        clearInterval(interval);
        span.textContent = originalText;
        isAnimatingRef.current = false;
      }
    }, 35);
  };

  return (
    <span
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      className="text-white hover:text-[#E8FF85] transition-colors duration-300 cursor-pointer"
      style={{
        display: 'inline-block',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        contain: 'layout style',
      }}
    >
      <span ref={textRef}>{text}</span>
    </span>
  );
});

// Isolated NavLink component - each is its own fixed unit
const NavLink = memo(function NavLink({
  href,
  label,
  isExternal = false
}: {
  href: string;
  label: string;
  isExternal?: boolean;
}) {
  const containerStyles: React.CSSProperties = {
    position: 'relative',
    display: 'block',
    height: 'auto',
    overflow: 'visible',
    contain: 'layout style',
  };

  const linkStyles: React.CSSProperties = {
    fontFamily: '"American Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif',
    fontSize: 'clamp(12px, 1.8vw, 28px)',
    fontWeight: 400,
    lineHeight: '1.5',
    display: 'block',
    width: 'fit-content',
  };

  if (isExternal || href.startsWith('mailto:') || href === '#') {
    return (
      <div style={containerStyles}>
        <a
          href={href}
          style={linkStyles}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <ScrambleText text={label} />
        </a>
      </div>
    );
  }

  return (
    <div style={containerStyles}>
      <Link href={href} style={linkStyles}>
        <ScrambleText text={label} />
      </Link>
    </div>
  );
});

// Isolated SocialLink component - each is its own fixed unit
const SocialLink = memo(function SocialLink({
  href,
  label
}: {
  href: string;
  label: string;
}) {
  return (
    <div style={{
      position: 'relative',
      display: 'block',
      height: 'auto',
      overflow: 'visible',
      contain: 'layout style',
    }}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontFamily: '"American Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif',
          fontSize: 'clamp(12px, 1.8vw, 28px)',
          fontWeight: 400,
          lineHeight: '1.5',
          display: 'block',
          width: 'fit-content',
        }}
      >
        <ScrambleText text={label} />
      </a>
    </div>
  );
});

export default function StickyFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!footerRef.current || !dotsRef.current) return;

    const lines = dotsRef.current.querySelectorAll('.animated-line');
    const footer = footerRef.current;
    const container = dotsRef.current;

    // Mouse move - create elevation at ONE point where mouse is
    const handleMouseMove = (e: MouseEvent) => {
      const containerRect = container.getBoundingClientRect();
      const mouseX = e.clientX - containerRect.left;

      lines.forEach((line, index) => {
        const lineElement = line as HTMLElement;
        const lineRect = lineElement.getBoundingClientRect();
        const lineX = lineRect.left + lineRect.width / 2 - containerRect.left;

        // Calculate distance from mouse
        const distance = Math.abs(mouseX - lineX);

        // Sharp peak at mouse position - exponential falloff
        const maxDistance = 150; // Influence radius
        // Reduce maxHeight on smaller screens to prevent touching text
        const isSmallScreen = window.innerWidth < 1024;
        const maxHeight = isSmallScreen ? -25 : -40; // Maximum rise height

        if (distance < maxDistance) {
          // Gaussian/bell curve for sharp peak at center
          const normalizedDistance = distance / maxDistance;
          const influence = Math.exp(-normalizedDistance * normalizedDistance * 8);
          const height = maxHeight * influence;

          gsap.to(lineElement, {
            y: height,
            scaleY: 1 + influence * 1,
            duration: 0.15,
            ease: 'power1.out',
            overwrite: true
          });
        } else {
          gsap.to(lineElement, {
            y: 0,
            scaleY: 1,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: true
          });
        }
      });
    };

    const handleMouseLeave = () => {
      // Reset all lines
      lines.forEach((line) => {
        gsap.to(line, {
          y: 0,
          scaleY: 1,
          duration: 0.4,
          ease: 'power2.out'
        });
      });
    };

    footer.addEventListener('mousemove', handleMouseMove);
    footer.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      footer.removeEventListener('mousemove', handleMouseMove);
      footer.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <footer ref={footerRef} className="relative w-full min-h-screen bg-[#0E1623] border-t border-white/10 overflow-x-clip flex flex-col">
      {/* Animated Lines - Full Width, Sine Wave Effect */}
      <div ref={dotsRef} className="absolute left-0 w-full h-16 flex items-end justify-between px-4 pointer-events-none z-10" style={{ top: 'clamp(5rem, 10vw, 2rem)' }}>
        {Array.from({ length: 80 }).map((_, i) => (
          <div
            key={i}
            className="animated-line w-[1px] h-2 bg-white origin-bottom"
            style={{ opacity: 0.6 }}
          />
        ))}
      </div>
      {/* Main Footer Content - Full screen with generous padding */}
      <div
        className="flex-1 flex flex-col justify-center py-16 md:py-24 lg:py-32"
        style={{
          paddingLeft: 'clamp(24px, 5vw, 80px)',
          paddingRight: 'clamp(32px, 6vw, 120px)',
          paddingTop: 'clamp(6rem, 12vw, 10rem)',
          marginTop: 'clamp(2rem, 4vw, 4rem)',
        }}
      >
        {/* Content Grid - Horizontal layout matching ArchetypeAI exactly */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-16 md:gap-20 lg:gap-24 xl:gap-32">

          {/* Tagline - Left */}
          <div className="lg:flex-[0_0_auto] lg:max-w-[50%] xl:max-w-[55%] 2xl:max-w-[1000px] text-left" style={{ marginTop: 'clamp(1rem, 2vw, 3rem)' }}>
            <h3
              className="text-white"
              style={{
                fontFamily: '"PPNeueMontreal", Arial, sans-serif',
                fontWeight: 400,
                fontSize: 'clamp(32px, 5.5vw, 120px)',
                lineHeight: '1.1',
                letterSpacing: '-1px',
                color: 'rgb(255, 255, 255)',
              }}
            >
              The Creative-Ops<br />Engine
            </h3>
          </div>

          {/* Right Side - Navigation and Social Links */}
          <div className="flex flex-row gap-6 md:gap-10 lg:gap-16 xl:gap-20 flex-shrink-0">
            {/* Navigation Links Column */}
            <div className="flex flex-col gap-2 md:gap-3">
              <NavLink href="/" label="Home" />
              <NavLink href="/what-we-do" label="Works" />
              <NavLink href="/services" label="Services" />
              <NavLink href="/about" label="About" />
              <NavLink href="/blog" label="Blog" />
              <NavLink href="mailto:careers@stratixstudio.com" label="Careers" isExternal />
              <NavLink href="mailto:info@stratixstudio.com" label="Contact" isExternal />
              <NavLink href="#" label="Terms of Use" isExternal />
            </div>

            {/* Social Links Column */}
            <div className="flex flex-col gap-2 md:gap-3">
              <SocialLink href="https://linkedin.com/company/stratixstudio" label="LinkedIn" />
              <SocialLink href="https://x.com/stratixstudio" label="X" />
              <SocialLink href="https://instagram.com/stratixstudio" label="Instagram" />
              <SocialLink href="https://youtube.com/@stratixstudio" label="YouTube" />
            </div>

            {/* Copyright Column */}
            <div className="flex flex-col justify-start flex-shrink-0 min-w-fit">
              <p
                style={{
                  fontFamily: '"American Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif',
                  fontSize: 'clamp(10px, 1.2vw, 18px)',
                  fontWeight: 400,
                  lineHeight: '1.4',
                  color: 'rgb(128, 128, 128)',
                  whiteSpace: 'nowrap',
                }}
              >
                © 2025 Stratix Studio
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - MASSIVE Brand Name */}
      <div className="relative w-full mt-auto overflow-hidden" style={{ paddingTop: 'clamp(2rem, 4vw, 4rem)' }}>
        <div
          className="flex items-end justify-between pl-2 md:pl-4 lg:pl-8 pr-4 md:pr-8 lg:pr-12 pb-4 md:pb-8 lg:pb-16"
        >
          {/* Large STRATIX text - Responsive positioning, partially cut off at bottom */}
          <h2
            className="text-[#E8FF85] leading-[0.75] tracking-[-0.02em]"
            style={{
              fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
              fontWeight: 900,
              fontStyle: 'italic',
              fontSize: 'clamp(80px, 18vw, 520px)',
              transform: 'translateY(15%)',
              maxWidth: '70%',
            }}
          >
            Stratix
          </h2>

          {/* Circle with "STUDIO" */}
          <div
            className="relative flex-shrink-0 flex items-center justify-center rounded-full border-[2px] border-[#E8FF85]"
            style={{
              width: 'clamp(80px, 12vw, 200px)',
              height: 'clamp(80px, 12vw, 200px)',
              marginBottom: 'clamp(16px, 4vw, 70px)',
            }}
          >
            <span
              className="text-[#E8FF85]"
              style={{
                fontFamily: '"American Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif',
                fontWeight: 500,
                fontSize: 'clamp(20px, 3vw, 40px)',
                letterSpacing: '1px',
              }}
            >
              STUDIO
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
