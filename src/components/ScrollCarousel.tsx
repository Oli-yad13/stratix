 "use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CarouselSection {
    image: string;
    title: string;
    index: number;
    total: number;
}

const sections: CarouselSection[] = [
    {
        image: "/Copy of Copy of STRATIX Profile 3.3 Working filw (1).png",
        title: "BRAND STRATEGY & POSITIONING",
        index: 1,
        total: 3
    },
    {
        image: "/Copy of Copy of STRATIX Profile 3.3 Working filw (2).png",
        title: "CREATIVE PRODUCTION & CAMPAIGNS",
        index: 2,
        total: 3
    },
    {
        image: "/Copy of Copy of STRATIX Profile 3.3 Working filw (3).png",
        title: "DIGITAL EXPERIENCE & INNOVATION",
        index: 3,
        total: 3
    }
];

export default function ScrollCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);
    const horizontalRef = useRef<HTMLDivElement>(null);
    const [currentSlide, setCurrentSlide] = useState(0);

    // Horizontal auto-scroll animation
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % sections.length);
        }, 4000); // Change slide every 4 seconds

        return () => clearInterval(interval);
    }, []);

    // Apply horizontal slide animation
    useEffect(() => {
        if (!horizontalRef.current) return;

        gsap.to(horizontalRef.current, {
            x: `-${currentSlide * 100}%`,
            duration: 1,
            ease: "power2.inOut"
        });
    }, [currentSlide]);

    return (
        <section
            ref={containerRef}
            className="scroll-carousel-container relative w-full overflow-hidden"
            style={{ height: 'clamp(400px, 50vh, 600px)' }}
        >
            <div
                ref={horizontalRef}
                className="horizontal-carousel flex"
                style={{ width: `${sections.length * 100}%`, height: '100%' }}
            >
                {sections.map((section, index) => (
                    <div
                        key={index}
                        className="carousel-slide relative flex-shrink-0"
                        style={{ width: `${100 / sections.length}%`, height: '100%' }}
                    >
                        {/* Image */}
                        <div className="relative h-full w-full">
                            <Image
                                src={section.image}
                                alt={section.title}
                                fill
                                className="object-cover"
                                priority={index === 0}
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/40" />

                            {/* Text Content */}
                            <div className="absolute inset-0 flex items-center justify-center px-4">
                                <h3
                                    className="text-white uppercase text-center leading-tight"
                                    style={{
                                        fontFamily: '"American Grotesk Compressed", var(--font-oswald), Arial, sans-serif',
                                        fontWeight: 900,
                                        fontSize: 'clamp(24px, 4vw, 48px)',
                                        letterSpacing: '-0.5px'
                                    }}
                                >
                                    {section.title}
                                </h3>
                            </div>

                            {/* Counter */}
                            <div className="absolute bottom-4 right-4 text-white/70">
                                <span
                                    style={{
                                        fontFamily: '"American Grotesk", Arial, sans-serif',
                                        fontSize: 'clamp(12px, 1.5vw, 16px)',
                                        fontWeight: 400,
                                        letterSpacing: '1px'
                                    }}
                                >
                                    {String(section.index).padStart(2, '0')}/{String(section.total).padStart(2, '0')}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {sections.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? 'bg-white w-8' : 'bg-white/50'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
