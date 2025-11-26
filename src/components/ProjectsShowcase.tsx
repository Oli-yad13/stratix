"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface Project {
    title: string;
    description: string;
    image: string;
    layout: 'left-small' | 'right-large' | 'left-large' | 'center-wide' | 'right-small';
}

const projects: Project[] = [
    {
        title: "THE STANDARDX, AUSTRALIA",
        description: "We introduced The Standard to Australia and gave Fitzroy a new cultural hotspot.",
        image: "/Copy of Copy of STRATIX Profile 3.3 Working filw/67.jpg",
        layout: 'left-large'
    },
    {
        title: "INTERCONTINENTAL HAYMAN GREAT BARRIER REEF",
        description: "We're shaping the next chapter for InterContinental Hayman, story, strategy, and setting.",
        image: "/Copy of Copy of STRATIX Profile 3.3 Working filw/82.jpg",
        layout: 'right-small'
    },
    {
        title: "RADIANCE FEST 2025",
        description: "Ethiopia's premier beauty and wellness festival, bringing together industry leaders for an immersive brand experience.",
        image: "/Copy of Copy of STRATIX Profile 3.3 Working filw/53.png",
        layout: 'center-wide'
    },
    {
        title: "ADDMIND DUBAI HARBOUR",
        description: "We are defining the strategy for Addmind's new Dubai Harbour F&B precinct and building the place concepts and brands.",
        image: "/carousel-3-wide.png",
        layout: 'left-small'
    },
    {
        title: "PREFECTURE48",
        description: "We designed the concept for a layered Japanese dining precinct.",
        image: "/carousel-1-wide.png",
        layout: 'right-large'
    }
];

export default function ProjectsShowcase() {
    const containerRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);
    const smoothWrapperRef = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isMounted, setIsMounted] = useState(false);

    // Client-side mounting
    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Smooth scroll effect
    useEffect(() => {
        // Add smooth scroll behavior
        if (typeof window !== 'undefined') {
            document.documentElement.style.scrollBehavior = 'auto';
        }

        return () => {
            if (typeof window !== 'undefined') {
                document.documentElement.style.scrollBehavior = 'auto';
            }
        };
    }, []);

    // Enhanced 3D parallax effect with mouse tracking
    useGSAP(() => {
        if (!containerRef.current || !logoRef.current) return;

        const ctx = gsap.context(() => {
            // Scroll-based parallax with smooth 3D transforms
            ScrollTrigger.create({
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 2, // Increased scrub for smoother effect
                onUpdate: (self) => {
                    if (logoRef.current) {
                        const progress = self.progress;
                        const centerProgress = Math.abs(progress - 0.5) * 2;

                        gsap.to(logoRef.current, {
                            y: progress * 200 - 100,
                            rotationX: (progress - 0.5) * 20,
                            rotationY: (progress - 0.5) * 15,
                            rotationZ: (progress - 0.5) * 10,
                            scale: 1 + centerProgress * 0.15,
                            opacity: 0.02 + (1 - centerProgress) * 0.01,
                            duration: 0.5,
                            ease: "power1.out",
                            force3D: true,
                            transformPerspective: 1000
                        });
                    }
                }
            });

            // Animate project cards on scroll
            const projectCards = gsap.utils.toArray('.project-card');
            projectCards.forEach((card: any, i) => {
                const isLeft = i % 2 === 0;

                gsap.fromTo(card,
                    {
                        opacity: 0,
                        y: 120,
                        x: isLeft ? -60 : 60,
                        rotation: isLeft ? -3 : 3
                    },
                    {
                        opacity: 1,
                        y: 0,
                        x: 0,
                        rotation: 0,
                        duration: 1.6,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 85%",
                            end: "top 20%",
                            scrub: 1.5,
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, { scope: containerRef });

    // Mouse-based parallax for floating 3D effect
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current || !logoRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        setMousePosition({ x, y });

        gsap.to(logoRef.current, {
            x: x * 30,
            y: y * 30,
            rotationY: x * 10,
            rotationX: -y * 10,
            duration: 1.2,
            ease: "power2.out",
            force3D: true
        });
    };

    const handleMouseLeave = () => {
        if (!logoRef.current) return;

        gsap.to(logoRef.current, {
            x: 0,
            y: 0,
            duration: 1.5,
            ease: "power2.out"
        });
    };

    return (
        <section
            ref={containerRef}
            className="relative w-full min-h-screen overflow-hidden"
            style={{ backgroundColor: '#F5F3EE', paddingTop: '6rem', paddingBottom: '12rem' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* 3D Background Logo with Enhanced Depth */}
            <div
                ref={logoRef}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{
                    perspective: '1000px',
                    transformStyle: 'preserve-3d',
                    zIndex: 0
                }}
            >
                <div
                    style={{
                        transformStyle: 'preserve-3d',
                        transform: 'translateZ(0)',
                        opacity: 0.04
                    }}
                >
                    <Image
                        src="/STRATIX_LOGO_BLACK_ON_WHITE.svg"
                        alt="Stratix Background Logo"
                        width={800}
                        height={1200}
                        className="object-contain"
                        style={{
                            width: 'clamp(300px, 80vw, 1000px)',
                            height: 'auto',
                            transform: 'scale(1.5)'
                        }}
                    />
                </div>
            </div>

            {/* Smooth Scroll Wrapper */}
            <div ref={smoothWrapperRef} className="relative z-10 w-full">
                {/* Hero Text Section */}
                <div className="text-center mb-48 pt-16 px-8">
                    <p
                        className="mb-6"
                        style={{
                            fontFamily: 'Ppeditorialnew, "Times New Roman", serif',
                            fontSize: '20px',
                            fontStyle: 'italic',
                            color: '#1a1a2e',
                            opacity: 0.8
                        }}
                    >
                        Design Thinking Meets Creative Excellence
                    </p>
                    <h2
                        className="uppercase leading-none text-center"
                        style={{
                            fontFamily: 'var(--font-american-grotesk-compressed)',
                            fontWeight: 900,
                            fontSize: 'clamp(48px, 8vw, 120px)',
                            lineHeight: '0.9',
                            color: '#1a1a2e',
                            letterSpacing: '-0.02em',
                            maxWidth: '1200px',
                            margin: '0 auto',
                            textAlign: 'center'
                        }}
                    >
                        STRATEGIC DESIGN THAT DRIVES IMPACT
                    </h2>
                </div>

                {/* Organic Projects Layout - Matching Example.com */}
                <div className="w-full" style={{ paddingLeft: 'clamp(0.75rem, 3vw, 4rem)', paddingRight: 'clamp(0.75rem, 3vw, 4rem)' }}>
                    <div className="space-y-32">
                        {projects.map((project, index) => (
                            <ProjectCard key={index} project={project} />
                        ))}
                    </div>
                </div>

                {/* View Work Button */}
                <div className="text-center mt-32">
                    <button
                        className="group relative bg-[#1a1a2e] text-white rounded-full overflow-hidden transition-all duration-500 hover:scale-105"
                        style={{
                            fontFamily: 'var(--font-american-grotesk)',
                            fontSize: '16px',
                            fontWeight: 600,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            padding: '20px 48px'
                        }}
                    >
                        <span className="relative z-10">All Work</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </button>
                </div>
            </div>
        </section>
    );
}

function ProjectCard({ project }: { project: Project }) {
    const getLayout = () => {
        switch (project.layout) {
            case 'left-small':
                return 'md:grid-cols-12';
            case 'left-large':
                return 'md:grid-cols-12';
            case 'right-small':
                return 'md:grid-cols-12';
            case 'right-large':
                return 'md:grid-cols-12';
            case 'center-wide':
                return 'md:grid-cols-1';
            default:
                return 'md:grid-cols-12';
        }
    };

    const getImageClass = () => {
        switch (project.layout) {
            case 'left-small':
                return 'md:col-span-4';
            case 'left-large':
                return 'md:col-span-7';
            case 'right-small':
                return 'md:col-span-4 md:col-start-9';
            case 'right-large':
                return 'md:col-span-7 md:col-start-6';
            case 'center-wide':
                return 'md:col-span-12';
            default:
                return 'md:col-span-6';
        }
    };

    const getTextClass = () => {
        switch (project.layout) {
            case 'left-small':
                return 'md:col-span-5 md:col-start-6 md:pl-12';
            case 'left-large':
                return 'md:col-span-4 md:col-start-9 md:pl-8';
            case 'right-small':
                return 'md:col-span-6 md:col-start-1 md:pr-12';
            case 'right-large':
                return 'md:col-span-4 md:col-start-1 md:pr-8';
            case 'center-wide':
                return 'md:col-span-8 md:col-start-3 text-center mt-8';
            default:
                return 'md:col-span-6';
        }
    };

    return (
        <div className={`project-card grid grid-cols-1 ${getLayout()} gap-0 items-center`}>
            {/* Image */}
            {project.layout !== 'right-small' && project.layout !== 'right-large' && (
                <div className={`relative ${getImageClass()} mb-6 md:mb-0`}>
                    <div
                        className="relative w-full overflow-hidden"
                        style={{
                            aspectRatio: project.layout === 'center-wide' ? '21/9' : '4/5',
                            borderRadius: '12px'
                        }}
                    >
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-1000 hover:scale-105"
                        />
                    </div>
                </div>
            )}

            {/* Text */}
            <div className={`${getTextClass()}`}>
                <h3
                    className="uppercase mb-4"
                    style={{
                        fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                        fontWeight: 900,
                        fontSize: project.layout === 'center-wide' ? '56px' : '42px',
                        lineHeight: '1.05',
                        color: 'rgb(14, 22, 35)',
                        letterSpacing: '-0.5px'
                    }}
                >
                    {project.title}
                </h3>
                <p
                    style={{
                        fontFamily: 'Ppeditorialnew, "Times New Roman", serif',
                        fontWeight: 300,
                        fontSize: '18px',
                        lineHeight: '1.7',
                        color: 'rgb(14, 22, 35)',
                        fontStyle: 'italic',
                        opacity: 0.9
                    }}
                >
                    {project.description}
                </p>
            </div>

            {/* Image for right layouts */}
            {(project.layout === 'right-small' || project.layout === 'right-large') && (
                <div className={`relative ${getImageClass()} mb-6 md:mb-0`}>
                    <div
                        className="relative w-full overflow-hidden"
                        style={{
                            aspectRatio: '4/5',
                            borderRadius: '12px'
                        }}
                    >
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-1000 hover:scale-105"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
