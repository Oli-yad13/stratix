"use client";

import Navbar from "@/components/Navbar";
import HeroImageLoop from "@/components/HeroImageLoop";
import StratixStoryScroll from "@/components/StratixStoryScroll";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import WorkShowcase from "@/components/WorkShowcase";
import StickyFooter from "@/components/StickyFooter";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(useGSAP);

interface BlogPost {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  category: string[];
  slug: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    date: "Dec 15, 2024",
    title: "Radiance Fest 2025: Celebrating Beauty and Wellness in Ethiopia",
    excerpt: "Behind the scenes of Ethiopia's premier beauty and wellness festival. How strategic communications and influencer partnerships drove record attendance and engagement.",
    category: ["Events", "Campaigns"],
    slug: "radiance-fest-2025-beauty-wellness-ethiopia",
    image: "/RADIANCE/post 14-1-01_clean.png"
  },
  {
    id: "2",
    date: "Nov 28, 2024",
    title: "Africa Climate Summit: Digital Strategy for Continental Impact",
    excerpt: "How we delivered end-to-end communications support for ACS2, generating 8.5 million impressions and 200% follower growth through strategic content and real-time coverage.",
    category: ["Digital", "Strategy"],
    slug: "africa-climate-summit-digital-strategy",
    image: "/ACS2/Acs  successfully adopted.-01-01-01.jpg"
  },
  {
    id: "3",
    date: "Nov 10, 2024",
    title: "African Maritime Conference: Building a Continental Brand from Scratch",
    excerpt: "From logo design to livestream coverage—the complete story of launching AMC 2025. How comprehensive branding and media relations secured coverage from 30+ outlets.",
    category: ["Branding", "Events"],
    slug: "african-maritime-conference-brand-launch",
    image: "/AMC Static (1)/AMC 18.png"
  },
  {
    id: "4",
    date: "Oct 22, 2024",
    title: "The Power of Grassroots Marketing: Reaching 3 Million Ethiopian Farmers",
    excerpt: "How STRATIX activated three million farmers across 300 woredas in three months. A case study in large-scale field marketing and community engagement.",
    category: ["Campaigns", "Strategy"],
    slug: "grassroots-marketing-ethiopian-farmers",
    image: "/Ethiopia-Marketing-Activity-Album/field-visit/field-visit-005.jpeg"
  },
  {
    id: "5",
    date: "Sep 18, 2024",
    title: "Climate Action Communication: Lessons from Continental Summits",
    excerpt: "Strategic insights from managing communications for Africa's largest climate diplomacy event. How to align messaging across governments, organizations, and global audiences.",
    category: ["Strategy", "Digital"],
    slug: "climate-action-communication-continental-summits",
    image: "/ACS2/acs the grand ethio dam-01.jpg"
  },
  {
    id: "6",
    date: "Aug 30, 2024",
    title: "Event Production Excellence: Creating Memorable Brand Experiences",
    excerpt: "The art and science of festival production. How attention to detail, strategic content, and live coverage transform events into lasting brand moments.",
    category: ["Events", "Production"],
    slug: "event-production-excellence-brand-experiences",
    image: "/AMC Static (1)/DSC09190.jpg"
  },
  {
    id: "7",
    date: "Aug 15, 2024",
    title: "Maritime Sector Branding: Positioning Africa on the Global Stage",
    excerpt: "Breaking down the branding strategy behind AMC 2025. How strategic design and messaging helped establish a new continental platform for maritime dialogue.",
    category: ["Branding"],
    slug: "maritime-sector-branding-africa-global-stage",
    image: "/AMC Static (1)/DSC02266.jpg"
  },
  {
    id: "8",
    date: "Jul 25, 2024",
    title: "Rural Activation at Scale: Field Marketing Best Practices",
    excerpt: "Practical lessons from activating thousands of farmers across Ethiopia. What works in rural marketing, from training agents to measuring impact.",
    category: ["Campaigns"],
    slug: "rural-activation-scale-field-marketing",
    image: "/Ethiopia-Marketing-Activity-Album/field-visit/field-visit-008.jpeg"
  }
];

export default function Home() {
  const container = useRef(null);
  const separatorRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const featuredPost = blogPosts[1];

  const heroImages1 = [
    '/IMG-20250726-WA0111.jpg',
    '/images/alx_clean.png',
    '/Ethiopia-Marketing-Activity-Album/consortium-launch/consortium-launch-hero.jpg',
    '/Copy of Copy of STRATIX Profile 3.3 Working filw/33.jpg',
    '/AMC Static (1)/DSC00564.jpg',
  ];

  // Refs for hero animation
  const titlePart1Ref = useRef<HTMLSpanElement>(null);
  const titlePart2Ref = useRef<HTMLSpanElement>(null);
  const titlePart3Ref = useRef<HTMLSpanElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Initial State for Hero Animation elements
    gsap.set([titlePart1Ref.current, titlePart2Ref.current, titlePart3Ref.current, heroImageRef.current], {
      y: 100,
      autoAlpha: 0
    });

    // Animate Hero Elements
    // Delay slightly to account for loading screen transition if it happened
    const timeline = gsap.timeline({ delay: 0.5 });

    timeline.to([titlePart1Ref.current, titlePart2Ref.current, titlePart3Ref.current], {
      y: 0,
      autoAlpha: 1,
      duration: 1.2,
      stagger: 0.1,
      ease: "power3.out"
    })
      .to(heroImageRef.current, {
        y: 0,
        autoAlpha: 1,
        rotate: -6, // Ensure it lands on the correct rotation
        duration: 1.2,
        ease: "back.out(1.2)"
      }, "-=1.0");


    // Responsive GSAP setups (existing code)
    mm.add("(max-width: 768px)", () => {
      // Mobile adjustments - MUCH BIGGER TEXT
      gsap.set(".main-h1", {
        fontSize: "clamp(60px, 17vw, 140px)",
        lineHeight: "clamp(56px, 16vw, 130px)",
        letterSpacing: "-1.5px",
        fontWeight: "900",
        color: "rgb(14, 22, 35)"
      });

      // Hero image on mobile - proportionally larger
      gsap.set(".hero-img", {
        width: "clamp(100px, 22vw, 150px)",
        height: "clamp(100px, 22vw, 150px)",
        marginTop: "0px",
        marginLeft: "12px",
        marginRight: "12px",
        borderWidth: "4px",
        display: "inline-block",
        force3D: false
      });

      // Description section - mobile: smaller text, bottom left positioning
      gsap.set(".hero-description", {
        marginTop: "2rem",
        paddingRight: "1.5rem",
        paddingLeft: "0rem",
        maxWidth: "90%",
        force3D: false
      });

      gsap.set(".hero-description p", {
        fontSize: "clamp(16px, 4.5vw, 22px)",
        lineHeight: "clamp(20px, 5.5vw, 28px)",
        fontWeight: "400",
        force3D: false
      });

      // Mobile-specific: stack the title properly
      gsap.set(".hero-title-wrapper", {
        display: "block",
        force3D: false
      });

      // Push hero section down from navbar
      gsap.set(".hero-section-mobile", {
        paddingTop: "clamp(6rem, 15vh, 10rem)",
        force3D: false
      });
    });

    // Medium breakpoint (tablet)
    mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
      // Typography slightly smaller but still bold
      gsap.set(".main-h1", {
        fontSize: "clamp(140px, 13vw, 240px)",
        lineHeight: "clamp(120px, 11vw, 210px)",
        letterSpacing: "-1px",
        force3D: false
      });

      // Hero image on tablet
      gsap.set(".hero-img", {
        width: "clamp(140px, 11vw, 220px)",
        height: "clamp(140px, 11vw, 220px)",
        marginTop: "-0.25rem",
        force3D: false
      });

      // Description drops below, fixed typography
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

    // Desktop breakpoint (large screens)
    mm.add("(min-width: 1024px)", () => {
      gsap.set(".main-h1", {
        fontSize: "clamp(180px, 12.5vw, 560px)",
        lineHeight: "clamp(160px, 11vw, 500px)",
        letterSpacing: "-1.5px",
        force3D: false
      });

      // Hero image on desktop
      gsap.set(".hero-img", {
        width: "clamp(190px, 12vw, 320px)",
        height: "clamp(190px, 12vw, 320px)",
        marginTop: "-0.35rem",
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

  // Wave animation on separator lines
  useEffect(() => {
    if (!separatorRef.current || !linesRef.current) return;

    const lines = linesRef.current.querySelectorAll('.animated-line');
    const separator = separatorRef.current;
    const container = linesRef.current;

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
  }, []);

  return (
    <div className="bg-[#FAFAFA]">
      <div ref={container} className="relative z-10 min-h-screen bg-[#FAFAFA]">
        <div style={{ paddingTop: '0.5rem' }}>
          <Navbar />
        </div>

        {/* Hero Section */}
        <section className="hero-section-mobile relative flex items-start px-4 sm:px-4 lg:px-4" style={{ paddingTop: 'clamp(6rem, 12vh, 12rem)', paddingBottom: 'clamp(6rem, 15vh, 10rem)', minHeight: '60vh' }}>
          <div className="w-full">
            <div className="relative" style={{ paddingLeft: 'clamp(0.75rem, 3vw, 4rem)', paddingRight: 'clamp(0.75rem, 3vw, 2rem)' }}>
              {/* Large Typography with custom layout */}
              <div className="relative">
                <h1
                  className="main-h1 tracking-tight relative"
                  style={{
                    fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
                    fontWeight: 900,
                    color: 'rgb(14, 22, 35)',
                    fontSize: 'clamp(80px, 12vw, 365px)',
                    lineHeight: 'clamp(64px, 10vw, 290px)'
                  }}
                >
                  {/* Mobile layout: Image between "The" and "Creative-Ops" */}
                  <div className="md:hidden hero-title-wrapper relative flex items-center gap-2 sm:gap-4 flex-wrap">
                    <span className="relative z-30 whitespace-nowrap">The</span>
                    <HeroImageLoop
                      images={heroImages1}
                      interval={4000}
                      className="hero-img relative bg-gray-200 border-4 border-white -rotate-6 z-0"
                      style={{
                        display: 'inline-block',
                        verticalAlign: 'middle',
                        width: 'clamp(100px, 12vw, 320px)',
                        height: 'clamp(100px, 12vw, 320px)',
                        marginTop: 'clamp(-10px, -1vw, -20px)',
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15), 0 4px 8px rgba(0, 0, 0, 0.1)',
                        borderRadius: '2px'
                      }}
                    />
                    <span className="relative z-30 whitespace-nowrap">Creative-Ops</span>
                  </div>
                  <div className="md:hidden relative">
                    <span className="relative z-30">Engine</span>
                  </div>

                  {/* Desktop layout: Image after "Engine" on second line */}
                  <div className="hidden md:block">
                    <div className="relative">
                      <span ref={titlePart1Ref} className="relative z-30 inline-block">The <span className="whitespace-nowrap">Creative-Ops</span></span>
                    </div>
                    <div className="relative flex items-center gap-2 sm:gap-4">
                      <span ref={titlePart2Ref} className="relative z-30 inline-block">Engine</span>
                      <div ref={heroImageRef} className="inline-block relative">
                        <HeroImageLoop
                          images={heroImages1}
                          interval={4000}
                          className="hero-img relative bg-gray-200 border-4 border-white -rotate-6 z-0"
                          style={{
                            display: 'inline-block',
                            verticalAlign: 'middle',
                            width: 'clamp(100px, 12vw, 320px)',
                            height: 'clamp(100px, 12vw, 320px)',
                            marginTop: 'clamp(-10px, -1vw, -20px)',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15), 0 4px 8px rgba(0, 0, 0, 0.1)',
                            borderRadius: '2px'
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </h1>
              </div>

              {/* Description - Responsive positioning, exact on desktop */}
              <div
                className="hero-description relative lg:absolute lg:right-4 flex flex-col gap-4 sm:gap-6 max-w-full lg:max-w-[400px] lg:mt-0 lg:top-[clamp(400px,50vh,450px)] mb-24 sm:mb-32 md:mb-40 lg:mb-0"
                style={{
                  zIndex: 50,
                  marginTop: 'clamp(-2rem, -4vw, 0rem)',
                }}
              >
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
              </div>
            </div>
          </div>
        </section>

        {/* STRATIX Story Horizontal Scroll Section */}
        <div style={{ marginTop: 'clamp(6rem, 12vw, 3cm)' }}>
          <StratixStoryScroll />
        </div>

        {/* Spacer between carousel and work showcase */}
        <div className="h-32 md:h-40 lg:h-48" />
      </div>

      {/* Work Showcase Section */}
      <div className="relative z-10 bg-[#FAFAFA]">
        <WorkShowcase />
      </div>

      {/* Featured Blog Section */}
      <div className="relative z-10 bg-[#FAFAFA]" style={{ paddingTop: '0px', marginTop: 'clamp(-160px, -16vw, -240px)', paddingBottom: 'clamp(80px, 10vw, 160px)' }}>
        {/* Animated Line Separator with BLOG text */}
        <div
          ref={separatorRef}
          className="relative"
          style={{
            paddingLeft: 'clamp(32px, 6vw, 100px)',
            paddingRight: 'clamp(32px, 6vw, 100px)',
            marginBottom: 'clamp(40px, 6vw, 80px)'
          }}
        >
          {/* BLOG text - top left */}
          <div
            style={{
              fontFamily: '"American Grotesk", Arial, sans-serif',
              fontSize: 'clamp(14px, 1.5vw, 18px)',
              fontWeight: 400,
              color: '#1a1a2e',
              textTransform: 'uppercase',
              marginBottom: 'clamp(20px, 3vw, 30px)'
            }}
          >
            BLOG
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

        {/* Featured Blog Heading */}
        <div style={{ paddingLeft: 'clamp(32px, 6vw, 100px)', paddingRight: 'clamp(32px, 6vw, 100px)', marginBottom: 'clamp(40px, 6vw, 80px)' }}>
          <h2
            style={{
              fontFamily: '"Ppneuemontreal", Arial, sans-serif',
              fontWeight: 400,
              fontSize: '93px',
              lineHeight: '84px',
              color: 'rgb(26, 26, 26)',
              textTransform: 'uppercase'
            }}
          >
            FEATURED BLOG
          </h2>
        </div>

        <div className="blog-content">
          <Link href={`/blog/${featuredPost.slug}`} className="group block">
            <div className="flex flex-col gap-20 md:gap-24 lg:gap-28">
              {/* Featured Image - Panoramic Hero - Wider with less padding */}
              <div style={{ paddingLeft: 'clamp(24px, 3vw, 50px)', paddingRight: 'clamp(24px, 3vw, 50px)' }}>
                <div className="w-full relative overflow-hidden rounded-[24px]" style={{ aspectRatio: 'clamp(1.3, 2.0, 2.0) / 1' }}>
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="95vw"
                    priority
                  />
                </div>
              </div>

              {/* Featured Content - Below Image */}
              <div style={{ paddingLeft: 'clamp(32px, 6vw, 100px)', paddingRight: 'clamp(32px, 6vw, 100px)' }}>
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-10 lg:gap-8">
                  {/* Left: Category Badge */}
                  <div className="lg:w-[18%] lg:flex-shrink-0">
                    {featuredPost.category.map((cat, i) => (
                      <div
                        key={i}
                        className="inline-flex items-center justify-center border border-[#1a1a2e]/50 rounded-lg bg-transparent hover:border-[#1a1a2e] transition-all duration-300 cursor-pointer"
                        style={{
                          fontFamily: '"American Grotesk", Arial, sans-serif',
                          fontWeight: 500,
                          fontSize: 'clamp(11px, 1.1vw, 14px)',
                          padding: '8px 16px',
                          letterSpacing: '0.5px',
                          color: '#1a1a2e',
                          textTransform: 'uppercase',
                          marginRight: i < featuredPost.category.length - 1 ? '8px' : '0'
                        }}
                      >
                        {cat}
                      </div>
                    ))}
                  </div>

                  {/* Center: Title & Excerpt */}
                  <div className="lg:flex-1 lg:max-w-[50%]">
                    <p
                      className="mb-3 md:mb-4"
                      style={{
                        fontFamily: '"American Grotesk", Arial, sans-serif',
                        fontSize: 'clamp(12px, 1.2vw, 15px)',
                        fontWeight: 500,
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        color: '#1a1a2e',
                        opacity: 0.5
                      }}
                    >
                      {featuredPost.date}
                    </p>
                    <h2
                      className="mb-5 md:mb-6 group-hover:opacity-70 transition-opacity"
                      style={{
                        fontFamily: '"American Grotesk", Arial, sans-serif',
                        fontWeight: 400,
                        fontSize: 'clamp(32px, 4.5vw, 56px)',
                        lineHeight: '1.15',
                        letterSpacing: '-0.01em',
                        color: '#1a1a2e'
                      }}
                    >
                      {featuredPost.title}
                    </h2>
                    <p
                      style={{
                        fontFamily: '"American Grotesk", Arial, sans-serif',
                        fontSize: 'clamp(16px, 1.8vw, 22px)',
                        lineHeight: '1.6',
                        color: '#1a1a2e',
                        opacity: 0.7
                      }}
                    >
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  {/* Right: CTA Button */}
                  <div className="lg:w-[18%] lg:flex-shrink-0 lg:text-right">
                    <div className="inline-flex flex-col items-start lg:items-end gap-2 group">
                      <div
                        className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#1a1a2e] flex items-center justify-center group-hover:bg-[#1a1a2e] transition-all duration-300"
                      >
                        <svg
                          className="w-6 h-6 md:w-7 md:h-7 group-hover:translate-x-1 transition-transform duration-300"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M5 12H19M19 12L12 5M19 12L12 19"
                            className="stroke-[#1a1a2e] group-hover:stroke-white transition-colors duration-300"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div className="flex flex-col items-start lg:items-end">
                        <span
                          className="text-[#1a1a2e] group-hover:opacity-70 transition-opacity"
                          style={{
                            fontFamily: '"American Grotesk", Arial, sans-serif',
                            fontSize: 'clamp(11px, 1.1vw, 13px)',
                            fontWeight: 600,
                            letterSpacing: '0.5px',
                            textTransform: 'uppercase'
                          }}
                        >
                          LEARN MORE
                        </span>
                        <span
                          className="text-[#1a1a2e] group-hover:opacity-70 transition-opacity"
                          style={{
                            fontFamily: '"American Grotesk", Arial, sans-serif',
                            fontSize: 'clamp(11px, 1.1vw, 13px)',
                            fontWeight: 600,
                            letterSpacing: '0.5px',
                            textTransform: 'uppercase'
                          }}
                        >
                          READ POST
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Blog Grid - First 3 Posts */}
        <div style={{ paddingLeft: 'clamp(32px, 6vw, 100px)', paddingRight: 'clamp(32px, 6vw, 100px)', marginTop: 'clamp(80px, 12vw, 160px)' }}>
          <div className="blog-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 md:gap-y-20 lg:gap-y-24">
            {blogPosts.filter(post => post.id !== featuredPost.id).slice(0, 3).map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="blog-card group block"
              >
                {/* Image */}
                <div className="aspect-[4/3] relative overflow-hidden rounded-2xl mb-6">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                {/* Date */}
                <p
                  className="mb-3"
                  style={{
                    fontFamily: '"American Grotesk", Arial, sans-serif',
                    fontSize: 'clamp(11px, 1.1vw, 13px)',
                    fontWeight: 500,
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    color: '#1a1a2e',
                    opacity: 0.5
                  }}
                >
                  {post.date}
                </p>

                {/* Title */}
                <h3
                  className="mb-4 group-hover:opacity-70 transition-opacity"
                  style={{
                    fontFamily: '"American Grotesk", Arial, sans-serif',
                    fontWeight: 400,
                    fontSize: 'clamp(22px, 2.5vw, 32px)',
                    lineHeight: '1.25',
                    letterSpacing: '-0.01em',
                    color: '#1a1a2e'
                  }}
                >
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p
                  style={{
                    fontFamily: '"American Grotesk", Arial, sans-serif',
                    fontSize: 'clamp(15px, 1.6vw, 18px)',
                    lineHeight: '1.6',
                    color: '#1a1a2e',
                    opacity: 0.7
                  }}
                >
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <StickyFooter />
    </div>
  );
}
