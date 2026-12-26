import creativeCosmetics from '../assets/creative-cosmetics.jpg';
import creativeVideo from '../assets/creative-video.jpg';
import heroAbstract from '../assets/hero-abstract.jpg';
import projectCommercial from '../assets/project-commercial.jpg';
import projectLacledor from '../assets/project-lacledor.jpg';
import projectPaidAds from '../assets/project-paid-ads.jpg';
import projectShelby from '../assets/project-shelby.jpg';

export type ProjectCategory =
  | 'Paid Advertising Campaigns'
  | 'Digital Marketing & Commercial Development'
  | 'Creative Production'
  | 'Website Development';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  industry: string;
  role: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  isTemplate: boolean;
  statusLabel: string;
  yearLabel: string;
  summary: string;
  platforms: string[];
  caseStudy: {
    clientOrProject: string;
    industry: string;
    objective: string;
    strategy: string;
    platform: string;
    creativeApproach: string;
    execution: string[];
    results: string;
    resultsNote: string;
    gallery: {
      src: string;
      caption: string;
      isPlaceholder: boolean;
    }[];
  };
}

export interface ExpertiseItem {
  number: string;
  title: string;
  shortTitle: string;
  tier: 'primary' | 'supporting' | 'secondary';
  summary: string;
  capabilities: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  status: string;
  isCurrent: boolean;
  overview: string;
  highlights: string[];
  industries?: string[];
  collaborationNote?: string;
}

export interface CreativeWorkItem {
  id: string;
  title: string;
  format: 'Video Editing' | 'Ad Creative' | 'Social Media' | 'Marketing Visual';
  mediaType: 'video' | 'image';
  aspect: 'tall' | 'wide' | 'square';
  image: string;
  imageAlt: string;
  caption: string;
  toolHint: string;
  /** Optional real video file URL (MP4) or embed URL to replace placeholder preview */
  videoUrl?: string;
  isPlaceholder: boolean;
}

/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — Edit this file to update your personal info,
 * links, availability badge, WhatsApp number, and case studies effortlessly.
 * ============================================================================
 */
export const PROFILE = {
  fullName: 'CERBAH Abdelkader',
  displayName: 'Abdelkader',
  initials: 'CA',
  roleLine: 'Digital Marketing Specialist | Media Buyer | Commercial Development',
  location: 'Algeria',
  heroHeadline: 'Turning Digital Strategies Into Measurable Growth.',
  heroSubheadline:
    "I'm Abdelkader, a Digital Marketing Specialist and Media Buyer focused on advertising performance, customer acquisition and commercial development.",
  heroImage: heroAbstract,
  heroImageAlt: 'Sculptural dark smoked glass prisms with subtle electric blue light refraction',
  availability: {
    // Set `enabled: false` to hide the availability line if you are fully booked.
    enabled: true,
    text: 'Available for select freelance & agency collaborations',
  },
  contact: {
    email: 'cerbahabdelkader@gmail.com',
    instagramUrl: 'https://www.instagram.com/cerbahabdo/',
    instagramHandle: '@cerbahabdo',
    // Paste your LinkedIn profile URL here when ready (e.g. 'https://www.linkedin.com/in/your-handle').
    linkedinUrl: '',
    // Paste your Algerian WhatsApp number using digits only with country code 213 (e.g. '213550000000').
    whatsappNumber: '',
    whatsappDisplayPlaceholder: '+213 XX XX XX XX',
    // Optional future form endpoint (e.g. Formspree URL 'https://formspree.io/f/xxxxxx').
    // Leave empty to use the honest mailto: fallback.
    formEndpoint: '',
  },
} as const;

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_CONTENT = {
  eyebrow: 'About',
  title: 'More Than Just Advertising.',
  paragraphs: [
    "I'm a digital marketing professional with hands-on experience in paid advertising, client acquisition, sales and commercial development.",
    "Through my work at Ren Digitoo and freelance projects, I've gained practical experience helping businesses improve their online presence, attract potential customers and develop their commercial activities.",
    'My approach combines marketing strategy, advertising execution, creative production and direct client communication.',
  ],
  highlights: [
    {
      label: 'Practical marketing experience',
      detail: 'Grounded in real campaigns, day-to-day optimization, and commercial execution.',
    },
    {
      label: 'Working across different industries',
      detail: 'Adaptable positioning spanning retail, beauty, dining, healthcare, education, and local services.',
    },
    {
      label: 'End-to-end campaign management',
      detail: 'From offer framing and ad setup through audience testing and performance review.',
    },
    {
      label: 'Lead generation & follow-up',
      detail: 'Connecting paid traffic with structured qualification and direct WhatsApp communication.',
    },
    {
      label: 'Client consulting & guidance',
      detail: 'Translating marketing choices into clear business priorities and practical next steps.',
    },
    {
      label: 'Commercial development',
      detail: 'Turning digital visibility and incoming conversations into real sales opportunities.',
    },
  ],
  complementary: [
    'WordPress & WooCommerce development',
    'Video editing & ad creative production',
    'Social media management',
    'AI-assisted marketing productivity',
  ],
} as const;

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    number: '01',
    title: 'Performance Marketing & Media Buying',
    shortTitle: 'Media Buying',
    tier: 'primary',
    summary:
      'Structured paid acquisition across Meta and TikTok designed to align ad spend with clear commercial objectives — sales, qualified leads, traffic, and direct conversations.',
    capabilities: [
      'Meta Ads',
      'Facebook & Instagram Advertising',
      'TikTok Ads',
      'Campaign Setup & Management',
      'Sales & Conversion Campaigns',
      'Lead Generation',
      'Website Traffic Campaigns',
      'Messages Campaigns',
      'Advertising Budget Management',
      'Campaign Performance Analysis',
    ],
  },
  {
    number: '02',
    title: 'Commercial Development & Sales',
    shortTitle: 'Commercial Development',
    tier: 'primary',
    summary:
      'Marketing only delivers when conversations convert. I bridge paid acquisition with direct prospecting, lead qualification, WhatsApp follow-up, and client-facing sales communication.',
    capabilities: [
      'Lead Generation & Collection',
      'Prospect Qualification',
      'WhatsApp Follow-Up',
      'Customer Communication',
      'Sales Conversion',
      'Door-to-Door Sales',
      'Client Consultation',
      'Business Development',
    ],
  },
  {
    number: '03',
    title: 'Creative Production & Social Media',
    shortTitle: 'Creative & Social',
    tier: 'supporting',
    summary:
      'Building scroll-stopping promotional content and maintaining consistent brand pages so paid campaigns and organic channels reinforce one another.',
    capabilities: [
      'Advertising Creatives',
      'Promotional Video Production',
      'Video Editing (CapCut)',
      'Graphic Design (Canva)',
      'Social Media Page Management',
      'Content Creation',
    ],
  },
  {
    number: '04',
    title: 'Web Development',
    shortTitle: 'Web (Complementary)',
    tier: 'secondary',
    summary:
      'Complementary WordPress and WooCommerce storefronts that give businesses a credible destination to receive ad traffic and capture orders or inquiries.',
    capabilities: [
      'WordPress',
      'WooCommerce',
      'E-commerce Websites',
      'Website Customization',
      'Elementor',
      'Website Design & Management',
    ],
  },
];

export const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Website Development',
  'Paid Advertising Campaigns',
  'Digital Marketing & Commercial Development',
  'Creative Production',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'boutique-shelby',
    title: 'Boutique Shelby',
    subtitle: 'Men, Women & Kids Fashion E-Commerce Storefront',
    category: 'Website Development',
    industry: 'E-commerce / Clothing & Retail',
    role: 'WordPress & WooCommerce Development',
    image: projectShelby,
    imageAlt: 'Editorial fashion and sneaker plinth showcase representing Boutique Shelby e-commerce',
    liveUrl: 'https://boutique-shelby.com/',
    isTemplate: false,
    statusLabel: 'Live Website',
    yearLabel: 'Client Project',
    summary:
      'Online fashion and footwear store built on WordPress and WooCommerce for an Algerian apparel retailer offering men, women, kids, and accessory collections with DZD pricing, variable options, and direct social integration.',
    platforms: ['WordPress', 'WooCommerce', 'Instagram & TikTok Links'],
    caseStudy: {
      clientOrProject: 'Boutique Shelby',
      industry: 'E-commerce / Clothing & Retail',
      objective:
        'Provide a structured, mobile-friendly online catalog allowing shoppers in Algeria to browse apparel and footwear collections, review promotions, choose product variants, and shop directly online.',
      strategy:
        'Organized the storefront around intuitive category navigation (Men, Women, Kids, Accessories), highlighted promotional offers alongside new arrivals, and kept product selection streamlined with clear DZD pricing.',
      platform: 'WordPress & WooCommerce',
      creativeApproach:
        'Clean retail merchandising flow featuring quick live search, discount visibility, variable option selection, and direct links to the brand’s Instagram and TikTok presence.',
      execution: [
        'Structured multi-category catalog covering men, women, kids, and accessories.',
        'Configured variable product options and promotional pricing display in DZD.',
        'Integrated live product search and social media storefront links.',
        'Optimized responsive browsing for mobile-first e-commerce shoppers.',
      ],
      results: '[Add verified storefront metrics, order volume, or campaign outcomes when ready.]',
      resultsNote:
        'Real client website — visit live URL above. Performance statistics are intentionally omitted until verified numbers are supplied.',
      gallery: [
        {
          src: projectShelby,
          caption: 'Art-directed visual stand-in — replace with real desktop/mobile storefront screenshots.',
          isPlaceholder: true,
        },
      ],
    },
  },
  {
    id: 'la-cle-dor-immobilier',
    title: "La Clé d'Or Immobilier",
    subtitle: 'Real Estate Agency Digital Presence & Inquiry Flow',
    category: 'Website Development',
    industry: 'Real Estate / Local Business',
    role: 'WordPress Web Development',
    image: projectLacledor,
    imageAlt: 'Modern Mediterranean villa at twilight representing La Clé d’Or Immobilier',
    liveUrl: 'https://lacledorimmobilier.com/',
    isTemplate: false,
    statusLabel: 'Live Website',
    yearLabel: 'Client Project',
    summary:
      'Corporate website for an Oran-based real estate agency showcasing residential and commercial property services — villas, apartments, land, and commercial spaces — anchored by trust signals and fast WhatsApp/phone contact flows.',
    platforms: ['WordPress', 'Estatik Listings', 'WhatsApp & Phone Inquiry'],
    caseStudy: {
      clientOrProject: "La Clé d'Or Immobilier",
      industry: 'Real Estate — Oran, Algeria',
      objective:
        'Strengthen the agency’s digital credibility and make it effortless for buyers, sellers, and renters to explore service areas and initiate a conversation with an advisor.',
      strategy:
        'Paired clear positioning around the agency’s local expertise with visible social proof (Facebook and Google client reviews) and prominent low-friction contact actions across the page.',
      platform: 'WordPress & Estatik',
      creativeApproach:
        'Structured service breakdown covering Villas, Apartments, Land, and Commercial Spaces, guiding prospective clients directly to WhatsApp, phone, or office visit details.',
      execution: [
        'Built clear agency overview, service domains, and trust-building client reviews section.',
        'Integrated direct WhatsApp and phone call-to-action flows for fast lead response.',
        'Connected Estatik property listing functionality with account save capability.',
        'Designed mobile-friendly layouts suited for local property seekers.',
      ],
      results: '[Add verified inquiry volume, website engagement, or campaign metrics when ready.]',
      resultsNote:
        'Real client website — visit live URL above. Performance statistics are intentionally omitted until verified numbers are supplied.',
      gallery: [
        {
          src: projectLacledor,
          caption: 'Architectural stand-in — replace with real live screenshots from lacledorimmobilier.com.',
          isPlaceholder: true,
        },
      ],
    },
  },
  {
    id: 'template-paid-ads',
    title: 'Paid Social Acquisition Campaign',
    subtitle: 'Reusable Case Study Template — Meta Ads / TikTok Ads',
    category: 'Paid Advertising Campaigns',
    industry: '[Industry — e.g. Retail / Beauty / E-commerce]',
    role: 'Media Buying & Campaign Management',
    image: projectPaidAds,
    imageAlt: 'Frosted dark optical lenses focusing an electric blue light beam representing targeting precision',
    isTemplate: true,
    statusLabel: 'Case Study Template',
    yearLabel: 'Replaceable Entry',
    summary:
      'Structured template ready to document a real Meta Ads or TikTok Ads campaign — covering campaign objective, audience structure, creative direction, execution steps, and verified outcomes.',
    platforms: ['Meta Ads', 'TikTok Ads', 'Messages / Conversion Objective'],
    caseStudy: {
      clientOrProject: '[Client / Brand Name — Editable Placeholder]',
      industry: '[Industry — e.g. E-commerce, Clothing, Cosmetics, Healthcare]',
      objective:
        '[Define primary objective — e.g. direct sales, qualified lead generation, website traffic, or WhatsApp/DM inquiries.]',
      strategy:
        '[Outline funnel structure, offer framing, audience segmentation, and budget pacing approach without publishing confidential client data.]',
      platform: '[Meta Ads (Facebook / Instagram) and/or TikTok Ads Manager]',
      creativeApproach:
        '[Describe ad angles, hook concepts, short-form video variations, and static creatives tested during the flight.]',
      execution: [
        '[Campaign setup, tracking/pixel or messaging destination configuration.]',
        '[Creative batch rollout and placement adjustments across Feed, Stories, and Reels/TikTok.]',
        '[Routine monitoring of delivery, message quality, and budget allocation.]',
      ],
      results: '[Insert verified results only — e.g. confirmed sales, qualified leads, or qualitative client feedback.]',
      resultsNote:
        'Template entry: No real client names, spend figures, ROAS, or conversion numbers have been fabricated. Edit src/data/portfolio.ts to publish a live case study.',
      gallery: [
        {
          src: projectPaidAds,
          caption: 'Placeholder art direction — swap with sanitized ad previews or campaign creative screenshots.',
          isPlaceholder: true,
        },
      ],
    },
  },
  {
    id: 'template-commercial-dev',
    title: 'Lead Generation & Commercial Pipeline',
    subtitle: 'Reusable Case Study Template — Acquisition & Follow-Up',
    category: 'Digital Marketing & Commercial Development',
    industry: '[Industry — e.g. Local Services / Education / Retail]',
    role: 'Marketing Strategy & Commercial Development',
    image: projectCommercial,
    imageAlt: 'Four matte obsidian geometric monoliths rising in sequence representing structured commercial growth',
    isTemplate: true,
    statusLabel: 'Case Study Template',
    yearLabel: 'Replaceable Entry',
    summary:
      'Reusable blueprint for presenting end-to-end commercial work — from collecting and qualifying prospects through WhatsApp follow-up, client consultation, and sales conversion support.',
    platforms: ['Lead Capture', 'WhatsApp Follow-Up', 'Direct Consultation'],
    caseStudy: {
      clientOrProject: '[Client / Project Name — Editable Placeholder]',
      industry: '[Industry — e.g. Training Center, Clinic, Restaurant, B2B Service]',
      objective:
        '[State the commercial challenge — e.g. improving lead qualification speed, structuring prospect follow-up, or supporting new customer acquisition.]',
      strategy:
        '[Explain how paid visibility, offer clarity, and direct human follow-up were aligned to move prospects from initial interest toward conversion.]',
      platform: '[Advertising channels paired with WhatsApp / phone / direct commercial outreach.]',
      creativeApproach:
        '[Summarize messaging pillars, FAQ handling, consultation scripts, and follow-up timing.]',
      execution: [
        '[Structured incoming lead collection and basic qualification criteria.]',
        '[Organized timely WhatsApp follow-up and prospect communication workflow.]',
        '[Advised business owner on digital positioning and offer presentation.]',
      ],
      results: '[Insert verified commercial outcomes when approved for public sharing.]',
      resultsNote:
        'Template entry: Designed for easy customization in src/data/portfolio.ts with zero invented business metrics.',
      gallery: [
        {
          src: projectCommercial,
          caption: 'Placeholder editorial image — replace with approved project visuals when ready.',
          isPlaceholder: true,
        },
      ],
    },
  },
  {
    id: 'template-creative-prod',
    title: 'Promotional Ad Creative Direction',
    subtitle: 'Reusable Case Study Template — Video & Visual Content',
    category: 'Creative Production',
    industry: '[Industry — e.g. Beauty / Fashion / Hospitality]',
    role: 'Creative Direction & Video Editing',
    image: creativeVideo,
    imageAlt: 'Cinema camera lens and matte box lit softly in dark film studio representing promotional production',
    isTemplate: true,
    statusLabel: 'Case Study Template',
    yearLabel: 'Replaceable Entry',
    summary:
      'Structured slot to showcase promotional video shoots, CapCut short-form edits, Canva campaign assets, and social media content created to support active paid campaigns.',
    platforms: ['CapCut Editing', 'Canva Design', 'Reels / TikTok / Feed'],
    caseStudy: {
      clientOrProject: '[Brand / Campaign Name — Editable Placeholder]',
      industry: '[Industry — e.g. Beauty & Cosmetics, Clothing, Restaurant]',
      objective:
        '[Specify creative goal — e.g. thumb-stopping product launch reel, promotional carousel, or consistent social feed refresh.]',
      strategy:
        '[Define hook structure, pacing for mobile viewing, visual hierarchy, and call-to-action alignment with the paid campaign.]',
      platform: '[Instagram Reels, Facebook Feed/Stories, TikTok.]',
      creativeApproach:
        '[Detail visual tone, editing rhythm in CapCut, supporting graphics in Canva, and variation strategy.]',
      execution: [
        '[Planned shot framing and key promotional message hooks.]',
        '[Edited vertical short-form creatives tailored for social advertising placements.]',
        '[Delivered matching static visual adaptations for consistent page presence.]',
      ],
      results: '[Insert verified campaign feedback or creative learnings once ready to publish.]',
      resultsNote:
        'Template entry: Replace the placeholder visual and text inside src/data/portfolio.ts with your real creative assets.',
      gallery: [
        {
          src: creativeVideo,
          caption: 'Sample studio visual — replace with real reel frames or approved promotional designs.',
          isPlaceholder: true,
        },
      ],
    },
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'ren-digitoo',
    company: 'REN DIGITOO',
    role: 'Digital Marketing & Commercial Development',
    status: 'Currently Working',
    isCurrent: true,
    overview:
      'Working within a collaborative agency team across both performance marketing execution and direct commercial development for businesses in diverse sectors.',
    highlights: [
      'Managed Meta and TikTok advertising campaigns for clients across multiple industries.',
      'Generated, qualified and followed up with leads while supporting client acquisition and sales conversion.',
      'Advised businesses on digital presence, social media management and promotional content production.',
    ],
    industries: [
      'E-commerce',
      'Clothing & Retail',
      'Beauty & Cosmetics',
      'Restaurants',
      'Healthcare',
      'Education & Training',
      'Local Businesses',
    ],
    collaborationNote: 'Team-based environment spanning marketing operations and commercial activities.',
  },
  {
    id: 'freelance',
    company: 'FREELANCE',
    role: 'Digital Marketing & Web Development',
    status: 'Independent Practice',
    isCurrent: false,
    overview:
      'Partnering directly with businesses on targeted digital marketing campaigns, promotional content, and conversion-focused WordPress storefronts.',
    highlights: [
      'Delivered digital marketing services and advertising campaigns for businesses.',
      'Created promotional content and marketing creatives.',
      'Developed WordPress and WooCommerce websites for clients.',
    ],
  },
];

export const CREATIVE_WORK_ITEMS: CreativeWorkItem[] = [
  {
    id: 'cw-video-reel',
    title: 'Short-Form Promotional Reel Slot',
    format: 'Video Editing',
    mediaType: 'video',
    aspect: 'tall',
    image: creativeVideo,
    imageAlt: 'Studio cinema lens — replaceable placeholder for promotional video reel',
    caption: 'Sample studio frame representing vertical CapCut ad edits and product launch reels. Swap with your own MP4 or reel preview.',
    toolHint: 'CapCut · Vertical 9:16',
    isPlaceholder: true,
  },
  {
    id: 'cw-beauty-ad',
    title: 'Beauty & Cosmetics Ad Creative Slot',
    format: 'Ad Creative',
    mediaType: 'image',
    aspect: 'tall',
    image: creativeCosmetics,
    imageAlt: 'Dark frosted glass serum bottle — replaceable placeholder for cosmetics ad creative',
    caption: 'Sample editorial concept representing static Meta & Instagram product advertising visuals. Replaceable with real client creative.',
    toolHint: 'Canva · Paid Social',
    isPlaceholder: true,
  },
  {
    id: 'cw-retail-lookbook',
    title: 'Fashion & Apparel Campaign Frame',
    format: 'Marketing Visual',
    mediaType: 'image',
    aspect: 'wide',
    image: projectShelby,
    imageAlt: 'Dark plinth streetwear showcase — replaceable placeholder for retail campaign visual',
    caption: 'Art-directed retail visual stand-in highlighting seasonal drop storytelling and e-commerce product framing.',
    toolHint: 'E-commerce · Visual Direction',
    isPlaceholder: true,
  },
  {
    id: 'cw-paid-concept',
    title: 'Performance Funnel Concept Visual',
    format: 'Social Media',
    mediaType: 'image',
    aspect: 'wide',
    image: projectPaidAds,
    imageAlt: 'Optical lenses focusing electric blue light — replaceable placeholder for social campaign visual',
    caption: 'Abstract campaign art direction stand-in for social carousels, paid ad covers, and launch graphics.',
    toolHint: 'Meta & TikTok · Creative System',
    isPlaceholder: true,
  },
  {
    id: 'cw-realestate-promo',
    title: 'Architectural Promo Visual Slot',
    format: 'Video Editing',
    mediaType: 'video',
    aspect: 'wide',
    image: projectLacledor,
    imageAlt: 'Luxury twilight villa — replaceable placeholder for real estate promo video',
    caption: 'Replaceable slot for real estate walkthrough edits, listing reels, and local awareness video ads.',
    toolHint: 'CapCut · Property Showcase',
    isPlaceholder: true,
  },
];
