"use client";

import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AboutPage() {
  const container = useRef(null);
  const heroRef = useRef(null);
  const storyRef = useRef(null);

  useGSAP(() => {
    // Hero animations
    gsap.from(".hero-title", {
      opacity: 0,
      y: 100,
      duration: 1.2,
      ease: "power4.out",
      stagger: 0.1
    });

    gsap.from(".hero-tagline", {
      opacity: 0,
      y: 50,
      duration: 1,
      delay: 0.5,
      ease: "power3.out"
    });

    // Scroll-triggered animations for sections
    const sections = gsap.utils.toArray(".fade-in-section");
    sections.forEach((section: any) => {
      gsap.from(section, {
        opacity: 0,
        y: 80,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });
    });

    // Service cards hover and scroll animations
    const cards = gsap.utils.toArray(".service-card");
    cards.forEach((card: any, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 60,
        duration: 0.8,
        delay: i * 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });
    });

    // Team member cards
    const teamCards = gsap.utils.toArray(".team-card");
    teamCards.forEach((card: any, i) => {
      gsap.from(card, {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        delay: i * 0.1,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });
    });

    // Values animation
    const values = gsap.utils.toArray(".value-item");
    values.forEach((value: any, i) => {
      gsap.from(value, {
        opacity: 0,
        x: i % 2 === 0 ? -60 : 60,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: value,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      });
    });

  }, { scope: container });

  return (
    <div ref={container} className="min-h-screen bg-[#FAFAFA]">
      <div style={{ paddingTop: '0.5rem' }}>
        <Navbar />
      </div>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{ paddingTop: 'clamp(3rem, 8vh, 6rem)' }}>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="hero-title uppercase tracking-tight mb-6"
            style={{
              fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(60px, 12vw, 200px)',
              lineHeight: 'clamp(56px, 11vw, 180px)',
              color: 'rgb(14, 22, 35)',
              letterSpacing: '-2px'
            }}>
            <span className="block hero-title">WE ARE</span>
            <span className="block hero-title" style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>STRATIX STUDIO</span>
          </h1>
          <p className="hero-tagline text-[#1a1a2e] max-w-3xl mx-auto"
            style={{
              fontFamily: '"American Grotesk", Arial, sans-serif',
              fontSize: 'clamp(20px, 3.5vw, 36px)',
              lineHeight: 'clamp(28px, 4.5vw, 44px)',
              fontWeight: 400
            }}>
            A design-thinking agency transforming brands through strategic creativity and measurable results.
          </p>
        </div>

        {/* Decorative gradient background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Story Section */}
      <section ref={storyRef} className="fade-in-section py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="uppercase tracking-tight mb-6"
                style={{
                  fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(40px, 7vw, 80px)',
                  lineHeight: 'clamp(40px, 7vw, 75px)',
                  color: 'rgb(14, 22, 35)',
                  letterSpacing: '-1px'
                }}>
                Our Story
              </h2>
              <div className="space-y-6"
                style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: 'clamp(16px, 2vw, 20px)',
                  lineHeight: 'clamp(26px, 3vw, 32px)',
                  color: '#1a1a2e'
                }}>
                <p>
                  Founded in <strong>Addis Ababa, Ethiopia</strong>, Stratix Studio emerged from a simple belief: 
                  every brand has a unique story waiting to be told through thoughtful design and strategic thinking.
                </p>
                <p>
                  We're not just another creative agency. We're a collective of strategists, designers, and innovators 
                  who believe that great design is born from deep understanding, rigorous research, and collaborative exploration.
                </p>
                <p>
                  In a world overloaded with noise, brands don't win by chasing attention—they earn it. 
                  That's why we focus on <strong>design thinking</strong> as our core methodology, 
                  ensuring every project is grounded in user needs, business goals, and market realities.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <span className="text-white text-6xl font-bold opacity-20">STRATIX</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="fade-in-section py-20 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <h2 className="uppercase tracking-tight mb-4 text-center"
            style={{
              fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(40px, 7vw, 80px)',
              lineHeight: 'clamp(40px, 7vw, 75px)',
              color: 'rgb(14, 22, 35)',
              letterSpacing: '-1px'
            }}>
            What We Do
          </h2>
          <p className="text-center mb-16 max-w-3xl mx-auto"
            style={{
              fontFamily: '"American Grotesk", Arial, sans-serif',
              fontSize: 'clamp(16px, 2vw, 20px)',
              lineHeight: 'clamp(26px, 3vw, 32px)',
              color: '#1a1a2e'
            }}>
            We combine strategic thinking with creative execution to deliver solutions that resonate, engage, and drive results.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="service-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100 hover:border-purple-200">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="uppercase mb-3"
                style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(20px, 3vw, 28px)',
                  color: 'rgb(14, 22, 35)',
                  letterSpacing: '0.5px'
                }}>
                Brand Strategy
              </h3>
              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: '16px',
                lineHeight: '26px',
                color: '#4a5568'
              }}>
                We help you define your brand's unique position, voice, and visual identity that cuts through the noise.
              </p>
            </div>

            {/* Service Card 2 */}
            <div className="service-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100 hover:border-blue-200">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="uppercase mb-3"
                style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(20px, 3vw, 28px)',
                  color: 'rgb(14, 22, 35)',
                  letterSpacing: '0.5px'
                }}>
                Design Thinking
              </h3>
              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: '16px',
                lineHeight: '26px',
                color: '#4a5568'
              }}>
                Human-centered design methodology that solves complex problems through empathy, ideation, and iteration.
              </p>
            </div>

            {/* Service Card 3 */}
            <div className="service-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100 hover:border-indigo-200">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="uppercase mb-3"
                style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(20px, 3vw, 28px)',
                  color: 'rgb(14, 22, 35)',
                  letterSpacing: '0.5px'
                }}>
                Digital Experiences
              </h3>
              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: '16px',
                lineHeight: '26px',
                color: '#4a5568'
              }}>
                Websites, apps, and digital products designed to engage users and drive meaningful interactions.
              </p>
            </div>

            {/* Service Card 4 */}
            <div className="service-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100 hover:border-pink-200">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-600 to-rose-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <h3 className="uppercase mb-3"
                style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(20px, 3vw, 28px)',
                  color: 'rgb(14, 22, 35)',
                  letterSpacing: '0.5px'
                }}>
                Marketing & Content
              </h3>
              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: '16px',
                lineHeight: '26px',
                color: '#4a5568'
              }}>
                Strategic campaigns and compelling content that tell your story and build lasting connections.
              </p>
            </div>

            {/* Service Card 5 */}
            <div className="service-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100 hover:border-green-200">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-600 to-teal-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="uppercase mb-3"
                style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(20px, 3vw, 28px)',
                  color: 'rgb(14, 22, 35)',
                  letterSpacing: '0.5px'
                }}>
                Research & Insights
              </h3>
              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: '16px',
                lineHeight: '26px',
                color: '#4a5568'
              }}>
                Data-driven insights and user research that inform every strategic decision we make.
              </p>
            </div>

            {/* Service Card 6 */}
            <div className="service-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100 hover:border-orange-200">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="uppercase mb-3"
                style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(20px, 3vw, 28px)',
                  color: 'rgb(14, 22, 35)',
                  letterSpacing: '0.5px'
                }}>
                Innovation Consulting
              </h3>
              <p style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: '16px',
                lineHeight: '26px',
                color: '#4a5568'
              }}>
                Future-focused strategies that help organizations adapt, innovate, and thrive in changing markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="fade-in-section py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="uppercase tracking-tight mb-4 text-center"
            style={{
              fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(40px, 7vw, 80px)',
              lineHeight: 'clamp(40px, 7vw, 75px)',
              color: 'rgb(14, 22, 35)',
              letterSpacing: '-1px'
            }}>
            Our Approach
          </h2>
          <p className="text-center mb-16 max-w-3xl mx-auto"
            style={{
              fontFamily: '"American Grotesk", Arial, sans-serif',
              fontSize: 'clamp(16px, 2vw, 20px)',
              lineHeight: 'clamp(26px, 3vw, 32px)',
              color: '#1a1a2e'
            }}>
            The Design Thinking Process: A systematic approach to solving problems through creativity and collaboration.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { number: "01", title: "Empathize", desc: "Understanding users and their needs through research and observation" },
              { number: "02", title: "Define", desc: "Clarifying the problem and setting clear objectives" },
              { number: "03", title: "Ideate", desc: "Generating creative solutions through brainstorming" },
              { number: "04", title: "Prototype", desc: "Building tangible representations to test ideas" },
              { number: "05", title: "Test", desc: "Validating solutions and gathering feedback" }
            ].map((step, index) => (
              <div key={index} className="value-item text-center group">
                <div className="text-6xl font-bold mb-4 bg-gradient-to-br from-purple-600 to-blue-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif'
                  }}>
                  {step.number}
                </div>
                <h3 className="uppercase mb-3"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: '20px',
                    color: 'rgb(14, 22, 35)',
                    letterSpacing: '0.5px'
                  }}>
                  {step.title}
                </h3>
                <p style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: '14px',
                  lineHeight: '22px',
                  color: '#4a5568'
                }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="fade-in-section py-20 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <h2 className="uppercase tracking-tight mb-16 text-center"
            style={{
              fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(40px, 7vw, 80px)',
              lineHeight: 'clamp(40px, 7vw, 75px)',
              color: 'rgb(14, 22, 35)',
              letterSpacing: '-1px'
            }}>
            Our Values
          </h2>

          <div className="space-y-8">
            {[
              { 
                title: "Human-Centered", 
                desc: "We put people at the heart of everything we do. Understanding human needs, behaviors, and emotions drives our creative process.",
                gradient: "from-purple-600 to-blue-600"
              },
              { 
                title: "Strategic Creativity", 
                desc: "Beautiful design is our baseline. We combine aesthetics with strategy to create solutions that are both stunning and effective.",
                gradient: "from-blue-600 to-cyan-600"
              },
              { 
                title: "Collaborative Spirit", 
                desc: "The best ideas emerge from diverse perspectives. We work closely with our clients as partners, not vendors.",
                gradient: "from-indigo-600 to-purple-600"
              },
              { 
                title: "Measurable Impact", 
                desc: "We're accountable for results. Every project is tracked, measured, and optimized to ensure it delivers real business value.",
                gradient: "from-pink-600 to-rose-600"
              }
            ].map((value, index) => (
              <div key={index} className="value-item bg-white rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <h3 className={`uppercase bg-gradient-to-r ${value.gradient} bg-clip-text text-transparent`}
                    style={{
                      fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                      fontWeight: 900,
                      fontSize: 'clamp(32px, 5vw, 48px)',
                      letterSpacing: '0.5px',
                      minWidth: '280px'
                    }}>
                    {value.title}
                  </h3>
                  <p className="flex-1"
                    style={{
                      fontFamily: '"American Grotesk", Arial, sans-serif',
                      fontSize: 'clamp(16px, 2vw, 20px)',
                      lineHeight: 'clamp(26px, 3vw, 32px)',
                      color: '#1a1a2e'
                    }}>
                    {value.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="fade-in-section relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="uppercase tracking-tight mb-6 text-white"
            style={{
              fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(40px, 8vw, 90px)',
              lineHeight: 'clamp(40px, 8vw, 85px)',
              letterSpacing: '-1px'
            }}>
            Ready to Create Something Amazing?
          </h2>
          <p className="text-white/90 mb-10 max-w-2xl mx-auto"
            style={{
              fontFamily: '"American Grotesk", Arial, sans-serif',
              fontSize: 'clamp(18px, 2.5vw, 24px)',
              lineHeight: 'clamp(28px, 3.5vw, 36px)'
            }}>
            Let's collaborate to transform your vision into reality. Get in touch and let's start the conversation.
          </p>
          <Link 
            href="/"
            className="inline-flex items-center gap-3 bg-white text-purple-900 px-10 py-5 rounded-full font-bold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-2xl"
            style={{
              fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
              fontSize: '20px',
              letterSpacing: '1px'
            }}>
            GET IN TOUCH
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0E1623] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p style={{
            fontFamily: '"American Grotesk", Arial, sans-serif',
            fontSize: '14px',
            color: '#9ca3af'
          }}>
            © 2024 Stratix Studio. All rights reserved. | Addis Ababa, Ethiopia
          </p>
        </div>
      </footer>
    </div>
  );
}
