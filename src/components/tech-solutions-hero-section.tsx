"use client";

import React from 'react';
import { cn } from "@/lib/utils";

interface HaosShowcaseProps {
  bg?: React.ReactNode;
  category?: string;
  year?: string | number;
  solutionLabel?: string;
  solutionValue?: string;
  title?: string;
  subtitle?: string;
  statLabel?: string;
  statValue?: string;
  onAction?: () => void;
  className?: string;
}

export default function HaosShowcase({
  bg,
  category = 'CATEGORY',
  year = 'YEAR',
  solutionLabel = 'TECH SOLUTIONS',
  solutionValue = 'AUTOMATION & ROBOTICS',
  title = 'HAOS Tech Solutions',
  subtitle = 'Brand Concept & Identity',
  statLabel = 'HIGH-QUALITY',
  statValue = 'DEVELOPMENT',
  onAction = () => {},
  className,
}: HaosShowcaseProps) {
  return (
    <section
      className={cn("haos-container", className)}
      role="region"
      aria-label="Haos Tech Solutions showcase"
    >
      {/* Background slot - positioned on the right */}
      {bg && <div className="haos-bg">{bg}</div>}

      <div className="haos-grid-item haos-top-left">
        <span className="haos-label">{category}</span>
        <span className="haos-value">{solutionValue}</span>
      </div>

      <div className="haos-grid-item haos-top-center">
        <span className="haos-label">YEAR</span>
        <span className="haos-value">{year}</span>
      </div>

      <div className="haos-grid-item haos-top-right">
        <span className="haos-label">{solutionLabel}</span>
        <span className="haos-value">{solutionValue}</span>
      </div>

      <div className="haos-grid-item haos-main-content">
        <h1 className="haos-title">{title}</h1>
        <h2 className="haos-subtitle">{subtitle}</h2>
        <div className="haos-stats-block">
          <span className="haos-label">{statLabel}</span>
          <div className="haos-value haos-stat-value">{statValue}</div>
        </div>
      </div>

      <div className="haos-grid-item haos-bottom-right">
        <div
          className="haos-action-icon"
          role="button"
          tabIndex={0}
          aria-label="Perform action"
          onClick={onAction}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onAction();
            }
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
