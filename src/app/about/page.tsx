"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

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
    image: "/images/produce-section.png"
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

    // Stacking cards effect for service sections
    const serviceSections = gsap.utils.toArray(".service-section") as HTMLElement[];

    serviceSections.forEach((section, index) => {
      // Pin each section except the last one
      if (index < serviceSections.length - 1) {
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          pin: true,
          pinSpacing: false,
        });
      }

      // Content fade in animation
      gsap.from(section.querySelector(".service-content"), {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });

      // Image fade in animation
      gsap.from(section.querySelector(".service-image"), {
        opacity: 0,
        scale: 1.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });
    });

  }, { scope: container });

  return (
    <div ref={container} className="min-h-screen bg-[#FAFAFA] overflow-x-hidden">
      <div style={{ paddingTop: '0.5rem' }}>
        <Navbar />
      </div>

      {/* Hero Section */}
      <section className="relative flex items-center justify-center px-4 lg:px-8"
        style={{ paddingTop: 'clamp(4rem, 10vh, 8rem)', paddingBottom: 'clamp(2rem, 5vh, 4rem)', minHeight: '85vh', background: '#FAFAFA' }}>
        <div className="w-full max-w-6xl text-center">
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
        </div>
      </section>

      {/* Story Section - New Layout */}
      <section className="story-section relative bg-white pb-40 lg:pb-64">
        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8">
            {/* Image - Left Side (60%) */}
            <div className="story-image order-1 lg:order-1 lg:col-span-7">
              <div className="relative w-full min-h-[50vh] lg:min-h-[70vh] overflow-hidden">
                <Image
                  src="/images/hero-gen-3.png"
                  alt="Stratix Creative Work"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
            </div>

            {/* Content - Right Side (40%) */}
            <div className="story-content order-2 lg:order-2 lg:col-span-5 py-16 lg:py-24 px-8 lg:pl-12 lg:pr-8 xl:pl-16 xl:pr-12 flex flex-col justify-start bg-white">
              <div className="w-full">
                {/* Main Headline */}
                <h2
                  className="uppercase tracking-tight mb-8"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: 'clamp(36px, 4vw, 56px)',
                    lineHeight: '1.05',
                    color: 'rgb(14, 22, 35)',
                    letterSpacing: '-1px'
                  }}>
                  THE PREMIER NAME IN DESIGN-LED CULTURE.
                </h2>

                {/* Lead Description */}
                <p className="mb-8" style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: 'clamp(18px, 1.5vw, 22px)',
                  lineHeight: '1.6',
                  color: 'rgb(14, 22, 35)'
                }}>
                  We unite <strong>data experts, creative minds, tech gurus, and marketing innovators</strong> to craft impactful, scalable solutions.
                </p>

                {/* Second Paragraph */}
                <p className="mb-16" style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: 'clamp(16px, 1.2vw, 18px)',
                  lineHeight: '1.7',
                  color: 'rgba(14, 22, 35, 0.8)'
                }}>
                  We address problems with a multidisciplinary approach, blending art and science for innovative results. Our work spans from brand identity to full-scale campaigns—always with measurable impact.
                </p>

                {/* Capabilities Pills */}
                <div className="flex flex-wrap gap-3 mb-16">
                  {['Strategy', 'Branding', 'Digital', 'Production', 'Campaigns', 'Media'].map((cap, i) => (
                    <span
                      key={i}
                      className="px-5 py-2.5 rounded-full border border-[#0E1623]/25"
                      style={{
                        fontFamily: '"American Grotesk", Arial, sans-serif',
                        fontSize: '14px',
                        color: 'rgb(14, 22, 35)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}
                    >
                      {cap}
                    </span>
                  ))}
                </div>

                {/* Stats Row */}
                <div className="flex items-center gap-8 mb-10 pb-8 border-b border-[#0E1623]/10">
                  <div className="stat-item">
                    <span className="block" style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900, fontSize: '48px', color: 'rgb(14, 22, 35)' }}>20+</span>
                    <span style={{ fontFamily: '"American Grotesk", Arial, sans-serif', fontSize: '13px', color: 'rgba(14, 22, 35, 0.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>Years</span>
                  </div>
                  <div className="w-px h-14 bg-[#0E1623]/15"></div>
                  <div className="stat-item">
                    <span className="block" style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900, fontSize: '48px', color: 'rgb(14, 22, 35)' }}>15+</span>
                    <span style={{ fontFamily: '"American Grotesk", Arial, sans-serif', fontSize: '13px', color: 'rgba(14, 22, 35, 0.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>Awards</span>
                  </div>
                  <div className="w-px h-14 bg-[#0E1623]/15"></div>
                  <div className="stat-item">
                    <span className="block" style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900, fontSize: '48px', color: 'rgb(14, 22, 35)' }}>50+</span>
                    <span style={{ fontFamily: '"American Grotesk", Arial, sans-serif', fontSize: '13px', color: 'rgba(14, 22, 35, 0.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>Clients</span>
                  </div>
                </div>

                {/* Focus Statement */}
                <p className="mb-8" style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: 'clamp(15px, 1.1vw, 17px)',
                  lineHeight: '1.7',
                  color: 'rgba(14, 22, 35, 0.7)'
                }}>
                  We are dedicated to understanding and solving client problems with measurable results, focusing on high-value strategy and creative work for a select number of clients.
                </p>

                {/* CTA Link */}
                <Link
                  href="/what-we-do"
                  className="inline-flex items-center gap-3 group"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    letterSpacing: '1px',
                    color: 'rgb(14, 22, 35)',
                    textTransform: 'uppercase'
                  }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform rotate-[-45deg]">
                    <path d="M7 17L17 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M7 7H17V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="relative">
                    WHAT WE DO
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[rgb(14,22,35)] group-hover:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer between story and logos */}
      <div className="h-32 lg:h-48 bg-white"></div>

      {/* Client Logos Section with Headline */}
      <section className="pt-20 pb-20 bg-white">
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

      {/* Spacer between logos and services */}
      <div className="h-24 lg:h-40 bg-white"></div>

      {/* Services Sections - Stacking Cards */}
      <div className="services-container relative">
        {services.map((service, index) => (
          <section
            key={service.number}
            className="service-section relative min-h-screen"
            style={{ zIndex: index + 1, backgroundColor: 'rgb(22, 24, 27)' }}
          >
            <div className="w-full h-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-screen">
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
                    <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                      {service.items.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-6 border-b border-white/20 pb-3"
                        >
                          <span style={{
                            fontFamily: '"American Grotesk", Arial, sans-serif',
                            fontSize: '14px',
                            color: 'rgba(255,255,255,0.4)',
                            fontStyle: 'italic',
                            minWidth: '30px'
                          }}>
                            {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][i]}
                          </span>
                          <span style={{
                            fontFamily: '"American Grotesk", Arial, sans-serif',
                            fontSize: '15px',
                            color: '#ffffff'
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

      {/* Spacer between services and founder section */}
      <div className="h-40 lg:h-64 bg-white"></div>

      {/* Meet the Founder Section */}
      <section className="relative bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Image - Left Side (60%) with grey studio background and rounded corners */}
          <div className="relative lg:col-span-7 min-h-[60vh] lg:min-h-screen flex items-center justify-center p-5 lg:p-8">
            <div
              className="relative w-full h-[55vh] lg:h-[calc(100vh-4rem)] overflow-hidden bg-[#2a2a2a]"
              style={{ borderRadius: '16px' }}
            >
              <Image
                src="/NAZ.png"
                alt="Nazrawi - Founder of Stratix"
                fill
                className="object-cover object-center"
                style={{ borderRadius: '16px' }}
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>
          </div>

          {/* Content - Right Side (40%) - aligned with image top and bottom */}
          <div className="lg:col-span-5 flex flex-col justify-between pr-5 lg:pr-8" style={{ paddingTop: 'calc(2rem + 8px)', paddingBottom: '2rem' }}>
            {/* Headline - At the top, aligned with image frame */}
            <div className="max-w-lg pt-3 lg:pt-4">
              <h2
                className="uppercase tracking-tight"
                style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(40px, 6vw, 72px)',
                  lineHeight: '0.95',
                  color: 'rgb(14, 22, 35)',
                  letterSpacing: '-1px'
                }}>
                MEET THE FOUNDER YOU&apos;LL ACTUALLY WORK WITH
              </h2>
            </div>

            {/* Paragraphs - At the bottom, aligned with image bottom */}
            <div className="max-w-lg space-y-4">
              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: '18px',
                lineHeight: '19px',
                color: 'rgb(14, 22, 35)'
              }}>
                At the heart of Stratix is its founder, Nazrawi. With nearly two decades of experience, he&apos;s helped shape some of Ethiopia&apos;s and Africa&apos;s most talked-about hospitality, luxury, and lifestyle brands from the inside out.
              </p>

              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: '18px',
                lineHeight: '19px',
                color: 'rgb(14, 22, 35)'
              }}>
                Before founding Stratix, he played a key role in elevating leading creative agencies and brands to the top of their game.
              </p>

              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: '18px',
                lineHeight: '19px',
                color: 'rgb(14, 22, 35)'
              }}>
                Since 2019, he&apos;s taken that impact global.
              </p>

              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: '18px',
                lineHeight: '19px',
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
        {/* Hero - Full viewport height */}
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-8">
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
            textAlign: 'center'
          }}>
            Our team is made up of experts of their craft and trailblazers of their industry. From creatives to strategists, brand-builders to producers, we bring together every perspective and skill set necessary to create genuine impact. We&apos;re in-tune with the world around us, while constantly looking to make our mark on it.
          </p>
        </div>

        {/* Spacer */}
        <div className="h-32 lg:h-48"></div>

        {/* Asymmetric Team Grid - CSS Grid Implementation */}
        <div className="px-12 md:px-24 lg:px-48 xl:px-80 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10">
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

        {/* Contact Section */}
        <div className="py-24 lg:py-40" style={{ paddingLeft: 'clamp(32px, 6vw, 100px)', paddingRight: 'clamp(32px, 6vw, 100px)' }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12">
            {/* Left Side - Heading & Description */}
            <div className="lg:col-span-5">
              <div className="max-w-md">
                <h2 
                  className="uppercase tracking-tight mb-8"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: 'clamp(60px, 10vw, 140px)',
                    lineHeight: '0.85',
                    color: 'rgb(14, 22, 35)',
                    letterSpacing: '-2px'
                  }}>
                  CONTACT
                </h2>
                
                <div style={{ marginLeft: '24px' }}>
                  <p className="mb-8" style={{
                    fontFamily: '"American Grotesk", Arial, sans-serif',
                    fontSize: '15px',
                    lineHeight: '1.7',
                    color: 'rgb(14, 22, 35)',
                    maxWidth: '360px'
                  }}>
                    We&apos;re always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Get in touch and let&apos;s create something remarkable together.
                  </p>

                  <a
                    href="mailto:info@stratixstudio.com"
                    className="inline-flex items-center gap-3 group"
                    style={{
                      fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                      fontWeight: 900,
                      fontSize: 'clamp(16px, 2vw, 20px)',
                      letterSpacing: '1px',
                      color: 'rgb(14, 22, 35)',
                      textTransform: 'uppercase'
                    }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="relative">
                      INFO@STRATIXSTUDIO.COM
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[rgb(14,22,35)]"></span>
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Details */}
            <div className="lg:col-span-7 flex flex-col gap-12 lg:pt-8">
              {/* General Inquiries */}
              <div>
                <p style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: '14px',
                  letterSpacing: '2px',
                  color: 'rgb(14, 22, 35)',
                  textTransform: 'uppercase',
                  marginBottom: '12px'
                }}>
                  GENERAL INQUIRIES
                </p>
                <p style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: '15px',
                  lineHeight: '1.7',
                  color: 'rgba(14, 22, 35, 0.7)',
                  marginBottom: '16px'
                }}>
                  For new business, partnerships, and general questions about working with Stratix.
                </p>
                <a href="mailto:info@stratixstudio.com" style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 700,
                  fontSize: '15px',
                  color: 'rgb(14, 22, 35)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px'
                }}>
                  INFO@STRATIXSTUDIO.COM
                </a>
              </div>

              {/* Careers */}
              <div>
                <p style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: '14px',
                  letterSpacing: '2px',
                  color: 'rgb(14, 22, 35)',
                  textTransform: 'uppercase',
                  marginBottom: '12px'
                }}>
                  CAREERS
                </p>
                <p style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: '15px',
                  lineHeight: '1.7',
                  color: 'rgba(14, 22, 35, 0.7)',
                  marginBottom: '16px'
                }}>
                  Join our team of creative thinkers and brand builders. We&apos;re always looking for talented individuals.
                </p>
                <a href="mailto:careers@stratixstudio.com" style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 700,
                  fontSize: '15px',
                  color: 'rgb(14, 22, 35)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px'
                }}>
                  CAREERS@STRATIXSTUDIO.COM
                </a>
              </div>

              {/* Location */}
              <div>
                <p style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: '14px',
                  letterSpacing: '2px',
                  color: 'rgb(14, 22, 35)',
                  textTransform: 'uppercase',
                  marginBottom: '12px'
                }}>
                  VISIT US
                </p>
                <p style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: '15px',
                  lineHeight: '1.7',
                  color: 'rgba(14, 22, 35, 0.7)'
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
      <div className="relative z-10 w-full" style={{ height: '100vh' }}>
        <div className="absolute inset-0">
          <Image
            src="/images/hero-gen-5.png"
            alt="Stratix Studio"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 h-full flex flex-col justify-between p-8 lg:p-16">
          {/* Top Left */}
          <div>
            <p style={{
              fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
              fontWeight: 900,
              fontSize: '14px',
              letterSpacing: '2px',
              color: 'white',
              textTransform: 'uppercase',
              marginBottom: '4px'
            }}>
              OUR STUDIO
            </p>
            <p style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontStyle: 'italic',
              fontSize: '18px',
              color: 'white'
            }}>
              Stratix House
            </p>
          </div>

          {/* Middle Left */}
          <div className="max-w-xl">
            <h2
              className="uppercase tracking-tight mb-6"
              style={{
                fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(32px, 5vw, 56px)',
                lineHeight: '1',
                color: 'white',
                letterSpacing: '-1px'
              }}>
              WE HAVE A KNACK FOR CRAFTING UNFORGETTABLE EXPERIENCES
            </h2>
            <p style={{
              fontFamily: '"American Grotesk", Arial, sans-serif',
              fontSize: '14px',
              lineHeight: '1.7',
              color: 'rgba(255,255,255,0.8)',
              maxWidth: '500px'
            }}>
              Our creative space in the heart of Addis Ababa is where ideas come to life. It&apos;s a hub for collaboration, innovation, and the crafting of brand experiences that make a lasting impact across Ethiopia and beyond.
            </p>
          </div>

          {/* Bottom Left */}
          <div>
            <p style={{
              fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
              fontWeight: 700,
              fontSize: '14px',
              color: 'white',
              marginBottom: '4px'
            }}>
              Stratix House
            </p>
            <p style={{
              fontFamily: '"American Grotesk", Arial, sans-serif',
              fontSize: '13px',
              lineHeight: '1.6',
              color: 'rgba(255,255,255,0.7)'
            }}>
              Addis Ababa, Ethiopia<br />
              info@stratixstudio.com
            </p>
          </div>
        </div>
      </div>

      {/* Footer Container - Sticky at bottom, revealed when content scrolls up */}
      <div className="sticky z-0 bottom-0 left-0 w-full bg-[rgb(22,24,27)]">
        {/* Main Footer CTA */}
        <section className="min-h-screen relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
            {/* Left Content */}
            <div className="flex flex-col justify-between p-8 lg:p-16 py-16 lg:py-24">
              {/* Top - Social Links & Tagline */}
              <div className="flex flex-wrap items-center gap-6 lg:gap-12">
                <a
                  href="https://instagram.com/stratixstudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:opacity-70 transition-opacity"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: '14px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase'
                  }}>
                  INSTAGRAM
                </a>
                <a
                  href="https://linkedin.com/company/stratixstudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:opacity-70 transition-opacity"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: '14px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase'
                  }}>
                  LINKEDIN
                </a>
                <div className="hidden lg:flex items-center gap-4 ml-auto">
                  <span style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: '14px',
                    letterSpacing: '1px',
                    color: 'white',
                    textTransform: 'uppercase'
                  }}>
                    WE ARE STRATIX
                  </span>
                  <span style={{
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    fontStyle: 'italic',
                    fontSize: '14px',
                    color: 'rgba(255,255,255,0.7)'
                  }}>
                    A Design-Led Culture Agency
                  </span>
                </div>
              </div>

              {/* Middle - Big CTA */}
              <div>
                <h2
                  className="uppercase tracking-tight mb-12"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: 'clamp(60px, 14vw, 180px)',
                    lineHeight: '0.85',
                    color: 'white',
                    letterSpacing: '-2px'
                  }}>
                  READY TO TALK?<br />GET IN TOUCH
                </h2>

                <div className="mb-8">
                  <p style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: '14px',
                    letterSpacing: '2px',
                    color: 'white',
                    textTransform: 'uppercase',
                    marginBottom: '16px'
                  }}>
                    ETHIOPIA / AFRICA / GLOBAL
                  </p>

                  <a
                    href="mailto:info@stratixstudio.com"
                    className="inline-flex items-center gap-3 text-white hover:opacity-70 transition-opacity mb-3"
                    style={{
                      fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                      fontWeight: 900,
                      fontSize: 'clamp(16px, 2vw, 20px)',
                      letterSpacing: '1px',
                      textTransform: 'uppercase'
                    }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    INFO@STRATIXSTUDIO.COM
                  </a>

                  <div>
                    <a href="tel:+251911000000" className="block text-white/70 hover:text-white transition-colors" style={{
                      fontFamily: '"American Grotesk", Arial, sans-serif',
                      fontSize: '15px',
                      textDecoration: 'underline',
                      textUnderlineOffset: '3px'
                    }}>
                      +251 911 000 000
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom - Empty for alignment */}
              <div></div>
            </div>

            {/* Right - Tilted Image */}
            <div className="hidden lg:flex items-center justify-center p-8 lg:p-16">
              <div
                className="relative w-[400px] h-[600px] rounded-2xl overflow-hidden"
                style={{ transform: 'rotate(6deg)' }}
              >
                <Image
                  src="/carousel-3-wide.png"
                  alt="Stratix Work"
                  fill
                  className="object-cover"
                  sizes="400px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Copyright Footer */}
        <footer className="border-t border-white/10 px-8 lg:px-16 py-8">
          <div className="max-w-7xl mx-auto">
            <p style={{
              fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
              fontWeight: 900,
              fontSize: '14px',
              color: 'white',
              letterSpacing: '1px'
            }}>
              © 2025 STRATIX STUDIO
            </p>
          </div>
        </footer>
      </div>

    </div>
  );
}
