"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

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
    const [currentSlide, setCurrentSlide] = useState(0);
    const isInitializedRef = useRef(false);

    // Auto-advance slides every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval);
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


                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}
