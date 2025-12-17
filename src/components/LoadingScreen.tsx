"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import Image from "next/image";

interface LoadingScreenProps {
    onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const topShutterRef = useRef<HTMLDivElement>(null);
    const bottomShutterRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [count, setCount] = useState(0);
    const onCompleteRef = useRef(onComplete);

    // Keep onComplete ref up to date
    useEffect(() => {
        onCompleteRef.current = onComplete;
    }, [onComplete]);

    useEffect(() => {
        // Simple interval-based counter (more reliable than GSAP onUpdate with React state)
        const duration = 3500; // 3.5 seconds
        const startTime = Date.now();

        const counterInterval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease in-out quad
            const easedProgress = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;
            setCount(Math.round(easedProgress * 100));

            if (progress >= 1) {
                clearInterval(counterInterval);
            }
        }, 30);

        // GSAP timeline for visual animations (starts after counter finishes)
        const tl = gsap.timeline({
            delay: 3.5, // Start after counter reaches 100
            onComplete: () => {
                onCompleteRef.current();
            }
        });

        // Initial State
        gsap.set(contentRef.current, { autoAlpha: 1 });

        // 1. Animate content out
        tl.to(contentRef.current, {
            y: -50,
            autoAlpha: 0,
            duration: 0.5,
            ease: "power2.in"
        })
            // 2. Shutter Reveal (Open "Door")
            .to(topShutterRef.current, {
                yPercent: -100,
                duration: 1.2,
                ease: "power4.inOut"
            }, "<+=0.1")
            .to(bottomShutterRef.current, {
                yPercent: 100,
                duration: 1.2,
                ease: "power4.inOut"
            }, "<");

        return () => {
            clearInterval(counterInterval);
            tl.kill();
        };
    }, []); // Empty dependency array - run once on mount

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[9999] flex flex-col pointer-events-none"
        >
            {/* Top Shutter */}
            <div
                ref={topShutterRef}
                className="absolute top-0 left-0 w-full h-[50vh] bg-[#0e1623] z-20"
            />

            {/* Bottom Shutter */}
            <div
                ref={bottomShutterRef}
                className="absolute bottom-0 left-0 w-full h-[50vh] bg-[#0e1623] z-20"
            />

            {/* Centered Content */}
            <div
                ref={contentRef}
                className="relative z-30 flex flex-col items-center justify-center w-full h-full gap-4"
            >
                {/* Logo - Inverted */}
                <div className="w-24 h-24 sm:w-32 sm:h-32 relative invert brightness-0 saturate-0 animate-pulse mb-4">
                    <Image
                        src="/STRATIX_LOGO_BLACK_ON_WHITE.svg"
                        alt="Stratix Studio"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>

                {/* Large Text */}
                <h1
                    className="text-white text-[12vw] sm:text-[10vw] leading-[0.9] font-black tracking-tighter text-center uppercase"
                    style={{ fontFamily: '"American Grotesk Compressed", var(--font-oswald), sans-serif', opacity: 0.9 }}
                >
                    Stratix<br />Studio
                </h1>

                {/* Counter */}
                <div className="absolute bottom-10 right-10 sm:bottom-16 sm:right-16 overflow-hidden">
                    <span
                        className="text-white text-6xl sm:text-8xl font-bold"
                        style={{ fontFamily: '"American Grotesk Compressed", var(--font-oswald), sans-serif' }}
                    >
                        {count}
                    </span>
                    <span className="text-white text-2xl sm:text-4xl font-light ml-2 align-top">%</span>
                </div>
            </div>
        </div>
    );
}
