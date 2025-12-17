"use client";

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from "@/lib/utils";

interface ImageCarouselProps {
  title: string;
  images: string[];
  index: number;
  accentColor?: string;
  className?: string;
}

export default function CampaignImageCarousel({
  title,
  images,
  index,
  accentColor = "#0074D9",
  className,
}: ImageCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    if (containerRef.current) {
      setStartX(e.pageX - containerRef.current.offsetLeft);
      setScrollLeft(containerRef.current.scrollLeft);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <section className={cn("campaign-carousel-section", className)}>
      <div className="carousel-header">
        <span className="carousel-number">{String(index).padStart(2, '0')}</span>
        <h3 className="carousel-title">{title}</h3>
      </div>

      <div
        ref={containerRef}
        className="carousel-container"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div className="carousel-track">
          {images.map((image, imgIndex) => (
            <div key={imgIndex} className="carousel-item">
              <div className="carousel-image-wrapper">
                <Image
                  src={image}
                  alt={`${title} - Image ${imgIndex + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 80vw, 40vw"
                />
              </div>
              <div className="carousel-image-label">
                {title} - Image {String(imgIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-hint">
        <span>Drag to explore</span>
      </div>
    </section>
  );
}








