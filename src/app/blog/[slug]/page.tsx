"use client";

import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import StickyFooter from "@/components/StickyFooter";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

interface BlogPostContent {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  category: string[];
  slug: string;
  image: string;
  content: {
    introduction: string;
    sections: {
      title: string;
      content: string;
      image?: string;
    }[];
    conclusion: string;
  };
}

const blogPosts: BlogPostContent[] = [
  {
    id: "1",
    date: "Dec 15, 2024",
    title: "Radiance Fest 2025: Celebrating Beauty and Wellness in Ethiopia",
    excerpt: "Behind the scenes of Ethiopia's premier beauty and wellness festival. How strategic communications and influencer partnerships drove record attendance and engagement.",
    category: ["Events", "Campaigns"],
    slug: "radiance-fest-2025-beauty-wellness-ethiopia",
    image: "/RADIANCE/post 14-1-01.jpg",
    content: {
      introduction: "Radiance Fest has quickly become Ethiopia's premier celebration of beauty, wellness, and self-care. As the strategic communications partner for the 2025 edition, STRATIX was tasked with driving awareness, ticket sales, and creating a festival experience that would resonate across social media and traditional channels.",
      sections: [
        {
          title: "The Challenge",
          content: "With an increasingly competitive events landscape in Addis Ababa, Radiance Fest 2025 needed to cut through the noise and establish itself as the must-attend beauty and wellness event of the year. The organizers came to us with clear goals: sell out the venue, generate significant social buzz, and create content that would extend the festival's reach far beyond the physical event.",
          image: "/RADIANCE/RADIANCE POST 1.jpg"
        },
        {
          title: "Strategic Approach",
          content: "Our approach centered on three pillars: influencer partnerships, strategic content creation, and multi-channel promotion. We identified and activated key beauty influencers and wellness advocates, creating a network of authentic voices who could reach their dedicated audiences. Each influencer received custom content briefs aligned with the festival's themes while allowing space for their personal style and voice.",
        },
        {
          title: "Content & Social Strategy",
          content: "Leading up to the event, we maintained a consistent drumbeat of content across Instagram, TikTok, and Facebook. Countdown posts, behind-the-scenes previews, panelist spotlights, and ticket promotions created sustained engagement. We designed each piece of content to be visually striking and shareable, ensuring the festival aesthetic was instantly recognizable across platforms.",
          image: "/RADIANCE/post 33-01-01.jpg"
        },
        {
          title: "Event Day Coverage",
          content: "On the day of the festival, our team was on-site capturing every moment. From the opening sessions to panel discussions, beauty demonstrations, and networking moments, we created real-time content that brought the energy of Radiance Fest to those following online. This live coverage not only engaged those who couldn't attend but also gave attendees shareable content that amplified the festival's reach organically.",
          image: "/RADIANCE/post 19 2-01.jpg"
        },
        {
          title: "Results That Resonated",
          content: "Radiance Fest 2025 exceeded all targets. The venue sold out two weeks before the event, with a waiting list that demonstrated the pent-up demand we'd successfully cultivated. Social media engagement surpassed previous editions by 300%, with user-generated content extending our reach well beyond our owned channels. The festival generated sustained conversation in beauty and wellness communities, establishing itself as an annual must-attend event.",
        }
      ],
      conclusion: "Radiance Fest 2025 demonstrated the power of strategic event marketing that combines influencer partnerships, compelling content, and authentic community engagement. By focusing on the intersection of beauty, wellness, and culture, we created more than just an event—we created a movement that resonated across Ethiopia's growing beauty and wellness community."
    }
  },
  {
    id: "2",
    date: "Nov 28, 2024",
    title: "Africa Climate Summit: Digital Strategy for Continental Impact",
    excerpt: "How we delivered end-to-end communications support for ACS2, generating 8.5 million impressions and 200% follower growth through strategic content and real-time coverage.",
    category: ["Digital", "Strategy"],
    slug: "africa-climate-summit-digital-strategy",
    image: "/ACS2/acs opening day-01-v2.jpg",
    content: {
      introduction: "The Second Africa Climate Summit (ACS2) brought together heads of state, climate experts, and stakeholders from across the continent to address Africa's most pressing environmental challenges. As the digital communications partner, STRATIX was responsible for creating and managing all content across the summit's official platforms—before, during, and after the event.",
      sections: [
        {
          title: "The Assignment",
          content: "ACS2 required comprehensive digital communications support capable of managing a complex, multi-day continental summit. The challenge involved coordinating with government protocols, aligning with African Union standards, managing daily thematic messaging, and ensuring real-time coverage of plenaries, side events, and major announcements. Every piece of content needed to maintain diplomatic accuracy while remaining engaging for diverse audiences across Africa and globally.",
          image: "/ACS2/acs Welcome-01.jpg"
        },
        {
          title: "Pre-Summit Strategy",
          content: "Months before the summit, we began building anticipation with strategic announcements, speaker reveals, and thematic content aligned with the summit's focus areas. We created content calendars that balanced educational climate content with event logistics, ensuring followers understood both the importance of the summit and how to engage with it. Each announcement was crafted to meet diplomatic standards while remaining accessible to general audiences.",
        },
        {
          title: "Real-Time Summit Coverage",
          content: "During the summit itself, our team operated around the clock. We covered opening ceremonies, plenary sessions, pavilion activities, and side events with more than 40 live posts throughout the multi-day event. Each post required careful coordination with the organizing committee to ensure accuracy and alignment with official messaging. We managed community engagement in real-time, responding to comments, questions, and direct messages while the summit was underway.",
          image: "/ACS2/acs the grand ethio dam-01.jpg"
        },
        {
          title: "Amplification Through Paid Media",
          content: "To extend reach beyond organic followers, we executed targeted Meta advertising campaigns. These campaigns were designed to reach climate-focused audiences, policymakers, and engaged citizens across African countries. The paid strategy complemented our organic content, ensuring key messages and announcements reached the widest possible audience across the continent.",
          image: "/ACS2/acs day2 FOCUS-01.jpg"
        },
        {
          title: "Measurable Impact",
          content: "The numbers tell the story of ACS2's digital success. The campaign generated 8.5 million impressions, reached 6.5 million unique users, and drove 2 million post engagements across platforms. Most notably, follower growth averaged 200% across all summit platforms during the campaign period. This represents one of the most successful digital communication outcomes reported for a continental summit of this scale.",
        }
      ],
      conclusion: "ACS2 demonstrated that effective digital communications for large-scale diplomatic events requires more than just posting content. It demands strategic planning, real-time agility, cross-functional coordination, and the ability to translate complex policy discussions into engaging digital content. The result was a digital presence that matched the significance of the summit itself."
    }
  },
  {
    id: "3",
    date: "Nov 10, 2024",
    title: "African Maritime Conference: Building a Continental Brand from Scratch",
    excerpt: "From logo design to livestream coverage—the complete story of launching AMC 2025. How comprehensive branding and media relations secured coverage from 30+ outlets.",
    category: ["Branding", "Events"],
    slug: "african-maritime-conference-brand-launch",
    image: "/AMC Static (1)/AMC 18.png",
    content: {
      introduction: "The African Maritime Conference (AMC) 2025 marked the launch of a new continental platform for maritime sector dialogue. Unlike many events with established brands, AMC came to STRATIX at the inception stage—requiring everything from visual identity to media strategy, digital presence to event day coverage.",
      sections: [
        {
          title: "Building a Brand Identity",
          content: "Our first challenge was creating a visual identity that would represent the maritime sector while appealing to diverse stakeholders across government, industry, and civil society. We developed a logo and brand system that balanced professional gravitas with modern accessibility. The color palette, typography, and graphic elements were designed to work across everything from official documents to social media posts, ensuring brand consistency from day one.",
          image: "/AMC Static (1)/AMC 24.png"
        },
        {
          title: "Digital Presence & Content Strategy",
          content: "With the brand identity established, we built AMC's digital presence from the ground up. This included website design, social media profiles, and a content strategy that would build awareness in the months leading to the conference. We created educational content about maritime issues, highlighted confirmed speakers and partners, and generated anticipation for the event itself.",
        },
        {
          title: "Media Relations Campaign",
          content: "To establish AMC as a significant continental event, we executed a comprehensive media relations strategy. We developed press materials, coordinated media partnerships, and pitched stories to outlets across Africa and internationally. The campaign positioned AMC as the premier platform for maritime sector dialogue on the continent, resulting in coverage from more than 30 media outlets before the event even began.",
          image: "/AMC Static (1)/AMC 29.png"
        },
        {
          title: "Event Production & Coverage",
          content: "During the conference itself, STRATIX provided full production support including livestream coverage of all major sessions. This allowed AMC to extend its reach beyond physical attendees, engaging maritime stakeholders who couldn't attend in person. Our team captured key moments, produced highlight reels, and maintained real-time social coverage throughout the multi-day event.",
        },
        {
          title: "Launching a Platform",
          content: "The success of AMC 2025's launch wasn't measured just in attendance or coverage—it was measured in establishing a new platform that maritime stakeholders across Africa now recognize and value. From brand identity to media presence to event execution, we helped create something that didn't exist before: a continental conversation about Africa's maritime future.",
        }
      ],
      conclusion: "AMC 2025 demonstrates what's possible when branding, communications, and event production work in integrated fashion. By handling everything from logo design to livestream coverage, STRATIX ensured that every touchpoint reflected a consistent, compelling brand story—one that established AMC as a permanent fixture in Africa's maritime sector calendar."
    }
  },
  {
    id: "4",
    date: "Oct 22, 2024",
    title: "The Power of Grassroots Marketing: Reaching 3 Million Ethiopian Farmers",
    excerpt: "How STRATIX activated three million farmers across 300 woredas in three months. A case study in large-scale field marketing and community engagement.",
    category: ["Campaigns", "Strategy"],
    slug: "grassroots-marketing-ethiopian-farmers",
    image: "/Ethiopia Marketing Activity Album -20251203T114035Z-1-001/Ethiopia Marketing Activity Album/Field Visit/WhatsApp Image 2025-07-25 at 12.00.23 PM (5).jpeg",
    content: {
      introduction: "When an agricultural input company needed to reach millions of smallholder farmers across Ethiopia, they faced a unique challenge: How do you execute marketing at scale in rural areas where traditional advertising channels have limited reach? The answer lay in building a grassroots activation system that could operate across 300 woredas simultaneously.",
      sections: [
        {
          title: "Understanding the Challenge",
          content: "Ethiopia's agricultural sector is dominated by smallholder farmers spread across diverse geographical and linguistic regions. Reaching this audience requires more than traditional marketing—it demands deep local presence, trusted messengers, and activation strategies tailored to rural realities. The client needed to introduce new agricultural inputs to three million farmers in just three months, requiring unprecedented scale and speed.",
          image: "/Ethiopia Marketing Activity Album -20251203T114035Z-1-001/Ethiopia Marketing Activity Album/Field Visit/WhatsApp Image 2025-07-25 at 12.00.21 PM (5).jpeg"
        },
        {
          title: "Building the Activation Network",
          content: "We designed a cascading activation model that started with regional coordinators, flowed through woreda-level supervisors, and culminated in trained field agents who worked directly with farming communities. Each layer received specific training on the products, messaging, and engagement techniques appropriate for their level. This structure allowed us to maintain message consistency while enabling local adaptation where cultural context demanded it.",
        },
        {
          title: "Community Engagement at Scale",
          content: "Field agents organized farmer sensitization events, demonstration plots, and information sessions across 300 woredas. These weren't top-down presentations—they were two-way conversations where farmers could ask questions, voice concerns, and see products demonstrated in conditions similar to their own farms. By respecting local farming practices while introducing new inputs, we built trust that translated into adoption.",
          image: "/Ethiopia Marketing Activity Album -20251203T114035Z-1-001/Ethiopia Marketing Activity Album/Field Visit/WhatsApp Image 2025-07-25 at 12.57.40 PM (15).jpeg"
        },
        {
          title: "Training & Quality Control",
          content: "With hundreds of field agents operating simultaneously, maintaining message quality and accuracy was critical. We developed training materials, conducted regular check-ins, and implemented a reporting system that allowed us to monitor progress across all 300 woredas in real-time. When regional variations or challenges emerged, we could quickly adjust training and support.",
        },
        {
          title: "Impact & Results",
          content: "Over three months, the campaign successfully reached and engaged three million farmers across Ethiopia's diverse agricultural regions. More importantly, we established a grassroots activation model that our client has continued using for subsequent product launches and farmer engagement initiatives. The campaign proved that with proper structure, training, and local empowerment, marketing can scale to reach even the most distributed rural audiences.",
        }
      ],
      conclusion: "This campaign reinforced a critical lesson: effective rural marketing isn't about shouting louder from afar—it's about being present in communities, speaking their language, and respecting their knowledge while offering genuine value. The scale was unprecedented, but the principle was timeless: trust is built person by person, community by community."
    }
  },
  {
    id: "5",
    date: "Sep 18, 2024",
    title: "Climate Action Communication: Lessons from Continental Summits",
    excerpt: "Strategic insights from managing communications for Africa's largest climate diplomacy event. How to align messaging across governments, organizations, and global audiences.",
    category: ["Strategy", "Digital"],
    slug: "climate-action-communication-continental-summits",
    image: "/ACS2/acs the grand ethio dam-01.jpg",
    content: {
      introduction: "Communicating climate action at the continental level presents unique challenges. Messages must satisfy diplomatic protocols, resonate with diverse audiences, translate complex policy into accessible language, and maintain urgency without inducing helplessness. Our work with the Africa Climate Summit provided valuable lessons in navigating these competing demands.",
      sections: [
        {
          title: "The Diplomatic Balance",
          content: "Climate summits bring together heads of state, government ministries, international organizations, and civil society—each with their own communication priorities and sensitivities. Creating content that satisfies diplomatic requirements while remaining engaging for public audiences requires careful calibration. We learned to draft messages that government officials could endorse while citizens could understand and share.",
        },
        {
          title: "Translating Policy to Impact",
          content: "Climate policy discussions often involve technical language that alienates general audiences. Our approach focused on translating policy announcements into human impact stories. When leaders committed to renewable energy targets, we showed what that meant for communities. When new adaptation funds were announced, we explained how they would reach vulnerable regions. This translation made abstract commitments tangible.",
          image: "/ACS2/acs day1 natural based solution-01.jpg"
        },
        {
          title: "Multi-Platform Storytelling",
          content: "Different platforms demand different approaches. Twitter required concise policy updates suitable for policymakers and journalists. Instagram needed visually compelling stories that explained climate impact through images. Facebook allowed longer-form content that could provide context and detail. LinkedIn targeted professional audiences interested in climate finance and green economy opportunities. We tailored content for each platform while maintaining message consistency.",
        },
        {
          title: "Real-Time Responsiveness",
          content: "Continental summits generate unexpected moments—powerful speeches, surprising commitments, or urgent interventions. Our team maintained the agility to respond in real-time, capturing these moments and translating them into shareable content within minutes. This responsiveness ensured the summit's digital presence matched the energy in the room.",
          image: "/ACS2/acs day3 driving website-01.jpg"
        },
        {
          title: "Measuring What Matters",
          content: "Success in climate communications isn't just about impressions and engagement—it's about whether messages reach key stakeholders and influence understanding. We tracked not just how many people saw content, but who saw it, what they did with it, and how it shaped perception of Africa's climate leadership. These insights informed both immediate adjustments and long-term strategy.",
        }
      ],
      conclusion: "Climate communication at scale requires more than good messaging—it demands understanding the complex ecosystem of stakeholders, the delicate balance of diplomatic and public communication, and the persistence to maintain urgency over extended campaigns. The Africa Climate Summit showed us that when these elements align, communications can amplify climate action rather than just describe it."
    }
  },
  {
    id: "6",
    date: "Aug 30, 2024",
    title: "Event Production Excellence: Creating Memorable Brand Experiences",
    excerpt: "The art and science of festival production. How attention to detail, strategic content, and live coverage transform events into lasting brand moments.",
    category: ["Events", "Production"],
    slug: "event-production-excellence-brand-experiences",
    image: "/RADIANCE/post 33-01-01.jpg",
    content: {
      introduction: "In an age of digital saturation, physical events offer something screens cannot: the power of shared experience. But transforming an event into a memorable brand experience requires more than logistics—it demands strategic thinking about every touchpoint, from arrival to afterglow.",
      sections: [
        {
          title: "Pre-Event Anticipation",
          content: "Great event experiences begin before the first attendee arrives. Through strategic content, we build anticipation that makes attendance feel essential rather than optional. Speaker reveals, program previews, and behind-the-scenes glimpses create a narrative that pulls people in. By the time the event begins, attendees arrive already invested in the experience.",
        },
        {
          title: "The Arrival Experience",
          content: "First impressions set the tone for everything that follows. We design arrival experiences—from signage to registration to opening moments—that signal to attendees: you're somewhere special. This isn't just decoration; it's strategic brand expression at the moment of highest receptivity.",
          image: "/RADIANCE/post 15 3-01-01-01.jpg"
        },
        {
          title: "Content Capture & Real-Time Sharing",
          content: "Events are ephemeral by nature, but strategic content capture makes them permanent. Our approach involves planning which moments to highlight before the event begins, positioning teams to capture those moments as they unfold, and creating shareable content in real-time that extends the event's reach beyond the venue. Attendees become ambassadors, sharing content that brings non-attendees into the experience.",
        },
        {
          title: "Programming That Resonates",
          content: "Event programming isn't just about filling time—it's about creating moments that attendees will remember and share. We work with organizers to design program flows that balance energy and reflection, information and inspiration, structure and spontaneity. The best events feel effortless to attendees but are meticulously choreographed behind the scenes.",
          image: "/RADIANCE/post 43-01.jpg"
        },
        {
          title: "Post-Event Extension",
          content: "The end of an event is not the end of its impact. Through post-event content—highlight reels, key takeaways, attendee testimonials, and announcements—we extend the experience and build anticipation for future editions. This after-content serves both those who attended (reinforcing their positive experience) and those who didn't (generating desire to attend next time).",
        }
      ],
      conclusion: "Event production excellence isn't about perfection—it's about creating experiences so compelling that attendees can't help but share them, so valuable that absence feels like loss, and so memorable that they become reference points in people's lives. When events achieve this, they transcend logistics and become brand-defining moments."
    }
  },
  {
    id: "7",
    date: "Aug 15, 2024",
    title: "Maritime Sector Branding: Positioning Africa on the Global Stage",
    excerpt: "Breaking down the branding strategy behind AMC 2025. How strategic design and messaging helped establish a new continental platform for maritime dialogue.",
    category: ["Branding"],
    slug: "maritime-sector-branding-africa-global-stage",
    image: "/AMC Static (1)/AMC 24.png",
    content: {
      introduction: "Branding in the maritime sector presents unique challenges. The audience spans government officials, private sector executives, technical experts, and international organizations. The brand must convey both professional credibility and forward-looking vision. For the African Maritime Conference, we needed to create a brand that could unite these diverse stakeholders around a shared conversation.",
      sections: [
        {
          title: "Understanding Maritime Identity",
          content: "Before designing anything, we immersed ourselves in the maritime sector—its language, priorities, and visual conventions. We studied how maritime organizations present themselves globally, identified what resonated and what felt dated, and looked for opportunities to create something distinctly African while remaining globally credible. This research phase ensured our brand strategy was informed, not just creative.",
        },
        {
          title: "Visual Identity Development",
          content: "The AMC brand needed to work across contexts—from official government communications to social media posts, from printed programs to video backgrounds. We developed a flexible visual system built around a strong logo, purposeful color palette, and adaptable graphic elements. The blue tones connected to maritime heritage while the design language felt contemporary and continental in scope.",
          image: "/AMC Static (1)/AMC 15.png"
        },
        {
          title: "Messaging Strategy",
          content: "Beyond visual identity, we developed a messaging framework that positioned AMC as more than an event—as a platform for Africa's maritime future. Key messages emphasized African agency, cross-border collaboration, and the strategic importance of maritime sectors to continental development. These messages informed everything from social posts to speaker briefs to media pitches.",
        },
        {
          title: "Building Credibility Through Partnerships",
          content: "A new brand gains credibility through association. We worked to secure partnerships with respected maritime organizations, government ministries, and industry leaders. Each partnership announcement reinforced AMC's legitimacy and expanded its stakeholder network. Strategic partner branding ensured these associations were visible across all AMC touchpoints.",
          image: "/AMC Static (1)/AMC 32.png"
        },
        {
          title: "From Launch to Legacy",
          content: "The true test of conference branding isn't the launch—it's whether the brand becomes a lasting platform. AMC's brand identity needed to work for the inaugural conference while having room to evolve with future editions. We designed with this longevity in mind, creating assets and guidelines that can grow with the conference while maintaining core identity.",
        }
      ],
      conclusion: "Sector-specific branding requires deep understanding of industry context, stakeholder expectations, and the delicate balance between convention and innovation. For AMC, success meant creating a brand that maritime professionals could take seriously while feeling distinctly African and future-focused. The result is a visual and messaging identity that gives Africa's maritime sector a unified voice."
    }
  },
  {
    id: "8",
    date: "Jul 25, 2024",
    title: "Rural Activation at Scale: Field Marketing Best Practices",
    excerpt: "Practical lessons from activating thousands of farmers across Ethiopia. What works in rural marketing, from training agents to measuring impact.",
    category: ["Campaigns"],
    slug: "rural-activation-scale-field-marketing",
    image: "/Ethiopia Marketing Activity Album -20251203T114035Z-1-001/Ethiopia Marketing Activity Album/Field Visit/WhatsApp Image 2025-07-25 at 12.57.40 PM (15).jpeg",
    content: {
      introduction: "Rural marketing at scale is fundamentally different from urban campaigns. Success requires understanding agricultural calendars, respecting community hierarchies, training local agents, and building systems that work in areas with limited connectivity. Our experience activating millions of farmers across Ethiopia revealed critical best practices.",
      sections: [
        {
          title: "Local Agent Selection & Training",
          content: "The foundation of effective rural marketing is selecting and training the right local agents. We learned that agricultural knowledge alone isn't enough—agents need communication skills, community respect, and genuine commitment to farmer welfare. Our selection process evaluated all these dimensions, and our training equipped agents not just with product knowledge but with engagement techniques appropriate for rural contexts.",
          image: "/Ethiopia Marketing Activity Album -20251203T114035Z-1-001/Ethiopia Marketing Activity Album/Field Visit/WhatsApp Image 2025-07-25 at 12.00.23 PM (23).jpeg"
        },
        {
          title: "Respecting Agricultural Calendars",
          content: "Farming communities operate on seasonal rhythms that urban marketers often overlook. Planting season demands different engagement than harvest season. We designed our activation calendar around these agricultural rhythms, ensuring we reached farmers when they were receptive and able to engage, not when timing was convenient for us.",
        },
        {
          title: "Demonstration Over Declaration",
          content: "Farmers trust what they see more than what they hear. We invested heavily in demonstration plots where farmers could observe new inputs in conditions similar to their own farms. These demonstrations became gathering points for organic farmer-to-farmer conversations—far more persuasive than any marketing message we could craft.",
          image: "/Ethiopia Marketing Activity Album -20251203T114035Z-1-001/Ethiopia Marketing Activity Album/Field Visit/WhatsApp Image 2025-07-25 at 12.57.38 PM (9).jpeg"
        },
        {
          title: "Building Reporting Systems for Rural Contexts",
          content: "Monitoring progress across 300 woredas required reporting systems that worked in low-connectivity environments. We developed mobile-first tools that could function offline, sync when connection was available, and provide real-time visibility into which areas were being reached and which needed additional support. This visibility allowed us to be responsive rather than reactive.",
        },
        {
          title: "Measuring Beyond Numbers",
          content: "While we tracked quantitative metrics—farmers reached, events conducted, materials distributed—we also invested in qualitative understanding. Regular field visits and agent debriefs revealed what was resonating, what concerns farmers had, and how messaging needed to adapt. These insights proved as valuable as the quantitative data in refining our approach.",
        }
      ],
      conclusion: "Rural marketing at scale succeeds when it combines structural rigor with local flexibility—when systems are strong enough to maintain quality across hundreds of locations while remaining adaptable enough to respect local realities. The farmers we reached taught us as much as we shared with them, reinforcing that truly effective rural marketing is a conversation, not a broadcast."
    }
  }
];

export default function BlogPost() {
  const params = useParams();
  const slug = params.slug as string;
  const separatorRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);

  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Wave animation on separator lines
  useEffect(() => {
    if (!separatorRef.current || !linesRef.current) return;

    const lines = linesRef.current.querySelectorAll('.animated-line');
    const separator = separatorRef.current;
    const container = linesRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      const containerRect = container.getBoundingClientRect();
      const mouseX = e.clientX - containerRect.left;

      lines.forEach((line, index) => {
        const lineElement = line as HTMLElement;
        const lineRect = lineElement.getBoundingClientRect();
        const lineX = lineRect.left + lineRect.width / 2 - containerRect.left;

        const distance = Math.abs(mouseX - lineX);
        const maxDistance = 150;
        const maxHeight = -40;

        if (distance < maxDistance) {
          const normalizedDistance = distance / maxDistance;
          const influence = Math.exp(-normalizedDistance * normalizedDistance * 8);
          const height = maxHeight * influence;

          gsap.to(lineElement, {
            y: height,
            scaleY: 1 + influence * 1,
            duration: 0.15,
            ease: 'power1.out',
            overwrite: true
          });
        } else {
          gsap.to(lineElement, {
            y: 0,
            scaleY: 1,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: true
          });
        }
      });
    };

    const handleMouseLeave = () => {
      lines.forEach((line) => {
        gsap.to(line, {
          y: 0,
          scaleY: 1,
          duration: 0.4,
          ease: 'power2.out'
        });
      });
    };

    separator.addEventListener('mousemove', handleMouseMove);
    separator.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      separator.removeEventListener('mousemove', handleMouseMove);
      separator.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Navbar variant="light" />

      {/* Top Padding */}
      <div style={{ paddingTop: 'clamp(120px, 15vh, 180px)' }} />

      <main className="relative w-full">
        {/* Article Header */}
        <article className="w-full" style={{ paddingLeft: 'clamp(24px, 4vw, 80px)', paddingRight: 'clamp(24px, 4vw, 80px)' }}>
          {/* Category & Date */}
          <div className="flex items-center justify-center gap-4 mb-6">
            {post.category.map((cat, i) => (
              <span
                key={i}
                className="inline-flex items-center justify-center border border-[#1a1a2e]/50 rounded-lg bg-transparent"
                style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontWeight: 500,
                  fontSize: 'clamp(11px, 1.1vw, 13px)',
                  padding: '6px 14px',
                  letterSpacing: '0.5px',
                  color: '#1a1a2e',
                  textTransform: 'uppercase',
                }}
              >
                {cat}
              </span>
            ))}
            <span
              style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: 'clamp(11px, 1.1vw, 13px)',
                fontWeight: 500,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                color: '#1a1a2e',
                opacity: 0.5
              }}
            >
              {post.date}
            </span>
          </div>

          {/* Title */}
          <h1
            className="mb-8 md:mb-12"
            style={{
              fontFamily: '"American Grotesk", Arial, sans-serif',
              fontWeight: 400,
              fontSize: 'clamp(36px, 6vw, 64px)',
              lineHeight: '1.15',
              letterSpacing: '-0.02em',
              color: '#1a1a2e',
              textAlign: 'center'
            }}
          >
            {post.title}
          </h1>

          {/* Featured Image */}
          <div className="relative overflow-hidden rounded-2xl mb-0" style={{ aspectRatio: 'clamp(1.3, 2.0, 2.0) / 1' }}>
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1280px"
              priority
            />
          </div>

          {/* Animated Lines Separator */}
          <div ref={separatorRef} className="w-full py-12 md:py-16 lg:py-20 cursor-pointer">
            <div ref={linesRef} className="w-full h-16 flex items-end justify-between px-4">
              {Array.from({ length: 80 }).map((_, i) => (
                <div
                  key={i}
                  className="animated-line w-[1px] h-2 bg-[#1a1a2e] origin-bottom"
                  style={{ opacity: 0.6 }}
                />
              ))}
            </div>
          </div>
        </article>

        {/* Content Section - Centered on Screen */}
        <div className="w-full flex justify-center" style={{ marginTop: 'clamp(40px, 6vw, 80px)', marginBottom: 'clamp(80px, 10vw, 160px)' }}>
          <div className="max-w-5xl" style={{ textAlign: 'left', paddingLeft: 'clamp(24px, 4vw, 80px)', paddingRight: 'clamp(24px, 4vw, 80px)' }}>
          {/* Introduction */}
          <div className="w-full">
            <p
              className="mb-12 md:mb-16"
              style={{
                fontFamily: '"American Grotesk", Arial, sans-serif',
                fontSize: 'clamp(18px, 2vw, 24px)',
                lineHeight: '1.7',
                color: '#1a1a2e',
                fontWeight: 400,
                textAlign: 'left'
              }}
            >
              {post.content.introduction}
            </p>

            {/* Content Sections */}
            {post.content.sections.map((section, index) => (
              <div key={index} className="mb-12 md:mb-16" style={{ textAlign: 'left' }}>
                <h2
                  className="mb-6"
                  style={{
                    fontFamily: '"American Grotesk Compressed", Arial, sans-serif',
                    fontWeight: 700,
                    fontSize: 'clamp(28px, 4vw, 40px)',
                    lineHeight: '1.2',
                    letterSpacing: '-0.01em',
                    color: '#1a1a2e',
                    textTransform: 'uppercase',
                    textAlign: 'left'
                  }}
                >
                  {section.title}
                </h2>
                <p
                  style={{
                    fontFamily: '"American Grotesk", Arial, sans-serif',
                    fontSize: 'clamp(16px, 1.8vw, 19px)',
                    lineHeight: '1.8',
                    color: '#1a1a2e',
                    opacity: 0.85,
                    textAlign: 'left'
                  }}
                >
                  {section.content}
                </p>
              </div>
            ))}

            {/* Conclusion */}
            <div className="border-t-2 border-[#1a1a2e]/10 pt-12 md:pt-16 mb-16 md:mb-20" style={{ textAlign: 'left' }}>
              <p
                style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: 'clamp(16px, 1.8vw, 19px)',
                  lineHeight: '1.8',
                  color: '#1a1a2e',
                  opacity: 0.85,
                  fontStyle: 'italic',
                  textAlign: 'left'
                }}
              >
                {post.content.conclusion}
              </p>
            </div>

            {/* Back to Blog */}
            <div className="mb-20 md:mb-24" style={{ textAlign: 'left' }}>
              <Link
                href="/blog"
                className="inline-flex items-center gap-3 group"
                style={{
                  fontFamily: '"American Grotesk", Arial, sans-serif',
                  fontSize: 'clamp(14px, 1.5vw, 16px)',
                  fontWeight: 600,
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  color: '#1a1a2e',
                }}
              >
                <svg
                  className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M19 12H5M5 12L12 19M5 12L12 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Back to All Articles
              </Link>
            </div>
          </div>
          </div>
        </div>
      </main>

      <StickyFooter />
    </div>
  );
}
