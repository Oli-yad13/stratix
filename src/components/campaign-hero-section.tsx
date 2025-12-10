"use client";

import React from 'react';
import Image from 'next/image';
import { cn } from "@/lib/utils";

interface CampaignHeroProps {
  projectName: string;
  category: string;
  year: string;
  client?: string;
  services: string[];
  description?: string;
  heroImage?: string;
  accentColor?: string;
  className?: string;
}

export default function CampaignHeroSection({
  projectName,
  category,
  year,
  client,
  services = [],
  description,
  heroImage,
  accentColor = "#0074D9",
  className,
}: CampaignHeroProps) {
  // Split project name for styling (first part, then rest)
  const nameParts = projectName.split(' ');
  const firstName = nameParts[0];
  const restName = nameParts.slice(1).join(' ');

  return (
    <section
      className={cn("campaign-hero-container", className)}
      role="region"
      aria-label={`${projectName} campaign showcase`}
    >
      {/* Left Sidebar - Dark */}
      <div className="campaign-sidebar">
        {/* Brand/Logo area */}
        <div className="campaign-brand">
          <span className="campaign-brand-text">STRATIX</span>
        </div>

        {/* Project Title - Large, spanning both sections */}
        <div className="campaign-title-wrapper">
          <h1 className="campaign-title">
            <span className="campaign-title-main">{firstName}</span>
            {restName && (
              <>
                {' '}
                <span className="campaign-title-rest">
                  {restName.split('').map((char, i) => {
                    // Highlight certain letters with accent color
                    const highlightChars = ['A', 'E', 'I', 'O', 'U'];
                    const shouldHighlight = highlightChars.includes(char.toUpperCase()) && i % 3 === 0;
                    return (
                      <span
                        key={i}
                        style={shouldHighlight ? { color: accentColor } : {}}
                      >
                        {char}
                      </span>
                    );
                  })}
                </span>
              </>
            )}
          </h1>
        </div>

        {/* Project Info */}
        <div className="campaign-info">
          {client && (
            <div className="campaign-info-item">
              <span className="campaign-info-label">CLIENT</span>
              <span className="campaign-info-value">{client}</span>
            </div>
          )}

          <div className="campaign-info-item">
            <span className="campaign-info-label">CATEGORY</span>
            <span className="campaign-info-value">{category}</span>
          </div>

          <div className="campaign-info-item">
            <span className="campaign-info-label">YEAR</span>
            <span className="campaign-info-value">{year}</span>
          </div>

          {services.length > 0 && (
            <div className="campaign-info-item">
              <span className="campaign-info-label">SERVICES</span>
              <div className="campaign-services-list">
                {services.map((service, index) => (
                  <span key={index} className="campaign-service-item">
                    {service.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Navigation dot */}
        <div className="campaign-nav-dot" />
      </div>

      {/* Right Panel - Hero Visual */}
      <div className="campaign-hero-panel">
        {heroImage ? (
          <div className="campaign-hero-image">
            <Image
              src={heroImage}
              alt={`${projectName} campaign hero`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <div className="campaign-hero-overlay" />
          </div>
        ) : (
          <div className="campaign-hero-placeholder">
            <div className="campaign-hero-gradient" />
          </div>
        )}

        {/* Description overlay (optional) */}
        {description && (
          <div className="campaign-description-overlay">
            <p className="campaign-description-text">{description}</p>
          </div>
        )}
      </div>
    </section>
  );
}

