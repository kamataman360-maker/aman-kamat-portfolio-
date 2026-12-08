export type ProjectCategory =
  | 'Branding & Identity'
  | 'Social Media Design'
  | 'Product Advertising'
  | 'Posters & Print Design'
  | 'Motion Graphics & Video Editing';

export const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Branding & Identity',
  'Social Media Design',
  'Product Advertising',
  'Posters & Print Design',
  'Motion Graphics & Video Editing',
] as const;

export type ArtworkVariant =
  | 'monolith'
  | 'advertising'
  | 'poster'
  | 'social'
  | 'motion'
  | 'packaging';

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  year: string;
  clientPlaceholder: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  aspectRatioLabel: string;
  featuredSpan?: boolean;
  /**
   * Replace with your own image path (e.g. "/images/project-01.jpg" or imported asset).
   * Leave empty ("") to display the editorial abstract artboard placeholder frame.
   */
  imageUrl: string;
  artworkVariant: ArtworkVariant;
  swapHint: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface SocialLinkItem {
  label: string;
  handlePlaceholder: string;
  href: string;
  description: string;
}

/**
 * ============================================================================
 * CENTRALIZED REPLACEABLE PORTFOLIO CONFIGURATION
 * Update your name, bio, project images, services, and contact details here.
 * ============================================================================
 */
export const SITE_PROFILE = {
  name: '[YOUR NAME]',
  title: 'Graphic Designer & Visual Creative',
  intro:
    'Creating meaningful visuals through design, creativity and visual storytelling.',
  locationPlaceholder: '[YOUR CITY / STUDIO]',
  availabilityLabel: 'Available for select projects & creative collaborations',
  copyrightYear: '2026',
  marqueeItems: [
    'Branding & Identity',
    'Social Media Design',
    'Product Advertising',
    'Posters & Print Design',
    'Motion Graphics & Video Editing',
    'Art Direction',
  ],
};

export const ABOUT_CONTENT = {
  /**
   * Replace portraitImageUrl with your own headshot path (e.g. "/images/portrait.jpg").
   * Leave empty ("") to render the editorial portrait placeholder frame.
   */
  portraitImageUrl: '',
  portraitSwapLabel: 'Profile Photo Placeholder · 3:4 Portrait',
  heading: 'Designing visual systems that balance clarity, craft, and emotion.',
  bioParagraphs: [
    '[YOUR NAME] is a multidisciplinary Graphic Designer and Visual Creative focused on shaping distinct visual identities, editorial print artifacts, campaign imagery, and motion narratives.',
    '[Replace this paragraph with your personal story — share your background, the types of brands or studios you collaborate with, and what drives your creative practice today.]',
  ],
  creativeApproach:
    'Every project starts with careful research and reduction. Rather than layering unnecessary ornamentation, the focus stays on proportion, typographic hierarchy, tactile restraint, and visual storytelling that feels unmistakable across print and screen.',
  designInterests: [
    'Editorial & Swiss Typography',
    'Brand Architecture Systems',
    'Print, Paper & Tactile Craft',
    'Campaign Art Direction',
    'Kinetic & Motion Storytelling',
  ],
  softwareSkills: [
    { name: 'Adobe Illustrator', focus: 'Identity & Vector Systems' },
    { name: 'Adobe Photoshop', focus: 'Retouching & Campaign Art' },
    { name: 'Adobe InDesign', focus: 'Editorial & Print Layouts' },
    { name: 'Figma', focus: 'Digital Systems & Presentations' },
    { name: 'After Effects', focus: 'Motion Graphics & Title Design' },
    { name: 'Premiere Pro', focus: 'Editorial Cuts & Pacing' },
  ],
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'project-01',
    index: '01',
    title: 'Visual Identity System — [Client / Brand 01]',
    category: 'Branding & Identity',
    year: '2026',
    clientPlaceholder: '[Client Name 01]',
    shortDescription:
      'Complete brand architecture, custom logotype exploration, typographic grid, and stationery system.',
    fullDescription:
      'Replace this case study summary with your project narrative: outline the client challenge, visual direction, typographic pairing, color rationale, and how the identity system scales across print and digital touchpoints.',
    deliverables: [
      'Logotype & Mark System',
      'Brand Guidelines Book',
      'Typography & Grid Rules',
      'Print Stationery Suite',
    ],
    aspectRatioLabel: '16:9 Artboard',
    featuredSpan: true,
    imageUrl: '',
    artworkVariant: 'monolith',
    swapHint: 'Replace imageUrl in portfolioData.ts · 16:9 Wide',
  },
  {
    id: 'project-02',
    index: '02',
    title: 'Product Launch Campaign — [Client / Brand 02]',
    category: 'Product Advertising',
    year: '2026',
    clientPlaceholder: '[Client Name 02]',
    shortDescription:
      'Art-directed key visuals, compositional lighting studies, and multi-format retail launch assets.',
    fullDescription:
      'Replace this summary with your product advertising brief: describe the campaign concept, hero visual framing, packaging highlights, and how the visual language translated across out-of-home and digital placements.',
    deliverables: [
      'Campaign Key Visuals',
      'Art Direction & Layout',
      'Retail Display Posters',
      'Launch Lookbook',
    ],
    aspectRatioLabel: '4:3 Artboard',
    featuredSpan: false,
    imageUrl: '',
    artworkVariant: 'advertising',
    swapHint: 'Replace imageUrl in portfolioData.ts · 4:3 Frame',
  },
  {
    id: 'project-03',
    index: '03',
    title: 'Exhibition Poster Series — [Client / Cultural 03]',
    category: 'Posters & Print Design',
    year: '2025',
    clientPlaceholder: '[Client Name 03]',
    shortDescription:
      'Limited-run typographic posters exploring modular Swiss grids, ink contrast, and tactile stock.',
    fullDescription:
      'Replace this summary with your print and poster notes: detail the grid structure, paper weight and print finish specifications, display typography decisions, and exhibition installation context.',
    deliverables: [
      'A1 Exhibition Poster Set',
      'Print Production Specs',
      'Exhibition Catalogue',
      'Event Wayfinding',
    ],
    aspectRatioLabel: '4:3 Artboard',
    featuredSpan: false,
    imageUrl: '',
    artworkVariant: 'poster',
    swapHint: 'Replace imageUrl in portfolioData.ts · 4:3 Frame',
  },
  {
    id: 'project-04',
    index: '04',
    title: 'Editorial Social System — [Client / Brand 04]',
    category: 'Social Media Design',
    year: '2025',
    clientPlaceholder: '[Client Name 04]',
    shortDescription:
      'Modular social storytelling templates, carousel architecture, and cohesive seasonal campaign visuals.',
    fullDescription:
      'Replace this summary with your social media design overview: explain how you unified feed aesthetics, designed modular editorial carousels, and maintained brand consistency across high-cadence releases.',
    deliverables: [
      'Modular Carousel Kit',
      'Campaign Visual Templates',
      'Typography Hierarchy Guide',
      'Story & Reel Covers',
    ],
    aspectRatioLabel: '4:3 Artboard',
    featuredSpan: false,
    imageUrl: '',
    artworkVariant: 'social',
    swapHint: 'Replace imageUrl in portfolioData.ts · 4:3 Frame',
  },
  {
    id: 'project-05',
    index: '05',
    title: 'Kinetic Title Sequence — [Client / Studio 05]',
    category: 'Motion Graphics & Video Editing',
    year: '2025',
    clientPlaceholder: '[Client Name 05]',
    shortDescription:
      'Rhythmic editorial pacing, kinetic typography transitions, and color-graded brand film cut.',
    fullDescription:
      'Replace this summary with your motion and video editing breakdown: cover the storyboard pacing, kinetic type rules, sound-sync rhythm, and final delivery formats across broadcast and social channels.',
    deliverables: [
      'Kinetic Title Sequence',
      'Editorial Film Cut',
      'Motion Design System',
      'Social Cutdowns',
    ],
    aspectRatioLabel: '4:3 Artboard',
    featuredSpan: false,
    imageUrl: '',
    artworkVariant: 'motion',
    swapHint: 'Replace imageUrl in portfolioData.ts · 4:3 Frame',
  },
  {
    id: 'project-06',
    index: '06',
    title: 'Packaging & Print System — [Client / Brand 06]',
    category: 'Branding & Identity',
    year: '2025',
    clientPlaceholder: '[Client Name 06]',
    shortDescription:
      'Tactile packaging dielines, embossed label typography, and cohesive brand identity suite.',
    fullDescription:
      'Replace this summary with your packaging and branding story: highlight material selection, custom label hierarchy, unboxing cadence, and how physical touchpoints reinforce the core brand narrative.',
    deliverables: [
      'Packaging Architecture',
      'Label Typography',
      'Brand Identity Suite',
      'Print Collateral',
    ],
    aspectRatioLabel: '16:9 Artboard',
    featuredSpan: true,
    imageUrl: '',
    artworkVariant: 'packaging',
    swapHint: 'Replace imageUrl in portfolioData.ts · 16:9 Wide',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01.',
    title: 'Graphic Design',
    summary:
      'Cohesive visual communication systems spanning editorial layouts, pitch decks, print collateral, and bespoke typographic compositions.',
    deliverables: ['Editorial Layouts', 'Visual Systems', 'Print Collateral'],
  },
  {
    number: '02.',
    title: 'Brand Identity',
    summary:
      'End-to-end identity creation built from strategic positioning—custom wordmarks, color systems, typography, and comprehensive brand books.',
    deliverables: ['Logo & Mark Systems', 'Brand Guidelines', 'Art Direction'],
  },
  {
    number: '03.',
    title: 'Social Media Creatives',
    summary:
      'Scroll-stopping campaign assets, modular carousel frameworks, and visual storytelling templates engineered for clarity on every screen.',
    deliverables: ['Campaign Carousels', 'Launch Toolkits', 'Content Systems'],
  },
  {
    number: '04.',
    title: 'Product Advertising',
    summary:
      'High-impact key visuals, retail launch graphics, and art-directed product compositions built to elevate commercial desirability.',
    deliverables: ['Key Visuals', 'Ad Creatives', 'Lookbook Layouts'],
  },
  {
    number: '05.',
    title: 'Poster Design',
    summary:
      'Expressive cultural, exhibition, and event posters balancing bold display typography, Swiss grid discipline, and print craft.',
    deliverables: ['Exhibition Posters', 'Print Editions', 'Event Visuals'],
  },
  {
    number: '06.',
    title: 'Video Editing & Motion Graphics',
    summary:
      'Kinetic typography, brand showreels, rhythmic editorial cuts, and dynamic title sequences that bring static identities into motion.',
    deliverables: ['Kinetic Typography', 'Brand Reels', 'Editorial Video Cuts'],
  },
];

export const CONTACT_INFO = {
  headline: "Let's create something together.",
  subheadline:
    'Have a brand, campaign, or visual story in mind? Reach out directly via email or connect on your preferred platform.',
  emailPlaceholder: 'hello@yourname-studio.com',
  emailSubject: 'Creative Project Inquiry — [YOUR NAME]',
  socials: [
    {
      label: 'Instagram',
      handlePlaceholder: '@yourname.design',
      href: 'https://instagram.com',
      description: 'Visual studies, sketches & works in progress',
    },
    {
      label: 'LinkedIn',
      handlePlaceholder: 'linkedin.com/in/yourname',
      href: 'https://linkedin.com',
      description: 'Experience, collaborations & studio profile',
    },
    {
      label: 'WhatsApp',
      handlePlaceholder: '+[00] 000 000 0000',
      href: 'https://wa.me/0000000000',
      description: 'Direct project messaging & quick inquiries',
    },
  ] as SocialLinkItem[],
};
