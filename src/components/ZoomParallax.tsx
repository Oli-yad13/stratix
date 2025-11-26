'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';

interface Project {
    src: string;
    title: string;
    description: string;
    alt: string;
}

const projects: Project[] = [
    {
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/17.png",
        title: "PFL",
        description: "Professional Fighters League",
        alt: "PFL Project"
    },
    {
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/45.png",
        title: "AFRICAN CLIMATE SUMMIT",
        description: "Global Environmental Conference",
        alt: "African Climate Summit"
    },
    {
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/122.jpg",
        title: "INTERNET GOVERNANCE FORUM",
        description: "Digital Policy Strategy",
        alt: "Internet Governance Forum"
    },
    {
        src: "/images/radiance_fest_clean.png",
        title: "RADIANCE FEST",
        description: "Beauty & Wellness Festival",
        alt: "Radiance Fest"
    },
    {
        src: "/images/alx_clean.png",
        title: "ALX",
        description: "Tech Career Accelerator",
        alt: "ALX Project"
    },
    {
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/67.jpg", // Extra 1
        title: "THE STANDARDX",
        description: "Hospitality Branding",
        alt: "The StandardX"
    },
    {
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/82.jpg", // Extra 2
        title: "INTERCONTINENTAL",
        description: "Luxury Resort Strategy",
        alt: "InterContinental Hayman"
    }
];

export default function ZoomParallax() {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end'],
    });

    const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
    const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
    const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
    const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
    const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9]);

    const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

    return (
        <div ref={container} className="relative h-[300vh] bg-[#F5F3EE]">
            <div className="sticky top-0 h-screen overflow-hidden">
                {projects.map((project, index) => {
                    const scale = scales[index % scales.length];

                    return (
                        <motion.div
                            key={index}
                            style={{ scale }}
                            className={`absolute top-0 flex h-full w-full items-center justify-center 
                                ${index === 1 ? '[&>div]:!-top-[30vh] [&>div]:!left-[5vw] [&>div]:!h-[30vh] [&>div]:!w-[35vw]' : ''} 
                                ${index === 2 ? '[&>div]:!-top-[10vh] [&>div]:!-left-[25vw] [&>div]:!h-[45vh] [&>div]:!w-[20vw]' : ''} 
                                ${index === 3 ? '[&>div]:!left-[27.5vw] [&>div]:!h-[25vh] [&>div]:!w-[25vw]' : ''} 
                                ${index === 4 ? '[&>div]:!top-[27.5vh] [&>div]:!left-[5vw] [&>div]:!h-[25vh] [&>div]:!w-[20vw]' : ''} 
                                ${index === 5 ? '[&>div]:!top-[27.5vh] [&>div]:!-left-[22.5vw] [&>div]:!h-[25vh] [&>div]:!w-[30vw]' : ''} 
                                ${index === 6 ? '[&>div]:!top-[22.5vh] [&>div]:!left-[25vw] [&>div]:!h-[15vh] [&>div]:!w-[15vw]' : ''} 
                            `}
                        >
                            <div className="relative h-[25vh] w-[25vw] group">
                                {/* Image Container */}
                                <div className="relative w-full h-full overflow-hidden">
                                    <Image
                                        src={project.src}
                                        alt={project.alt}
                                        fill
                                        className="object-cover"
                                    />

                                    {/* Hover Overlay with View Work Button */}
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <div className="bg-[#F5F3EE] text-[#1a1a2e] px-6 py-2 rounded-full font-bold uppercase text-sm tracking-wide transform scale-90 group-hover:scale-100 transition-transform duration-300"
                                            style={{ fontFamily: 'var(--font-american-grotesk)' }}>
                                            View Work
                                        </div>
                                    </div>
                                </div>

                                {/* Content Under Image */}
                                <div className="absolute top-full left-0 w-full pt-4 text-center">
                                    <h3 className="text-[#1a1a2e] text-lg font-bold uppercase tracking-tight leading-none mb-1"
                                        style={{ fontFamily: 'var(--font-american-grotesk-compressed)' }}>
                                        {project.title}
                                    </h3>
                                    <p className="text-[#1a1a2e]/70 text-xs uppercase tracking-wide"
                                        style={{ fontFamily: 'var(--font-american-grotesk)' }}>
                                        {project.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
