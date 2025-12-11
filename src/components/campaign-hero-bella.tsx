"use client";

import React from 'react';
import Image from 'next/image';
import { cn } from "@/lib/utils";

interface CampaignHeroBellaProps {
  projectName: string;
  category?: string;
  year?: string | number;
  client?: string;
  services?: string[];
  description?: string;
  heroImage?: string;
  accentColor?: string;
  stats?: Array<{ label: string; value: string }>;
  className?: string;
}

// Helper function to format project names with controlled line breaks
function formatProjectName(name: string): React.ReactNode {
  const lineBreakMap: Record<string, string[]> = {
    'RADIANCE FEST': ['RADIANCE', 'FEST'],
    'OPEN SOCIETY': ['OPEN', 'SOCIETY'],
    'ETHIOPIAN TOURISM': ['ETHIOPIAN', 'TOURISM'],
    'DEREJA': ['DEREJA'],
  };

  if (lineBreakMap[name]) {
    return (
      <>
        {lineBreakMap[name].map((word, index) => (
          <span key={index} style={{ display: 'block', whiteSpace: 'nowrap' }}>
            {word}
          </span>
        ))}
      </>
    );
  }

  return name;
}

export default function CampaignHeroBella({
  projectName,
  category,
  year,
  client,
  services = [],
  description,
  heroImage,
  accentColor = "#0074D9",
  stats,
  className,
}: CampaignHeroBellaProps) {
  return (
    <section className={cn("relative w-full flex text-white", className)} style={{ height: '100vh', minHeight: '100vh', overflow: 'visible' }}>

      {/* Desktop Layout */}
      {/* MAIN IMAGE: Extends to right edge, touches bottom, rounded left corners */}
      {/* Large Desktop */}
      <div className="hidden xl:block absolute bottom-0 right-0 z-10" style={{ top: 'clamp(80px, 12vh, 120px)', width: 'clamp(45%, 55vw, 60%)' }}>
        <div className="relative w-full h-full overflow-hidden rounded-l-2xl">
          {heroImage ? (
            <Image
              src={heroImage}
              alt={projectName}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gray-900 flex items-center justify-center">
              <span className="text-gray-700 uppercase tracking-widest">No Visual</span>
            </div>
          )}
        </div>
      </div>

      {/* Medium Desktop (1024px - 1279px) */}
      <div className="hidden lg:block xl:hidden absolute bottom-0 right-0 z-10" style={{ top: 'clamp(70px, 12vh, 110px)', width: 'clamp(42%, 52vw, 58%)' }}>
        <div className="relative w-full h-full overflow-hidden rounded-l-2xl">
          {heroImage ? (
            <Image
              src={heroImage}
              alt={projectName}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gray-900 flex items-center justify-center">
              <span className="text-gray-700 uppercase tracking-widest">No Visual</span>
            </div>
          )}
        </div>
      </div>

      {/* OVERLAPPING LARGE TITLE - positioned in upper area */}
      {/* Large Desktop (1280px - 1599px) */}
      <div className="hidden xl:block 2xl:hidden absolute left-[8%] z-40 pointer-events-none" style={{ top: 'clamp(120px, 18vh, 200px)' }}>
        <h1
          className="font-black uppercase text-white tracking-tighter"
          style={{
            fontFamily: 'var(--font-american-grotesk-compressed)',
            fontSize: 'clamp(64px, 10vw, 160px)',
            lineHeight: '0.9',
            maxWidth: 'clamp(400px, 45vw, 800px)',
            width: 'fit-content',
            wordBreak: 'keep-all',
            overflowWrap: 'normal',
            overflow: 'visible'
          }}
        >
          {formatProjectName(projectName)}
        </h1>
      </div>

      {/* Extra Large Desktop (1600px+) */}
      <div className="hidden 2xl:block absolute left-[8%] z-40 pointer-events-none" style={{ top: 'clamp(140px, 20vh, 240px)' }}>
        <h1
          className="font-black uppercase text-white tracking-tighter"
          style={{
            fontFamily: 'var(--font-american-grotesk-compressed)',
            fontSize: 'clamp(72px, 9vw, 180px)',
            lineHeight: '0.9',
            maxWidth: 'clamp(450px, 48vw, 900px)',
            width: 'fit-content',
            wordBreak: 'keep-all',
            overflowWrap: 'normal',
            overflow: 'visible'
          }}
        >
          {formatProjectName(projectName)}
        </h1>
      </div>

      {/* Medium Desktop (1024px - 1279px) */}
      <div className="hidden lg:block xl:hidden absolute left-[6%] z-40 pointer-events-none" style={{ top: 'clamp(100px, 15vh, 180px)' }}>
        <h1
          className="font-black uppercase text-white tracking-tighter"
          style={{
            fontFamily: 'var(--font-american-grotesk-compressed)',
            fontSize: 'clamp(52px, 8vw, 128px)',
            lineHeight: '0.9',
            maxWidth: 'clamp(350px, 45vw, 650px)',
            width: 'fit-content',
            wordBreak: 'keep-all',
            overflowWrap: 'normal',
            overflow: 'visible'
          }}
        >
          {formatProjectName(projectName)}
        </h1>
      </div>

      {/* METADATA: Vertically stacked in left column, below title area - Bella style */}
      {/* Medium Desktop (1024px - 1279px) */}
      <div className="hidden lg:flex xl:hidden flex-col absolute left-[6%] z-30 gap-3" style={{ top: 'clamp(300px, 50vh, 600px)', maxWidth: 'clamp(180px, 22vw, 280px)' }}>
        {/* Client */}
        {client && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.25em] mb-1.5"
              style={{ fontSize: 'clamp(8px, 0.8vw, 12px)' }}
            >
              Client
            </h4>
            <p
              className="font-bold text-white uppercase tracking-wider break-words"
              style={{
                fontSize: 'clamp(12px, 1.4vw, 24px)',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                lineHeight: '1.2'
              }}
            >
              {client}
            </p>
          </div>
        )}

        {/* Services List - stacked vertically */}
        {services.length > 0 && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.25em] mb-1.5"
              style={{ fontSize: 'clamp(8px, 0.8vw, 12px)' }}
            >
              Services
            </h4>
            <div className="flex flex-col gap-0.5">
              {services.map((service, i) => (
                <span
                  key={i}
                  className="font-bold text-white uppercase tracking-wider leading-tight break-words"
                  style={{
                    fontSize: 'clamp(10px, 1.1vw, 16px)',
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word',
                    lineHeight: '1.3'
                  }}
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Year */}
        {year && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.25em] mb-1.5"
              style={{ fontSize: 'clamp(8px, 0.8vw, 12px)' }}
            >
              Year
            </h4>
            <p
              className="font-bold text-white uppercase tracking-wider"
              style={{ fontSize: 'clamp(12px, 1.4vw, 24px)' }}
            >
              {year}
            </p>
          </div>
        )}

        {/* Impact Stats - stacked vertically */}
        {stats && stats.length > 0 && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.25em] mb-2"
              style={{ fontSize: 'clamp(8px, 0.8vw, 12px)' }}
            >
              Impact
            </h4>
            <div className="flex flex-col gap-1.5">
              {stats.slice(0, 4).map((stat, i) => (
                <div key={i} className="flex items-baseline gap-2 flex-wrap">
                  <span
                    className="font-black leading-none shrink-0"
                    style={{
                      fontFamily: 'var(--font-american-grotesk-compressed)',
                      color: accentColor,
                      fontSize: 'clamp(18px, 2.5vw, 38px)'
                    }}
                  >
                    {stat.value}
                  </span>
                  <p
                    className="text-gray-500 uppercase tracking-[0.15em] break-words"
                    style={{
                      fontSize: 'clamp(9px, 0.9vw, 13px)',
                      wordBreak: 'break-word',
                      overflowWrap: 'break-word',
                      lineHeight: '1.3'
                    }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Large Desktop (1280px - 1599px) */}
      <div className="hidden xl:flex 2xl:hidden flex-col absolute left-[8%] z-30 gap-4" style={{ top: 'clamp(350px, 55vh, 650px)', maxWidth: 'clamp(220px, 26vw, 320px)' }}>
        {/* Client */}
        {client && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.25em] mb-1.5"
              style={{ fontSize: 'clamp(9px, 0.85vw, 13px)' }}
            >
              Client
            </h4>
            <p
              className="font-bold text-white uppercase tracking-wider break-words"
              style={{
                fontSize: 'clamp(14px, 1.6vw, 28px)',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                lineHeight: '1.2'
              }}
            >
              {client}
            </p>
          </div>
        )}

        {/* Services List - stacked vertically */}
        {services.length > 0 && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.25em] mb-1.5"
              style={{ fontSize: 'clamp(9px, 0.85vw, 13px)' }}
            >
              Services
            </h4>
            <div className="flex flex-col gap-0.5">
              {services.map((service, i) => (
                <span
                  key={i}
                  className="font-bold text-white uppercase tracking-wider leading-tight break-words"
                  style={{
                    fontSize: 'clamp(11px, 1.2vw, 18px)',
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word',
                    lineHeight: '1.3'
                  }}
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Year */}
        {year && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.25em] mb-1.5"
              style={{ fontSize: 'clamp(9px, 0.85vw, 13px)' }}
            >
              Year
            </h4>
            <p
              className="font-bold text-white uppercase tracking-wider"
              style={{ fontSize: 'clamp(14px, 1.6vw, 28px)' }}
            >
              {year}
            </p>
          </div>
        )}

        {/* Impact Stats - stacked vertically */}
        {stats && stats.length > 0 && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.25em] mb-2"
              style={{ fontSize: 'clamp(9px, 0.85vw, 13px)' }}
            >
              Impact
            </h4>
            <div className="flex flex-col gap-1.5">
              {stats.slice(0, 4).map((stat, i) => (
                <div key={i} className="flex items-baseline gap-2.5 flex-wrap">
                  <span
                    className="font-black leading-none shrink-0"
                    style={{
                      fontFamily: 'var(--font-american-grotesk-compressed)',
                      color: accentColor,
                      fontSize: 'clamp(22px, 3vw, 44px)'
                    }}
                  >
                    {stat.value}
                  </span>
                  <p
                    className="text-gray-500 uppercase tracking-[0.15em] break-words"
                    style={{
                      fontSize: 'clamp(10px, 1vw, 14px)',
                      wordBreak: 'break-word',
                      overflowWrap: 'break-word',
                      lineHeight: '1.3'
                    }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Extra Large Desktop (1600px+) */}
      <div className="hidden 2xl:flex flex-col absolute left-[8%] z-30 gap-5" style={{ top: 'clamp(400px, 60vh, 700px)', maxWidth: 'clamp(260px, 28vw, 360px)' }}>
        {/* Client */}
        {client && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.3em] mb-2.5"
              style={{ fontSize: 'clamp(12px, 1.2vw, 16px)' }}
            >
              Client
            </h4>
            <p
              className="font-bold text-white uppercase tracking-wider break-words"
              style={{
                fontSize: 'clamp(22px, 2.5vw, 38px)',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                lineHeight: '1.2'
              }}
            >
              {client}
            </p>
          </div>
        )}

        {/* Services List - stacked vertically */}
        {services.length > 0 && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.3em] mb-2.5"
              style={{ fontSize: 'clamp(12px, 1.2vw, 16px)' }}
            >
              Services
            </h4>
            <div className="flex flex-col gap-1.5">
              {services.map((service, i) => (
                <span
                  key={i}
                  className="font-bold text-white uppercase tracking-wider leading-tight break-words"
                  style={{
                    fontSize: 'clamp(16px, 1.6vw, 24px)',
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word',
                    lineHeight: '1.3'
                  }}
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Year */}
        {year && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.3em] mb-2.5"
              style={{ fontSize: 'clamp(12px, 1.2vw, 16px)' }}
            >
              Year
            </h4>
            <p
              className="font-bold text-white uppercase tracking-wider"
              style={{ fontSize: 'clamp(22px, 2.5vw, 38px)' }}
            >
              {year}
            </p>
          </div>
        )}

        {/* Impact Stats - stacked vertically */}
        {stats && stats.length > 0 && (
          <div>
            <h4
              className="text-gray-500 uppercase tracking-[0.3em] mb-3"
              style={{ fontSize: 'clamp(12px, 1.2vw, 16px)' }}
            >
              Impact
            </h4>
            <div className="flex flex-col gap-2.5">
              {stats.slice(0, 4).map((stat, i) => (
                <div key={i} className="flex items-baseline gap-3.5 flex-wrap">
                  <span
                    className="font-black leading-none shrink-0"
                    style={{
                      fontFamily: 'var(--font-american-grotesk-compressed)',
                      color: accentColor,
                      fontSize: 'clamp(36px, 4.5vw, 56px)'
                    }}
                  >
                    {stat.value}
                  </span>
                  <p
                    className="text-gray-500 uppercase tracking-[0.2em] break-words"
                    style={{
                      fontSize: 'clamp(13px, 1.3vw, 18px)',
                      wordBreak: 'break-word',
                      overflowWrap: 'break-word',
                      lineHeight: '1.3'
                    }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Description overlay - Desktop */}
      {description && (
        <div className="hidden lg:block absolute z-20" style={{ 
          left: 'clamp(24%, 26vw, 30%)', 
          right: 'clamp(24px, 3vw, 48px)', 
          bottom: 'clamp(30px, 4vh, 60px)' 
        }}>
          <p
            className="uppercase tracking-wider text-white/60"
            style={{ 
              fontSize: 'clamp(9px, 0.8vw, 12px)',
              maxWidth: 'clamp(300px, 40vw, 600px)',
              lineHeight: '1.5'
            }}
          >
            {description}
          </p>
        </div>
      )}

      {/* Tablet Layout */}
      <div className="hidden md:block lg:hidden w-full pt-24 px-6 sm:px-8 pb-16 relative z-20">
        <h1
          className="font-black uppercase mb-8 break-words"
          style={{
            fontFamily: 'var(--font-american-grotesk-compressed)',
            fontSize: 'clamp(42px, 7vw, 64px)',
            lineHeight: '1.1',
            wordBreak: 'break-word',
            overflowWrap: 'break-word',
            paddingRight: 'clamp(16px, 3vw, 24px)'
          }}
        >
          {formatProjectName(projectName)}
        </h1>
        <div className="w-full aspect-[16/10] relative rounded-xl overflow-hidden mb-8">
          {heroImage && <Image src={heroImage} alt={projectName} fill className="object-cover" priority />}
        </div>
        <div className="space-y-8">
          {description && (
            <div>
              <p
                className="leading-relaxed text-gray-300 max-w-2xl"
                style={{ fontSize: 'clamp(14px, 1.8vw, 16px)' }}
              >
                {description}
              </p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {stats?.slice(0, 4).map((stat, i) => (
              <div key={i} className="border-l-2 pl-3 sm:pl-4" style={{ borderColor: accentColor }}>
                <span
                  className="font-black block mb-1"
                  style={{
                    color: accentColor,
                    fontFamily: 'var(--font-american-grotesk-compressed)',
                    fontSize: 'clamp(20px, 3.5vw, 32px)',
                    lineHeight: '1.1'
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-gray-500 uppercase tracking-widest block break-words"
                  style={{
                    fontSize: 'clamp(9px, 1.1vw, 11px)',
                    wordBreak: 'break-word',
                    overflowWrap: 'break-word',
                    lineHeight: '1.3'
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
          {(client || year || services.length > 0) && (
            <div className="pt-4 space-y-4">
              {client && (
                <div>
                  <h4
                    className="text-gray-500 uppercase tracking-[0.3em] mb-1"
                    style={{ fontSize: 'clamp(9px, 1.1vw, 11px)' }}
                  >
                    Client
                  </h4>
                  <p
                    className="font-bold text-white uppercase break-words"
                    style={{
                      fontSize: 'clamp(14px, 2vw, 18px)',
                      wordBreak: 'break-word',
                      overflowWrap: 'break-word'
                    }}
                  >
                    {client}
                  </p>
                </div>
              )}
              {services.length > 0 && (
                <div>
                  <h4
                    className="text-gray-500 uppercase tracking-[0.3em] mb-1"
                    style={{ fontSize: 'clamp(9px, 1.1vw, 11px)' }}
                  >
                    Services
                  </h4>
                  <div className="flex flex-col gap-1">
                    {services.map((service, i) => (
                      <span
                        key={i}
                        className="font-bold text-white uppercase break-words"
                        style={{
                          fontSize: 'clamp(12px, 1.6vw, 15px)',
                          wordBreak: 'break-word',
                          overflowWrap: 'break-word'
                        }}
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {year && (
                <div>
                  <h4
                    className="text-gray-500 uppercase tracking-[0.3em] mb-1"
                    style={{ fontSize: 'clamp(9px, 1.1vw, 11px)' }}
                  >
                    Year
                  </h4>
                  <p
                    className="font-bold text-white uppercase"
                    style={{ fontSize: 'clamp(14px, 2vw, 18px)' }}
                  >
                    {year}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      <div
        className="md:hidden w-full pb-12 relative z-20"
        style={{
          paddingTop: 'clamp(100px, 15vw, 120px)',
          paddingLeft: 'clamp(20px, 5vw, 24px)',
          paddingRight: 'clamp(20px, 5vw, 24px)'
        }}
      >
        <h1
          className="font-black uppercase mb-8"
          style={{
            fontFamily: 'var(--font-american-grotesk-compressed)',
            fontSize: 'clamp(36px, 10vw, 52px)',
            lineHeight: '1.1',
            paddingRight: 'clamp(8px, 2vw, 16px)',
            wordBreak: 'break-word',
            overflowWrap: 'break-word'
          }}
        >
          {formatProjectName(projectName)}
        </h1>
        <div
          className="aspect-[4/3] relative rounded-xl overflow-hidden mb-10"
          style={{
            width: '100%',
            marginBottom: 'clamp(32px, 8vw, 40px)'
          }}
        >
          {heroImage && <Image src={heroImage} alt={projectName} fill className="object-cover" priority />}
        </div>
        <div className="space-y-7 sm:space-y-8">
          {description && (
            <div>
              <p
                className="leading-relaxed text-gray-300"
                style={{
                  fontSize: 'clamp(15px, 4vw, 17px)',
                  lineHeight: '1.6',
                  wordBreak: 'break-word'
                }}
              >
                {description}
              </p>
            </div>
          )}
          {stats && stats.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {stats.slice(0, 4).map((stat, i) => (
                <div
                  key={i}
                  className="border-l-2"
                  style={{
                    borderColor: accentColor,
                    paddingLeft: 'clamp(12px, 3vw, 16px)'
                  }}
                >
                  <span
                    className="font-black block mb-1 sm:mb-1.5"
                    style={{
                      color: accentColor,
                      fontFamily: 'var(--font-american-grotesk-compressed)',
                      fontSize: 'clamp(22px, 6vw, 28px)',
                      lineHeight: '1.1'
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-gray-500 uppercase tracking-widest leading-tight block"
                    style={{
                      fontSize: 'clamp(10px, 2.5vw, 12px)',
                      lineHeight: '1.3'
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          )}
          {(client || year || services.length > 0) && (
            <div className="pt-9 sm:pt-10 space-y-6 sm:space-y-7 border-t border-white/10" style={{ marginTop: 'clamp(24px, 6vw, 32px)' }}>
              {client && (
                <div>
                  <h4
                    className="text-gray-500 uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-2 sm:mb-2.5"
                    style={{
                      fontSize: 'clamp(10px, 2.5vw, 12px)',
                      lineHeight: '1.4'
                    }}
                  >
                    Client
                  </h4>
                  <p
                    className="font-bold text-white uppercase"
                    style={{
                      fontSize: 'clamp(16px, 4.5vw, 20px)',
                      lineHeight: '1.3',
                      wordBreak: 'break-word'
                    }}
                  >
                    {client}
                  </p>
                </div>
              )}
              {services.length > 0 && (
                <div>
                  <h4
                    className="text-gray-500 uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-2 sm:mb-2.5"
                    style={{
                      fontSize: 'clamp(10px, 2.5vw, 12px)',
                      lineHeight: '1.4'
                    }}
                  >
                    Services
                  </h4>
                  <div className="flex flex-col gap-2 sm:gap-2.5">
                    {services.map((service, i) => (
                      <span
                        key={i}
                        className="font-bold text-white uppercase"
                        style={{
                          fontSize: 'clamp(14px, 3.5vw, 16px)',
                          lineHeight: '1.4',
                          wordBreak: 'break-word'
                        }}
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {year && (
                <div>
                  <h4
                    className="text-gray-500 uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-2 sm:mb-2.5"
                    style={{
                      fontSize: 'clamp(10px, 2.5vw, 12px)',
                      lineHeight: '1.4'
                    }}
                  >
                    Year
                  </h4>
                  <p
                    className="font-bold text-white uppercase"
                    style={{
                      fontSize: 'clamp(16px, 4.5vw, 20px)',
                      lineHeight: '1.3'
                    }}
                  >
                    {year}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

    </section>
  );
}
