"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const images = [
    { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw (1).png", title: "BRAND STRATEGY" },
    { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw (2).png", title: "CREATIVE PRODUCTION" },
    { src: "/Copy of Copy of STRATIX Profile 3.3 Working filw (3).png", title: "DIGITAL EXPERIENCE" },
];

export default function MarqueeCarousel() {
    const containerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const track = trackRef.current;
        const container = containerRef.current;
        if (!track || !container) return;

        const ctx = gsap.context(() => {
            // 1. Horizontal Auto-Scroll (Marquee)
            // Clone images for seamless loop
            const totalWidth = track.scrollWidth;

            // We need to ensure we have enough content to scroll
            // The track contains [Img1, Img2, Img3, Img1, Img2, Img3]

            // gsap.to(track, {
            //     xPercent: -50, // Move halfway (since we doubled the content)
            //     ease: "none",
            //     duration: 20,
            //     repeat: -1,
            // });

            // 2. Expand on Scroll
            // Start with height 60vh (visible from home), expand to 100vh
            gsap.fromTo(
                container,
                { height: "60vh" },
                {
                    height: "100vh",
                    ease: "none",
                    scrollTrigger: {
                        trigger: container,
                        start: "top bottom", // When top of container hits bottom of viewport
                        end: "center center", // When center of container hits center of viewport
                        scrub: true,
                    }
                }
            );

        }, containerRef);

        return () => ctx.revert();
    }, []);

    // Double the images for the loop
    const marqueeImages = [...images, ...images];

    return (
        <section
            ref={containerRef}
            className="relative w-full overflow-hidden bg-black"
            style={{ height: "60vh" }} // Initial height
        >
            <div
                ref={trackRef}
                className="flex h-full w-max"
            >
                {marqueeImages.map((img, i) => (
                    <div
                        key={i}
                        className="relative h-full w-[50vw] md:w-[33.33vw] flex-shrink-0 border-r border-white/10"
                    >
                        <Image
                            src={img.src}
                            alt={img.title}
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/30" />

                        {/* Centered Title */}
                        <div className="absolute inset-0 flex items-center justify-center z-10 p-4">
                            <h3 className="text-white font-bold text-3xl md:text-5xl uppercase font-['American_Grotesk_Compressed'] text-center leading-tight drop-shadow-lg">
                                {img.title}
                            </h3>
                        </div>

                        {/* Counter */}
                        <div className="absolute bottom-6 right-6 z-20">
                            <span className="text-white/80 font-['American_Grotesk'] text-sm md:text-base tracking-widest">
                                {String((i % images.length) + 1).padStart(2, '0')}/{String(images.length).padStart(2, '0')}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
