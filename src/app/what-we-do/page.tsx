"use client";

import { useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import StickyFooter from "@/components/StickyFooter";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HaosShowcase from "@/components/tech-solutions-hero-section";
import { Component as RaycastBackground } from "@/components/raycast-animated-blue-background";
import CampaignHeroBella from "@/components/campaign-hero-bella";
import CampaignStorySection from "@/components/campaign-story-section";
import CampaignImageGalleryNew from "@/components/campaign-image-gallery-new";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ProjectStats {
  label: string;
  value: string;
}

interface ProjectGallery {
  title: string;
  description?: string;
  images: string[];
}

interface Project {
  id: string;
  name: string;
  color: string;
  year: string;
  category: string;
  description: string;
  services: string[];
  images: string[];
  details: {
    ask: string;
    response: string;
    approach?: string;
    result: string;
  };
  stats?: ProjectStats[];
  galleries?: ProjectGallery[];
}

// Project data with all Stratix clients
const projects: Project[] = [
  {
    id: "pfl-africa",
    name: "PFL AFRICA",
    color: "#2ECC40",
    year: "2024",
    category: "SPORTS MARKETING",
    description: "REDEFINING MMA IN AFRICA WITH A BOLD NEW IDENTITY.",
    services: ["Ad Placement", "Post Production", "On Site Support", "Graphics Design"],
    details: {
      ask: "PFL Africa engaged STRATIX as they prepared to enter the African market with a full-season series of events. Their plan included hosting fights in Cape Town, Johannesburg, Rwanda, and later Benin for the finals. They asked STRATIX to drive ticket sales across these markets and to provide creative and post-production support for all marketing, broadcast, and promotional materials.",
      response: "STRATIX executed a targeted advertising strategy across each market, beginning with broad awareness campaigns and moving into conversion-focused campaigns as fight week approached. This approach consistently drove strong demand and contributed to selling out arenas in every location. Beyond marketing, STRATIX supported PFL's creative needs by producing post-production materials for TV, radio, digital channels, and out-of-home placements. The team also designed arena visuals for fight week and travelled on-site to each city to provide live production, post-production, and real-time content support, including going live on TikTok during events.",
      approach: "Our strategy followed a phased approach tailored to each market's unique characteristics. We began with broad awareness campaigns that introduced PFL Africa to new audiences, then transitioned to conversion-focused campaigns as fight week approached, creating urgency and driving ticket sales. We developed market-specific creative assets that resonated with local audiences while maintaining brand consistency. Our on-site team strategy involved deploying content creators to each city who could capture authentic moments, produce real-time content, and engage directly with fans through platforms like TikTok. We balanced pre-produced materials with live content to ensure both quality and immediacy.",
      result: "The partnership enabled PFL Africa to establish a strong presence in a new and competitive market. Ticket sales exceeded expectations, with full arenas achieved at every stop on the tour. The consistent creative output amplified PFL's visibility across multiple channels and strengthened fan engagement. Overall, STRATIX played a key role in helping PFL Africa launch successfully, attract new audiences, and build momentum ahead of their finals in Benin."
    },
    stats: [
      { label: "Ticket Sold", value: "4.5K" },
      { label: "Impressions", value: "30M" },
      { label: "Page Views", value: "8M" },
      { label: "Add To Cart", value: "950k" },
      { label: "Purchase", value: "3K" }
    ],
    images: [
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/17.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/18.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/19.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/20.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/21.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/22.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/23.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/24.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/25.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/26.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/27.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/28.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/29.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/30.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/31.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/32.jpg"
    ],
  },
  {
    id: "acs2",
    name: "ACS2",
    color: "#0074D9",
    year: "2024",
    category: "STRATEGIC COMMUNICATIONS",
    description: "SUPPORTING ONE OF AFRICA’S LARGEST CLIMATE DIPLOMACY EVENTS.",
    services: ["Campaign Strategy", "Copywriting", "PPC Marketing", "Content Production"],
    details: {
      ask: "The organizers of the Second Africa Climate Summit (ACS2) required a full-scale communications and digital content operation capable of supporting one of Africa's largest climate diplomacy events. They needed end-to-end visibility, real-time coverage, clear messaging aligned with government and AU protocols, and dynamic storytelling that would resonate across Africa and globally. The challenge included managing a complex schedule, daily thematic messaging, multi-stakeholder coordination, and ensuring consistency across all platforms during Pre-Summit, Summit days and Post Summit.",
      response: "STRATIX delivered end-to-end communications support for ACS2. We created all content posted on the summit's official pages during the campion period , ensuring alignment with ACS2 themes, partners, and agendas. Our team managed high-volume live posting throughout the event, highlighting key moments from pavilions, plenaries, side events, and major announcements. We also handled community engagement responding to comments, direct messages, and questions in real time while coordinating closely with the organizing committee to maintain accurate, timely messaging.",
      approach: "Our approach combined strategic content planning with real-time execution. We developed a comprehensive content calendar aligned with the summit's daily themes and key moments. During the event, our team operated on-site, capturing and posting live updates from pavilions, plenaries, and side events. We implemented a multi-channel strategy that balanced organic content with targeted Meta advertising to extend reach. Community engagement was handled in real-time, with dedicated team members responding to comments, messages, and questions to maintain active dialogue throughout the summit.",
      result: "The summit showed strong digital performance across its main platforms. More than 40 live posts went out during the event, which supported steady engagement and visibility. Follower growth increased by an average of 200% during the campaign period across platforms. In addition to organic activity, Meta ads were used to extend visibility and audience reach. The campaign delivered solid results, generating 8.5 million impressions, 6.5 million reach, and 2 million post engagements. This mix of planned content creation, on-site coverage, audience interaction, and targeted paid promotion produced one of the most effective and widely engaged communication outcomes reported for a continental summit."
    },
    stats: [
      { label: "Impressions", value: "8.5M" },
      { label: "Reach", value: "6.5M" },
      { label: "Post Engagements", value: "2M" },
      { label: "Follower Growth", value: "200%" }
    ],
    images: [
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/33.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/38.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/39.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/40.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/41.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/42.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/43.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/44.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/45.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/46.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/47.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/48.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/49.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/50.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/51.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/52.png",
      "/ACS2/acs Welcome-01.jpg",
      "/ACS2/acs the national--01.jpg",
      "/ACS2/acs opening day-01-v2.jpg",
      "/ACS2/acs day1 natural based solution-01.jpg",
      "/ACS2/acs happening now-01.jpg",
      "/ACS2/acs UNSTOPPABLE-01.jpg",
      "/ACS2/acs day2 FOCUS-01.jpg",
      "/ACS2/Acs end today website2-01.jpg",
      "/ACS2/acs day3 driving website-01.jpg",
      "/ACS2/acs the closing for website-01.jpg",
      "/ACS2/Acs the closing for website-01.jpg",
      "/ACS2/acs THE CLOSING website-01.jpg",
      "/ACS2/acs the final-01.jpg",
      "/ACS2/Acs joint press website-01.jpg",
      "/ACS2/acs the grand ethio dam-01.jpg",
      "/ACS2/acs the grand ethio dam landscape-01.jpg",
      "/ACS2/Acs  successfully adopted.-01-01-01.jpg",
      "/ACS2/ETHIOPIAS NOC- for website-01.jpg",
      "/ACS2/Acs why today-01.jpg",
      "/ACS2/acs 9 days-01.jpg",
      "/ACS2/Dr Abiy - for website-01.jpg"
    ],
  },
  {
    id: "amc",
    name: "AMC",
    color: "#2ECC40",
    year: "2024",
    category: "AFRICA MARITIME CONFERENCE",
    description: "LAUNCHING A CONTINENTAL MARITIME VISION.",
    services: ["Campaign Strategy", "Copywriting", "Website Development", "Branding"],
    details: {
      ask: "The organizers of the African Maritime Conference 2025 needed a comprehensive communications, branding, and media operation to launch and support the inaugural continental event. They required a full brand identity built from scratch, a functional and well-structured website, consistent messaging aligned with the conference vision, and a strong digital presence capable of building momentum before the event and sustaining visibility throughout. In addition to digital readiness, they needed structured media engagement, press coordination, and professional handling of traditional media to ensure wide continental coverage. The challenge spanned brand development, UI/UX planning, web build-out, pre-event storytelling, high-pressure live coverage, media management, and consistent communication across all channels.",
      response: "We delivered end-to-end communications support for AMC 2025. Our team created the full brand identity, developed the UI/UX structure, and built the official website. We produced all pre-event content, profiling every agenda item and speaker to build momentum. During the conference, we managed continuous live posting, community engagement, and message consistency. We also handled press relations, inviting major media houses, preparing the press release, and facilitating the official press conference. More than 30 outlets covered the event, and we supported journalists on-site to ensure strong follow-up coverage.",
      approach: "We approached AMC 2025 as a complete brand launch, starting with foundational identity work that would carry through all communications. Our brand development process involved stakeholder workshops to understand the conference's vision, then translating that into a visual identity system. For the website, we designed a UI/UX structure that prioritized information hierarchy and user experience, ensuring key information was easily accessible. Our content strategy involved profiling every speaker and agenda item in advance, creating anticipation and building a content library. During the event, we deployed a team that could capture moments in real-time while maintaining brand consistency. Our media strategy involved proactive outreach, comprehensive press materials, and on-site support to ensure journalists had everything they needed.",
      result: "AMC 2025 achieved strong visibility across digital and traditional media. The branding and website provided a unified identity while consistent content maintained high engagement. Awareness campaigns across all social platforms expanded reach before and during the event, and more than 40 real-time posts amplified every key moment. The event secured broad press coverage from over 30 media houses. The combined communications, branding, and media work made AMC 2025 a successful and widely recognized inaugural conference."
    },
    stats: [
      { label: "Media Outlets", value: "30+" },
      { label: "Real-time Posts", value: "40+" }
    ],
    images: [
      "/AMC Static (1)/DSC00564.jpg",
      "/AMC Static (1)/DSC00233.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/54.png",
      "/AMC Static (1)/DSC00425.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/58.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/59.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/60.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/61.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/62.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/63.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/64.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/65.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/66.png",
      "/AMC Static (1)/AMC 10.png",
      "/AMC Static (1)/AMC 13.png",
      "/AMC Static (1)/AMC 15.png",
      "/AMC Static (1)/AMC 18.png",
      "/AMC Static (1)/AMC 18 (2).png",
      "/AMC Static (1)/AMC 24.png",
      "/AMC Static (1)/AMC 29.png",
      "/AMC Static (1)/AMC 29 (2).png",
      "/AMC Static (1)/AMC 31.png",
      "/AMC Static (1)/AMC 32.png"
    ],
    galleries: [
      {
        title: "AMC 2025 Event Coverage",
        description: "Comprehensive visual documentation of the African Maritime Conference 2025, capturing key moments, speakers, and activities throughout the event.",
        images: [
          "/AMC Static (1)/DSC00123.jpg",
          "/AMC Static (1)/DSC00233.jpg",
          "/AMC Static (1)/DSC00425.jpg",
          "/AMC Static (1)/DSC00564.jpg",
          "/AMC Static (1)/DSC00656.jpg",
          "/AMC Static (1)/DSC00837.jpg",
          "/AMC Static (1)/DSC01265.jpg",
          "/AMC Static (1)/DSC02094.jpg",
          "/AMC Static (1)/DSC02266.jpg",
          "/AMC Static (1)/DSC09190.jpg",
          "/AMC Static (1)/DSC09305.jpg",
          "/AMC Static (1)/DSC09962.jpg",
          "/AMC Static (1)/DSC09984.jpg"
        ]
      }
    ],
  },
  {
    id: "pula",
    name: "PULA",
    color: "#FF851B",
    year: "2024",
    category: "AGRICULTURAL INSURANCE",
    description: "EXPANDING AGRICULTURAL INSURANCE REACH IN ETHIOPIA.",
    services: ["Market Activation", "Consortium Building", "Op-Eds", "Events"],
    details: {
      ask: "PULA, an agricultural insurance provider, approached our agency to help expand its reach and influence in Ethiopia. They asked us to run market activation across 300 woredas to educate farmers about crop insurance and support sales. They also wanted assistance in forming a consortium of insurance companies focused on agriculture, along with stronger visibility through op-eds and events that would allow them to introduce themselves, build credibility, and create new partnerships.",
      response: "We delivered a full solution across all areas. Our team activated three million farmers in Amhara and Tigray within three months by deploying trained marketing agents at key distribution points, supported with speakers and branded banners. We also helped PULA create and formally inaugurate the agricultural insurance consortium. To enhance their visibility, we produced targeted op-eds and organized strategic events that positioned PULA effectively within the sector and strengthened their relationships with potential partners.",
      approach: "We designed a multi-pronged strategy that combined grassroots activation with high-level sector positioning. For farmer activation, we identified key distribution points and deployed trained marketing agents equipped with speakers and branded materials to educate farmers about crop insurance benefits. We coordinated the consortium formation by bringing together insurance companies with shared agricultural interests, facilitating meetings and formalizing the structure. Our visibility strategy leveraged thought leadership through op-eds and strategic events that brought together stakeholders, creating opportunities for partnership development and sector influence.",
      result: "These efforts significantly boosted PULA's market presence and grassroots reach. The farmer activations increased awareness and understanding of crop insurance at scale, while the consortium strengthened industry collaboration and credibility. The combined media exposure and stakeholder engagement positioned PULA as a leading agricultural insurance player in Ethiopia, driving trust and long-term adoption among farmers and partners."
    },
    stats: [
      { label: "Farmers Reached", value: "3M" },
      { label: "Activations", value: "3.4K" },
      { label: "Woredas", value: "300" },
      { label: "Regions", value: "2" }
    ],
    images: [
      "/Ethiopia-Marketing-Activity-Album/consortium-launch/consortium-launch-hero.jpg",
      "/Ethiopia-Marketing-Activity-Album/consortium-launch/consortium-launch-001.jpg",
      "/Ethiopia-Marketing-Activity-Album/workshops/workshops-001.jpeg",
      "/Ethiopia-Marketing-Activity-Album/farmer-sensitization/farmer-sensitization-001.jpeg",
      "/Ethiopia-Marketing-Activity-Album/field-visit/field-visit-001.jpeg"
    ],
    galleries: [
      {
        title: "Consortium Launch",
        description: "Formal inauguration of the agricultural insurance consortium bringing together key industry players.",
        images: [
          "/Ethiopia-Marketing-Activity-Album/consortium-launch/consortium-launch-001.jpg",
          "/Ethiopia-Marketing-Activity-Album/consortium-launch/consortium-launch-019.jpg",
          "/Ethiopia-Marketing-Activity-Album/consortium-launch/consortium-launch-028.jpg",
          "/Ethiopia-Marketing-Activity-Album/consortium-launch/consortium-launch-036.jpg",
          "/Ethiopia-Marketing-Activity-Album/consortium-launch/consortium-launch-044.jpg",
          "/Ethiopia-Marketing-Activity-Album/consortium-launch/consortium-launch-052.jpg",
          "/Ethiopia-Marketing-Activity-Album/consortium-launch/consortium-launch-060.jpg",
          "/Ethiopia-Marketing-Activity-Album/consortium-launch/consortium-launch-068.jpg"
        ]
      },
      {
        title: "Farmer Sensitization",
        description: "Direct engagement with farming communities across Amhara and Tigray regions.",
        images: [
          "/Ethiopia-Marketing-Activity-Album/farmer-sensitization/farmer-sensitization-001.jpeg",
          "/Ethiopia-Marketing-Activity-Album/farmer-sensitization/farmer-sensitization-002.jpeg",
          "/Ethiopia-Marketing-Activity-Album/farmer-sensitization/farmer-sensitization-003.jpeg",
          "/Ethiopia-Marketing-Activity-Album/farmer-sensitization/farmer-sensitization-004.jpeg",
          "/Ethiopia-Marketing-Activity-Album/farmer-sensitization/farmer-sensitization-005.jpeg",
          "/Ethiopia-Marketing-Activity-Album/farmer-sensitization/farmer-sensitization-006.jpeg",
          "/Ethiopia-Marketing-Activity-Album/farmer-sensitization/farmer-sensitization-007.jpeg",
          "/Ethiopia-Marketing-Activity-Album/farmer-sensitization/farmer-sensitization-008.jpeg"
        ]
      },
      {
        title: "Training Workshops",
        description: "Capacity building sessions for marketing agents and local partners.",
        images: [
          "/Ethiopia-Marketing-Activity-Album/workshops/workshops-001.jpeg",
          "/Ethiopia-Marketing-Activity-Album/workshops/workshops-004.jpeg",
          "/Ethiopia-Marketing-Activity-Album/workshops/workshops-005.jpeg",
          "/Ethiopia-Marketing-Activity-Album/workshops/workshops-012.jpeg",
          "/Ethiopia-Marketing-Activity-Album/workshops/workshops-023.jpeg",
          "/Ethiopia-Marketing-Activity-Album/workshops/workshops-025.jpeg",
          "/Ethiopia-Marketing-Activity-Album/workshops/workshops-032.jpeg",
          "/Ethiopia-Marketing-Activity-Album/workshops/workshops-043.jpeg"
        ]
      },
      {
        title: "Board Meetings",
        description: "Strategic planning and stakeholder alignment sessions.",
        images: [
          "/Ethiopia-Marketing-Activity-Album/board-meetings/board-meetings-001.jpg",
          "/Ethiopia-Marketing-Activity-Album/board-meetings/board-meetings-002.jpg",
          "/Ethiopia-Marketing-Activity-Album/board-meetings/board-meetings-003.jpg",
          "/Ethiopia-Marketing-Activity-Album/board-meetings/board-meetings-004.jpg",
          "/Ethiopia-Marketing-Activity-Album/board-meetings/board-meetings-005.jpg",
          "/Ethiopia-Marketing-Activity-Album/board-meetings/board-meetings-006.jpg",
          "/Ethiopia-Marketing-Activity-Album/board-meetings/board-meetings-007.jpg",
          "/Ethiopia-Marketing-Activity-Album/board-meetings/board-meetings-008.jpg"
        ]
      },
      {
        title: "Field Visits",
        description: "On-the-ground documentation across farming communities in Amhara and Tigray.",
        images: [
          "/Ethiopia-Marketing-Activity-Album/field-visit/field-visit-001.jpeg",
          "/Ethiopia-Marketing-Activity-Album/field-visit/field-visit-002.jpeg",
          "/Ethiopia-Marketing-Activity-Album/field-visit/field-visit-003.jpeg",
          "/Ethiopia-Marketing-Activity-Album/field-visit/field-visit-004.jpeg",
          "/Ethiopia-Marketing-Activity-Album/field-visit/field-visit-005.jpeg",
          "/Ethiopia-Marketing-Activity-Album/field-visit/field-visit-006.jpeg",
          "/Ethiopia-Marketing-Activity-Album/field-visit/field-visit-007.jpeg",
          "/Ethiopia-Marketing-Activity-Album/field-visit/field-visit-008.jpeg"
        ]
      },
      {
        title: "PULA at ACS2",
        description: "PULA's participation and presence at the Africa Climate Summit 2, showcasing agricultural insurance solutions for climate resilience.",
        images: [
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.02_1d00ae92.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.02_499ebee0.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.03_ef54d36d.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.04_3f4c5a33.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.05_062639de.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.05_25edf818.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.05_be730b09.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.05_daf3e923.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.06_617e5e4f.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.06_c8190c4b.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.06_f03e5b2c.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.07_7c5762e0.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.07_9f87d173.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.07_db9fca60.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.08_13da9d24.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.08_946396e4.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.08_ad00c3d1.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.08_c95d6b1a.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.08_e442faa8.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.09_5439f27f.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.09_c2062ca1.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.09_e3f97d76.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.09_ec3c0ac6.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.10_1bf444ad.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.10_95c6aabc.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.10_a9edff92.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.10_f72cb2fc.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.11_9b4791bf.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.11_d4a543e6.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.11_e33abc0f.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.11_eeccc775.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.12_8acc95f0.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.13_172fbe19.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.13_3cbed7f8.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.13_c56e91ee.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.14_4bd0dfcb.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.14_8fa3cb41.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.14_bc4eae5b.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.14_fc3c5d27.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.15_619de39c.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.15_bfb53586.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.15_da12f9cf.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.16_755f6933.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.16_87197dc2.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.17_2c4dcfc2.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.17_a32b95e1.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.18_1130ceae.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.18_a61df5d4.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.19_06870327.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.19_765c4f90.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.19_ba5a1c0a.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.19_d808d37a.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.19_d94a1654.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.19_da9fb855.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.20_42fea98b.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.20_7ffe6266.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.20_a1f8ee5e.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.21_37edd122.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.21_7112df75.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.21_833c43d5.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.22_3bd66d2d.jpg",
          "/ACS2 Event/PULA ACS2 2025-09-10 at 10.36.22_f8d3b45e.jpg",
          "/ACS2 Event/PULA ACS2 Image 2025-09-10 at 10.36.09_55bc8a18.jpg"
        ]
      }
    ]
  },
  {
    id: "radiance-fest",
    name: "RADIANCE FEST",
    color: "#B10DC9",
    year: "2025",
    category: "BEAUTY & WELLNESS",
    description: "ETHIOPIA'S PREMIER CELEBRATION OF BEAUTY AND WELLNESS.",
    services: ["Digital Strategy", "Content Production", "Event Coverage", "PR"],
    details: {
      ask: "Radiance Fest 2025 approached us to lead their full communication, visibility, and content strategy. They needed support creating nationwide awareness, spotlighting exhibitors and activities, and generating excitement before the event. They also required consistent multi-platform posting, coverage throughout the two-day festival, and comprehensive traditional media engagement. Ultimately, they wanted a campaign that would elevate the event's profile, strengthen credibility, and drive attendance through strong storytelling, advertising, and media presence.",
      response: "We delivered a complete end-to-end communication solution that combined digital marketing, storytelling, and media relations. Leading up to the event, we produced engaging interview videos and narrative content featuring vendors, sponsors, and key personalities to build emotional connection. Our team managed an intensive posting schedule with consistent daily content and ran targeted advertising campaigns that built anticipation. During the festival, we provided on-site story posting, capturing and posting over a hundred real-time updates that highlighted exhibitors, activities, and live experiences. We actively responded to audience interactions across platforms to sustain engagement. To extend visibility, we coordinated traditional media outreach, issued press releases, facilitated interviews, and ensured strong media presence at the gala.",
      approach: "Our strategy focused on building emotional connection before the event through authentic storytelling. We created interview videos and narrative content that showcased vendors, sponsors, and key personalities, making the festival feel personal and accessible. We implemented a multi-phase content calendar that moved from awareness-building to anticipation-building to real-time event coverage. Our on-site team captured moments as they happened, posting over a hundred updates that brought the festival experience to those following online. We balanced organic engagement with targeted Meta advertising to maximize reach, while our media relations team worked behind the scenes to secure traditional press coverage.",
      result: "Our integrated strategy significantly elevated the visibility and impact of Radiance Fest 2025. The digital campaign generated 4.2 million impressions, 555K reach, 3 million video views, and 367K link clicks, driving strong awareness and attendance. Real-time content from the two-day event boosted engagement and captured the energy, diversity, and experiences of attendees and exhibitors. Traditional media efforts were highly successful, with 26 media houses covering the press release announced during the gala, which broadened national visibility and reinforced the event's credibility. Overall, the campaign strengthened Radiance Fest's positioning as a leading beauty and wellness platform in Ethiopia and created long-lasting visibility for its partners and exhibitors."
    },
    stats: [
      { label: "Impressions", value: "4.2M" },
      { label: "Reach", value: "555K" },
      { label: "Video Views", value: "3M" },
      { label: "Link Clicks", value: "367K" }
    ],
    images: [
      "/RADIANCE/RADIANCE POST 1.jpg",
      "/RADIANCE/POST CAROUSEL-04.png",
      "/RADIANCE/post 14-1-01_clean.png",
      "/RADIANCE/post 15 3-01-01-01.jpg",
      "/RADIANCE/RADIANCE POST 2-02.jpg",
      "/RADIANCE/RADIANCE POST 3-01.jpg",
      "/RADIANCE/post  7-01.jpg",
      "/RADIANCE/post 6-01-01.jpg",
      "/RADIANCE/post   5-01.jpg",
      "/RADIANCE/post  8 -2-01-01.jpg",
      "/RADIANCE/post 10-2-01.jpg",
      "/RADIANCE/post 9-5-01.jpg",
      "/RADIANCE/post 13-01.jpg",
      "/RADIANCE/post 11 --01.jpg",
      "/RADIANCE/post 12 2-01.jpg",
      "/RADIANCE/post 16-01.jpg",
      "/RADIANCE/post 19 2-01.jpg",
      "/RADIANCE/post 18-02-01.jpg",
      "/RADIANCE/post 24-01-01.jpg",
      "/RADIANCE/post 27-01-01-01.jpg",
      "/RADIANCE/post 30-01-01-01.jpg",
      "/RADIANCE/POST CAROUSEL heal-04.jpg",
      "/RADIANCE/POST CAROUSEL heal-03.jpg",
      "/RADIANCE/post 8 DAYS-01-01.jpg",
      "/RADIANCE/post 43-01.jpg",
      "/RADIANCE/Panelist spotlight-05.jpg",
      "/RADIANCE/Panelist spotlight-01.jpg",
      "/RADIANCE/post 38-01-01.jpg",
      "/RADIANCE/post 35 Get Your Ticket-01-02.jpg",
      "/RADIANCE/post 35 Get Your Ticket-01-01.jpg",
      "/RADIANCE/post 34-01-01-01.jpg",
      "/RADIANCE/post 33-01-01.jpg",
      "/RADIANCE/post 15days-01-01-01.jpg",
      "/RADIANCE/post 29-01-01-01-01.jpg"
    ],
  },
  {
    id: "alx",
    name: "ALX",
    color: "#FF4136",
    year: "2023",
    category: "TECH EDUCATION",
    description: "EMPOWERING THE NEXT GENERATION OF TECH LEADERS.",
    services: ["Digital Marketing", "Creative Design", "PPC Campaigns", "Content"],
    details: {
      ask: "Anchored in its unique and effective leadership development curriculum and a global network, the AL Group has been successfully producing and placing globally competitive African talent at a speed, scale, and quality never before seen. Using an experiential, technology-enabled, peer-to-peer learning model, the AL Group has been equipping and harnessing the potential of the young African workforce to meaningfully engage with — and contribute to — African economies as leaders and innovators. The AL Group engaged STRATIX to develop a powerful digital strategy to enter the Ethiopian market.",
      response: "Believing in the principles and the mission of the AL Group, STRATIX developed a strong marketing campaign with key visuals relevant to their Ethiopian target audience. With our in-depth knowledge and expertise in the digital space, STRATIX launched the AL Group's first initiative – the ALX brand in 2021. Using programmatic advertising tactics on META and Google platforms, the ALX brand cut through the digital noise like no other. We designed customized creatives to promote ALX's diverse range of courses, utilizing a meticulously developed Ethiopian stock image library to ensure cultural relevance. Our ongoing production efforts included captivating TV commercials, authentic testimonials, and dynamic event recaps. Additionally, our pay-per-click (PPC) marketing efforts involved precise budget management, campaign publishing, continuous optimization, and the development of a custom dashboard for real-time performance monitoring.",
      approach: "Our strategy centered on cultural relevance and data-driven optimization. We built a comprehensive Ethiopian stock image library to ensure our creatives resonated authentically with the local audience. We implemented programmatic advertising across META and Google, allowing us to reach the right people at the right time with precision targeting. Our creative approach balanced aspirational messaging with practical information about ALX's courses. We developed a multi-channel content strategy that included TV commercials, testimonials, and event recaps to build trust and showcase real outcomes. Our PPC campaigns were continuously optimized based on real-time performance data, managed through a custom dashboard that enabled rapid decision-making and budget allocation.",
      result: "The ALX brand garnered website traffic in the millions, achieved +40% conversion rates, and maintained low CPC rates, surpassing every KPI set by the AL Group. By Q2 of 2022, STRATIX had made Ethiopia competitive with peer markets such as Kenya and Nigeria. Over 200,000 learners applied for various tech programs provided by ALX, showcasing the immense reach and impact of our advertising efforts. Our ads were highly praised, often hailed as \"some of the best ads in town.\" Through tailored creatives, ongoing production work, and expert PPC marketing, STRATIX successfully enhanced ALX's visibility and engagement, driving their mission forward with impactful and resonant advertising."
    },
    stats: [
      { label: "Learners Recruited", value: "150K+" },
      { label: "Impressions", value: "550M" },
      { label: "Website Visits", value: "7M" },
      { label: "Assets Generated", value: "500+" },
      { label: "Influencers", value: "11" }
    ],
    images: [
      "/download_upscaled.png",
      "/STX-AICE-ALX-2024-0047.webp",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/93.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/94.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/95.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/96.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/97.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/98.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/99.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/100.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/101.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/102.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/103.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/104.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/105.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/106.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/82.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/83.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/84.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/85.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/86.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/87.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/88.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/89.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/90.png"
    ],
  },
  {
    id: "ethiopia-tourism",
    name: "ETHIOPIAN TOURISM",
    color: "#FFDC00",
    year: "2023",
    category: "TOURISM & BRANDING",
    description: "TRANSFORMING ETHIOPIAN TOURISM: LAND OF ORIGINS.",
    services: ["Branding", "Strategy", "Identity", "Destination Marketing"],
    details: {
      ask: "When one thinks of Ethiopian tourism campaigns, the words \"13 MONTHS OF SUNSHINE\" echo a long-held belief that Ethiopia has 13 months of sunshine. However, the Ethiopian tourism board wanted Ethiopia to be known for much more than that. They tasked us with designing a new tourism brand strategy to differentiate Ethiopia from competitors. This included proposing a visual brand identity concept and message, developing a brand manual that includes the visual brand identity, communication messages, and suggested applications, as well as recommended procedures for legal registration and copywriting of the brand.",
      response: "We developed a comprehensive branding strategy that went beyond the traditional tagline. The new nation branding slogan – \"Land Of Origins\" – unified the essence of everything Ethiopia represents. This slogan highlighted Ethiopia as the origin of so much: from humankind to civilization, from the tolerance of diversity to the strength of unity, all within a place of dramatic beauty. We designed a visual brand identity that encapsulated this message and created a detailed brand manual to ensure consistency and legal protection. Our strategy included communication messages and suggested applications to reinforce the brand across various platforms.",
      approach: "Our approach began with deep research into Ethiopia's unique heritage and competitive positioning. We identified that Ethiopia needed a brand that transcended weather-based messaging and spoke to its profound historical and cultural significance. Through strategic workshops and stakeholder engagement, we developed \"Land Of Origins\" as a unifying concept that could authentically represent Ethiopia's diverse claims to origin. We then translated this concept into a comprehensive visual identity system that could work across multiple applications – from digital platforms to print materials to signage. Our brand manual ensured consistent implementation while our legal recommendations protected the brand's integrity and ownership.",
      result: "The new branding slogan and visual identity successfully differentiated Ethiopia from its competitors. \"Land Of Origins\" captured the diverse and rich heritage of Ethiopia, resonating deeply with both domestic and international audiences. The branding strategy effectively communicated Ethiopia's unique selling points, supported by the regions that substantiate this claim. This comprehensive approach helped position Ethiopia as a premier tourism destination, known for its historical significance, cultural diversity, and natural beauty."
    },
    images: [
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/107.png"
    ],
  },
  {
    id: "dereja",
    name: "DEREJA",
    color: "#39CCCC",
    year: "2024",
    category: "CAREER EXPO",
    description: "BOOSTING DEREJA’S CAREER EXPO WITH REBRANDING AND MEDIA EXPERTISE.",
    services: ["Rebranding", "Advertising", "Media Relations", "Live Coverage"],
    details: {
      ask: "Dereja approached us to rebrand their national career expo, aiming to create a visually differentiated identity, including a unique logo and compelling visual assets. They also sought support for livestream coverage, social media management, and testimonial interviews to capture the event's impact. To enhance outreach, they required advertising support through radio and digital billboards to maximize visibility and engagement. Additionally, they needed a robust media strategy, including press conference management, press releases, and media relations, to secure extensive coverage.",
      response: "We delivered a comprehensive rebranding for Dereja's career expo, designing a distinctive logo and visually compelling assets that set the event apart. To amplify outreach, we executed a targeted advertising campaign, leveraging radio ads and strategically placed digital billboards to build anticipation and drive attendance. To ensure media presence, we managed press conferences, prepared press releases, and coordinated with key media outlets to secure broad coverage of the event. During the expo, we provided a seamless livestream experience featuring an MC and correspondents conducting interviews with CEOs, employers, and job seekers, capturing the event's essence in real-time. Our team also managed Dereja's social media presence, creating and posting engaging content before, during, and after the event to keep audiences informed and connected. Additionally, we conducted testimonial interviews with job seekers, crafting compelling narratives to highlight the expo's impact and outcomes.",
      approach: "Our approach integrated brand transformation with multi-channel activation. We began by developing a new visual identity that differentiated the expo from previous iterations, creating a logo and asset system that conveyed professionalism and opportunity. Our advertising strategy combined traditional radio with high-visibility digital billboards in strategic locations to maximize reach. For media engagement, we proactively reached out to key outlets, prepared comprehensive press materials, and facilitated on-site press access. Our livestream production involved a professional setup with an MC and correspondents who could capture authentic moments and conduct meaningful interviews. We maintained a consistent content calendar across social platforms, balancing promotional content with behind-the-scenes moments and post-event highlights.",
      result: "The rebranding and advertising efforts significantly enhanced the expo's visibility, ensuring widespread awareness through a combination of radio, digital billboards, and robust social media management. The press conference, media relations, and press releases secured extensive coverage from key local and national outlets, reinforcing the event's importance. The livestream and testimonial interviews captured the energy and impact of the event, while post-event content further extended its reach, solidifying Dereja's reputation as a leader in connecting talent with opportunities."
    },
    images: [
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/108.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/109.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/110.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/111.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/112.jpg"
    ],
  },
  {
    id: "jasiri",
    name: "JASIRI",
    color: "#F012BE",
    year: "2024",
    category: "ENTREPRENEURSHIP",
    description: "ENTREPRENEURSHIP AND IMPACT MARKETING.",
    services: ["Engagement", "Creativity", "Branding"],
    details: {
      ask: "Jasiri Talent Investor needed visually captivating static and motion assets that could effectively engage and resonate with their unique audience across various platforms, including social media, digital campaigns, and print. The goal was to create content that not only looked great but also drove results, reflecting Jasiri's mission to invest in and nurture top talent.",
      response: "Our team combined strategic thinking with creativity to craft eye-catching graphics, compelling animations, and striking visuals. By leveraging our expertise in design and motion graphics, we tailored each project to meet the specific needs and preferences of Jasiri Talent Investor. Understanding Jasiri's mission allowed us to create visuals that mirrored their values and amplified their message, ultimately supporting their vision of empowering and transforming the next generation of leaders.",
      approach: "We began by immersing ourselves in Jasiri's mission and understanding their target audience of ambitious entrepreneurs. Our creative process involved developing a visual language that balanced professionalism with inspiration, reflecting the transformative journey of entrepreneurship. We created a cohesive suite of static and motion assets that could work seamlessly across platforms – from social media feeds to print materials. Each asset was designed to tell a story, whether showcasing success stories, highlighting program benefits, or building anticipation for application periods. Our motion graphics brought energy and dynamism to digital campaigns, while our static designs ensured brand consistency across all touchpoints.",
      result: "Jasiri was able to achieve enhanced brand recognition in the Ethiopian market as well as achieve their objectives of capturing quality applicant pool for their entrepreneurship program. 2,300 applicants applied through two distinct cohorts, demonstrating the strong interest and engagement in our program. This impressive turnout highlights the effectiveness of our outreach and the appeal of the opportunities we offer."
    },
    stats: [
      { label: "Applicants", value: "2,300" }
    ],
    images: [
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/113.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/114.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/115.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/110.png"
    ]
  },
  {
    id: "amref",
    name: "AMREF",
    color: "#E8312C",
    year: "2024",
    category: "HEALTH AFRICA",
    description: "PRESENTATION DESIGN AND DATA VISUALIZATION.",
    services: ["Visibility", "Engagement", "Storytelling", "Branding"],
    details: {
      ask: "Amref Health Africa required a range of support services to effectively communicate their goals and achievements, increase visibility and engagement on social media, produce compelling video content, and ensure successful program launches. They needed visually compelling presentations, strategic social media management, engaging video production, and comprehensive program launch planning to support their mission of improving health outcomes.",
      response: "We ensured Amref's goals and achievements were communicated through visually compelling and informative presentations. By leveraging our understanding of design principles and storytelling techniques, we created presentations that captured attention and clearly conveyed Amref's critical messages and milestones. The designs were tailored to reflect their mission and values with engaging visuals and clear, concise content. We expertly handled Amref's social media presence to increase visibility and engagement. By crafting strategic content and using data-driven insights, we broadened their audience reach. Our team curated and scheduled posts, interacted with the community, and continuously optimized performance metrics. We produced impactful videos using Amref's existing assets, crafting compelling narratives that highlighted their work and mission. Our meticulous editing and storytelling transformed these assets into engaging visual content. We delivered a complete suite of project branding and print materials for Amref, creating a cohesive and professional atmosphere. This included the design and production of banners, displays, notebooks, and folders. We also managed event setup and ensured everything ran smoothly on the day.",
      approach: "Our methodology centered on understanding Amref's mission and translating it into compelling visual communications. For presentations, we analyzed their content and data to identify key messages, then designed layouts that balanced information density with visual appeal. Our social media strategy involved content audits, audience analysis, and data-driven optimization to ensure posts resonated with their community. For video production, we reviewed Amref's existing footage and assets, identifying the most compelling stories and crafting narratives that connected their work to real-world impact. Our event branding approach involved creating cohesive visual systems that could be applied across multiple touchpoints, from banners to printed materials, ensuring a professional and unified experience.",
      result: "Our presentations enhanced understanding and drove support for Amref's work, making a lasting impact on the audience. Whether for internal reports, stakeholder meetings, or public outreach, our designs effectively communicated Amref's mission and achievements. Our tailored campaigns and consistent, meaningful interactions enhanced Amref's online footprint, fostering a vibrant and engaged community, thereby increasing visibility and engagement on social media and amplifying the organization's impact. The videos we produced resonated with audiences, effectively showcasing Amref's achievements and the real-life benefits of their initiatives, inspiring viewers and driving support for Amref's cause. The program launches were seamless and impactful, effectively showcasing Amref's initiatives and fostering a positive experience for all attendees. Our hands-on approach ensured the success of these events."
    },
    images: [
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/116.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/117.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/118.png"
    ],
  },
  {
    id: "osf",
    name: "OPEN SOCIETY",
    color: "#7FDBFF",
    year: "2023",
    category: "FOUNDATIONS",
    description: "DELIVERING STRATEGIC DESIGN SOLUTIONS FOR CLEAR COMMUNICATION.",
    services: ["Publication Design", "Visual Communications", "Policy Impact"],
    details: {
      ask: "The Open Society Foundations required a series of publications that would effectively communicate complex legal and human rights issues across Africa, with a focus on Sudan and South Sudan. They needed designs that not only captured attention but also conveyed critical messages with clarity and impact. The challenge was to create publications that would engage diverse audiences, from legal experts to the general public, and drive action on pressing human rights concerns.",
      response: "We developed a series of publication designs that combined strong visual elements with strategic typography, ensuring that each issue was presented with the gravity and importance it deserved. For the Sudan publication, we employed a clean and authoritative design, using maps and infographics to make legal concepts more accessible. In the South Sudan publication, vibrant colors and fingerprint motifs were used to symbolize identity and individual rights, reinforcing the publication's focus on the impact of secession laws. Each publication was tailored to its specific audience, with visuals and content structured to maximize engagement and understanding. The designs were consistent with Open Society Foundations' branding, yet allowed for the flexibility needed to address different topics with the appropriate tone and style.",
      approach: "Our design process began with deep research into the legal and human rights issues specific to each country. We analyzed the content to identify key themes and messages, then developed visual metaphors that could make complex legal concepts accessible. For Sudan, we chose a clean, authoritative aesthetic with maps and infographics to provide context and clarity. For South Sudan, we used fingerprint motifs and vibrant colors to symbolize individual identity and rights, connecting the visual language directly to the publication's themes. Throughout, we maintained OSF's brand guidelines while allowing each publication to have its own visual personality that matched the gravity and specificity of its content.",
      result: "Our publications for the Open Society Foundations successfully highlighted critical issues in Sudan and South Sudan, bringing attention to the legal and human rights challenges faced by these nations. The use of impactful visuals and clear messaging not only engaged the target audience but also drove meaningful discussions and actions. These publications have been instrumental in raising awareness and influencing policy discussions at both national and international levels. This case study exemplifies our ability to craft compelling publication designs that effectively communicate complex issues, drive engagement, and contribute to meaningful change."
    },
    images: [
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/121.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/119.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/120.jpg"
    ],
  },
  {
    id: "igf",
    name: "IGF",
    color: "#001f3f",
    year: "2023",
    category: "INTERNET GOVERNANCE",
    description: "SHAPING THE FUTURE OF DIGITAL POLICY.",
    services: ["Digital Marketing", "SEO", "Social Media", "Event Coverage"],
    details: {
      ask: "The Internet Governance Forum (IGF) is a platform for dialogue and discussion on public policy issues related to the internet. In 2022, the IGF was hosted at the African Union in Addis Ababa, Ethiopia. Flawless Events, one of Ethiopia's leading events organizers, contracted STRATIX to manage end-to-end digital marketing and registration for the event. The goal was to ensure high public engagement and a successful turnout for this significant forum.",
      response: "To ensure the success of the IGF, STRATIX made a concerted effort to educate the general public about the purpose and function of the forum. Recognizing that internet governance can be a complex concept, we developed educational materials and videos to generate interest and engagement. Additionally, we implemented an ongoing social media campaign, posting three times daily during optimal engagement slots for an eight-week period leading up to the event. On the day of the two-day event, STRATIX deployed a team of writers and content creators to live-tweet updates and highlights. Our comprehensive approach included campaign strategy, copywriting, graphic design, social media marketing, search engine optimization (SEO), and event program display design.",
      approach: "We recognized that internet governance is a complex topic that needed to be made accessible. Our strategy involved creating educational content that broke down complex concepts into digestible formats, using visuals and clear language. We developed a content calendar that balanced educational posts with promotional content, posting three times daily during peak engagement hours. Our SEO strategy ensured the event was discoverable through search, while our graphic design work created a cohesive visual identity across all materials. For the event itself, we deployed a team of content creators who could translate technical discussions into engaging social media updates, ensuring both attendees and the broader public stayed informed.",
      result: "The IGF saw record registration with 6,500 attendees, representing a diverse range of public and private sector individuals and organizations. The educational materials and videos generated significant public interest, while the social media campaign effectively engaged the audience, ensuring high visibility for the event. The live-tweeting during the event kept attendees and the wider public informed, further enhancing engagement and participation."
    },
    stats: [
      { label: "Attendees", value: "6,500" }
    ],
    images: [
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/122.jpg",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/123.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/124.png",
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/125.png"
    ]
  },
  {
    id: "gsss",
    name: "GSSS",
    color: "#0074D9",
    year: "2024",
    category: "GLOBAL SOUTH-SOUTH SUMMIT",
    description: "COMPREHENSIVE MEDIA AND PR MANAGEMENT.",
    services: ["Digital Strategy", "Creative Design", "PPC Marketing", "Content Production"],
    details: {
      ask: "The organizers of the Global South-South Summit required comprehensive media and PR management to ensure widespread visibility and engagement for their event. They needed a strategic approach to media coordination and public relations to highlight the summit’s objectives and outcomes on an international scale.",
      response: "STRATIX provided extensive media and PR management for the summit. We coordinated with key media houses to secure comprehensive coverage, including exclusive interviews and features. Our team managed press releases, media briefings, and on-site media coordination to ensure seamless communication and accurate reporting. Additionally, we developed tailored PR strategies to resonate with global audiences, enhancing the summit's impact and reach. Our strategic approach included crafting compelling narratives and leveraging various media platforms to maximize exposure.",
      approach: "Our PR strategy focused on building relationships with key media outlets well in advance of the summit. We identified target publications and journalists who covered global development and South-South cooperation, then crafted tailored pitches that highlighted the summit's unique value proposition. We prepared comprehensive press materials including press releases, media kits, and backgrounders that provided context for journalists. During the event, we facilitated on-site media coordination, ensuring journalists had access to key speakers and sessions. We also developed narrative frameworks that could be adapted for different audiences, ensuring consistent messaging while allowing for regional and outlet-specific customization.",
      result: "The Global South-South Summit received extensive media coverage, with features and interviews highlighting its key objectives and outcomes. The tailored PR strategies and comprehensive media management ensured high visibility and engagement, significantly enhancing the summit's international recognition. This strategic approach resulted in widespread awareness and a successful event, with the summit's messages reaching a broad and diverse audience."
    },
    images: [
      "/Copy of Copy of STRATIX Profile 3.3 Working filw/45.png" // Reusing ACS2 image as placeholder/generic summit image if specific one not found
    ],
  },
];

export default function WhatWeDoPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<typeof projects[0] | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Initial animation
  useGSAP(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-title", {
        yPercent: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.1,
      });

      gsap.from(".project-name", {
        x: -60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.05,
        delay: 0.4,
      });

      gsap.from(".right-circle", {
        scale: 0,
        opacity: 0,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
        delay: 0.6,
      });

      gsap.from(".right-line", {
        scaleX: 0,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        delay: 0.8,
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Handle project hover
  const handleProjectHover = (project: typeof projects[0], index: number) => {
    setActiveProject(project);
    setHoveredIndex(index);

    if (circleRef.current) {
      gsap.to(circleRef.current, {
        scale: 1.1 + (index * 0.02),
        duration: 0.5,
        ease: "power2.out",
      });
    }

    if (linesRef.current) {
      const lines = linesRef.current.querySelectorAll('.animated-line');
      gsap.to(lines, {
        rotation: index * 15,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.05,
      });
    }
  };

  const handleProjectLeave = () => {
    setActiveProject(null);
    setHoveredIndex(null);

    if (circleRef.current) {
      gsap.to(circleRef.current, {
        scale: 1,
        duration: 0.5,
        ease: "power2.out",
      });
    }

    if (linesRef.current) {
      const lines = linesRef.current.querySelectorAll('.animated-line');
      gsap.to(lines, {
        rotation: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.05,
      });
    }
  };

  // Handle touch for mobile devices
  const handleProjectTouchStart = (project: typeof projects[0], index: number) => {
    handleProjectHover(project, index);
  };

  const handleProjectTouchEnd = () => {
    // Delay to allow click event to fire first
    setTimeout(() => {
      handleProjectLeave();
    }, 300);
  };

  // Open project detail with dramatic animation
  const openProjectDetail = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setIsDetailOpen(true);

    // Animate detail panel in
    requestAnimationFrame(() => {
      if (detailRef.current) {
        const tl = gsap.timeline();

        // Background fade in
        tl.fromTo(detailRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.5, ease: "power2.out" }
        );

        // Nav items slide in
        tl.fromTo(".detail-nav-item",
          { y: -30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power3.out", stagger: 0.1 },
          "-=0.2"
        );

        // Hero image fade in
        tl.fromTo(".detail-hero-image",
          { scale: 1.1, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1, ease: "power2.out" },
          "-=0.3"
        );

        // Project name and description
        tl.fromTo(".detail-title",
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power4.out" },
          "-=0.5"
        );

        tl.fromTo(".detail-description",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        );

        // Stats animate in
        tl.fromTo(".detail-stats",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.3"
        );

        // Sections animate in with stagger
        tl.fromTo(".detail-section",
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.2
          },
          "-=0.4"
        );

        // Animate number badges and content sections on scroll
        setTimeout(() => {
          // Animate number badges
          gsap.from(".detail-number-badge", {
            scale: 0,
            rotation: -180,
            duration: 0.8,
            ease: "back.out(1.7)",
            stagger: 0.15,
            scrollTrigger: {
              trigger: ".detail-section",
              start: "top 85%",
            }
          });

          // Animate content sections sliding in
          const sections = gsap.utils.toArray(".detail-section") as HTMLElement[];
          sections.forEach((section, index) => {
            gsap.from(section, {
              x: -100,
              opacity: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 85%",
                toggleActions: "play none none none"
              }
            });
          });
        }, 500);
      }
    });
  };

  // Close project detail
  const closeProjectDetail = () => {
    if (detailRef.current) {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsDetailOpen(false);
          setSelectedProject(null);
        }
      });

      tl.to(".detail-section, .detail-stats, .detail-title, .detail-description", {
        y: -30,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        stagger: 0.05
      });

      tl.to(detailRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      }, "-=0.1");
    }
  };

  // Navigate to prev/next project
  const navigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
    let newIndex;
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : projects.length - 1;
    } else {
      newIndex = currentIndex < projects.length - 1 ? currentIndex + 1 : 0;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setSelectedProject(projects[newIndex]);

        // Animate new content in
        requestAnimationFrame(() => {
          gsap.fromTo(".detail-title",
            { y: direction === 'next' ? 60 : -60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power4.out", delay: 0.1 }
          );
          gsap.fromTo(".detail-description",
            { y: direction === 'next' ? 30 : -30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", delay: 0.2 }
          );
          gsap.fromTo(".detail-stats",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, ease: "power3.out", delay: 0.3 }
          );
          gsap.fromTo(".detail-section",
            { y: direction === 'next' ? 40 : -40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.15,
              delay: 0.3
            }
          );
        });
      }
    });

    // Animate out
    tl.to(".detail-section, .detail-stats, .detail-title, .detail-description", {
      y: direction === 'next' ? -20 : 20,
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
      stagger: 0.03
    }, "-=0.15");
  };

  const currentColor = activeProject?.color || "#ffffff";

  return (
    <div ref={pageRef} className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Main Content Wrapper */}
      <div className="relative z-10 min-h-screen">
        {/* Noise texture overlay */}
        <div className="noise-overlay" />

        {/* Navbar */}
        <div className="fixed top-0 left-0 right-0 z-50 px-2 sm:px-4 lg:px-6 pt-2 sm:pt-3 lg:pt-4">
          <Navbar variant="dark" backgroundColor="#0a0a0a" />
        </div>

        {/* Main content - Split screen */}
        <div className="flex flex-col lg:flex-row min-h-screen pt-20 sm:pt-24 md:pt-28 lg:pt-32 relative z-0">
          {/* Left Panel - Company names stacked */}
          <div
            className="w-full lg:w-[55%] flex flex-col justify-center relative z-0 overflow-y-auto scrollbar-hide what-we-do-left-panel"
            style={{
              paddingLeft: 'clamp(16px, 4vw, 100px)',
              paddingRight: 'clamp(16px, 4vw, 32px)',
              minHeight: 'calc(100vh - 4rem)',
              paddingTop: 'clamp(4rem, 8vw, 6rem)',
              paddingBottom: 'clamp(1rem, 3vw, 2rem)'
            }}
          >
            <p
              className="hero-title uppercase tracking-[0.3em] text-white/40 mb-2 sm:mb-3 lg:mb-4 flex-shrink-0"
              style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: 'clamp(8px, 1.2vw, 11px)'
              }}
            >
              — HOVER THE NAMES —
            </p>

            <div className="flex-1 flex flex-col justify-center min-h-0 gap-1 sm:gap-2">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="project-name group cursor-pointer overflow-hidden flex-shrink-0"
                  onMouseEnter={() => handleProjectHover(project, index)}
                  onMouseLeave={handleProjectLeave}
                  onTouchStart={() => handleProjectTouchStart(project, index)}
                  onTouchEnd={handleProjectTouchEnd}
                  onClick={() => openProjectDetail(project)}
                >
                  <h2
                    className="transition-all duration-300 project-name-text"
                    style={{
                      fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                      fontWeight: 900,
                      fontSize: "clamp(24px, 6vw, 70px)",
                      lineHeight: 1.1,
                      letterSpacing: "clamp(-1.5px, -0.5vw, -1px)",
                      color: hoveredIndex === index ? project.color : "white",
                      transform: hoveredIndex === index ? "translateX(16px)" : "translateX(0)",
                      opacity: hoveredIndex !== null && hoveredIndex !== index ? 0.3 : 1,
                      transition: "all 0.3s ease",
                      WebkitFontSmoothing: "antialiased",
                      MozOsxFontSmoothing: "grayscale",
                      textRendering: "optimizeLegibility"
                    }}
                  >
                    {project.name}
                  </h2>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-2 sm:pt-4 flex items-center gap-3 flex-shrink-0">
              <div className="h-[1px] w-8 bg-white/30" />
              <p
                className="text-white/40"
                style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: "clamp(10px, 1.2vw, 11px)",
                  letterSpacing: "0.1em",
                }}
              >
                {projects.length} COLLABORATIONS
              </p>
            </div>
          </div>

          {/* Right Panel - Placeholder animation */}
          <div className="flex w-full lg:w-[50%] items-center justify-center relative overflow-hidden py-8 lg:py-0 min-h-[300px] lg:min-h-0">
            <div
              className="absolute inset-0 transition-all duration-700"
              style={{
                background: `radial-gradient(circle at center, ${currentColor}15 0%, transparent 60%)`,
              }}
            />

            <div
              ref={circleRef}
              className="right-circle relative rounded-full flex items-center justify-center what-we-do-right-circle"
              style={{
                width: 'clamp(150px, 40vw, 400px)',
                height: 'clamp(150px, 40vw, 400px)',
                border: `2px solid ${currentColor}40`,
                transition: "border-color 0.5s ease",
              }}
            >
              <div
                className="absolute w-[60%] h-[60%] rounded-full"
                style={{
                  border: `1px solid ${currentColor}25`,
                  transition: "border-color 0.5s ease",
                }}
              />
              <div
                className="w-3 h-3 lg:w-4 lg:h-4 rounded-full transition-all duration-500"
                style={{
                  backgroundColor: currentColor,
                  boxShadow: `0 0 30px ${currentColor}80`,
                }}
              />
              <div ref={linesRef} className="absolute inset-0 flex items-center justify-center">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="animated-line absolute w-full h-[1px] origin-center"
                    style={{
                      background: `linear-gradient(90deg, transparent 0%, ${currentColor}30 50%, transparent 100%)`,
                      transform: `rotate(${i * 22.5}deg)`,
                      transition: "background 0.5s ease",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Decorative lines - hidden on mobile, visible on desktop */}
            <div className="hidden lg:block absolute top-10 sm:top-16 lg:top-20 right-8 sm:right-12 lg:right-20">
              <div className="right-line h-[1px] mb-3 origin-right" style={{ width: 'clamp(40px, 5vw, 80px)', backgroundColor: `${currentColor}50` }} />
              <div className="right-line h-[1px] origin-right" style={{ width: 'clamp(30px, 3vw, 48px)', backgroundColor: `${currentColor}30` }} />
            </div>

            <div className="hidden lg:block absolute bottom-10 sm:bottom-16 lg:bottom-20 left-8 sm:left-12 lg:left-20">
              <div className="right-line h-[1px] mb-3 origin-left" style={{ width: 'clamp(30px, 3vw, 48px)', backgroundColor: `${currentColor}30` }} />
              <div className="right-line h-[1px] origin-left" style={{ width: 'clamp(40px, 5vw, 80px)', backgroundColor: `${currentColor}50` }} />
            </div>

            {/* Selected project info - visible on mobile too */}
            {activeProject && (
              <div className="absolute bottom-4 sm:bottom-6 lg:bottom-10 sm:bottom-16 lg:bottom-20 right-4 sm:right-6 lg:right-8 sm:right-12 lg:right-20 text-right">
                <p className="text-white/30 mb-1" style={{ fontFamily: '"American Grotesk", Arial, sans-serif', fontSize: "clamp(9px, 1vw, 11px)", letterSpacing: "0.2em" }}>
                  SELECTED
                </p>
                <p style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900, fontSize: "clamp(14px, 3vw, 24px)", color: currentColor, letterSpacing: "-0.5px" }}>
                  {activeProject.name}
                </p>
              </div>
            )}

            {/* Large number - visible on mobile but smaller */}
            <div
              className="absolute top-1/2 left-1/2 lg:left-auto lg:right-8 sm:lg:right-12 lg:right-16 -translate-x-1/2 lg:translate-x-0 -translate-y-1/2 pointer-events-none transition-opacity duration-300"
              style={{
                fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                fontWeight: 900,
                fontSize: "clamp(60px, 15vw, 200px)",
                color: `${currentColor}08`,
                lineHeight: 1,
                opacity: hoveredIndex !== null ? 1 : 0.3,
              }}
            >
              {hoveredIndex !== null ? String(hoveredIndex + 1).padStart(2, "0") : "00"}
            </div>
          </div>
        </div>

        {/* Project Detail Overlay */}
        {isDetailOpen && selectedProject && (
          <div
            ref={detailRef}
            className="fixed inset-0 z-50 bg-[#0a0a0a] w-full h-full"
            style={{ opacity: 0 }}
          >
            {/* Top Navigation Bar - No border, blended */}
            <div className="detail-nav-bar fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]">
              {/* Mobile Layout */}
              <div className="lg:hidden flex items-center justify-between px-4 py-4">
                <button
                  onClick={closeProjectDetail}
                  className="text-white hover:text-white/70 transition-colors uppercase"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: "18px",
                    letterSpacing: "0.05em",
                  }}
                >
                  CLOSE
                </button>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => navigateProject('prev')}
                    className="text-white hover:text-white/70 transition-colors uppercase"
                    style={{
                      fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                      fontWeight: 900,
                      fontSize: "18px",
                      letterSpacing: "0.05em",
                    }}
                  >
                    PREV
                  </button>
                  <span className="text-white/30">|</span>
                  <button
                    onClick={() => navigateProject('next')}
                    className="text-white hover:text-white/70 transition-colors uppercase"
                    style={{
                      fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                      fontWeight: 900,
                      fontSize: "18px",
                      letterSpacing: "0.05em",
                    }}
                  >
                    NEXT
                  </button>
                </div>
              </div>

              {/* Desktop Layout */}
              <div className="hidden lg:grid grid-cols-3 items-center px-12 py-10 gap-4">
                {/* CLOSE - Left */}
                <button
                  onClick={closeProjectDetail}
                  className="detail-nav-item text-white hover:text-white/70 transition-colors uppercase justify-self-start text-left"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 900,
                    fontSize: "clamp(18px, 2.5vw, 32px)",
                    letterSpacing: "0.05em",
                  }}
                >
                  CLOSE
                </button>

                {/* PREV & NEXT - Center */}
                <div className="flex items-center justify-center gap-16">
                  <button
                    onClick={() => navigateProject('prev')}
                    className="detail-nav-item text-white hover:text-white/70 transition-colors uppercase"
                    style={{
                      fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                      fontWeight: 900,
                      fontSize: "clamp(18px, 2.5vw, 32px)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    PREV
                  </button>
                  <button
                    onClick={() => navigateProject('next')}
                    className="detail-nav-item text-white hover:text-white/70 transition-colors uppercase"
                    style={{
                      fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                      fontWeight: 900,
                      fontSize: "clamp(18px, 2.5vw, 32px)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    NEXT
                  </button>
                </div>

                {/* Empty right column for balance */}
                <div></div>
              </div>
            </div>

            {/* Single Column Scrollable Content */}
            <div className="h-full w-full overflow-y-auto scrollbar-hide bg-[#0a0a0a]">
              <div className="w-full mx-auto bg-[#0a0a0a]">

                {/* Hero Section - Bella Style Campaign Showcase */}
                <div className="relative w-full" style={{ height: '100vh', minHeight: '100vh' }}>
                  <CampaignHeroBella
                    projectName={selectedProject.name}
                    category={selectedProject.category}
                    year={selectedProject.year}
                    client={selectedProject.name}
                    services={selectedProject.services}
                    description={selectedProject.description}
                    heroImage={selectedProject.images?.[0]}
                    accentColor={selectedProject.color}
                    stats={selectedProject.stats}
                    className="detail-hero-section"
                  />
                </div>

                {/* Story Sections - Bella Style */}
                <div className="campaign-story-container bg-[#0a0a0a]">

                  {/* THE CLIENT REQUEST */}
                  <CampaignStorySection
                    label="THE CLIENT REQUEST"
                    description={selectedProject.details.ask}
                    image={selectedProject.images?.[1]}
                    imagePosition="right"
                    accentColor={selectedProject.color}
                  />

                  {/* THE OBJECTIVE */}
                  <CampaignStorySection
                    label="THE OBJECTIVE"
                    title={selectedProject.description}
                    description={selectedProject.details.response}
                    accentColor={selectedProject.color}
                  />

                  {/* OUR APPROACH */}
                  <CampaignStorySection
                    label="OUR APPROACH"
                    description={selectedProject.details.approach || selectedProject.details.response}
                    image={selectedProject.images?.[3]}
                    imagePosition="left"
                    accentColor={selectedProject.color}
                  />

                  {/* THE IMPACT */}
                  <CampaignStorySection
                    label="THE IMPACT"
                    description={selectedProject.details.result}
                    image={selectedProject.images?.[4]}
                    imagePosition="right"
                    accentColor={selectedProject.color}
                  />

                  {/* Image Gallery - Bento Box Layout */}
                  {selectedProject.galleries && selectedProject.galleries.length > 0 && (() => {
                    // Collect all images from all galleries
                    const allImages = selectedProject.galleries.flatMap(gallery => gallery.images);
                    // Bento box style layout - pattern ensures no gaps
                    // Pattern: 4 columns, wide items span 2 columns, all items are 1 row tall
                    const bentoSpans = [
                      "col-span-1",                      // 0 - small
                      "col-span-1 md:col-span-2",        // 1 - wide (takes 2 cols on md+)
                      "col-span-1",                      // 2 - small
                      "col-span-1",                      // 3 - small
                      "col-span-1",                      // 4 - small
                      "col-span-1 md:col-span-2",        // 5 - wide
                      "col-span-1",                      // 6 - small
                      "col-span-1",                      // 7 - small
                      "col-span-1",                      // 8 - small
                      "col-span-1",                      // 9 - small
                      "col-span-1",                      // 10 - small
                      "col-span-1 md:col-span-2",        // 11 - wide
                      "col-span-1",                      // 12 - small
                      "col-span-1",                      // 13 - small
                      "col-span-1",                      // 14 - small
                      "col-span-1 md:col-span-2",        // 15 - wide
                    ];

                    const galleryData = allImages.slice(0, 16).map((img, index) => ({
                      id: index + 1,
                      src: img,
                      alt: `Image ${index + 1}`,
                      title: `Image ${String(index + 1).padStart(2, '0')}`,
                      span: bentoSpans[index] || "col-span-1 row-span-1"
                    }));

                    return (
                      <CampaignImageGalleryNew images={galleryData} />
                    );
                  })()}

                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sticky Footer - Hidden when detail overlay is open */}
      {!isDetailOpen && <StickyFooter />}
    </div>
  );
}


