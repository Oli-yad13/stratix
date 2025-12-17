"use client";

import { useState, useEffect, useLayoutEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import gsap from "gsap";

// Fix for hydration mismatch + no flash
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // null = not checked yet, true = show loading, false = skip loading
    const [isLoading, setIsLoading] = useState<boolean | null>(null);

    // Use LayoutEffect to check storage BEFORE paint (prevents flash)
    useIsomorphicLayoutEffect(() => {
        const hasLoaded = sessionStorage.getItem("hasLoaded");
        if (hasLoaded) {
            setIsLoading(false);
            // Ensure content is visible immediately
            gsap.set(".main-content", { autoAlpha: 1 });
        } else {
            setIsLoading(true);
            gsap.set(".main-content", { autoAlpha: 0 });
        }
    }, []);

    const handleLoadingComplete = () => {
        setIsLoading(false);
        sessionStorage.setItem("hasLoaded", "true");
    };

    useEffect(() => {
        // Standard GSAP visibility toggle (only run after initial check)
        if (isLoading === false) {
            gsap.to(".main-content", {
                autoAlpha: 1,
                duration: 0.5,
                ease: "power2.out"
            });
        }
    }, [isLoading]);

    // Don't render LoadingScreen until we've checked sessionStorage
    // This prevents the flash on refresh
    return (
        <>
            {isLoading === true && <LoadingScreen onComplete={handleLoadingComplete} />}
            <div className="main-content" style={{ opacity: 0, visibility: 'hidden' }}>
                {children}
            </div>
        </>
    );
}
