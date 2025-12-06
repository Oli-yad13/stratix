"use client";

import Navbar from "@/components/Navbar";
import StickyFooter from "@/components/StickyFooter";
import Link from "next/link";
import Image from "next/image";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import Floating, { FloatingElement } from "@/components/fancy/image/parallax-floating";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Floating images for hero
const floatingImages = [
  "/ACS2/acs Welcome-01.jpg",
  "/AMC Static (1)/AMC 10.png",
  "/RADIANCE/post 14-1-01.jpg",
  "/Copy of Copy of STRATIX Profile 3.3 Working filw/22.png",
  "/Copy of Copy of STRATIX Profile 3.3 Working filw/110.png",
  "/images/alx_clean.png",
  "/naano_banana_clean.png",
  "/ACS2/acs happening now-01.jpg",
];

// Client logos for the marquee
const clientLogos = [
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/4.png", alt: "Smirnoff" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/5.png", alt: "Amref Health Africa" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/6.png", alt: "Coca-Cola" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/7.png", alt: "African Leadership University" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/8.png", alt: "Bill & Melinda Gates Foundation" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/9.png", alt: "Ethiopia Land of Origins" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/10.png", alt: "Office of the Prime Minister" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/11.png", alt: "Diageo" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/12.png", alt: "Ethiojobs" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/13.png", alt: "PFL Africa" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/14.png", alt: "Pula" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/15.png", alt: "Flawless Events" },
  { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/16.png", alt: "Africa Maritime Conference" },
];

// Services data
const services = [
  {
    number: "01",
    title: "We Create",
    subtitle: "Brand moments that earn attention.",
    description: "People won't take notice unless you give them a genuine reason to. From identity to campaigns, we cut through the noise with purpose—earning brands cultural relevance and lasting, authentic engagement.",
    items: ["Brand Identity", "Logo Design", "Creative & Content Development", "Print Design"],
    image: "/naano_banana_clean.png"
  },
  {
    number: "02",
    title: "We Design",
    subtitle: "Digital platforms that elevate brands.",
    description: "We design timeless, meaningful, and versatile solutions supported by full brand guideline packages, creating tailored, user-focused digital platforms that strengthen connections with audiences.",
    items: ["Website Development", "Bespoke Presentations", "UI/UX Design", "Digital Experiences"],
    image: "/carousel-3-wide.png"
  },
  {
    number: "03",
    title: "We Amplify",
    subtitle: "Brands through strategic campaigns that drive results.",
    description: "Brands at the top of their game don't just follow culture, but define it. From PPC to social campaigns, our data-driven approach takes brands to the forefront of their industry with measurable ROI.",
    items: ["PPC Campaign Management", "Social Media Marketing", "Media Coverage", "Influencer & Creator"],
    image: "/naano_banana_4k.png"
  },
  {
    number: "04",
    title: "We Produce",
    subtitle: "Content that captures moments and sustains momentum.",
    description: "We produce high-quality TV commercials, testimonials, and event recaps that combine creative excellence with strategic alignment to deliver powerful visuals, compelling stories, and strong media presence.",
    items: ["Video Production", "TV Commercials", "Event Coverage", "Post-Production"],
    image: "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.15_619de39c.jpg"
  }
];

export default function AboutPage() {
  const container = useRef(null);

  useGSAP(() => {
    // Hero animations
    gsap.from(".hero-eyebrow", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power3.out"
    });

    gsap.from(".hero-title", {
      opacity: 0,
      y: 100,
      duration: 1.2,
      delay: 0.2,
      ease: "power4.out"
    });

    gsap.from(".hero-tagline", {
      opacity: 0,
      y: 50,
      duration: 1,
      delay: 0.5,
      ease: "power3.out"
    });

    gsap.from(".hero-subtitle", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.7,
      ease: "power3.out"
    });

    // Story section animations
    gsap.from(".story-image", {
      opacity: 0,
      x: -100,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".story-section",
        start: "top 70%",
        toggleActions: "play none none none"
      }
    });

    gsap.from(".story-content", {
      opacity: 0,
      x: 100,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".story-section",
        start: "top 70%",
        toggleActions: "play none none none"
      }
    });

    // Stats animation
    const stats = gsap.utils.toArray(".stat-item");
    stats.forEach((stat: any, i) => {
      gsap.from(stat, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        delay: i * 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: stat,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });
    });

    // Horizontal slide effect - standard GSAP pattern
    const serviceSections = gsap.utils.toArray(".service-section") as HTMLElement[];
    const servicesContainer = document.querySelector(".services-container") as HTMLElement;

    if (serviceSections.length > 0 && servicesContainer) {
      // Position sections horizontally in a row
      serviceSections.forEach((section, index) => {
        gsap.set(section, {
          position: "absolute",
          top: 0,
          left: `${index * 100}%`,
          width: "100%",
        });
      });

      // Animate all sections together to the left
      gsap.to(serviceSections, {
        xPercent: -100 * (serviceSections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: servicesContainer,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${window.innerHeight * serviceSections.length}`,
        }
      });
    }

  }, { scope: container });

  return (
    <div ref={container} className="min-h-screen bg-[#FAFAFA] overflow-x-hidden">
      <div style={{ paddingTop: '0.5rem' }}>
        <Navbar />
      </div>

      {/* Hero Section with Floating Images */}
      <section className="relative flex items-center justify-center px-4 lg:px-8 overflow-hidden"
        style={{ paddingTop: 'clamp(4rem, 10vh, 8rem)', paddingBottom: 'clamp(2rem, 5vh, 4rem)', minHeight: '85vh', background: '#FAFAFA' }}>

        {/* Floating Images Background */}
        <Floating sensitivity={-1} className="overflow-hidden pointer-events-none">
          <FloatingElement depth={0.5} className="top-[8%] left-[5%]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Image
                src={floatingImages[0]}
                alt=""
                width={200}
                height={200}
                className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 duration-200 transition-all shadow-lg"
              />
            </motion.div>
          </FloatingElement>

          <FloatingElement depth={1} className="top-[12%] left-[82%]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Image
                src={floatingImages[1]}
                alt=""
                width={220}
                height={220}
                className="w-36 h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 duration-200 transition-all shadow-lg"
              />
            </motion.div>
          </FloatingElement>

          <FloatingElement depth={2} className="top-[3%] left-[42%]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Image
                src={floatingImages[2]}
                alt=""
                width={180}
                height={180}
                className="w-28 h-28 md:w-36 md:h-36 lg:w-44 lg:h-44 object-cover rounded-lg opacity-60 hover:opacity-100 hover:scale-105 duration-200 transition-all shadow-lg"
              />
            </motion.div>
          </FloatingElement>

          <FloatingElement depth={1} className="top-[35%] left-[2%]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Image
                src={floatingImages[3]}
                alt=""
                width={200}
                height={200}
                className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 object-cover rounded-lg opacity-60 hover:opacity-100 hover:scale-105 duration-200 transition-all shadow-lg"
              />
            </motion.div>
          </FloatingElement>

          <FloatingElement depth={1.5} className="top-[38%] left-[88%]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Image
                src={floatingImages[4]}
                alt=""
                width={200}
                height={200}
                className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 duration-200 transition-all shadow-lg"
              />
            </motion.div>
          </FloatingElement>

          <FloatingElement depth={2} className="top-[68%] left-[6%]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Image
                src={floatingImages[5]}
                alt=""
                width={220}
                height={220}
                className="w-36 h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 object-cover rounded-lg opacity-60 hover:opacity-100 hover:scale-105 duration-200 transition-all shadow-lg"
              />
            </motion.div>
          </FloatingElement>

          <FloatingElement depth={1} className="top-[72%] left-[85%]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <Image
                src={floatingImages[6]}
                alt=""
                width={180}
                height={180}
                className="w-28 h-28 md:w-36 md:h-36 lg:w-44 lg:h-44 object-cover rounded-lg opacity-70 hover:opacity-100 hover:scale-105 duration-200 transition-all shadow-lg"
              />
            </motion.div>
          </FloatingElement>

          <FloatingElement depth={0.8} className="top-[82%] left-[45%]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <Image
                src={floatingImages[7]}
                alt=""
                width={180}
                height={180}
                className="w-28 h-28 md:w-36 md:h-36 lg:w-44 lg:h-44 object-cover rounded-lg opacity-50 hover:opacity-100 hover:scale-105 duration-200 transition-all shadow-lg"
              />
            </motion.div>
          </FloatingElement>
        </Floating>

        {/* Text Content */}
        <motion.div
          className="z-50 w-full max-w-6xl text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.88, delay: 0.5 }}
        >
          {/* Eyebrow Text */}
          <p className="hero-eyebrow mb-8"
            style={{
              fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
              fontSize: 'clamp(12px, 1.5vw, 16px)',
              fontWeight: 900,
              letterSpacing: '2px',
              color: 'rgb(14, 22, 35)',
              textTransform: 'uppercase'
            }}>
            FOUNDED IN 2019
          </p>

          {/* Main Headline */}
          <h1 className="hero-title uppercase tracking-tight mb-8"
            style={{
              fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(48px, 10vw, 140px)',
              lineHeight: 'clamp(44px, 9vw, 130px)',
              color: 'rgb(14, 22, 35)',
              letterSpacing: '-2px',
              maxWidth: '1200px',
              margin: '0 auto'
            }}>
            A DESIGN-LED THINKING AGENCY
          </h1>

          {/* Italic Tagline */}
          <p className="hero-tagline mb-8"
            style={{
              fontFamily: '"American Grotesk", var(--font-oswald), Arial, sans-serif',
              fontSize: 'clamp(20px, 3vw, 40px)',
              fontStyle: 'italic',
              fontWeight: 400,
              color: 'rgb(14, 22, 35)',
              lineHeight: '1.2'
            }}>
            We Create and Amplify
          </p>

          {/* Subheading */}
          <p className="hero-subtitle"
            style={{
              fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
              fontSize: 'clamp(14px, 1.8vw, 18px)',
              fontWeight: 700,
              letterSpacing: '1px',
              color: 'rgb(14, 22, 35)',
              textTransform: 'uppercase',
              maxWidth: '900px',
              margin: '0 auto'
            }}>
            THE MOST IMPACTFUL BRANDS, CAMPAIGNS AND EXPERIENCES IN AFRICA
          </p>
        </motion.div>
      </section>


      {/* Client Logos Section with Headline */}
      <section className="pt-20 bg-white" style={{ paddingBottom: 'clamp(100px, 15vw, 180px)' }}>
        {/* Bold Headline - Normal style, not italic */}
        <div style={{ paddingLeft: 'clamp(16px, 2vw, 32px)', paddingRight: '24px', marginBottom: 'clamp(60px, 10vw, 140px)' }}>
          <h3 className="uppercase tracking-tight no-underline"
            style={{
              fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
              fontStyle: 'normal',
              fontWeight: 900,
              fontSize: 'clamp(40px, 8vw, 100px)',
              lineHeight: 'clamp(36px, 7vw, 90px)',
              color: 'rgb(14, 22, 35)',
              textDecoration: 'none',
            }}>
            <span style={{ display: 'block' }}>PROUDLY BEHIND THE MOST</span>
            <span style={{ display: 'block' }}>RENOWNED LUXURY AND</span>
            <span style={{ display: 'block' }}>LIFESTYLE BRANDS AND PLACES</span>
          </h3>
        </div>

        {/* Logo Marquee - Scrolling with rounded corner brackets */}
        <div className="relative overflow-hidden py-4 border-none">
          <div className="flex overflow-hidden border-none">
            <div
              className="flex items-center marquee-animate"
              style={{
                gap: 'clamp(40px, 6vw, 80px)',
              }}
            >
              {/* First set of logos */}
              {clientLogos.map((logo, index) => (
                <div
                  key={`logo-1-${index}`}
                  className="relative flex-shrink-0"
                  style={{ padding: '16px' }}
                >
                  {/* Corner Brackets - Rounded corners */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-[#0E1623]/40 rounded-tl-sm"></div>
                  <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-[#0E1623]/40 rounded-tr-sm"></div>
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-[#0E1623]/40 rounded-bl-sm"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-[#0E1623]/40 rounded-br-sm"></div>

                  {/* Logo Container - Bigger */}
                  <div className="h-12 w-32 lg:h-16 lg:w-40 relative flex items-center justify-center">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      fill
                      className="object-contain"
                      sizes="160px"
                    />
                  </div>
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {clientLogos.map((logo, index) => (
                <div
                  key={`logo-2-${index}`}
                  className="relative flex-shrink-0"
                  style={{ padding: '16px' }}
                >
                  {/* Corner Brackets - Rounded corners */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-[#0E1623]/40 rounded-tl-sm"></div>
                  <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-[#0E1623]/40 rounded-tr-sm"></div>
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-[#0E1623]/40 rounded-bl-sm"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-[#0E1623]/40 rounded-br-sm"></div>

                  {/* Logo Container - Bigger */}
                  <div className="h-12 w-32 lg:h-16 lg:w-40 relative flex items-center justify-center">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      fill
                      className="object-contain"
                      sizes="160px"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Sections - Horizontal Slide */}
      <div className="services-container relative bg-[rgb(22,24,27)]" style={{ minHeight: '100vh' }}>
        {services.map((service, index) => (
          <section
            key={service.number}
            className="service-section relative"
            style={{ zIndex: index + 1, backgroundColor: 'rgb(22, 24, 27)', minHeight: '70vh' }}
          >
            <div className="w-full h-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0" style={{ minHeight: '70vh' }}>
                {/* Content - Always LEFT */}
                <div
                  className="service-content flex flex-col justify-center py-16 lg:py-24 lg:order-1"
                  style={{ paddingLeft: 'clamp(32px, 5vw, 80px)', paddingRight: 'clamp(24px, 3vw, 48px)' }}
                >
                  <div className="max-w-2xl">
                    {/* Number - Top Right */}
                    <div className="flex justify-end mb-4">
                      <span style={{
                        fontFamily: '"American Grotesk", Arial, sans-serif',
                        fontSize: '14px',
                        color: 'rgba(255,255,255,0.4)'
                      }}>
                        {service.number}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="uppercase tracking-tight mb-4"
                      style={{
                        fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                        fontWeight: 900,
                        fontSize: 'clamp(60px, 12vw, 120px)',
                        lineHeight: '0.9',
                        color: '#ffffff'
                      }}>
                      {service.title}
                    </h2>

                    {/* Subtitle */}
                    <h3 className="uppercase tracking-tight mb-8"
                      style={{
                        fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                        fontWeight: 900,
                        fontSize: 'clamp(24px, 4vw, 40px)',
                        lineHeight: '1.1',
                        color: '#ffffff'
                      }}>
                      {service.subtitle}
                    </h3>

                    {/* Description */}
                    <p className="mb-10"
                      style={{
                        fontFamily: '"American Grotesk", Arial, sans-serif',
                        fontSize: 'clamp(14px, 1.2vw, 17px)',
                        lineHeight: '1.7',
                        color: 'rgba(255,255,255,0.7)'
                      }}>
                      {service.description}
                    </p>

                    {/* Link with Arrow */}
                    <Link
                      href="/what-we-do"
                      className="inline-flex items-center gap-3 group mb-16"
                      style={{
                        fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                        fontWeight: 700,
                        fontSize: '16px',
                        letterSpacing: '1px',
                        color: '#ffffff',
                        textTransform: 'uppercase'
                      }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform -rotate-90">
                        <path d="M12 5L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M5 12L12 5L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="relative">
                        WHAT WE DO
                        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300"></span>
                      </span>
                    </Link>

                    {/* Service Items - Two Column List */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-6">
                      {service.items.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-4 border-b border-white/20 pb-4"
                        >
                          <span style={{
                            fontFamily: '"American Grotesk", Arial, sans-serif',
                            fontSize: '14px',
                            color: 'rgba(255,255,255,0.4)',
                            fontStyle: 'italic',
                            minWidth: '24px',
                            flexShrink: 0
                          }}>
                            {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][i]}
                          </span>
                          <span style={{
                            fontFamily: '"American Grotesk", Arial, sans-serif',
                            fontSize: '15px',
                            lineHeight: '1.5',
                            color: '#ffffff',
                            flex: 1
                          }}>
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Image - Always RIGHT with padding and rounded corners on all sides */}
                <div className="service-image lg:order-2 w-full min-h-[50vh] lg:min-h-screen flex items-center justify-center" style={{ padding: '20px', paddingRight: '32px' }}>
                  <div
                    className="relative w-full h-[45vh] lg:h-[calc(100vh-4rem)] overflow-hidden"
                    style={{ borderRadius: '16px' }}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover object-top"
                      style={{ borderRadius: '16px' }}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Meet the Founder Section */}
      <section className="relative bg-white pt-20 sm:pt-32 lg:pt-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          {/* Image - Left Side (wider - 67%) with grey studio background and rounded corners */}
          <div className="relative lg:col-span-8 min-h-[60vh] lg:min-h-screen flex items-center justify-center" style={{ padding: 'clamp(24px, 5vw, 80px)' }}>
            <div
              className="relative w-full h-[55vh] lg:h-[calc(100vh-8rem)] overflow-hidden bg-[#2a2a2a] rounded-3xl"
            >
              <Image
                src="/NAZ.png"
                alt="Nazrawi - Founder of Stratix"
                fill
                className="object-cover object-center rounded-3xl"
                sizes="(max-width: 1024px) 100vw, 67vw"
              />
            </div>
          </div>

          {/* Content - Right Side (33%) - aligned with image top and bottom */}
          <div className="lg:col-span-4 flex flex-col justify-between" style={{ paddingLeft: 'clamp(32px, 6vw, 48px)', paddingRight: 'clamp(32px, 6vw, 48px)', paddingTop: 'clamp(32px, 5vw, 80px)', paddingBottom: 'clamp(32px, 5vw, 80px)' }}>
            {/* Headline - At the top, aligned with image frame */}
            <div className="max-w-lg pt-3 lg:pt-4 mb-8 md:mb-8 lg:mb-0">
              <h2
                className="uppercase tracking-tight"
                style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(36px, 9vw, 76px)',
                  lineHeight: 'clamp(1.05, 1, 0.95)',
                  color: 'rgb(14, 22, 35)',
                  letterSpacing: '-1px',
                  marginBottom: 'clamp(24px, 5vw, 0px)'
                }}>
                MEET THE FOUNDER YOU&apos;LL ACTUALLY WORK WITH
              </h2>
            </div>

            {/* Paragraphs - At the bottom, aligned with image bottom */}
            <div className="max-w-lg space-y-5 md:space-y-5 mt-6 md:mt-0">
              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: 'clamp(16px, 4vw, 19px)',
                lineHeight: '1.65',
                color: 'rgb(14, 22, 35)'
              }}>
                At the heart of Stratix is its founder, Nazrawi. With nearly two decades of experience, he&apos;s helped shape some of Ethiopia&apos;s and Africa&apos;s most talked-about hospitality, luxury, and lifestyle brands from the inside out.
              </p>

              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: 'clamp(16px, 4vw, 19px)',
                lineHeight: '1.65',
                color: 'rgb(14, 22, 35)'
              }}>
                Before founding Stratix, he played a key role in elevating leading creative agencies and brands to the top of their game.
              </p>

              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: 'clamp(16px, 4vw, 19px)',
                lineHeight: '1.65',
                color: 'rgb(14, 22, 35)'
              }}>
                Since 2019, he&apos;s taken that impact global.
              </p>

              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: 'clamp(16px, 4vw, 19px)',
                lineHeight: '1.65',
                color: 'rgb(14, 22, 35)'
              }}>
                His hands-on leadership and earned-first thinking have redefined how brands grow, transforming bold ideas into cultural movements that resonate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="relative z-10 bg-[#FAFAFA]">
        {/* Hero - Adjusted height */}
        <div className="flex flex-col items-center justify-center text-center px-8 pt-24" style={{ paddingBottom: 'clamp(100px, 15vw, 200px)' }}>
          <h2
            className="uppercase tracking-tight mb-8"
            style={{
              fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(80px, 18vw, 280px)',
              lineHeight: '0.85',
              color: 'rgb(14, 22, 35)',
              letterSpacing: '-2px'
            }}>
            OUR TEAM
          </h2>

          <div className="mb-8">
            <p style={{
              fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(14px, 1.5vw, 18px)',
              letterSpacing: '3px',
              color: 'rgb(14, 22, 35)',
              textTransform: 'uppercase',
              marginBottom: '4px'
            }}>
              EXPERTS IN THEIR CRAFT
            </p>
            <p style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 'clamp(16px, 2vw, 22px)',
              color: 'rgb(14, 22, 35)'
            }}>
              Creating genuine impact
            </p>
          </div>

          <p className="max-w-2xl mx-auto" style={{
            fontFamily: '"American Grotesk", Arial, sans-serif',
            fontWeight: 400,
            fontSize: '14px',
            lineHeight: '1.8',
            color: 'rgb(14, 22, 35)',
            textAlign: 'center',
            marginBottom: '0'
          }}>
            Our team is made up of experts of their craft and trailblazers of their industry. From creatives to strategists, brand-builders to producers, we bring together every perspective and skill set necessary to create genuine impact. We&apos;re in-tune with the world around us, while constantly looking to make our mark on it.
          </p>
        </div>

        {/* Asymmetric Team Grid - CSS Grid Implementation */}
        <div className="pt-0 pb-4 sm:pb-6 lg:pb-8" style={{ paddingLeft: 'clamp(48px, 8vw, 120px)', paddingRight: 'clamp(48px, 8vw, 120px)', marginTop: 'clamp(50px, 8vw, 100px)' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 lg:gap-16">
            {/* Row 1 */}
            <div className="col-span-1">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#4a4a4a]">
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm">Team Photo 1</div>
              </div>
            </div>
            <div className="col-span-1">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#5a5a5a]">
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm">Team Photo 2</div>
              </div>
            </div>
            <div className="hidden md:block col-span-1"></div>
            <div className="col-span-1">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#4a4a4a]">
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm">Team Photo 3</div>
              </div>
            </div>

            {/* Row 2 */}
            <div className="col-span-1 flex flex-col justify-end pb-4 md:pb-8">
              <div>
                <p style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(18px, 2vw, 24px)',
                  color: 'rgb(14, 22, 35)',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  FOUNDED IN 2019
                </p>
                <p style={{
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontStyle: 'italic',
                  fontSize: 'clamp(16px, 1.5vw, 20px)',
                  color: 'rgb(14, 22, 35)'
                }}>
                  We are Stratix
                </p>
              </div>
            </div>
            <div className="col-span-1">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#5a5a5a]">
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm">Team Photo 4</div>
              </div>
            </div>
            <div className="col-span-1">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#4a4a4a]">
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm">Team Photo 5</div>
              </div>
            </div>
            <div className="col-span-1">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#5a5a5a]">
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm">Team Photo 6</div>
              </div>
            </div>

            {/* Row 3 */}
            <div className="hidden md:block col-span-1"></div>
            <div className="col-span-1">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#4a4a4a]">
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm">Team Photo 7</div>
              </div>
            </div>
            <div className="col-span-1">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#5a5a5a]">
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm">Team Photo 8</div>
              </div>
            </div>
            <div className="hidden md:block col-span-1"></div>

            {/* Row 4 */}
            <div className="col-span-1">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#5a5a5a]">
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm">Team Photo 9</div>
              </div>
            </div>
            <div className="hidden md:block col-span-1"></div>
            <div className="col-span-1">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#4a4a4a]">
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm">Team Photo 10</div>
              </div>
            </div>
            <div className="col-span-1">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#5a5a5a]">
                <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm">Team Photo 11</div>
              </div>
            </div>
          </div>
        </div>

        {/* Shape the Future */}
        {/* Spacer */}
        <div className="h-40 lg:h-64"></div>

        {/* Contact Section - Creative Bento Grid Layout */}
        <div className="py-16 sm:py-24 lg:py-32" style={{ paddingLeft: 'clamp(32px, 6vw, 100px)', paddingRight: 'clamp(32px, 6vw, 100px)' }}>
          {/* Main Headline - Full Width */}
          <div className="mb-16 sm:mb-24 lg:mb-32">
            <h2
              className="uppercase tracking-tight mb-6"
              style={{
                fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(56px, 12vw, 180px)',
                lineHeight: '0.85',
                color: 'rgb(14, 22, 35)',
                letterSpacing: 'clamp(-3px, -0.4vw, -6px)'
              }}>
              LET&apos;S TALK
            </h2>
            <p style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontStyle: 'italic',
              fontSize: 'clamp(18px, 2.5vw, 28px)',
              color: 'rgb(14, 22, 35)',
              opacity: 0.7
            }}>
              We&apos;d love to hear from you
            </p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {/* Large Card - Intro & Main CTA */}
            <div className="md:col-span-2 lg:col-span-2 bg-[rgb(14,22,35)] rounded-3xl flex flex-col justify-between min-h-[400px]" style={{ padding: 'clamp(40px, 5vw, 80px)', paddingLeft: 'clamp(48px, 6vw, 96px)', paddingTop: 'clamp(48px, 6vw, 80px)' }}>
              <div>
                <p className="mb-8" style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: 'clamp(16px, 2vw, 22px)',
                  lineHeight: '1.6',
                  color: 'rgba(255,255,255,0.9)'
                }}>
                  We&apos;re always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Get in touch and let&apos;s create something remarkable together.
                </p>
              </div>

              <div>
                <p className="mb-3" style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(11px, 1.2vw, 13px)',
                  letterSpacing: '2px',
                  color: 'rgba(255,255,255,0.5)',
                  textTransform: 'uppercase'
                }}>
                  GET IN TOUCH
                </p>
                <a
                  href="mailto:info@stratixstudio.com"
                  className="inline-flex items-center flex-wrap group break-words"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: 'clamp(18px, 5vw, 36px)',
                    color: 'white',
                    textTransform: 'uppercase',
                    transition: 'opacity 0.3s ease',
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word'
                  }}>
                  <span className="group-hover:opacity-70">INFO@STRATIXSTUDIO.COM</span>
                  <svg className="inline-block ml-2 sm:ml-3 group-hover:translate-x-2 transition-transform duration-300 flex-shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>

            {/* General Inquiries Card */}
            <div className="bg-[#FAFAFA] border-2 border-[rgb(14,22,35)] rounded-3xl flex flex-col justify-between min-h-[300px]" style={{ padding: 'clamp(32px, 4vw, 56px)', paddingLeft: 'clamp(40px, 5vw, 72px)', paddingTop: 'clamp(40px, 5vw, 64px)' }}>
              <div>
                <div className="w-12 h-12 rounded-full bg-[rgb(14,22,35)] flex items-center justify-center mb-6">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(18px, 2vw, 24px)',
                  color: 'rgb(14, 22, 35)',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                  letterSpacing: '0.5px'
                }}>
                  GENERAL INQUIRIES
                </p>
                <p style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: 'clamp(14px, 1.5vw, 15px)',
                  lineHeight: '1.6',
                  color: 'rgba(14, 22, 35, 0.7)'
                }}>
                  For new business, partnerships, and general questions.
                </p>
              </div>
            </div>

            {/* Careers Card */}
            <div className="bg-[#FAFAFA] border-2 border-[rgb(14,22,35)] rounded-3xl flex flex-col justify-between min-h-[300px]" style={{ padding: 'clamp(32px, 4vw, 56px)', paddingLeft: 'clamp(40px, 5vw, 72px)', paddingTop: 'clamp(40px, 5vw, 64px)' }}>
              <div>
                <div className="w-12 h-12 rounded-full bg-[rgb(14,22,35)] flex items-center justify-center mb-6">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(18px, 2vw, 24px)',
                  color: 'rgb(14, 22, 35)',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                  letterSpacing: '0.5px'
                }}>
                  CAREERS
                </p>
                <p style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: 'clamp(14px, 1.5vw, 15px)',
                  lineHeight: '1.6',
                  color: 'rgba(14, 22, 35, 0.7)',
                  marginBottom: '16px'
                }}>
                  Join our team of creative thinkers and brand builders.
                </p>
              </div>
              <a href="mailto:careers@stratixstudio.com" className="inline-block" style={{
                fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(12px, 1.4vw, 14px)',
                color: 'rgb(14, 22, 35)',
                textDecoration: 'underline',
                textUnderlineOffset: '4px',
                wordBreak: 'break-word'
              }}>
                CAREERS@STRATIXSTUDIO.COM
              </a>
            </div>

            {/* Location Card */}
            <div className="md:col-span-2 lg:col-span-1 bg-[rgb(14,22,35)] rounded-3xl flex flex-col justify-between min-h-[300px]" style={{ padding: 'clamp(32px, 4vw, 56px)', paddingLeft: 'clamp(40px, 5vw, 72px)', paddingTop: 'clamp(40px, 5vw, 64px)' }}>
              <div>
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="rgb(14, 22, 35)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="3" stroke="rgb(14, 22, 35)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(18px, 2vw, 24px)',
                  color: 'white',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                  letterSpacing: '0.5px'
                }}>
                  VISIT US
                </p>
                <p style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: 'clamp(14px, 1.5vw, 15px)',
                  lineHeight: '1.6',
                  color: 'rgba(255,255,255,0.8)'
                }}>
                  Stratix House<br />
                  Addis Ababa, Ethiopia
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Spacer */}
        <div className="h-24 lg:h-40 bg-[#FAFAFA]"></div>
      </section>

      {/* Our Studio Section - Scrolls up to reveal footer */}
      <div className="relative z-10 w-full bg-[#FAFAFA]" style={{ minHeight: '100vh', padding: 'clamp(24px, 4vw, 64px)' }}>
        <div className="relative w-full h-full rounded-3xl overflow-hidden" style={{ minHeight: 'calc(100vh - clamp(48px, 8vw, 128px))' }}>
          <Image
            src="/images/hero-gen-5.png"
            alt="Stratix Studio"
            fill
            className="object-cover rounded-3xl"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/40 rounded-3xl"></div>

          <div className="relative z-10 h-full flex flex-col justify-between" style={{ padding: 'clamp(32px, 6vw, 80px)' }}>
            {/* Top Left */}
            <div className="max-w-md">
              <p style={{
                fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(12px, 1.5vw, 14px)',
                letterSpacing: '2px',
                color: 'white',
                textTransform: 'uppercase',
                marginBottom: '8px'
              }}>
                OUR STUDIO
              </p>
              <p style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontStyle: 'italic',
                fontSize: 'clamp(16px, 2vw, 20px)',
                color: 'white'
              }}>
                Stratix House
              </p>
            </div>

            {/* Middle Left */}
            <div className="max-w-2xl">
              <h2
                className="uppercase tracking-tight mb-8"
                style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(28px, 5vw, 64px)',
                  lineHeight: '1.1',
                  color: 'white',
                  letterSpacing: 'clamp(-1px, -0.1vw, -2px)'
                }}>
                WE HAVE A KNACK FOR CRAFTING UNFORGETTABLE EXPERIENCES
              </h2>
              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: 'clamp(14px, 1.6vw, 16px)',
                lineHeight: '1.8',
                color: 'rgba(255,255,255,0.9)',
                maxWidth: '600px'
              }}>
                Our creative space in the heart of Addis Ababa is where ideas come to life. It&apos;s a hub for collaboration, innovation, and the crafting of brand experiences that make a lasting impact across Ethiopia and beyond.
              </p>
            </div>

            {/* Bottom Left */}
            <div className="max-w-sm">
              <p style={{
                fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(13px, 1.5vw, 15px)',
                color: 'white',
                marginBottom: '8px'
              }}>
                Stratix House
              </p>
              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: 'clamp(12px, 1.4vw, 14px)',
                lineHeight: '1.7',
                color: 'rgba(255,255,255,0.8)'
              }}>
                Addis Ababa, Ethiopia<br />
                info@stratixstudio.com
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <StickyFooter />
    </div>
  );
}
