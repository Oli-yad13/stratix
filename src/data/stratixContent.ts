// STRATIX Profile Content - Add text content from all 61 pages here
export interface StratixContentSection {
  id: number;
  title: string;
  content?: string;
  subtitle?: string;
  year?: string;
  image?: string;
  imagePosition?: 'left' | 'right';
  bulletPoints?: string[];
  illustration?: string;
  illustrationPosition?: 'top' | 'middle' | 'bottom'; // Vertical position of illustration
  layout?: 'stacked' | 'side-by-side'; // Text layout style
  backgroundGraphic?: string; // Subtle background graphic for sections without illustrations
  smallLabel?: string; // Small label text like "FOUNDED 2020" or "CORE VALUES"
}

export const stratixContent: StratixContentSection[] = [
  {
    id: 1,
    title: "A bit about us",
    year: "2020",
    content: "At STRATIX, we unite data experts, creative minds, tech gurus, and marketing innovators to craft impactful, scalable solutions. We address problems with a multidisciplinary approach — blending art and science for results that resonate and endure.",
    backgroundGraphic: "/STRATIX_LOGO_BLACK_ON_WHITE.svg",
    smallLabel: "FOUNDED 2019"
  },
  {
    id: 2,
    title: "Our Mission",
    year: "2021",
    content: "We are dedicated to understanding and solving client problems with measurable results. Our focus remains on high-value strategy and creative work for a select number of clients — ensuring every partnership receives our undivided attention and expertise.",
    smallLabel: "CORE VALUES"
  },
  {
    id: 3,
    title: "Services",
    year: "2022",
    bulletPoints: [
      "Our comprehensive services span PPC Campaign Management, Bespoke Presentation Design, Media Coverage, Print Design, Logo Design, Website Development, and Production.",
      "We deliver end-to-end solutions that drive business growth, amplify brand recognition, and create lasting impact in competitive markets."
    ],
    smallLabel: "WHAT WE DO"
  },
  {
    id: 4,
    title: "PPC Campaign Management",
    year: "2023",
    illustration: "/illustrations/wireframe_ppc.png",
    illustrationPosition: "top",
    bulletPoints: [
      "We deliver cost-effective, data-driven PPC campaigns that reach the right audience at the right moment. Every click is an opportunity — we make each one count.",
      "Seamlessly integrated across Meta and Google Ads, our campaigns continuously optimize for measurable, ROI-focused results that scale with your business."
    ]
  },
  {
    id: 5,
    title: "Bespoke Presentation Design",
    year: "2023",
    content: "We create tailored, brand-aligned presentations that transform complex data and stories into compelling visual narratives. From initial concept to final delivery, we ensure every slide captivates your audience and drives your message home.",
    smallLabel: "VISUAL STORYTELLING"
  },
  {
    id: 6,
    title: "Media Coverage",
    year: "2024",
    illustration: "/illustrations/wireframe_media.png",
    illustrationPosition: "bottom",
    bulletPoints: [
      "We secure comprehensive media coverage through cultivated relationships with top-tier outlets. Your story deserves to be heard — we make sure it reaches the right ears.",
      "From arranging exclusive interviews to managing all media relations, we ensure broad, impactful exposure that elevates your brand presence."
    ]
  },
  {
    id: 7,
    title: "Print Design",
    year: "2024",
    content: "We craft visually powerful publications that turn complex narratives into clear, engaging stories through bold design, strategic typography, and deep understanding of your audience. Every page is a canvas for impact.",
    smallLabel: "TANGIBLE IMPACT"
  },
  {
    id: 8,
    title: "Logo Design",
    year: "2024",
    illustration: "/illustrations/wireframe_logo.png",
    illustrationPosition: "middle",
    bulletPoints: [
      "We design timeless, versatile logos built on deep brand understanding. Your identity is your promise — we shape it with meaning and precision.",
      "Combining meaningful symbolism with clean, adaptable visuals, we deliver complete usage guidelines for consistent impact across every platform and medium."
    ]
  },
  {
    id: 9,
    title: "Website Development",
    year: "2024",
    illustration: "/illustrations/wireframe_website.png",
    illustrationPosition: "top",
    content: "We create tailored, user-focused digital platforms that elevate brands and strengthen their connection with audiences. Every pixel serves a purpose — to engage, convert, and delight."
  },
  {
    id: 10,
    title: "Production",
    year: "2025",
    illustration: "/illustrations/wireframe_production.png",
    illustrationPosition: "bottom",
    bulletPoints: [
      "We produce high-quality TV commercials and authentic testimonials that combine creative excellence with strategic alignment. Visual storytelling that moves audiences to action.",
      "From fast, visually engaging event recaps to compelling customer testimonials — we capture key moments that sustain momentum and perfectly align with your brand."
    ]
  }
];
