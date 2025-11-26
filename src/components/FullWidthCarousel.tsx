"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface CarouselSlide {
    image: string;
    mainText: string;
    category: string;
    index: number;
    total: number;
}

const slides: CarouselSlide[] = [
    {
        image: "/carousel-1-wide.png",
        mainText: "Defining brand purpose, positioning, and identity systems that resonate with audiences and drive business growth.",
        category: "BRAND STRATEGY",
        index: 1,
        total: 3
    },
    {
        image: "/carousel-2-wide-v2.png",
        mainText: "Producing compelling content, campaigns, and experiences across all channels - from concept to execution.",
        category: "CREATIVE PRODUCTION",
        index: 2,
        total: 3
    },
    {
        image: "/carousel-3-wide.png",
        mainText: "Designing and building digital platforms that engage users and elevate brands in the modern landscape.",
        category: "DIGITAL EXPERIENCE",
        index: 3,
        total: 3
    }
];

export default function FullWidthCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);
    const slidesRef = useRef<HTMLDivElement[]>([]);
    const marqueeRefs = useRef<HTMLDivElement[]>([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const isInitializedRef = useRef(false);
    const scrollVelocityRef = useRef(0);
    const lastScrollYRef = useRef(0);

    // Auto-advance slides every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    // Track scroll velocity for marquee control
    useEffect(() => {
        let rafId: number;

        const updateScrollVelocity = () => {
            const currentScrollY = window.scrollY;
            scrollVelocityRef.current = currentScrollY - lastScrollYRef.current;
            lastScrollYRef.current = currentScrollY;
            rafId = requestAnimationFrame(updateScrollVelocity);
        };

        rafId = requestAnimationFrame(updateScrollVelocity);

        return () => {
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    // GSAP fade animation for slides
    useGSAP(() => {
        if (!containerRef.current || slidesRef.current.length === 0) return;

        const ctx = gsap.context(() => {
            if (!isInitializedRef.current) {
                // Initialize: show first slide, hide others
                slidesRef.current.forEach((slide, index) => {
                    if (slide) {
                        if (index === 0) {
                            gsap.set(slide, {
                                opacity: 1,
                                zIndex: 1
                            });
                        } else {
                            gsap.set(slide, {
                                opacity: 0,
                                zIndex: 0
                            });
                        }
                    }
                });
                isInitializedRef.current = true;
            } else {
                // Subsequent transitions: smooth fade
                slidesRef.current.forEach((slide, index) => {
                    if (slide) {
                        if (index === currentSlide) {
                            // New slide: fade in
                            gsap.to(slide, {
                                opacity: 1,
                                zIndex: 1,
                                duration: 1.2,
                                ease: "power2.inOut"
                            });
                        } else {
                            // Previous slide: fade out
                            gsap.to(slide, {
                                opacity: 0,
                                zIndex: 0,
                                duration: 1.2,
                                ease: "power2.inOut"
                            });
                        }
                    }
                });
            }
        }, containerRef);

        return () => ctx.revert();
    }, { scope: containerRef, dependencies: [currentSlide] });

    // Marquee slide transitions (vertical movement)
    useGSAP(() => {
        if (marqueeRefs.current.length === 0) return;

        const ctx = gsap.context(() => {
            marqueeRefs.current.forEach((marquee, index) => {
                if (marquee) {
                    if (index === currentSlide) {
                        // Incoming: start from below, expand and rise
                        gsap.fromTo(marquee,
                            {
                                y: 200,
                                scaleY: 0.05,
                                opacity: 0
                            },
                            {
                                y: 0,
                                scaleY: 1,
                                opacity: 1,
                                duration: 2,
                                ease: "power4.out",
                                delay: 0.3
                            }
                        );
                    } else {
                        // Outgoing: compress and move up
                        gsap.to(marquee, {
                            y: -200,
                            scaleY: 0.05,
                            opacity: 0,
                            duration: 2,
                            ease: "power4.in"
                        });
                    }
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, { scope: containerRef, dependencies: [currentSlide] });

    // Scroll-responsive marquee control
    useGSAP(() => {
        if (!containerRef.current || marqueeRefs.current.length === 0) return;

        const ctx = gsap.context(() => {
            let isInView = false;

            ScrollTrigger.create({
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                onEnter: () => { isInView = true; },
                onLeave: () => { isInView = false; },
                onEnterBack: () => { isInView = true; },
                onLeaveBack: () => { isInView = false; },
                onUpdate: (self) => {
                    if (!isInView) return;

                    const velocity = scrollVelocityRef.current;
                    const progress = self.progress;

                    // Only control when carousel is somewhat centered (between 30% and 70% progress)
                    if (progress > 0.3 && progress < 0.7) {
                        marqueeRefs.current.forEach((marquee, index) => {
                            if (marquee && index === currentSlide) {
                                const marqueeInner = marquee.querySelector('.marquee-inner') as HTMLElement;
                                if (marqueeInner) {
                                    if (Math.abs(velocity) > 2) {
                                        // User is scrolling - control direction and speed
                                        const direction = velocity > 0 ? -1 : 1; // down = -1 (right to left), up = 1 (left to right)
                                        const speed = Math.min(Math.abs(velocity) * 2, 100); // Increased multiplier and cap

                                        // Pause the CSS animation and control with GSAP
                                        marqueeInner.style.animationPlayState = 'paused';

                                        gsap.to(marqueeInner, {
                                            x: `+=${direction * speed}`,
                                            duration: 0.3,
                                            ease: "power1.out",
                                            overwrite: "auto"
                                        });
                                    } else {
                                        // Resume CSS animation when not scrolling
                                        marqueeInner.style.animationPlayState = 'running';
                                    }
                                }
                            }
                        });
                    }
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, { scope: containerRef, dependencies: [currentSlide] });

    return (
        <section
            ref={containerRef}
            className="relative w-full overflow-hidden rounded-lg"
            style={{ height: "120vh" }}
        >
            {slides.map((slide, index) => (
                <div
                    key={index}
                    ref={(el) => {
                        if (el) slidesRef.current[index] = el;
                    }}
                    className="absolute inset-0 w-full h-full"
                    style={{
                        opacity: index === 0 ? 1 : 0,
                        zIndex: index === 0 ? 1 : 0
                    }}
                >
                    {/* Background Image */}
                    <div className="relative w-full h-full">
                        <Image
                            src={slide.image}
                            alt={`Slide ${slide.index}`}
                            fill
                            className="object-cover"
                            priority={index === 0}
                        />

                        {/* Content Overlay */}
                        <div className="absolute inset-0 flex flex-col items-center">
                            {/* Main Text Section */}
                            <div className="text-center max-w-5xl px-8 mb-4" style={{ marginTop: '8vh' }}>
                                <p
                                    className="uppercase leading-tight mb-6"
                                    style={{
                                        fontFamily: 'var(--font-american-grotesk-compressed)',
                                        fontWeight: 900,
                                        fontSize: '48px',
                                        lineHeight: '44px',
                                        color: 'rgb(243, 243, 240)',
                                        textAlign: 'center'
                                    }}
                                >
                                    {slide.mainText}
                                </p>

                                {/* Counter - Centered */}
                                <div
                                    className="flex justify-center"
                                    style={{
                                        fontFamily: 'Ppeditorialnew, "Times New Roman", sans-serif',
                                        fontWeight: 200,
                                        fontSize: '28px',
                                        lineHeight: '32px',
                                        color: 'rgb(243, 243, 240)'
                                    }}
                                >
                                    <span>0{slide.index}/0{slide.total}</span>
                                </div>
                            </div>

                            {/* Marquee Section - Middle of page */}
                            <div
                                ref={(el) => {
                                    if (el) marqueeRefs.current[index] = el;
                                }}
                                className="absolute w-full overflow-hidden"
                                style={{
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    opacity: index === 0 ? 1 : 0
                                }}
                            >
                                <div
                                    className="marquee-animate marquee-inner"
                                    style={{
                                        display: 'flex',
                                        whiteSpace: 'nowrap',
                                        width: 'fit-content'
                                    }}
                                >
                                    {/* First set */}
                                    {Array.from({ length: 10 }).map((_, i) => (
                                        <span
                                            key={`first-${i}`}
                                            className="uppercase"
                                            style={{
                                                fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                                                fontWeight: 900,
                                                fontSize: '333px',
                                                lineHeight: '266px',
                                                color: 'rgb(243, 243, 240)',
                                                letterSpacing: '0.05em',
                                                marginLeft: '3rem',
                                                marginRight: '3rem',
                                                display: 'inline-block'
                                            }}
                                        >
                                            {slide.category}
                                        </span>
                                    ))}
                                    {/* Second set for seamless loop */}
                                    {Array.from({ length: 10 }).map((_, i) => (
                                        <span
                                            key={`second-${i}`}
                                            className="uppercase"
                                            style={{
                                                fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                                                fontWeight: 900,
                                                fontSize: '333px',
                                                lineHeight: '266px',
                                                color: 'rgb(243, 243, 240)',
                                                letterSpacing: '0.05em',
                                                marginLeft: '3rem',
                                                marginRight: '3rem',
                                                display: 'inline-block'
                                            }}
                                        >
                                            {slide.category}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}
