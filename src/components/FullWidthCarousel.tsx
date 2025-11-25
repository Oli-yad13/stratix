"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface CarouselSlide {
    image: string;
    text: string;
    index: number;
    total: number;
}

const slides: CarouselSlide[] = [
    {
        image: "/carousel-1-wide.png",
        text: "CREATING ISLANDS, RESTAURANTS, PUBS AND MIXED USE PROPERTY - FROM CONCEPT DESIGN TO LAUNCH AND BEYOND.",
        index: 1,
        total: 3
    },
    {
        image: "/carousel-2-wide.png",
        text: "ELEVATING TOURISM, REIMAGINING HOTELS AND SHAPING DESTINATIONS WORTH TRAVELLING FOR.",
        index: 2,
        total: 3
    },
    {
        image: "/carousel-3-wide.png",
        text: "BUILDING LUXURY CONSUMER BRANDS THAT SHAPE TASTE AND INFLUENCE CULTURE.",
        index: 3,
        total: 3
    }
];

export default function FullWidthCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);
    const slidesRef = useRef<HTMLDivElement[]>([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const isInitializedRef = useRef(false);

    // Auto-rotate slides
    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // Change slide every 5 seconds

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    // GSAP slide-down animation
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

                        {/* Overlay with text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 md:px-8 lg:px-12">
                            {/* Main Text */}
                            <div className="text-center max-w-5xl mb-8">
                                <p
                                    className="text-white uppercase leading-tight"
                                    style={{
                                        fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
                                        fontWeight: 900,
                                        fontSize: 'clamp(32px, 5vw, 64px)',
                                        letterSpacing: 'clamp(-1px, -0.1vw, -2px)',
                                        textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
                                    }}
                                >
                                    {slide.text}
                                </p>
                            </div>

                            {/* Pagination */}
                            <div
                                className="text-white/90"
                                style={{
                                    fontFamily: '"American Grotesk", Arial, sans-serif',
                                    fontSize: 'clamp(14px, 2vw, 18px)',
                                    fontWeight: 400,
                                    letterSpacing: '2px'
                                }}
                            >
                                {String(slide.index).padStart(2, '0')}/{String(slide.total).padStart(2, '0')}
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Progress Indicators (optional visual feedback) */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {slides.map((_, index) => (
                    <div
                        key={index}
                        className={`h-1 transition-all duration-300 ${currentSlide === index ? 'bg-white w-12' : 'bg-white/40 w-4'
                            }`}
                        aria-hidden="true"
                    />
                ))}
            </div>
        </section>
    );
}

