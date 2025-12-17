'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CampaignImageGalleryNew from './campaign-image-gallery-new';

gsap.registerPlugin(ScrollTrigger);

interface ProjectStats {
    label: string;
    value: string;
    subtext?: string;
}

interface Project {
    id: number;
    title: string;
    category: string;
    description: string;
    src: string;
    year: string;
    location: string;
    size: 'small' | 'medium' | 'large';
    gridArea?: string;
    details: {
        ask: string;
        response: string;
        result: string;
    };
    stats?: ProjectStats[];
    gallery: string[];
}

const projects: Project[] = [
    {
        id: 1,
        title: "PFL AFRICA",
        category: "Professional Fighters League",
        description: "Redefining MMA in Africa with a bold new identity.",
        src: "/nano_baba_upscaled.png",
        year: "2024",
        location: "Africa",
        size: "large",
        gridArea: "1 / 1 / 3 / 2",
        details: {
            ask: "PFL Africa engaged STRATIX as they prepared to enter the African market with a full-season series of events. Their plan included hosting fights in Cape Town, Johannesburg, Rwanda, and later Benin for the finals. They asked STRATIX to drive ticket sales across these markets and to provide creative and post-production support for all marketing, broadcast, and promotional materials.",
            response: "STRATIX executed a targeted advertising strategy across each market, beginning with broad awareness campaigns and moving into conversion-focused campaigns as fight week approached. This approach consistently drove strong demand and contributed to selling out arenas in every location. Beyond marketing, STRATIX supported PFL’s creative needs by producing post-production materials for TV, radio, digital channels, and out-of-home placements. The team also designed arena visuals for fight week and travelled on-site to each city to provide live production, post-production, and real-time content support, including going live on TikTok during events.",
            result: "The partnership enabled PFL Africa to establish a strong presence in a new and competitive market. Ticket sales exceeded expectations, with full arenas achieved at every stop on the tour. The consistent creative output amplified PFL’s visibility across multiple channels and strengthened fan engagement. Overall, STRATIX played a key role in helping PFL Africa launch successfully, attract new audiences, and build momentum ahead of their finals in Benin."
        },
        stats: [
            { label: "Ticket Sold", value: "4.5K" },
            { label: "Impressions", value: "30M" },
            { label: "Page Views", value: "8M" },
            { label: "Add To Cart", value: "950k" },
            { label: "Purchase", value: "3K" }
        ],
        gallery: [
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
        ]
    },
    {
        id: 5,
        title: "ALX",
        category: "Tech Career Accelerator",
        description: "Empowering the next generation of tech leaders.",
        src: "/images/alx_clean.png",
        year: "2024",
        location: "Ethiopia",
        size: "medium",
        details: {
            ask: "Anchored in its unique and effective leadership development curriculum and a global network, the AL Group has been successfully producing and placing globally competitive African talent at a speed, scale, and quality never before seen. Using an experiential, technology-enabled, peer-to-peer learning model, the AL Group has been equipping and harnessing the potential of the young African workforce to meaningfully engage with — and contribute to — African economies as leaders and innovators. The AL Group engaged STRATIX to develop a powerful digital strategy to enter the Ethiopian market.",
            response: "Believing in the principles and the mission of the AL Group, STRATIX developed a strong marketing campaign with key visuals relevant to their Ethiopian target audience. With our in-depth knowledge and expertise in the digital space, STRATIX launched the AL Group’s first initiative – the ALX brand in 2021. Using programmatic advertising tactics on META and Google platforms, the ALX brand cut through the digital noise like no other. We designed customized creatives to promote ALX’s diverse range of courses, utilizing a meticulously developed Ethiopian stock image library to ensure cultural relevance. Our ongoing production efforts included captivating TV commercials, authentic testimonials, and dynamic event recaps. Additionally, our pay-per-click (PPC) marketing efforts involved precise budget management, campaign publishing, continuous optimization, and the development of a custom dashboard for real-time performance monitoring.",
            result: "The ALX brand garnered website traffic in the millions, achieved +40% conversion rates, and maintained low CPC rates, surpassing every KPI set by the AL Group. By Q2 of 2022, STRATIX had made Ethiopia competitive with peer markets such as Kenya and Nigeria. Over 200,000 learners applied for various tech programs provided by ALX, showcasing the immense reach and impact of our advertising efforts. Our ads were highly praised, often hailed as “some of the best ads in town.” Through tailored creatives, ongoing production work, and expert PPC marketing, STRATIX successfully enhanced ALX’s visibility and engagement, driving their mission forward with impactful and resonant advertising."
        },
        stats: [
            { label: "Learners Recruited", value: "150K+" },
            { label: "Impressions", value: "550M" },
            { label: "Website Visits", value: "7M" },
            { label: "Assets Generated", value: "500+" },
            { label: "Influencers", value: "11" }
        ],
        gallery: [
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/91.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/92.png",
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
        ]
    },
    {
        id: 2,
        title: "AFRICAN CLIMATE SUMMIT",
        category: "Global Conference",
        description: "Uniting leaders for a sustainable future.",
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/45.png",
        year: "2023",
        location: "Kenya",
        size: "small",
        details: {
            ask: "The organizers of the Second Africa Climate Summit (ACS2) required a full-scale communications and digital content operation capable of supporting one of Africa’s largest climate diplomacy events. They needed end-to-end visibility, real-time coverage, clear messaging aligned with government and AU protocols, and dynamic storytelling that would resonate across Africa and globally. The challenge included managing a complex schedule, daily thematic messaging, multi-stakeholder coordination, and ensuring consistency across all platforms during Pre-Summit, Summit days and Post Summit.",
            response: "STRATIX delivered end-to-end communications support for ACS2. We created all content posted on the summit’s official pages during the campion period , ensuring alignment with ACS2 themes, partners, and agendas. Our team managed high-volume live posting throughout the event, highlighting key moments from pavilions, plenaries, side events, and major announcements. We also handled community engagement responding to comments, direct messages, and questions in real time while coordinating closely with the organizing committee to maintain accurate, timely messaging.",
            result: "The summit showed strong digital performance across its main platforms. More than 40 live posts went out during the event, which supported steady engagement and visibility. Follower growth increased by an average of 200% during the campaign period across platforms. In addition to organic activity, Meta ads were used to extend visibility and audience reach. The campaign delivered solid results, generating 8.5 million impressions, 6.5 million reach, and 2 million post engagements. This mix of planned content creation, on-site coverage, audience interaction, and targeted paid promotion produced one of the most effective and widely engaged communication outcomes reported for a continental summit."
        },
        stats: [
            { label: "Impressions", value: "8.5M" },
            { label: "Reach", value: "6.5M" },
            { label: "Post Engagements", value: "2M" },
            { label: "Follower Growth", value: "200%" }
        ],
        gallery: [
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
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/52.png"
        ]
    },
    {
        id: 3,
        title: "AFRICAN MARITIME CONFERENCE",
        category: "Integrated Branding & Strategy",
        description: "Launching a continental maritime vision.",
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/53.png",
        year: "2025",
        location: "Africa",
        size: "medium",
        details: {
            ask: "The organizers of the African Maritime Conference 2025 needed a comprehensive communications, branding, and media operation to launch and support the inaugural continental event. They required a full brand identity built from scratch, a functional and well-structured website, consistent messaging aligned with the conference vision, and a strong digital presence capable of building momentum before the event and sustaining visibility throughout. In addition to digital readiness, they needed structured media engagement, press coordination, and professional handling of traditional media to ensure wide continental coverage. The challenge spanned brand development, UI/UX planning, web build-out, pre-event storytelling, high-pressure live coverage, media management, and consistent communication across all channels.",
            response: "We delivered end-to-end communications support for AMC 2025. Our team created the full brand identity, developed the UI/UX structure, and built the official website. We produced all pre-event content, profiling every agenda item and speaker to build momentum. During the conference, we managed continuous live posting, community engagement, and message consistency. We also handled press relations, inviting major media houses, preparing the press release, and facilitating the official press conference. More than 30 outlets covered the event, and we supported journalists on-site to ensure strong follow-up coverage.",
            result: "AMC 2025 achieved strong visibility across digital and traditional media. The branding and website provided a unified identity while consistent content maintained high engagement. Awareness campaigns across all social platforms expanded reach before and during the event, and more than 40 real-time posts amplified every key moment. The event secured broad press coverage from over 30 media houses. The combined communications, branding, and media work made AMC 2025 a successful and widely recognized inaugural conference."
        },
        stats: [
            { label: "Media Outlets", value: "30+" },
            { label: "Real-time Posts", value: "40+" }
        ],
        gallery: [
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
    },
    {
        id: 4,
        title: "RADIANCE FEST",
        category: "Beauty & Wellness Festival",
        description: "Ethiopia's premier celebration of beauty and wellness.",
        src: "/RADIANCE/post 14-1-01_clean.png",
        year: "2025",
        location: "Ethiopia",
        size: "small",
        details: {
            ask: "Radiance Fest 2025 approached us to lead their full communication, visibility, and content strategy. They needed support creating nationwide awareness, spotlighting exhibitors and activities, and generating excitement before the event. They also required consistent multi-platform posting, coverage throughout the two-day festival, and comprehensive traditional media engagement. Ultimately, they wanted a campaign that would elevate the event’s profile, strengthen credibility, and drive attendance through strong storytelling, advertising, and media presence.",
            response: "We delivered a complete end-to-end communication solution that combined digital marketing, storytelling, and media relations. Leading up to the event, we produced engaging interview videos and narrative content featuring vendors, sponsors, and key personalities to build emotional connection. Our team managed an intensive posting schedule with consistent daily content and ran targeted advertising campaigns that built anticipation. During the festival, we provided on-site story posting, capturing and posting over a hundred real-time updates that highlighted exhibitors, activities, and live experiences. We actively responded to audience interactions across platforms to sustain engagement. To extend visibility, we coordinated traditional media outreach, issued press releases, facilitated interviews, and ensured strong media presence at the gala.",
            result: "Our integrated strategy significantly elevated the visibility and impact of Radiance Fest 2025. The digital campaign generated 4.2 million impressions, 555K reach, 3 million video views, and 367K link clicks, driving strong awareness and attendance. Real-time content from the two-day event boosted engagement and captured the energy, diversity, and experiences of attendees and exhibitors. Traditional media efforts were highly successful, with 26 media houses covering the press release announced during the gala, which broadened national visibility and reinforced the event’s credibility. Overall, the campaign strengthened Radiance Fest’s positioning as a leading beauty and wellness platform in Ethiopia and created long-lasting visibility for its partners and exhibitors."
        },
        stats: [
            { label: "Impressions", value: "4.2M" },
            { label: "Reach", value: "555K" },
            { label: "Video Views", value: "3M" },
            { label: "Link Clicks", value: "367K" }
        ],
        gallery: [
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/69.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/70.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/71.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/72.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/73.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/74.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/75.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/76.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/77.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/78.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/79.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/80.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/81.jpg"
        ]
    },
    {
        id: 6,
        title: "PULA",
        category: "Agricultural Insurance",
        description: "Expanding agricultural insurance reach in Ethiopia.",
        src: "/WhatsApp Image 2025-07-25 at 12.19.55 PM (1).jpeg",
        year: "2024",
        location: "Ethiopia",
        size: "medium",
        details: {
            ask: "PULA, an agricultural insurance provider, approached our agency to help expand its reach and influence in Ethiopia. They asked us to run market activation across 300 woredas to educate farmers about crop insurance and support sales. They also wanted assistance in forming a consortium of insurance companies focused on agriculture, along with stronger visibility through op-eds and events that would allow them to introduce themselves, build credibility, and create new partnerships.",
            response: "We delivered a full solution across all areas. Our team activated three million farmers in Amhara and Tigray within three months by deploying trained marketing agents at key distribution points, supported with speakers and branded banners. We also helped PULA create and formally inaugurate the agricultural insurance consortium. To enhance their visibility, we produced targeted op-eds and organized strategic events that positioned PULA effectively within the sector and strengthened their relationships with potential partners.",
            result: "These efforts significantly boosted PULA’s market presence and grassroots reach. The farmer activations increased awareness and understanding of crop insurance at scale, while the consortium strengthened industry collaboration and credibility. The combined media exposure and stakeholder engagement positioned PULA as a leading agricultural insurance player in Ethiopia, driving trust and long-term adoption among farmers and partners."
        },
        stats: [
            { label: "Farmers Reached", value: "3M" },
            { label: "Activations", value: "3.4K" }
        ],
        gallery: [
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/67.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/68.jpg"
        ]
    },
    {
        id: 7,
        title: "ETHIOPIAN TOURISM BOARD",
        category: "Branding & Strategy",
        description: "Transforming Ethiopian Tourism: Land of Origins.",
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/107.png",
        year: "2023",
        location: "Ethiopia",
        size: "medium",
        details: {
            ask: "When one thinks of Ethiopian tourism campaigns, the words \"13 MONTHS OF SUNSHINE\" echo a long-held belief that Ethiopia has 13 months of sunshine. However, the Ethiopian tourism board wanted Ethiopia to be known for much more than that. They tasked us with designing a new tourism brand strategy to differentiate Ethiopia from competitors. This included proposing a visual brand identity concept and message, developing a brand manual that includes the visual brand identity, communication messages, and suggested applications, as well as recommended procedures for legal registration and copywriting of the brand.",
            response: "We developed a comprehensive branding strategy that went beyond the traditional tagline. The new nation branding slogan – \"Land Of Origins\" – unified the essence of everything Ethiopia represents. This slogan highlighted Ethiopia as the origin of so much: from humankind to civilization, from the tolerance of diversity to the strength of unity, all within a place of dramatic beauty. We designed a visual brand identity that encapsulated this message and created a detailed brand manual to ensure consistency and legal protection. Our strategy included communication messages and suggested applications to reinforce the brand across various platforms.",
            result: "The new branding slogan and visual identity successfully differentiated Ethiopia from its competitors. \"Land Of Origins\" captured the diverse and rich heritage of Ethiopia, resonating deeply with both domestic and international audiences. The branding strategy effectively communicated Ethiopia’s unique selling points, supported by the regions that substantiate this claim. This comprehensive approach helped position Ethiopia as a premier tourism destination, known for its historical significance, cultural diversity, and natural beauty."
        },
        gallery: [
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/107.png"
        ]
    },
    {
        id: 8,
        title: "DEREJA",
        category: "Career Expo Rebranding",
        description: "Boosting Dereja’s Career Expo with Rebranding and Media Expertise.",
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/108.png",
        year: "2024",
        location: "Ethiopia",
        size: "small",
        details: {
            ask: "Dereja approached us to rebrand their national career expo, aiming to create a visually differentiated identity, including a unique logo and compelling visual assets. They also sought support for livestream coverage, social media management, and testimonial interviews to capture the event's impact. To enhance outreach, they required advertising support through radio and digital billboards to maximize visibility and engagement. Additionally, they needed a robust media strategy, including press conference management, press releases, and media relations, to secure extensive coverage.",
            response: "We delivered a comprehensive rebranding for Dereja’s career expo, designing a distinctive logo and visually compelling assets that set the event apart. To amplify outreach, we executed a targeted advertising campaign, leveraging radio ads and strategically placed digital billboards to build anticipation and drive attendance. To ensure media presence, we managed press conferences, prepared press releases, and coordinated with key media outlets to secure broad coverage of the event. During the expo, we provided a seamless livestream experience featuring an MC and correspondents conducting interviews with CEOs, employers, and job seekers, capturing the event's essence in real-time. Our team also managed Dereja’s social media presence, creating and posting engaging content before, during, and after the event to keep audiences informed and connected. Additionally, we conducted testimonial interviews with job seekers, crafting compelling narratives to highlight the expo’s impact and outcomes.",
            result: "The rebranding and advertising efforts significantly enhanced the expo’s visibility, ensuring widespread awareness through a combination of radio, digital billboards, and robust social media management. The press conference, media relations, and press releases secured extensive coverage from key local and national outlets, reinforcing the event’s importance. The livestream and testimonial interviews captured the energy and impact of the event, while post-event content further extended its reach, solidifying Dereja’s reputation as a leader in connecting talent with opportunities."
        },
        gallery: [
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/108.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/109.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/110.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/111.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/112.jpg"
        ]
    },
    {
        id: 9,
        title: "JASIRI",
        category: "Entrepreneurship & Impact",
        description: "Entrepreneurship and Impact Marketing.",
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/113.png",
        year: "2024",
        location: "Ethiopia",
        size: "medium",
        details: {
            ask: "Jasiri Talent Investor needed visually captivating static and motion assets that could effectively engage and resonate with their unique audience across various platforms, including social media, digital campaigns, and print. The goal was to create content that not only looked great but also drove results, reflecting Jasiri's mission to invest in and nurture top talent.",
            response: "Our team combined strategic thinking with creativity to craft eye-catching graphics, compelling animations, and striking visuals. By leveraging our expertise in design and motion graphics, we tailored each project to meet the specific needs and preferences of Jasiri Talent Investor. Understanding Jasiri's mission allowed us to create visuals that mirrored their values and amplified their message, ultimately supporting their vision of empowering and transforming the next generation of leaders.",
            result: "Jasiri was able to achieve enhanced brand recognition in the Ethiopian market as well as achieve their objectives of capturing quality applicant pool for their entrepreneurship program. 2,300 applicants applied through two distinct cohorts, demonstrating the strong interest and engagement in our program. This impressive turnout highlights the effectiveness of our outreach and the appeal of the opportunities we offer."
        },
        stats: [
            { label: "Applicants", value: "2,300" }
        ],
        gallery: [
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/113.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/114.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/115.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/110.png"
        ]
    },
    {
        id: 10,
        title: "AMREF HEALTH AFRICA",
        category: "Presentation Design",
        description: "Presentation Design and Data Visualization.",
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/116.jpg",
        year: "2024",
        location: "Africa",
        size: "small",
        details: {
            ask: "Amref Health Africa required a range of support services to effectively communicate their goals and achievements, increase visibility and engagement on social media, produce compelling video content, and ensure successful program launches. They needed visually compelling presentations, strategic social media management, engaging video production, and comprehensive program launch planning to support their mission of improving health outcomes.",
            response: "We ensured Amref’s goals and achievements were communicated through visually compelling and informative presentations. By leveraging our understanding of design principles and storytelling techniques, we created presentations that captured attention and clearly conveyed Amref's critical messages and milestones. The designs were tailored to reflect their mission and values with engaging visuals and clear, concise content. We expertly handled Amref's social media presence to increase visibility and engagement. By crafting strategic content and using data-driven insights, we broadened their audience reach. Our team curated and scheduled posts, interacted with the community, and continuously optimized performance metrics. We produced impactful videos using Amref's existing assets, crafting compelling narratives that highlighted their work and mission. Our meticulous editing and storytelling transformed these assets into engaging visual content. We delivered a complete suite of project branding and print materials for Amref, creating a cohesive and professional atmosphere. This included the design and production of banners, displays, notebooks, and folders. We also managed event setup and ensured everything ran smoothly on the day.",
            result: "Our presentations enhanced understanding and drove support for Amref’s work, making a lasting impact on the audience. Whether for internal reports, stakeholder meetings, or public outreach, our designs effectively communicated Amref's mission and achievements. Our tailored campaigns and consistent, meaningful interactions enhanced Amref's online footprint, fostering a vibrant and engaged community, thereby increasing visibility and engagement on social media and amplifying the organization's impact. The videos we produced resonated with audiences, effectively showcasing Amref's achievements and the real-life benefits of their initiatives, inspiring viewers and driving support for Amref's cause. The program launches were seamless and impactful, effectively showcasing Amref's initiatives and fostering a positive experience for all attendees. Our hands-on approach ensured the success of these events."
        },
        gallery: [
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/116.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/117.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/118.png"
        ]
    },
    {
        id: 11,
        title: "OPEN SOCIETY FOUNDATIONS",
        category: "Strategic Design Solutions",
        description: "Delivering Strategic Design Solutions for Clear Communication.",
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/121.jpg",
        year: "2023",
        location: "Africa",
        size: "medium",
        details: {
            ask: "The Open Society Foundations required a series of publications that would effectively communicate complex legal and human rights issues across Africa, with a focus on Sudan and South Sudan. They needed designs that not only captured attention but also conveyed critical messages with clarity and impact. The challenge was to create publications that would engage diverse audiences, from legal experts to the general public, and drive action on pressing human rights concerns.",
            response: "We developed a series of publication designs that combined strong visual elements with strategic typography, ensuring that each issue was presented with the gravity and importance it deserved. For the Sudan publication, we employed a clean and authoritative design, using maps and infographics to make legal concepts more accessible. In the South Sudan publication, vibrant colors and fingerprint motifs were used to symbolize identity and individual rights, reinforcing the publication's focus on the impact of secession laws. Each publication was tailored to its specific audience, with visuals and content structured to maximize engagement and understanding. The designs were consistent with Open Society Foundations’ branding, yet allowed for the flexibility needed to address different topics with the appropriate tone and style.",
            result: "Our publications for the Open Society Foundations successfully highlighted critical issues in Sudan and South Sudan, bringing attention to the legal and human rights challenges faced by these nations. The use of impactful visuals and clear messaging not only engaged the target audience but also drove meaningful discussions and actions. These publications have been instrumental in raising awareness and influencing policy discussions at both national and international levels. This case study exemplifies our ability to craft compelling publication designs that effectively communicate complex issues, drive engagement, and contribute to meaningful change."
        },
        gallery: [
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/121.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/119.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/120.jpg"
        ]
    },
    {
        id: 12,
        title: "INTERNET GOVERNANCE FORUM",
        category: "Strategic Digital Marketing",
        description: "Shaping the future of digital policy.",
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/122.jpg",
        year: "2023",
        location: "Ethiopia",
        size: "medium",
        details: {
            ask: "The Internet Governance Forum (IGF) is a platform for dialogue and discussion on public policy issues related to the internet. In 2022, the IGF was hosted at the African Union in Addis Ababa, Ethiopia. Flawless Events, one of Ethiopia's leading events organizers, contracted STRATIX to manage end-to-end digital marketing and registration for the event. The goal was to ensure high public engagement and a successful turnout for this significant forum.",
            response: "To ensure the success of the IGF, STRATIX made a concerted effort to educate the general public about the purpose and function of the forum. Recognizing that internet governance can be a complex concept, we developed educational materials and videos to generate interest and engagement. Additionally, we implemented an ongoing social media campaign, posting three times daily during optimal engagement slots for an eight-week period leading up to the event. On the day of the two-day event, STRATIX deployed a team of writers and content creators to live-tweet updates and highlights. Our comprehensive approach included campaign strategy, copywriting, graphic design, social media marketing, search engine optimization (SEO), and event program display design.",
            result: "The IGF saw record registration with 6,500 attendees, representing a diverse range of public and private sector individuals and organizations. The educational materials and videos generated significant public interest, while the social media campaign effectively engaged the audience, ensuring high visibility for the event. The live-tweeting during the event kept attendees and the wider public informed, further enhancing engagement and participation."
        },
        stats: [
            { label: "Attendees", value: "6,500" }
        ],
        gallery: [
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/122.jpg",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/123.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/124.png",
            "/Copy of Copy of STRATIX Profile 3.3 Working filw/125.png"
        ]
    },
    {
        id: 13,
        title: "GLOBAL SOUTH-SOUTH SUMMIT",
        category: "EdTech Marketing",
        description: "Comprehensive media and PR management.",
        src: "/Copy of Copy of STRATIX Profile 3.3 Working filw/45.png", // Using a placeholder as no specific image was listed, or reusing ACS2 image as it's a summit
        year: "2024",
        location: "Global",
        size: "small",
        details: {
            ask: "The organizers of the Global South-South Summit required comprehensive media and PR management to ensure widespread visibility and engagement for their event. They needed a strategic approach to media coordination and public relations to highlight the summit’s objectives and outcomes on an international scale.",
            response: "STRATIX provided extensive media and PR management for the summit. We coordinated with key media houses to secure comprehensive coverage, including exclusive interviews and features. Our team managed press releases, media briefings, and on-site media coordination to ensure seamless communication and accurate reporting. Additionally, we developed tailored PR strategies to resonate with global audiences, enhancing the summit's impact and reach. Our strategic approach included crafting compelling narratives and leveraging various media platforms to maximize exposure.",
            result: "The Global South-South Summit received extensive media coverage, with features and interviews highlighting its key objectives and outcomes. The tailored PR strategies and comprehensive media management ensured high visibility and engagement, significantly enhancing the summit's international recognition. This strategic approach resulted in widespread awareness and a successful event, with the summit's messages reaching a broad and diverse audience."
        },
        gallery: []
    }
];

const ProjectModal = ({ project, isOpen, onClose, onPrev, onNext }: { project: Project; isOpen: boolean; onClose: () => void; onPrev?: () => void; onNext?: () => void }) => {
    const [isHoveringKey, setIsHoveringKey] = useState(false);

    useEffect(() => {
        if (isOpen) document.body.style.overflow = 'hidden';
        else document.body.style.overflow = 'unset';
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-[#111111] text-white overflow-y-auto"
            >
                {/* Navbar Area */}
                <div className="absolute top-0 left-0 right-0 p-8 flex justify-between items-start z-30">
                    <button onClick={onClose} className="text-white text-sm font-bold uppercase tracking-widest hover:text-gray-300">
                        CLOSE
                    </button>

                    <div className="flex gap-8">
                        {onPrev && <button onClick={onPrev} className="text-white text-sm font-bold uppercase tracking-widest hover:text-gray-300">PREV</button>}
                        {onNext && <button onClick={onNext} className="text-white text-sm font-bold uppercase tracking-widest hover:text-gray-300">NEXT</button>}
                    </div>
                </div>

                {/* Main Content Layout */}
                <div className="relative w-full min-h-screen flex">

                    {/* LEFT SIDE: Metadata - strictly following reference spacing */}
                    <div className="hidden lg:flex flex-col justify-center pl-20 pr-8 w-1/3 h-full pb-20 space-y-12 z-20">

                        {/* Client */}
                        <div className="space-y-2">
                            <h4 className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">Client</h4>
                            <p className="text-lg font-medium text-white uppercase tracking-wider">{project.category}</p>
                        </div>

                        {/* Services List */}
                        <div className="space-y-2">
                            <h4 className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">Services</h4>
                            <div className="flex flex-col gap-1">
                                {project.stats?.map((stat, i) => (
                                    <span key={i} className="text-[11px] font-bold text-white uppercase tracking-wider">
                                        {stat.label}
                                    </span>
                                )) || (
                                        <>
                                            <span className="text-[11px] font-bold text-white uppercase tracking-wider">Strategy</span>
                                            <span className="text-[11px] font-bold text-white uppercase tracking-wider">Design</span>
                                            <span className="text-[11px] font-bold text-white uppercase tracking-wider">Development</span>
                                        </>
                                    )}
                            </div>
                        </div>

                        {/* Year */}
                        <div className="space-y-2">
                            <h4 className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">Year</h4>
                            <p className="text-lg font-medium text-white uppercase tracking-wider">{project.year}</p>
                        </div>

                        {/* Highlight/Impact - if available */}
                        {project.stats && project.stats.length > 0 && (
                            <div className="space-y-1 pt-4">
                                <h4 className="text-[10px] text-[#ff4d00] uppercase tracking-[0.2em] mb-3">IMPACT</h4>
                                {project.stats.slice(0, 3).map((stat, i) => (
                                    <div key={i}>
                                        <span className="text-3xl font-black text-[#ff4d00]" style={{ fontFamily: 'var(--font-american-grotesk-compressed)' }}>
                                            {stat.value}
                                        </span>
                                        <p className="text-[9px] text-gray-500 uppercase tracking-widest">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* RIGHT SIDE: Large Image Area */}
                    <div className="absolute top-[10vh] bottom-[10vh] right-[5vw] w-[60vw] z-10">
                        {/* Blue/Custom Background Block behind image - visible on edges if ratio differs */}
                        <div className="absolute inset-0 bg-[#3b82f6] rounded-3xl transform rotate-1 opacity-20 scale-105" />

                        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gray-800 shadow-2xl">
                            <Image
                                src={project.src}
                                alt={project.title}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>

                    {/* OVERLAPPING LARGE TITLE */}
                    <div
                        className="absolute top-1/2 left-[5vw] transform -translate-y-1/2 z-30 pointer-events-none mix-blend-difference"
                        style={{
                            maxWidth: 'clamp(200px, 20vw, 400px)',
                            width: 'clamp(200px, 20vw, 400px)'
                        }}
                    >
                        <h1
                            className="leading-[0.85] font-black uppercase text-white break-words"
                            style={{
                                fontFamily: 'var(--font-american-grotesk-compressed)',
                                letterSpacing: '-0.04em',
                                fontSize: 'clamp(12px, 1vw, 56px)',
                                maxWidth: '100%',
                                wordBreak: 'break-word',
                                overflowWrap: 'break-word'
                            }}
                        >
                            {project.title}
                        </h1>
                    </div>
                </div>

                {/* Mobile Fallback (Simplified) */}
                <div className="lg:hidden absolute inset-0 pt-24 px-6 overflow-y-auto">
                    <h1 className="text-6xl font-black uppercase mb-8" style={{ fontFamily: 'var(--font-american-grotesk-compressed)' }}>{project.title}</h1>
                    <div className="w-full aspect-square relative rounded-xl overflow-hidden mb-8">
                        <Image src={project.src} alt={project.title} fill className="object-cover" />
                    </div>
                    <div className="space-y-8 pb-20">
                        <div>
                            <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-2">Description</h4>
                            <p className="text-sm leading-relaxed text-gray-300">{project.description}</p>
                        </div>
                        {project.stats?.map((stat, i) => (
                            <div key={i} className="flex justify-between items-center border-b border-gray-800 pb-2">
                                <span className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</span>
                                <span className="text-xl font-bold text-white">{stat.value}</span>
                            </div>
                        ))}
                    </div>
                    
                    {/* Gallery Section - Mobile */}
                    {project.gallery && project.gallery.length > 0 && (
                        <div className="pt-8 pb-20">
                            {(() => {
                                const bentoSpans = [
                                    "col-span-1",
                                    "col-span-1 md:col-span-2",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1 md:col-span-2",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1 md:col-span-2",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1 md:col-span-2",
                                ];

                                const galleryData = project.gallery.slice(0, 16).map((img, index) => ({
                                    id: index + 1,
                                    src: img,
                                    alt: `${project.title} Gallery Image ${index + 1}`,
                                    title: `Image ${String(index + 1).padStart(2, '0')}`,
                                    span: bentoSpans[index] || "col-span-1 row-span-1"
                                }));

                                return <CampaignImageGalleryNew images={galleryData} />;
                            })()}
                        </div>
                    )}
                </div>

                {/* Gallery Section - Desktop & Mobile */}
                {project.gallery && project.gallery.length > 0 && (
                    <div className="relative w-full pt-32 pb-16">
                        <div className="px-8">
                            {/* Bento box style layout */}
                            {(() => {
                                const bentoSpans = [
                                    "col-span-1",
                                    "col-span-1 md:col-span-2",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1 md:col-span-2",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1 md:col-span-2",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1",
                                    "col-span-1 md:col-span-2",
                                ];

                                const galleryData = project.gallery.slice(0, 16).map((img, index) => ({
                                    id: index + 1,
                                    src: img,
                                    alt: `${project.title} Gallery Image ${index + 1}`,
                                    title: `Image ${String(index + 1).padStart(2, '0')}`,
                                    span: bentoSpans[index] || "col-span-1 row-span-1"
                                }));

                                return <CampaignImageGalleryNew images={galleryData} />;
                            })()}
                        </div>
                    </div>
                )}

            </motion.div>
        </AnimatePresence>
    );
};

// Bento Grid Card for Off+Brand style
const BentoCard = ({ project, onClick, className = '' }: { project: Project; onClick: () => void; className?: string }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`group relative overflow-hidden rounded-2xl cursor-pointer ${className}`}
            onClick={onClick}
        >
            {/* Background Image */}
            <Image
                src={project.src}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300" />

            {/* Content - Positioned bottom-right with more spacing */}
            <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 flex items-end gap-4">
                <h3
                    className="text-white text-base md:text-lg lg:text-xl font-black uppercase tracking-wide leading-tight text-right"
                    style={{ fontFamily: 'var(--font-american-grotesk-compressed)' }}
                >
                    {project.title}
                </h3>

                {/* Plus Icon */}
                <div className="w-10 h-10 flex items-center justify-center text-white opacity-70 group-hover:opacity-100 transition-opacity flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </div>
            </div>

            {/* Decorative line elements (like Off+Brand) */}
            <div className="absolute inset-0 pointer-events-none opacity-10">
                <svg className="w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
                    <circle cx="200" cy="400" r="300" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white/30" />
                    <circle cx="200" cy="400" r="350" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white/20" />
                </svg>
            </div>
        </motion.div>
    );
};

const ProjectCard = ({ project, onClick }: { project: Project; onClick: () => void }) => {
    const getImageHeight = () => {
        switch (project.size) {
            case 'large':
                return 'h-[500px] md:h-[700px]';
            case 'medium':
                return 'h-[400px] md:h-[500px]';
            case 'small':
                return 'h-[350px] md:h-[450px]';
            default:
                return 'h-[400px] md:h-[500px]';
        }
    };

    const getSizeClasses = () => {
        switch (project.size) {
            case 'large':
                return 'md:col-span-2';
            case 'medium':
                return 'md:col-span-1';
            case 'small':
                return 'md:col-span-1';
            default:
                return 'md:col-span-1';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`group ${getSizeClasses()} cursor-pointer`}
            onClick={onClick}
        >
            {/* Image */}
            <div className={`relative w-full ${getImageHeight()} overflow-hidden rounded-2xl mb-6`}>
                <Image
                    src={project.src}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>

            {/* Text below image - no container */}
            <div className="space-y-2">
                <h3
                    className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#1a1a2e]"
                    style={{ fontFamily: 'var(--font-american-grotesk-compressed)' }}
                >
                    {project.title}
                </h3>

                <p
                    className="text-base md:text-lg italic text-gray-700"
                    style={{ fontFamily: 'var(--font-american-grotesk)' }}
                >
                    {project.description}
                </p>

                <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-gray-500">
                    <span>{project.location}</span>
                    <span>•</span>
                    <span>{project.year}</span>
                </div>
            </div>
        </motion.div>
    );
};

export default function WorkShowcase() {
    const containerRef = useRef(null);
    const gridRef = useRef(null);
    const router = useRouter();
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start']
    });

    // Featured projects for the bento grid (first 8)
    const featuredProjects = projects.slice(0, 8);

    // GSAP animations inspired by Off+Brand
    useGSAP(() => {
        if (!gridRef.current) return;

        const cards = gsap.utils.toArray('.bento-card');

        // Set initial state - cards hidden
        gsap.set(cards, {
            opacity: 0,
            scale: 0.85,
            y: 80
        });

        // Random staggered fade-in - cards appear in random order
        gsap.to(cards, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            stagger: {
                amount: 1.2,
                from: 'random',
                ease: 'power2.inOut'
            },
            scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });

        // Two-phase scroll: Phase 1 - Rising convergence, Phase 2 - Normal scroll
        cards.forEach((card: any, index: number) => {
            const cardElement = card as HTMLElement;

            // Staggered starting positions - creates wave effect
            const startOffset = (index % 4) * 25; // 0, 25, 50, 75px pattern

            // Set initial staggered position
            gsap.set(cardElement, {
                y: startOffset
            });

            // Phase 1: Rising animation - cards converge from staggered to aligned
            gsap.fromTo(cardElement,
                {
                    y: startOffset // Start staggered
                },
                {
                    y: 0, // All converge to 0 (aligned position)
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: 'top 60%',
                        end: 'top 20%',
                        scrub: 1,
                        onLeave: () => {
                            // Phase 2: After convergence, disable animation - normal scroll
                            ScrollTrigger.getById(cardElement.id)?.kill();
                        }
                    }
                }
            );

            // Hover effect
            cardElement.addEventListener('mouseenter', () => {
                gsap.to(cardElement, {
                    scale: 1.02,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });

            cardElement.addEventListener('mouseleave', () => {
                gsap.to(cardElement, {
                    scale: 1,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });
        });

        // Sidebar animations - set initial state then animate
        gsap.set('.sidebar-logo', { opacity: 0, x: -50 });
        gsap.to('.sidebar-logo', {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });

        gsap.set('.sidebar-featured', { opacity: 0, x: -30 });
        gsap.to('.sidebar-featured', {
            opacity: 1,
            x: 0,
            duration: 1,
            delay: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative bg-[#FAFAFA] overflow-hidden pt-16 md:pt-24 lg:pt-32 pb-48 md:pb-64 lg:pb-80">
            {/* Decorative curved lines background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <svg className="absolute w-full h-full opacity-[0.03]" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
                    <circle cx="960" cy="1400" r="800" fill="none" stroke="#1a1a2e" strokeWidth="1" />
                    <circle cx="960" cy="1400" r="900" fill="none" stroke="#1a1a2e" strokeWidth="1" />
                    <circle cx="960" cy="1400" r="1000" fill="none" stroke="#1a1a2e" strokeWidth="1" />
                    <circle cx="960" cy="1400" r="1100" fill="none" stroke="#1a1a2e" strokeWidth="1" />
                </svg>
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row">
                {/* Left Sidebar - Sticky */}
                <div className="lg:w-[420px] xl:w-[480px] lg:flex-shrink-0 py-8 lg:py-12 lg:sticky lg:top-0 lg:h-screen pr-6 px-6 lg:px-0" style={{ paddingLeft: 'clamp(48px, 6vw, 96px)' }}>
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-16 lg:mb-24 sidebar-logo"
                    >
                        <h2
                            className="text-[#1a1a2e] text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none"
                            style={{ fontFamily: 'var(--font-american-grotesk-compressed)' }}
                        >
                            STRATIX<span className="text-[#FF6B35]">.</span>
                        </h2>
                    </motion.div>

                    {/* Featured Work Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="space-y-6 sidebar-featured"
                    >
                        <p
                            className="text-[#1a1a2e]/60 text-xs md:text-sm font-bold uppercase tracking-[0.2em] featured-work-text"
                            style={{ fontFamily: 'var(--font-american-grotesk)' }}
                        >
                            FEATURED WORK
                        </p>

                        {/* All Work Button */}
                        <a
                            href="/what-we-do"
                            className="inline-flex items-center justify-center gap-3 border border-[#1a1a2e] rounded-lg bg-transparent hover:bg-[#1a1a2e] hover:text-white transition-all duration-300 group all-work-button"
                            style={{
                                fontFamily: 'var(--font-american-grotesk)',
                                fontSize: 'clamp(12px, 1.2vw, 14px)',
                                fontWeight: 500,
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                padding: '16px 28px',
                                color: '#1a1a2e'
                            }}
                        >
                            <span className="all-work-text">ALL WORK</span>
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            >
                                <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                    </motion.div>
                </div>

                {/* Main Content - Bento Grid */}
                <div className="flex-1 md:p-4 lg:p-6 lg:pr-10 pb-48 md:pb-64 lg:pb-96 mt-8 md:mt-0" style={{ paddingLeft: 'clamp(24px, 5vw, 32px)', paddingRight: 'clamp(24px, 5vw, 32px)', paddingTop: '24px' }}>
                    {/* Bento Grid Layout */}
                    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-3 lg:gap-4 auto-rows-[400px] lg:auto-rows-[360px] xl:auto-rows-[420px] 2xl:auto-rows-[480px] bento-grid-container">
                        {/* Large card - spans 2 rows */}
                        <BentoCard
                            project={featuredProjects[0]}
                            onClick={() => router.push(`/what-we-do#${featuredProjects[0].id}`)}
                            className="md:row-span-2 h-full bento-card"
                        />

                        {/* Medium card */}
                        <BentoCard
                            project={featuredProjects[1]}
                            onClick={() => router.push(`/what-we-do#${featuredProjects[1].id}`)}
                            className="h-full bento-card"
                        />

                        {/* Small card */}
                        <BentoCard
                            project={featuredProjects[2]}
                            onClick={() => router.push(`/what-we-do#${featuredProjects[2].id}`)}
                            className="h-full bento-card"
                        />

                        {/* Large horizontal card - spans 2 columns */}
                        <BentoCard
                            project={featuredProjects[3]}
                            onClick={() => router.push(`/what-we-do#${featuredProjects[3].id}`)}
                            className="md:col-span-2 h-full bento-card"
                        />

                        {/* RADIANCE FEST - row-span-2 */}
                        <BentoCard
                            project={featuredProjects[4]}
                            onClick={() => router.push(`/what-we-do#${featuredProjects[4].id}`)}
                            className="h-full md:row-span-2 bento-card"
                        />

                        {/* PULA */}
                        <BentoCard
                            project={featuredProjects[5]}
                            onClick={() => router.push(`/what-we-do#${featuredProjects[5].id}`)}
                            className="h-full bento-card"
                        />

                        {/* ETHIOPIA */}
                        <BentoCard
                            project={featuredProjects[6]}
                            onClick={() => router.push(`/what-we-do#${featuredProjects[6].id}`)}
                            className="h-full bento-card"
                        />

                        {/* DEREJA */}
                        <BentoCard
                            project={featuredProjects[7]}
                            onClick={() => router.push(`/what-we-do#${featuredProjects[7].id}`)}
                            className="h-full bento-card"
                        />

                        {/* Tagline Text Card - on the right of DEREJA, centered between DEREJA and edge */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="h-full bg-[#FAFAFA] rounded-2xl p-8 flex flex-col justify-center bento-card tagline-text-card"
                            style={{ marginLeft: 'clamp(16px, 3vw, 48px)' }}
                        >
                            <p
                                className="text-[#1a1a2e]/50 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-3 tagline-top-text"
                                style={{ fontFamily: 'var(--font-american-grotesk)' }}
                            >
                                WE CREATE AND AMPLIFY THE
                            </p>

                            <h2
                                className="text-[#1a1a2e] text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight leading-[0.95] tagline-main-text"
                                style={{ fontFamily: 'var(--font-american-grotesk-compressed)' }}
                            >
                                WORLD&apos;S MOST<br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] via-[#E85D04] to-[#DC2F02]">
                                    TALKED-ABOUT
                                </span>
                            </h2>

                            <p
                                className="text-[#1a1a2e]/80 text-xs md:text-sm lg:text-base font-bold uppercase tracking-wide mt-3 tagline-bottom-text"
                                style={{ fontFamily: 'var(--font-american-grotesk-compressed)' }}
                            >
                                BRANDS, DESTINATIONS + EXPERIENCES
                            </p>
                        </motion.div>
                    </div>

                    {/* Spacer to push footer down */}
                    <div className="h-48 md:h-64 lg:h-96"></div>
                </div>
            </div>

        </section>
    );
}
