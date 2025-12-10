"use client";

import Navbar from "@/components/Navbar";
import StickyFooter from "@/components/StickyFooter";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const serviceImages = [
  "/strategy.png",
  "/advertising.png",
  "/fastvertising.png",
  "/content factory.png",
  "/social and digital.png",
  "/media and performance.png",
  "/pr.png",
  "/events.png",
  "/ai.png"
];

const services = [
  {
    name: "Strategy",
    description: "Evidence-led marketing direction.",
    bullets: "Positioning, Jobs to Be Done, media science, growth planning."
  },
  {
    name: "Advertising",
    description: "End-to-end campaign creation.",
    bullets: "Concepts, scripts, production, post, platform adaptations."
  },
  {
    name: "Fastvertizing",
    description: "High-output content supply for brands that need volume.",
    bullets: "Short-form systems, cutdowns, reels, weekly content engines."
  },
  {
    name: "Content Factory",
    description: "Scalable production at speed.",
    bullets: "Studio and field shoots, editing, color, sound, vertical formats, TV and digital content."
  },
  {
    name: "Social & Digital",
    description: "Structured systems for consistent presence.",
    bullets: "Channel strategy, monthly calendars, performance tracking."
  },
  {
    name: "Media & Performance",
    description: "Science-driven media planning.",
    bullets: "CPM efficiency, penetration modeling, TV–digital mix guidance."
  },
  {
    name: "PR & Corporate",
    description: "Clear communication for brands and leaders.",
    bullets: "Press releases, event coverage, executive content, reputation storytelling."
  },
  {
    name: "Events & Live Content",
    description: "Turning events into content machines.",
    bullets: "Highlights, interviews, live switching, evergreen YouTube assets."
  },
  {
    name: "AI-Enabled Marketing",
    description: "AI systems that improve creative and operational speed.",
    bullets: "Localized LLM workflows, research acceleration, creative ops automation."
  }
];

export default function ServicesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const separatorRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const cursorFollowerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Wave animation helper function
  const setupSeparatorAnimation = (
    separator: HTMLElement | null,
    linesContainer: HTMLElement | null
  ) => {
    if (!separator || !linesContainer) return;

    const lines = linesContainer.querySelectorAll('.animated-line');
    const container = linesContainer;

    const handleMouseMove = (e: MouseEvent) => {
      const containerRect = container.getBoundingClientRect();
      const mouseX = e.clientX - containerRect.left;

      lines.forEach((line, index) => {
        const lineElement = line as HTMLElement;
        const lineRect = lineElement.getBoundingClientRect();
        const lineX = lineRect.left + lineRect.width / 2 - containerRect.left;

        const distance = Math.abs(mouseX - lineX);
        const maxDistance = 150;
        const maxHeight = -20;

        if (distance < maxDistance) {
          const normalizedDistance = distance / maxDistance;
          const influence = Math.exp(-normalizedDistance * normalizedDistance * 8);
          const height = maxHeight * influence;

          gsap.to(lineElement, {
            y: height,
            scaleY: 1 + influence * 0.5,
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
      lines.forEach((line) => {
        gsap.to(line, {
          y: 0,
          scaleY: 1,
          duration: 0.4,
          ease: 'power2.out'
        });
      });
    };

    separator.addEventListener('mousemove', handleMouseMove);
    separator.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      separator.removeEventListener('mousemove', handleMouseMove);
      separator.removeEventListener('mouseleave', handleMouseLeave);
    };
  };

  // Wave animation on separator lines
  useEffect(() => {
    return setupSeparatorAnimation(separatorRef.current, linesRef.current);
  }, []);

  useGSAP(() => {
    // Animate service cards on scroll - staggered reveal
    const serviceCards = gsap.utils.toArray(".service-item") as HTMLElement[];

    serviceCards.forEach((card, index) => {
      gsap.from(card, {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });

      // Hover scale effect
      const hoverScale = gsap.to(card, {
        scale: 1.02,
        duration: 0.3,
        ease: "power2.out",
        paused: true
      });

      card.addEventListener("mouseenter", () => hoverScale.play());
      card.addEventListener("mouseleave", () => hoverScale.reverse());
    });

    // Animate large number badges
    gsap.from(".service-number", {
      scale: 0,
      rotation: -180,
      duration: 0.8,
      ease: "back.out(1.7)",
      stagger: 0.1,
      scrollTrigger: {
        trigger: ".services-container",
        start: "top 70%",
      }
    });

    // Cursor Follower Animation
    const xTo = gsap.quickTo(cursorFollowerRef.current, "x", { duration: 0.2, ease: "power3" });
    const yTo = gsap.quickTo(cursorFollowerRef.current, "y", { duration: 0.2, ease: "power3" });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };

  }, { scope: containerRef });


  return (
    <div className="bg-[#FAFAFA] min-h-screen flex flex-col">
      <div style={{ paddingTop: '0.5rem' }}>
        <Navbar variant="light" />
      </div>

      <main ref={containerRef} className="flex-grow">
        {/* Hero Section */}
        <div className="relative z-10 bg-[#FAFAFA]" style={{ paddingTop: 'clamp(100px, 15vw, 200px)', paddingBottom: 'clamp(60px, 8vw, 100px)' }}>
          {/* Animated Line Separator */}
          <div
            ref={separatorRef}
            className="relative"
            style={{
              paddingLeft: 'clamp(32px, 6vw, 100px)',
              paddingRight: 'clamp(32px, 6vw, 100px)',
              marginBottom: 'clamp(60px, 8vw, 100px)'
            }}
          >
            {/* SERVICES text - top left */}
            <div
              style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: 'clamp(14px, 1.5vw, 18px)',
                fontWeight: 400,
                color: '#1a1a2e',
                textTransform: 'uppercase',
                marginBottom: 'clamp(20px, 3vw, 30px)',
                letterSpacing: '2px'
              }}
            >
              SERVICES
            </div>

            {/* Animated Lines */}
            <div
              ref={linesRef}
              className="w-full flex items-end justify-between"
              style={{
                height: 'clamp(20px, 3vw, 30px)',
                paddingLeft: '0',
                paddingRight: '0'
              }}
            >
              {Array.from({ length: 80 }).map((_, i) => (
                <div
                  key={i}
                  className="animated-line"
                  style={{
                    width: '2px',
                    height: i % 10 === 0 ? 'clamp(8px, 1.2vw, 12px)' : 'clamp(4px, 0.6vw, 6px)',
                    backgroundColor: '#1a1a2e',
                    opacity: 0.6,
                    transformOrigin: 'bottom center'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Large Hero Heading */}
          <div style={{ paddingLeft: 'clamp(32px, 6vw, 100px)', paddingRight: 'clamp(32px, 6vw, 100px)', marginBottom: 'clamp(80px, 12vw, 160px)' }}>
            <h1
              style={{
                fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(80px, 18vw, 280px)',
                lineHeight: '0.85',
                color: 'rgb(14, 22, 35)',
                letterSpacing: 'clamp(-4px, -0.5vw, -8px)',
                textTransform: 'uppercase',
                maxWidth: '90%'
              }}
            >
              STRATIX<br />SERVICES
            </h1>
            <p
              style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: 'clamp(18px, 2.5vw, 28px)',
                lineHeight: '1.4',
                color: '#1a1a2e',
                opacity: 0.6,
                marginTop: 'clamp(24px, 4vw, 40px)',
                maxWidth: '600px',
                fontStyle: 'italic'
              }}
            >
              Nine core capabilities. One creative engine.
            </p>
          </div>
        </div>

        {/* Services Container - Vertical Scroll Reveal */}
        <div className="services-container" style={{ paddingLeft: 'clamp(16px, 6vw, 100px)', paddingRight: 'clamp(16px, 6vw, 100px)', paddingBottom: 'clamp(100px, 15vw, 200px)' }}>
          <div className="flex flex-col gap-8 md:gap-12 lg:gap-16">
            {services.map((service, index) => {
              return (
                <div
                  key={index}
                  className="service-item relative group cursor-pointer"
                  style={{
                    padding: 'clamp(24px, 6vw, 80px)',
                    backgroundColor: 'transparent',
                    borderRadius: '24px',
                    transition: 'background-color 0.3s ease',
                    border: '1px solid transparent'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#1a1a2e';
                    e.currentTarget.style.backgroundColor = '#f5f5f5';
                    setHoveredIndex(index);
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'transparent';
                    e.currentTarget.style.backgroundColor = 'transparent';
                    setHoveredIndex(null);
                  }}
                >
                  <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start lg:items-center">
                    {/* Left: Large Number Badge */}
                    <div className="flex-shrink-0">
                      <div
                        className="service-number relative"
                        style={{
                          width: 'clamp(80px, 12vw, 160px)',
                          height: 'clamp(80px, 12vw, 160px)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: '50%',
                          backgroundColor: '#1a1a2e',
                          color: '#FAFAFA',
                          fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                          fontWeight: 900,
                          fontSize: 'clamp(32px, 6vw, 64px)',
                          lineHeight: '1'
                        }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </div>
                    </div>

                    {/* Center: Content */}
                    <div className="flex-1">
                      <h2
                        className="mb-4 lg:mb-6"
                        style={{
                          fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                          fontWeight: 900,
                          fontSize: 'clamp(42px, 8vw, 120px)',
                          lineHeight: '0.9',
                          letterSpacing: '-1px',
                          color: '#1a1a2e',
                          textTransform: 'uppercase',
                          wordBreak: 'break-word',
                          hyphens: 'auto'
                        }}
                      >
                        {service.name}
                      </h2>

                      <p
                        className="mb-4 lg:mb-6"
                        style={{
                          fontFamily: '"American Grotesk", Arial, sans-serif',
                          fontSize: 'clamp(20px, 2.5vw, 28px)',
                          lineHeight: '1.4',
                          color: '#1a1a2e',
                          fontStyle: 'italic',
                          opacity: 0.8
                        }}
                      >
                        {service.description}
                      </p>

                      <p
                        style={{
                          fontFamily: '"American Grotesk", Arial, sans-serif',
                          fontSize: 'clamp(16px, 1.8vw, 20px)',
                          lineHeight: '1.6',
                          color: '#1a1a2e',
                          opacity: 0.6
                        }}
                      >
                        {service.bullets}
                      </p>
                    </div>

                    {/* Right: Arrow Indicator */}
                    <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M5 12H19M19 12L12 5M19 12L12 19"
                          stroke="#1a1a2e"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <StickyFooter />

      {/* Floating Image Cursor Follower */}
      <div
        ref={cursorFollowerRef}
        className="hidden lg:block fixed top-0 left-0 pointer-events-none z-50 mix-blend-normal"
        style={{
          transform: 'translate(-50%, -50%)',
          width: '300px',
          height: '300px',
          opacity: hoveredIndex !== null ? 1 : 0,
          visibility: hoveredIndex !== null ? 'visible' : 'hidden',
          transition: 'opacity 0.3s ease, visibility 0.3s ease'
        }}
      >
        <div className={`relative w-full h-full transform -rotate-6 transition-transform duration-500 ${hoveredIndex !== null ? 'scale-100' : 'scale-0'}`}>
          {serviceImages.map((src, index) => (
            <div
              key={index}
              className="absolute inset-0 bg-gray-200 border-4 border-white shadow-[0_10px_30px_rgba(0,0,0,0.15)] overflow-hidden"
              style={{
                opacity: hoveredIndex === index ? 1 : 0,
                transition: 'opacity 0.3s ease'
              }}
            >
              <Image
                src={src}
                alt={`Service ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
