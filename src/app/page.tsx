"use client";

import Navbar from "@/components/Navbar";
import HeroImageLoop from "@/components/HeroImageLoop";
import FullWidthCarousel from "@/components/FullWidthCarousel";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import WorkShowcase from "@/components/WorkShowcase";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Home() {
  const container = useRef(null);
  const heroRef = useRef(null);

  const heroImages1 = [
    '/images/hero-gen-1.png',
    '/images/hero-gen-3.png',
    '/images/hero-gen-5.png',
  ];

  const heroImages2 = [
    '/images/hero-gen-2.png',
    '/images/hero-gen-4.png',
    '/images/hero-gen-6.png',
  ];

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(max-width: 768px)", () => {
      // Mobile adjustments - Matching example website layout
      gsap.set(".main-h1", {
        fontSize: "18vw",
        lineHeight: "1.1",
        letterSpacing: "-0.5px",
        fontWeight: "900",
        color: "rgb(14, 22, 35)"
      });

      // Row 1: Clean vertical stacking on mobile - matching example structure
      gsap.set(".row-1", {
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "0.5rem",
        marginBottom: "1.25rem",
        force3D: false
      });

      // Force DESIGN-LED to flow naturally - will be on new line on mobile
      gsap.set(".design-led", {
        width: "100%",
        marginTop: "1rem",
        marginLeft: "0px",
        right: "auto",
        position: "relative",
        display: "block",
        force3D: false
      });

      // Row-1 inline layout settings on mobile
      gsap.set(".row-1", {
        display: "block",
        whiteSpace: "nowrap",
        force3D: false
      });

      // Images - better sized and positioned on mobile (matching example proportions)
      gsap.set(".hero-img", {
        width: "90px",
        height: "90px",
        marginTop: "0px",
        marginLeft: "0.75rem",
        borderWidth: "4px",
        display: "inline-block",
        force3D: false
      });

      // A image - closer to text on mobile
      gsap.set(".row-1 .hero-img", {
        marginLeft: "0.25rem",
        force3D: false
      });

      // THINKING image - closer to text on mobile
      gsap.set(".row-2 .hero-img", {
        marginLeft: "0.25rem",
        force3D: false
      });

      // Logo - hidden on mobile and medium
      gsap.set(".stratix-logo", {
        display: "none",
        visibility: "hidden",
        opacity: "0",
        force3D: false
      });

      // Row 2: Clean vertical stacking like example - consistent spacing
      gsap.set(".row-2", {
        flexDirection: "column",
        alignItems: "flex-start",
        paddingLeft: "0px",
        justifyContent: "flex-start",
        gap: "0.5rem",
        marginTop: "1.25rem",
        marginBottom: "1.25rem",
        force3D: false
      });

      // Row 3: Proper spacing for AGENCY - matching example (restored to original)
      gsap.set(".row-3", {
        justifyContent: "flex-start",
        paddingRight: "0px",
        marginTop: "1.25rem",
        force3D: false
      });

      // Description section - better mobile spacing (restored to original)
      gsap.set(".hero-description", {
        marginTop: "1.25rem",
        paddingRight: "0px",
        force3D: false
      });
    });

    // Medium breakpoint (tablet) - stacked layout to avoid overlap
    mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
      // Typography slightly smaller but still bold
      gsap.set(".main-h1", {
        fontSize: "clamp(140px, 13vw, 240px)",
        lineHeight: "clamp(120px, 11vw, 210px)",
        letterSpacing: "-1px",
        force3D: false
      });

      // Stack first row like mobile but centered
      gsap.set(".row-1", {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "0.75rem",
        marginBottom: "1.5rem",
        whiteSpace: "normal",
        force3D: false
      });

      gsap.set(".row-1 .hero-img", {
        width: "clamp(140px, 11vw, 220px)",
        height: "clamp(140px, 11vw, 220px)",
        marginLeft: "0.5rem",
        marginTop: "-0.25rem",
        force3D: false
      });

      gsap.set(".design-led", {
        width: "100%",
        marginLeft: "0px",
        marginTop: "0.25rem",
        display: "block",
        whiteSpace: "normal",
        force3D: false
      });

      gsap.set(".stratix-logo", {
        display: "none",
        opacity: 0,
        visibility: "hidden",
        force3D: false
      });

      // Stack remaining rows with consistent spacing
      gsap.set(".row-2", {
        flexDirection: "column",
        alignItems: "flex-start",
        paddingLeft: "0px",
        gap: "0.75rem",
        marginTop: "1rem",
        marginBottom: "1rem",
        force3D: false
      });

      gsap.set(".row-2 .hero-img", {
        width: "clamp(140px, 11vw, 220px)",
        height: "clamp(140px, 11vw, 220px)",
        marginLeft: "0.5rem",
        force3D: false
      });

      gsap.set(".row-3", {
        justifyContent: "flex-start",
        marginTop: "1.5rem",
        force3D: false
      });

      // Description drops below rows, fixed typography
      gsap.set(".hero-description", {
        position: "relative",
        right: "auto",
        top: "auto",
        marginTop: "2rem",
        maxWidth: "600px",
        width: "100%",
        force3D: false
      });

      gsap.set(".hero-description p", {
        fontSize: "32px",
        lineHeight: "38px",
        force3D: false
      });

      gsap.set(".hero-description a", {
        fontSize: "22px",
        lineHeight: "28px",
        force3D: false
      });
    });

    // Desktop breakpoint (large screens) - tight inline hero layout
    mm.add("(min-width: 1024px)", () => {
      gsap.set(".main-h1", {
        fontSize: "clamp(220px, 14vw, 560px)",
        lineHeight: "clamp(190px, 12vw, 500px)",
        letterSpacing: "-1.5px",
        force3D: false
      });

      gsap.set(".row-1", {
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: "0.15rem",
        whiteSpace: "nowrap",
        marginBottom: "0",
        force3D: false
      });

      gsap.set(".row-1 .hero-img", {
        width: "clamp(190px, 12vw, 320px)",
        height: "clamp(190px, 12vw, 320px)",
        marginLeft: "0.35rem",
        marginTop: "-0.35rem",
        force3D: false
      });

      gsap.set(".stratix-logo", {
        display: "inline-flex",
        alignItems: "center",
        marginLeft: "1.5rem",
        marginRight: "0.2rem",
        opacity: 1,
        visibility: "visible",
        force3D: false
      });

      gsap.set(".design-led", {
        display: "inline-flex",
        alignItems: "center",
        marginLeft: "0.2rem",
        marginTop: "0",
        letterSpacing: "-1px",
        position: "relative",
        force3D: false
      });

      gsap.set(".hero-description", {
        position: "absolute",
        right: "2rem",
        top: "clamp(420px, 48vh, 540px)",
        maxWidth: "360px",
        width: "100%",
        force3D: false
      });
    });
  }, { scope: container });

  return (
    <>
      <div ref={container} className="min-h-screen bg-[#FAFAFA]">
        <div style={{ paddingTop: '0.5rem' }}>
          <Navbar />
        </div>

        {/* Hero Section */}
        <section className="relative flex items-start px-2 sm:px-4 lg:px-4" style={{ paddingTop: 'clamp(2rem, 6vh, 6rem)', paddingBottom: '0', minHeight: '60vh' }}>
          <div className="w-full">
            <div className="relative" style={{ paddingLeft: 'clamp(0.75rem, 3vw, 4rem)' }}>
              {/* Large Typography with custom layout */}
              <div className="relative">
                <h1
                  className="main-h1 tracking-tight uppercase relative"
                  style={{
                    fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
                    fontWeight: 900,
                    color: 'rgb(14, 22, 35)',
                    fontSize: 'clamp(80px, 12vw, 365px)',
                    lineHeight: 'clamp(64px, 10vw, 290px)'
                  }}
                >
                  {/* First Row: A [image] DESIGN-LED - using inline elements, no flex */}
                  <div className="row-1 relative mb-0 sm:mb-4 md:mb-4" style={{ display: 'block', whiteSpace: 'nowrap' }}>
                    <span className="relative z-10" style={{ display: 'inline-block', verticalAlign: 'middle' }}>A</span><HeroImageLoop
                      images={heroImages1}
                      interval={4000}
                      className="hero-img relative bg-gray-200 border-4 border-white -rotate-6 z-20"
                      style={{
                        display: 'inline-block',
                        verticalAlign: 'middle',
                        width: 'clamp(100px, 12vw, 320px)',
                        height: 'clamp(100px, 12vw, 320px)',
                        marginTop: 'clamp(-10px, -1vw, -20px)',
                        marginLeft: 'clamp(0.25rem, 1vw, 0.75rem)',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15), 0 4px 8px rgba(0, 0, 0, 0.1)',
                        borderRadius: '2px'
                      }}
                    /><span className="stratix-logo hidden lg:inline-flex items-center" style={{ verticalAlign: 'middle', marginLeft: '1.5rem', marginRight: '0.35rem' }}>
                      <Image
                        src="/STRATIX_LOGO_BLACK_ON_WHITE.svg"
                        alt="Stratix Logo"
                        width={120}
                        height={40}
                        className="object-contain"
                        style={{
                          width: 'clamp(80px, 6vw, 140px)',
                          height: 'auto'
                        }}
                      />
                    </span><span className="design-led relative z-10 whitespace-nowrap" style={{ display: 'inline-block', verticalAlign: 'middle', marginLeft: '0.35rem' }}>DESIGN-LED</span>
                  </div>

                  {/* Second Row: THINKING [image] */}
                  <div className="row-2 relative mb-0 sm:mb-4 md:mb-4 flex flex-col lg:flex-nowrap items-start w-full gap-2 sm:gap-4 lg:gap-8 lg:!pl-[19rem]" style={{ paddingLeft: 'clamp(0rem, 8vw, 12rem)' }}>
                    <div className="flex items-center gap-1 md:gap-4">
                      <span className="relative z-10 inline-block">THINKING</span>
                      <HeroImageLoop
                        images={heroImages2}
                        interval={5000}
                        className="hero-img relative bg-gray-200 border-4 border-white rotate-6 z-20 flex-shrink-0"
                        style={{
                          width: 'clamp(100px, 12vw, 320px)',
                          height: 'clamp(100px, 12vw, 320px)',
                          marginTop: 'clamp(-10px, -1vw, -20px)',
                          marginLeft: 'clamp(0.25rem, 1vw, 0.75rem)',
                          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15), 0 4px 8px rgba(0, 0, 0, 0.1)',
                          borderRadius: '2px'
                        }}
                      />
                    </div>
                  </div>

                  {/* Third Row: AGENCY */}
                  <div className="row-3 flex items-center justify-start md:justify-center relative w-full gap-2 sm:gap-4 lg:gap-8 mt-0 sm:mt-0" style={{ paddingRight: '10%' }}>
                    <span className="relative z-10">AGENCY</span>
                  </div>
                </h1>
              </div>

              {/* Description - Responsive positioning, exact on desktop */}
              <div className="hero-description relative lg:absolute lg:right-4 flex flex-col gap-4 sm:gap-6 max-w-full lg:max-w-[400px] mt-5 sm:mt-12 lg:mt-0" style={{ top: 'clamp(400px, 50vh, 450px)' }}>
                <p
                  className="text-[#1a1a2e]"
                  style={{
                    fontFamily: '"American Grotesk", Arial, sans-serif',
                    fontSize: 'clamp(20px, 5vw, 33px)',
                    lineHeight: 'clamp(24px, 6vw, 35px)',
                    fontWeight: 400
                  }}
                >
                  In a world overloaded with noise, brands don't win by chasing attention—they earn it.
                </p>
                <a
                  href="#"
                  className="text-sm uppercase tracking-wide hover:underline"
                  style={{
                    fontFamily: 'var(--font-american-grotesk)',
                    fontSize: 'clamp(18px, 4vw, 24px)',
                    fontWeight: 900,
                    letterSpacing: '0.5px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-1">
                    <path d="M2 2V14C2 16.2091 3.79086 18 6 18H38" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M32 12L38 18L32 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="uppercase">WHAT WE DO</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Full Width Image Carousel Section */}
        <div style={{ marginTop: '3cm', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
          <FullWidthCarousel />
        </div>
      </div>

      {/* Work Showcase Section */}
      <WorkShowcase />
    </>
  );
}
