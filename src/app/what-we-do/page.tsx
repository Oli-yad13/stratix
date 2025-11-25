"use client";

import { useRef } from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const capabilityColumns = [
  {
    title: "STRATEGY",
    list: [
      "Brand Positioning & Voice Systems",
      "Go-To-Market Story Development",
      "Consumer Journey Architecture",
      "Program & Partnership Roadmaps"
    ],
    description:
      "We translate research, trend signals, and on-the-ground culture reporting into bold, immediate directives that leadership can action."
  },
  {
    title: "CONCEPT & SPATIAL",
    list: [
      "Hospitality, F&B, Retail Concepts",
      "Narrative Interior Direction",
      "Menu, Ritual & Experience Design",
      "Playbooks for Onsite Teams"
    ],
    description:
      "From members clubs on private islands to fast-rising hotel flags, we script every touchpoint so the environment behaves with intent."
  },
  {
    title: "CONTENT & CAMPAIGNS",
    list: [
      "Earned-Led Launch Campaigns",
      "Editorial & Social Systems",
      "Influencer & Talent Collabs",
      "Experiential Programming"
    ],
    description:
      "Our studio produces newsworthy stories that travel organically, using precise casting, art direction, and live moments to earn cultural relevance."
  }
];

const caseStudies = [
  {
    image: "/ilovepdf_pages-to-jpg/Copy of Copy of STRATIX Profile 3.3 Working filw_page-0033.jpg",
    label: "03/03",
    title: "BUILDING LUXURY CONSUMER BRANDS THAT SHAPE TASTE AND INFLUENCE CULTURE.",
    body:
      "From ultra-premium spirits to couture retail, we script iconic launches that feel cinematic yet effortless, keeping the product center stage."
  },
  {
    image: "/ilovepdf_pages-to-jpg/Copy of Copy of STRATIX Profile 3.3 Working filw_page-0027.jpg",
    label: "02/03",
    title: "ELEVATING TOURISM, REIMAGINING HOTELS AND SHAPING DESTINATIONS WORTH TRAVELLING FOR.",
    body:
      "We choreograph world-class hospitality narratives for resort groups, boutique hoteliers, and tourism boards looking to spark desire."
  },
  {
    image: "/ilovepdf_pages-to-jpg/Copy of Copy of STRATIX Profile 3.3 Working filw_page-0019.jpg",
    label: "01/03",
    title: "CREATING ISLANDS, RESTAURANTS, PUBS AND MIXED USE PROPERTY — FROM CONCEPT TO LAUNCH.",
    body:
      "Whether it is a members club hidden in the jungle or a destination restaurant in the city, we align architects, operators, and media under a singular idea."
  }
];

const manifesto = [
  "WE ARE AN EARNED-LED CULTURE AGENCY.",
  "WE BUILD IN PUBLIC, INVENT IN PRIVATE.",
  "WE TAKE HOSPITALITY SERIOUSLY AND OURSELVES LIGHTLY.",
  "WE PROTOTYPE WITH WORDS BEFORE RENDERINGS.",
  "WE CARE ABOUT EDGE, NOT NOISE."
];

export default function WhatWeDoPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!pageRef.current) return;
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>(".line-reveal");
      gsap.from(lines, {
        yPercent: 120,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.12
      });

      const blocks = gsap.utils.toArray<HTMLElement>(".capability-block");
      gsap.from(blocks, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F4F3EF]">
      <div className="px-2 sm:px-4 lg:px-6 pt-4">
        <Navbar />
      </div>

      <main className="px-4 sm:px-8 lg:px-20 pb-20">
        <section className="pt-8 sm:pt-12 lg:pt-16">
          <p
            className="uppercase tracking-[0.35em] text-xs sm:text-sm text-[#1a1a2e]/70 mb-6 line-reveal"
            style={{ fontFamily: '"American Grotesk", Arial, sans-serif' }}
          >
            WHAT WE DO
          </p>
          <h1
            className="line-reveal"
            style={{
              fontFamily: '"American Grotesk Compressed", Oswald, "Oswald Fallback", Arial, sans-serif',
              fontWeight: 900,
              color: "rgb(14, 22, 35)",
              fontSize: "clamp(80px, 18vw, 360px)",
              lineHeight: "clamp(70px, 15vw, 310px)",
              letterSpacing: "-3px",
              textTransform: "uppercase"
            }}
          >
            CULTURE-FIRST DELIVERY
          </h1>
          <p
            className="mt-8 max-w-3xl text-lg sm:text-2xl text-[#1a1a2e]/80 line-reveal"
            style={{
              fontFamily: '"American Grotesk", Arial, sans-serif',
              lineHeight: 1.35
            }}
          >
            Stratix Studio helps luxury hospitality, real estate and consumer brands earn attention by
            designing experiences that feel inevitable. We build strategic foundations, concept the rituals,
            and produce the stories that keep spaces booked and communities engaged.
          </p>
        </section>

        <section className="mt-20 grid gap-10 lg:grid-cols-[1.2fr_1fr] border-t border-[#0e1623]/20 pt-10">
          <div className="space-y-4">
            {manifesto.map((line) => (
              <p
                key={line}
                className="line-reveal uppercase text-[#0e1623]"
                style={{
                  fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                  fontWeight: 900,
                  fontSize: "clamp(28px, 4vw, 60px)",
                  letterSpacing: "-1px"
                }}
              >
                {line}
              </p>
            ))}
          </div>
          <div className="line-reveal text-base sm:text-lg leading-relaxed text-[#0e1623]/80" style={{ fontFamily: '"American Grotesk", Arial, sans-serif' }}>
            We operate like a design lab, pairing strategy directors with creative technologists, writers,
            architects, and producers. Each engagement is modular: strategy, concept, and live expression can
            be taken as a single sprint or extended through launch.
          </div>
        </section>

        <section id="capabilities" className="mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <h2
              className="uppercase line-reveal"
              style={{
                fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                fontWeight: 900,
                fontSize: "clamp(54px, 10vw, 180px)",
                lineHeight: 1,
                letterSpacing: "-2px",
                color: "rgb(14, 22, 35)"
              }}
            >
              Capabilities
            </h2>
            <p
              className="max-w-xl line-reveal text-[#0e1623]/80 text-base sm:text-xl"
              style={{ fontFamily: '"American Grotesk", Arial, sans-serif', lineHeight: 1.4 }}
            >
              Every brief begins with truth-seeking and ends with moments people photograph. The Swiss-inspired
              system keeps the work precise while leaving room for drama.
            </p>
          </div>
          <div className="grid gap-10 lg:grid-cols-3">
            {capabilityColumns.map((col) => (
              <div
                key={col.title}
                className="capability-block border border-[#0e1623] bg-white p-6 flex flex-col gap-6"
              >
                <div>
                  <p
                    className="uppercase text-xs tracking-[0.45em] text-[#0e1623]/70"
                    style={{ fontFamily: '"American Grotesk", Arial, sans-serif' }}
                  >
                    {col.title}
                  </p>
                  <h3
                    className="mt-2 uppercase text-[#0e1623]"
                    style={{
                      fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                      fontWeight: 900,
                      fontSize: "clamp(32px, 5vw, 72px)",
                      letterSpacing: "-1px"
                    }}
                  >
                    {col.title} PROGRAMS
                  </h3>
                </div>
                <ul className="space-y-2 text-[#0e1623]" style={{ fontFamily: '"American Grotesk", Arial, sans-serif' }}>
                  {col.list.map((item) => (
                    <li key={item} className="text-sm sm:text-base leading-snug uppercase">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-sm sm:text-base text-[#0e1623]/80" style={{ fontFamily: '"American Grotesk", Arial, sans-serif' }}>
                  {col.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-28 space-y-12">
          {caseStudies.map((study) => (
            <article key={study.label} className="grid gap-8 lg:grid-cols-2 items-center">
              <div className="relative w-full h-[60vh] bg-black">
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={study.label === "03/03"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p
                    style={{
                      fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                      fontWeight: 900,
                      fontSize: "clamp(14px, 3vw, 24px)",
                      letterSpacing: "0.2em"
                    }}
                  >
                    {study.label}
                  </p>
                </div>
              </div>
              <div>
                <h3
                  className="uppercase text-[#0e1623]"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: "clamp(32px, 6vw, 96px)",
                    lineHeight: 1.05,
                    letterSpacing: "-1.5px"
                  }}
                >
                  {study.title}
                </h3>
                <p
                  className="mt-6 text-base sm:text-xl text-[#0e1623]/80"
                  style={{ fontFamily: '"American Grotesk", Arial, sans-serif', lineHeight: 1.5 }}
                >
                  {study.body}
                </p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}


