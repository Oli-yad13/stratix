"use client";

import React from 'react';
import Image from 'next/image';
import { cn } from "@/lib/utils";

interface StorySectionProps {
  label: string;
  title?: string;
  description: string;
  image?: string;
  imagePosition?: 'left' | 'right' | 'full' | 'background';
  accentColor?: string;
  className?: string;
}

export default function CampaignStorySection({
  label,
  title,
  description,
  image,
  imagePosition = 'right',
  accentColor = "#0074D9",
  className,
}: StorySectionProps) {
  return (
    <section
      className={cn("campaign-story-section", className)}
      style={{ position: 'relative' }}
    >
      {/* Background image if specified */}
      {image && imagePosition === 'background' && (
        <div className="story-background-image">
          <Image
            src={image}
            alt={label}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="story-background-overlay" />
        </div>
      )}

      <div className="story-content-wrapper">
        {/* Left Label */}
        <div className="story-label">
          <span className="label-text">{label}</span>
        </div>

        {/* Right Content */}
        <div className="story-main-content">
          {title && (
            <h2 className="story-title">{title}</h2>
          )}
          {description
            .split(/\n\s*\n/)
            .map((paragraph) => paragraph.trim())
            .filter((paragraph) => paragraph.length > 0)
            .map((paragraph, index) => (
              <p key={index} className="story-description">{paragraph}</p>
            ))}
          
          {/* Image if not background */}
          {image && imagePosition !== 'background' && (
            <div className={cn(
              "story-image",
              imagePosition === 'left' && "story-image-left",
              imagePosition === 'right' && "story-image-right",
              imagePosition === 'full' && "story-image-full"
            )}>
              <div className="relative w-full h-full rounded-lg overflow-hidden">
                <Image
                  src={image}
                  alt={label}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}


