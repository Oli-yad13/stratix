"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface HeroImageLoopProps {
    images: string[];
    interval?: number;
    className?: string;
    style?: React.CSSProperties;
}

export default function HeroImageLoop({ images, interval = 3000, className, style }: HeroImageLoopProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, interval);

        return () => clearInterval(timer);
    }, [images.length, interval]);

    return (
        <div className={`relative overflow-hidden ${className}`} style={style}>
            {images.map((src, index) => (
                <div
                    key={src}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'
                        }`}
                >
                    <Image
                        src={src}
                        alt={`Hero image ${index + 1}`}
                        fill
                        className="object-cover"
                        priority={index === 0}
                    />
                </div>
            ))}
        </div>
    );
}
