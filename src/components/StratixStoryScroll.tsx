"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { stratixContent } from "@/data/stratixContent";
import VariableFontAndCursor from "@/components/fancy/text/variable-font-and-cursor";

gsap.registerPlugin(useGSAP);

export default function StratixStoryScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const lineParentRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [arrowPosition, setArrowPosition] = useState(0);

  // Initialize section container refs
  useEffect(() => {
    sectionRefs.current = sectionRefs.current.slice(0, stratixContent.length);
  }, []);

  // Handle horizontal scroll and update progress line
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    const lineParent = lineParentRef.current;

    if (!scrollContainer || !lineParent || typeof window === 'undefined') return;

    const updateProgress = () => {
      const scrollLeft = scrollContainer.scrollLeft;
      const scrollWidth = scrollContainer.scrollWidth;
      const clientWidth = scrollContainer.clientWidth;
      const maxScroll = scrollWidth - clientWidth;

      const progress = maxScroll > 0 ? Math.min(scrollLeft / maxScroll, 1) : 0;
      setScrollProgress(progress);

      // Calculate arrow position (percentage from left)
      const arrowPos = progress * 100;
      setArrowPosition(arrowPos);

      // Update clip-path for the progress line
      const rightPercentage = Math.max(0, 100 - (progress * 100));
      lineParent.style.setProperty('--scroll-progress', `${rightPercentage}%`);
    };

    scrollContainer.addEventListener('scroll', updateProgress, { passive: true });
    // Delay initial update to ensure DOM is ready
    requestAnimationFrame(() => {
      updateProgress();
    });

    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      scrollContainer.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Smooth scroll on mount
  useGSAP(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'instant' });
    }
  }, { scope: containerRef });


  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{
        height: 'clamp(600px, 110vh, 1000px)',
        minHeight: '600px',
        backgroundColor: '#1a1a1a'
      }}
    >
      {/* "OUR SERVICE" Header */}
      <div
        className="absolute top-8 left-8 sm:left-12 z-50"
        style={{
          fontFamily: 'var(--font-american-grotesk-compressed)',
          fontSize: 'clamp(12px, 1.5vw, 16px)',
          fontWeight: 400,
          color: '#ffffff',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          opacity: 0.9
        }}
      >
        OUR SERVICE
      </div>

      {/* Progress Line Container - Dashed style like Archetype */}
      <div
        ref={lineParentRef}
        className="story-line-parent absolute left-0 right-0 z-40"
        style={{
          top: 'clamp(120px, 20vh, 180px)',
          height: '1px',
          width: '100%',
          pointerEvents: 'none'
        }}
      >
        {/* Dashed background line */}
        <div
          className="absolute left-0 top-0 h-full w-full"
          style={{
            borderTop: '1px dashed rgba(255, 255, 255, 0.3)',
            height: '1px',
            width: '100%'
          }}
        />

        {/* Progress line (filled) - Yellow-green */}
        <div
          className="absolute left-0 top-0 h-full"
          style={{
            backgroundColor: '#E8FF85',
            height: '2px',
            width: '100%',
            clipPath: `inset(0px var(--scroll-progress, 100%) 0px 0px)`,
            willChange: 'clip-path'
          }}
        />

        {/* Arrow indicator - Yellow-green circle with arrow */}
        <div
          className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2"
          style={{
            left: `${arrowPosition}%`,
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            backgroundColor: '#E8FF85',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'left 0.1s ease-out',
            boxShadow: '0 0 0 2px rgba(232, 255, 133, 0.3)'
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 2L8 6L4 10" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="w-full h-full overflow-x-auto overflow-y-hidden [&::-webkit-scrollbar]:hidden"
        style={{
          scrollBehavior: 'smooth',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {/* Content Container - Horizontal Layout */}
        <div
          className="flex h-full"
          style={{
            width: `calc(${stratixContent.length} * clamp(100vw, 100vw, 1400px))`,
            minWidth: '100%'
          }}
        >
          {stratixContent.map((section, index) => {
            const imagePosition = section.imagePosition || 'left';
            const hasImage = section.image;
            const hasIllustration = section.illustration;

            return (
              <div
                key={section.id}
                ref={(el) => {
                  sectionRefs.current[index] = el;
                }}
                className="flex-shrink-0 flex items-center relative"
                style={{
                  width: 'clamp(100vw, 100vw, 1400px)',
                  height: '100%',
                  padding: 'clamp(160px, 22vh, 220px) clamp(24px, 5vw, 120px) clamp(60px, 8vh, 100px)',
                  marginRight: index < stratixContent.length - 1 ? 'clamp(60px, 10vw, 150px)' : '0'
                }}
              >
                {/* Subtle Background Graphic (like STRATIX logo) */}
                {section.backgroundGraphic && (
                  <div
                    className="absolute pointer-events-none hidden lg:block"
                    style={{
                      right: 'clamp(20px, 4vw, 60px)',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 'clamp(250px, 25vw, 400px)',
                      height: 'auto',
                      opacity: 0.06,
                      filter: 'invert(1)',
                      zIndex: 1
                    }}
                  >
                    <Image
                      src={section.backgroundGraphic}
                      alt=""
                      width={400}
                      height={600}
                      className="object-contain"
                    />
                  </div>
                )}

                {/* Unique decorative patterns for sections without illustrations - varied positions */}
                {!section.illustration && !section.backgroundGraphic && section.id === 2 && (
                  <div
                    className="absolute pointer-events-none hidden lg:block"
                    style={{
                      right: 'clamp(80px, 10vw, 140px)',
                      top: 'clamp(120px, 15vh, 180px)',
                      width: 'clamp(100px, 10vw, 160px)',
                      height: 'clamp(100px, 10vw, 160px)',
                      opacity: 0.12,
                      zIndex: 1
                    }}
                  >
                    {/* Diagonal lines pattern - top right */}
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {[...Array(6)].map((_, i) => (
                        <line
                          key={i}
                          x1={0}
                          y1={i * 20}
                          x2={i * 20}
                          y2={0}
                          stroke="#E8FF85"
                          strokeWidth="0.5"
                        />
                      ))}
                      {[...Array(6)].map((_, i) => (
                        <line
                          key={`r-${i}`}
                          x1={100}
                          y1={100 - i * 20}
                          x2={100 - i * 20}
                          y2={100}
                          stroke="#E8FF85"
                          strokeWidth="0.5"
                        />
                      ))}
                    </svg>
                  </div>
                )}
                {!section.illustration && !section.backgroundGraphic && section.id === 3 && (
                  <div
                    className="absolute pointer-events-none hidden lg:block"
                    style={{
                      right: 'clamp(40px, 6vw, 80px)',
                      bottom: 'clamp(100px, 12vh, 160px)',
                      width: 'clamp(120px, 12vw, 180px)',
                      height: 'clamp(120px, 12vw, 180px)',
                      opacity: 0.1,
                      zIndex: 1
                    }}
                  >
                    {/* Concentric squares pattern - bottom right */}
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {[10, 25, 40].map((size, i) => (
                        <rect
                          key={i}
                          x={50 - size}
                          y={50 - size}
                          width={size * 2}
                          height={size * 2}
                          stroke="#E8FF85"
                          strokeWidth="0.5"
                          fill="none"
                        />
                      ))}
                    </svg>
                  </div>
                )}
                {!section.illustration && !section.backgroundGraphic && section.id === 5 && (
                  <div
                    className="absolute pointer-events-none hidden lg:block"
                    style={{
                      left: 'clamp(60px, 8vw, 100px)',
                      bottom: 'clamp(80px, 10vh, 140px)',
                      width: 'clamp(80px, 8vw, 120px)',
                      height: 'clamp(80px, 8vw, 120px)',
                      opacity: 0.1,
                      zIndex: 1
                    }}
                  >
                    {/* Plus/cross pattern - bottom left */}
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {[...Array(3)].map((_, row) => (
                        [...Array(3)].map((_, col) => (
                          <g key={`${row}-${col}`}>
                            <line
                              x1={15 + col * 35}
                              y1={10 + row * 35}
                              x2={15 + col * 35}
                              y2={25 + row * 35}
                              stroke="#E8FF85"
                              strokeWidth="0.8"
                            />
                            <line
                              x1={8 + col * 35}
                              y1={17.5 + row * 35}
                              x2={22 + col * 35}
                              y2={17.5 + row * 35}
                              stroke="#E8FF85"
                              strokeWidth="0.8"
                            />
                          </g>
                        ))
                      ))}
                    </svg>
                  </div>
                )}
                {!section.illustration && !section.backgroundGraphic && section.id === 7 && (
                  <div
                    className="absolute pointer-events-none hidden lg:block"
                    style={{
                      right: 'clamp(120px, 15vw, 200px)',
                      top: 'clamp(140px, 18vh, 200px)',
                      width: 'clamp(140px, 14vw, 220px)',
                      height: 'clamp(140px, 14vw, 220px)',
                      opacity: 0.08,
                      zIndex: 1
                    }}
                  >
                    {/* Grid lines pattern - top center-right */}
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {[...Array(5)].map((_, i) => (
                        <line
                          key={`h-${i}`}
                          x1={0}
                          y1={10 + i * 20}
                          x2={100}
                          y2={10 + i * 20}
                          stroke="#E8FF85"
                          strokeWidth="0.3"
                        />
                      ))}
                      {[...Array(5)].map((_, i) => (
                        <line
                          key={`v-${i}`}
                          x1={10 + i * 20}
                          y1={0}
                          x2={10 + i * 20}
                          y2={100}
                          stroke="#E8FF85"
                          strokeWidth="0.3"
                        />
                      ))}
                    </svg>
                  </div>
                )}

                {/* Content Layout - Image and Text */}
                <div className="w-full h-full flex flex-col sm:flex-row items-stretch gap-4 sm:gap-8 relative z-10">
                  {/* Image Section - Smaller size */}
                  {hasImage && imagePosition === 'left' && (
                    <div className="section-image flex-shrink-0" style={{ width: 'clamp(200px, 30vw, 400px)' }}>
                      <div className="relative w-full" style={{ aspectRatio: '4/3' }}>
                        <Image
                          src={section.image!}
                          alt={section.title}
                          fill
                          className="object-cover rounded-sm"
                          sizes="(max-width: 768px) 200px, 400px"
                        />
                      </div>
                    </div>
                  )}

                  {/* Text Content - Constrained width */}
                  <div
                    className="flex-1"
                    style={{ maxWidth: 'clamp(500px, 60vw, 800px)' }}
                  >
                    {/* Small Label above title */}
                    {section.smallLabel && (
                      <div
                        style={{
                          fontFamily: 'var(--font-american-grotesk-compressed)',
                          fontSize: 'clamp(10px, 1.2vw, 13px)',
                          fontWeight: 400,
                          color: '#E8FF85',
                          letterSpacing: '2px',
                          textTransform: 'uppercase',
                          marginBottom: 'clamp(12px, 2vw, 20px)',
                          opacity: 0.9
                        }}
                      >
                        {section.smallLabel}
                      </div>
                    )}

                    {/* Title with Variable Font Animation */}
                    <div className="section-title mb-4 sm:mb-6">
                      <VariableFontAndCursor
                        containerRef={scrollContainerRef}
                        fontVariationMapping={{
                          y: { name: "wght", min: 700, max: 900 },
                          x: { name: "slnt", min: 0, max: -5 },
                        }}
                      >
                        <h2
                          style={{
                            fontFamily: 'var(--font-american-grotesk-compressed)',
                            fontSize: 'clamp(32px, 6vw, 72px)',
                            fontWeight: 900,
                            lineHeight: '1.1',
                            letterSpacing: '-0.02em',
                            color: '#ffffff',
                            textTransform: 'uppercase',
                            marginBottom: 'clamp(16px, 3vw, 32px)'
                          }}
                        >
                          {section.title}
                        </h2>
                      </VariableFontAndCursor>
                    </div>

                    {/* Content with bullet points */}
                    <div className="section-content">
                      {section.bulletPoints && section.bulletPoints.length > 0 ? (
                        <div className="space-y-2">
                          {section.bulletPoints.map((point, i) => (
                            <div key={i} className="flex items-start gap-4 bullet-point">
                              <span
                                className="flex-shrink-0 mt-1"
                                style={{
                                  color: '#E8FF85',
                                  fontSize: 'clamp(16px, 2vw, 20px)'
                                }}
                              >
                                *
                              </span>
                              <p
                                style={{
                                  fontFamily: 'var(--font-american-grotesk)',
                                  fontSize: 'clamp(16px, 2.5vw, 22px)',
                                  lineHeight: '1.6',
                                  color: '#ffffff',
                                  opacity: 0.9
                                }}
                              >
                                {point}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p
                          style={{
                            fontFamily: 'var(--font-american-grotesk)',
                            fontSize: 'clamp(16px, 2.5vw, 22px)',
                            lineHeight: '1.7',
                            color: '#ffffff',
                            opacity: 0.9
                          }}
                        >
                          {section.content}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Image Section - Right position - Smaller size */}
                  {hasImage && imagePosition === 'right' && (
                    <div className="section-image flex-shrink-0" style={{ width: 'clamp(200px, 30vw, 400px)' }}>
                      <div className="relative w-full" style={{ aspectRatio: '4/3' }}>
                        <Image
                          src={section.image!}
                          alt={section.title}
                          fill
                          className="object-cover rounded-sm"
                          sizes="(max-width: 768px) 200px, 400px"
                        />
                      </div>
                    </div>
                  )}

                  {/* Floating Illustration - Positioned on the right with varied vertical alignment */}
                  {hasIllustration && (
                    <div
                      className="flex-shrink-0 hidden lg:flex pointer-events-none"
                      style={{
                        width: 'clamp(350px, 40vw, 550px)',
                        height: 'clamp(350px, 40vw, 550px)',
                        opacity: 0.75,
                        marginLeft: 'clamp(20px, 3vw, 50px)',
                        alignSelf: section.illustrationPosition === 'top'
                          ? 'flex-start'
                          : section.illustrationPosition === 'bottom'
                            ? 'flex-end'
                            : 'center',
                        marginTop: section.illustrationPosition === 'top' ? '-40px' : '0',
                        marginBottom: section.illustrationPosition === 'bottom' ? '-40px' : '0'
                      }}
                    >
                      <div className="relative w-full h-full">
                        <Image
                          src={section.illustration!}
                          alt=""
                          fill
                          className="object-contain"
                          sizes="(max-width: 768px) 0px, 550px"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
