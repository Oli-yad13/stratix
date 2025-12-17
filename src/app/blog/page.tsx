"use client";

import { useRef, useState, useEffect, memo } from "react";
import Navbar from "@/components/Navbar";
import StickyFooter from "@/components/StickyFooter";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Scramble Text Component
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
      className="text-[#1a1a2e] hover:text-[#1a1a2e] transition-colors duration-300 cursor-pointer"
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

const categories = ["Show All", "Branding", "Digital", "Campaigns", "Events", "Production", "Strategy"];

export default function BlogPage() {
  const containerRef = useRef(null);
  const separatorRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState("Show All");

  const featuredPost = blogPosts[1];
  const filteredPosts = selectedCategory === "Show All"
    ? blogPosts.filter(post => post.id !== featuredPost.id)
    : blogPosts.filter(post => post.category.includes(selectedCategory) && post.id !== featuredPost.id);

  useGSAP(() => {
    const separator = separatorRef.current;
    if (!separator) return;

    const lines = separator.querySelectorAll('.separator-line');

    lines.forEach((line, index) => {
      gsap.fromTo(
        line,
        {
          scaleX: 0,
          transformOrigin: 'left center'
        },
        {
          scaleX: 1,
          duration: 0.8,
          delay: index * 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: separator,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    gsap.from('.blog-card', {
      y: 60,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.blog-grid',
        start: 'top 75%',
        toggleActions: 'play none none none'
      }
    });

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="min-h-screen bg-[#FAFAFA]">
      <Navbar variant="light" />

      {/* Top Padding */}
      <div style={{ paddingTop: 'clamp(120px, 15vh, 180px)' }} />

      <main className="relative">
        {/* Page Title */}
        <div className="blog-content mb-10 md:mb-16 lg:mb-20" style={{ paddingLeft: 'clamp(32px, 6vw, 100px)', paddingRight: 'clamp(32px, 6vw, 100px)' }}>
          <h1
            style={{
              fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(60px, 10vw, 160px)',
              lineHeight: '0.9',
              letterSpacing: '-0.02em',
              color: '#1a1a2e',
              textTransform: 'uppercase'
            }}
          >
            Blog
          </h1>
        </div>

        {/* Featured Post Hero */}
        <div className="blog-content" style={{ marginBottom: 'clamp(80px, 12vw, 160px)' }}>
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
                      <div className="text-center lg:text-right">
                        <p
                          style={{
                            fontFamily: '"American Grotesk", Arial, sans-serif',
                            fontSize: 'clamp(12px, 1.2vw, 14px)',
                            fontWeight: 600,
                            letterSpacing: '1px',
                            textTransform: 'uppercase',
                            color: '#1a1a2e',
                            lineHeight: '1.4'
                          }}
                        >
                          Learn More
                          <br />
                          <span style={{ opacity: 0.6 }}>Read Post</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Animated Line Separator */}
        <div ref={separatorRef} className="blog-content" style={{ paddingLeft: 'clamp(32px, 6vw, 100px)', paddingRight: 'clamp(32px, 6vw, 100px)', marginBottom: 'clamp(80px, 12vw, 140px)' }}>
          <div className="grid grid-cols-1 gap-1">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="separator-line h-[1px] bg-[#1a1a2e]"
                style={{ opacity: 0.3 }}
              />
            ))}
          </div>
        </div>

        {/* All Articles Grid */}
        <div className="blog-content" style={{ paddingLeft: 'clamp(32px, 6vw, 100px)', paddingRight: 'clamp(32px, 6vw, 100px)' }}>
          {/* Header with Category Filter */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 md:gap-0 mt-8 md:mt-12" style={{ marginBottom: 'clamp(56px, 9vw, 100px)' }}>
            {/* All articles heading */}
            <h2
              style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontWeight: 400,
                fontSize: 'clamp(40px, 8vw, 72px)',
                lineHeight: '1.1',
                letterSpacing: '-0.01em',
                color: '#1a1a2e'
              }}
            >
              All articles
            </h2>

            {/* Category Filter */}
            <div className="flex items-center gap-4 md:gap-5 lg:gap-7 xl:gap-9 flex-wrap md:flex-nowrap">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`uppercase tracking-wider transition-all duration-300 relative ${
                    selectedCategory === category
                      ? 'text-[#1a1a2e]'
                      : 'text-[#1a1a2e]/40 hover:text-[#1a1a2e]'
                  }`}
                  style={{
                    fontFamily: '"American Grotesk", Arial, sans-serif',
                    fontWeight: selectedCategory === category ? 600 : 500,
                    fontSize: 'clamp(13px, 1.2vw, 16px)',
                  }}
                >
                  {category}
                  {selectedCategory === category && (
                    <span
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#1a1a2e]"
                      style={{ width: '100%' }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Blog Grid */}
          <div className="blog-grid grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-20 md:gap-y-28 lg:gap-y-32" style={{ paddingBottom: 'clamp(80px, 10vw, 160px)' }}>
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="blog-card group block"
              >
                {/* Image with Overlay Title */}
                <div className="aspect-[4/3] relative overflow-hidden rounded-2xl mb-8">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Large Title Overlay on Image */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <h3
                      className="text-white uppercase mb-0 group-hover:opacity-90 transition-opacity"
                      style={{
                        fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                        fontWeight: 900,
                        fontSize: 'clamp(32px, 5vw, 72px)',
                        lineHeight: '0.9',
                        letterSpacing: '-1px',
                        textShadow: '0 2px 20px rgba(0,0,0,0.5)',
                        transform: 'translateY(0)',
                        transition: 'transform 0.3s ease'
                      }}
                    >
                      {post.title.split(':')[0].split('–')[0].trim()}
                    </h3>
                  </div>
                </div>

                {/* Content Below Image */}
                <div className="space-y-6">
                  {/* Date */}
                  <p
                    style={{
                      fontFamily: '"American Grotesk", Arial, sans-serif',
                      fontSize: 'clamp(12px, 1.2vw, 14px)',
                      fontWeight: 500,
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      color: '#1a1a2e',
                      opacity: 0.5,
                      marginBottom: 'clamp(16px, 2vw, 24px)'
                    }}
                  >
                    {post.date}
                  </p>

                  {/* Title */}
                  <h3
                    className="group-hover:opacity-70 transition-opacity"
                    style={{
                      fontFamily: '"American Grotesk", Arial, sans-serif',
                      fontWeight: 400,
                      fontSize: 'clamp(24px, 3vw, 40px)',
                      lineHeight: '1.2',
                      letterSpacing: '-0.01em',
                      color: '#1a1a2e',
                      marginBottom: 'clamp(20px, 2.5vw, 32px)'
                    }}
                  >
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p
                    style={{
                      fontFamily: '"American Grotesk", Arial, sans-serif',
                      fontSize: 'clamp(16px, 1.8vw, 20px)',
                      lineHeight: '1.7',
                      color: '#1a1a2e',
                      opacity: 0.7,
                      marginBottom: 'clamp(24px, 3vw, 32px)'
                    }}
                  >
                    {post.excerpt}
                  </p>

                  {/* Learn More Link */}
                  <div className="inline-flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                    <ScrambleText text="LEARN MORE" />
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="group-hover:translate-x-1 transition-transform duration-300"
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
              </Link>
            ))}
          </div>
        </div>
      </main>

      <StickyFooter />
    </div>
  );
}

