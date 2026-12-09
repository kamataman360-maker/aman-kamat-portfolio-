export type ProjectCategory =
  | 'Brand Identity'
  | 'Social Media Design'
  | 'Advertising Creatives'
  | 'Product Design'
  | 'Packaging Design'
  | 'Posters & Editorial Design'
  | 'Motion Graphics'
  | 'Video Editing';

export const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Brand Identity',
  'Social Media Design',
  'Advertising Creatives',
  'Product Design',
  'Packaging Design',
  'Posters & Editorial Design',
  'Motion Graphics',
  'Video Editing',
] as const;

export type PlaceholderPatternId =
  | 'p01-brand-grid'
  | 'p02-brand-monogram'
  | 'p03-social-carousel'
  | 'p04-social-story'
  | 'p05-ad-keyvisual'
  | 'p06-ad-campaign'
  | 'p07-product-ui'
  | 'p08-product-spec'
  | 'p09-pack-dieline'
  | 'p10-pack-label'
  | 'p11-poster-swiss'
  | 'p12-editorial-spread'
  | 'p13-motion-keyframes'
  | 'p14-motion-type'
  | 'p15-video-timeline'
  | 'p16-video-color';

export interface ProjectMediaItem {
  id: string;
  /**
   * Place exported PNG / JPG / WebP path here (e.g. "/images/project-01/hero.png").
   * Leave empty ("") to show a unique temporary geometric placeholder frame.
   */
  src: string;
  alt: string;
  caption: string;
  layout?: 'full' | 'split';
  aspectHint: 'landscape' | 'portrait' | 'square' | 'wide';
  patternId: PlaceholderPatternId;
}

export interface ProjectVideoPreview {
  /**
   * Supports direct video files ("mp4" / "webm") or embed URLs ("embed", e.g. YouTube/Vimeo embed URL).
   * Leave url empty ("") to show an editable video reel placeholder frame.
   */
  type: 'mp4' | 'embed';
  url: string;
  posterUrl?: string;
  durationLabel: string;
  caption: string;
}

export interface PortfolioProject {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  year: string;
  shortDescription: string;
  overview: string;
  creativeObjective: string;
  designApproach: string;
  toolsUsed: string[];
  featuredWide?: boolean;
  /**
   * Main artwork exported PNG/JPG/WebP path. Leave empty ("") for temporary placeholder.
   */
  mainImage: ProjectMediaItem;
  /**
   * Multiple supporting images per project (PNG, JPG, WebP supported with full uncropped proportions).
   */
  supportingImages: ProjectMediaItem[];
  /**
   * Optional embedded video preview (especially for Motion Graphics & Video Editing projects).
   */
  videoPreview?: ProjectVideoPreview;
}

export interface ServiceCategory {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  graphicVariant: 'graphic' | 'brand' | 'motion' | 'video';
}

export interface SoftwareTool {
  code: string;
  name: string;
  category: string;
  usageNote: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
  projectType: string;
  avatarUrl: string;
}

export interface SocialChannel {
  label: string;
  handle: string;
  href: string;
  note: string;
  isConfigured: boolean;
}

/**
 * ============================================================================
 * AMAN KAMAT — CENTRALIZED PORTFOLIO CONFIGURATION
 * Replace placeholders below with your actual copy, PNG/JPG/WebP exports,
 * video links, testimonials, and contact handles.
 * ============================================================================
 */
export const BRAND_PROFILE = {
  name: 'Aman Kamat',
  monogram: 'AK',
  role: 'Graphic Designer & Video Editor',
  identityDisciplines: [
    'Visual Designer',
    'Brand Identity',
    'Digital Design',
    'Motion Graphics',
    'Video Editing',
  ],
  copyrightYear: '2026',
  hero: {
    heading: 'Designing Visual Experiences That Make an Impact.',
    intro:
      "I'm Aman Kamat, a Graphic Designer & Video Editor passionate about creating meaningful visual identities, engaging digital designs and cinematic visual experiences.",
    availabilityStatus: 'Available for freelance projects & creative collaborations',
    primaryCta: 'Explore My Work',
    secondaryCta: "Let's Connect",
  },
  about: {
    heading: 'A Little About Me',
    /**
     * Replace portraitSrc with your exported PNG/JPG/WebP portrait path (e.g. "/images/aman-portrait.png").
     * Leave empty ("") to display the clean editorial profile placeholder.
     */
    portraitSrc: '',
    portraitAlt: 'Aman Kamat — Profile visual placeholder',
    introParagraph:
      'I am Aman Kamat, a multidisciplinary Graphic Designer and Video Editor drawn to the intersection of graphic design, branding, visual storytelling, and rhythmic motion.',
    bioPlaceholder:
      '[Editable Bio Placeholder — Add your personal creative journey, background, and the types of brands, creators, or studios you enjoy collaborating with.]',
    creativeApproach:
      '[Editable Creative Approach — Every piece begins with visual clarity and purposeful restraint. From grid structure and typography to pacing and sound-driven cuts, each visual element is crafted to serve the story without unnecessary clutter.]',
    designPhilosophy:
      '[Editable Design Philosophy — Great design balances contrast, proportion, and emotion. Whether static print artwork or a kinetic timeline edit, strong composition makes an idea memorable at a single glance.]',
    softwareSummary: [
      'Adobe Illustrator',
      'Adobe Photoshop',
      'Adobe Premiere Pro',
      'Adobe After Effects',
      'Other Creative Tools',
    ],
  },
};

export const SELECTED_WORKS: PortfolioProject[] = [
  {
    id: 'project-01',
    number: '01',
    title: 'Project 01 — Brand Identity Placeholder',
    category: 'Brand Identity',
    year: '2026',
    shortDescription:
      '[Editable short description — Brand mark exploration, typography system, and core identity visuals.]',
    overview:
      '[Editable Overview — Replace with background details for this brand identity project, the visual personality required, and final deliverables.]',
    creativeObjective:
      '[Editable Objective — Outline the core communication goal, brand positioning, and visual distinction target.]',
    designApproach:
      '[Editable Approach — Describe logotype geometry, grid construction, neutral/contrast palette decisions, and PNG mockup exports.]',
    toolsUsed: ['Adobe Illustrator', 'Adobe Photoshop'],
    featuredWide: true,
    mainImage: {
      id: 'p01-main',
      src: '',
      alt: 'Project 01 Brand Identity main artwork placeholder',
      caption: 'Main Artwork Slot · Supports transparent PNG / JPG / WebP',
      aspectHint: 'wide',
      patternId: 'p01-brand-grid',
    },
    supportingImages: [
      {
        id: 'p01-sup-1',
        src: '',
        alt: 'Project 01 supporting identity sheet',
        caption: 'Supporting Visual 01 · Logotype & Grid Breakdown',
        layout: 'split',
        aspectHint: 'landscape',
        patternId: 'p02-brand-monogram',
      },
      {
        id: 'p01-sup-2',
        src: '',
        alt: 'Project 01 collateral presentation',
        caption: 'Supporting Visual 02 · Stationery & Brand Applications',
        layout: 'split',
        aspectHint: 'landscape',
        patternId: 'p12-editorial-spread',
      },
    ],
  },
  {
    id: 'project-02',
    number: '02',
    title: 'Project 02 — Monogram & Visual Identity',
    category: 'Brand Identity',
    year: '2026',
    shortDescription:
      '[Editable short description — Minimalist emblem system, color direction, and cohesive visual guidelines.]',
    overview:
      '[Editable Overview — Replace with project story, context, and how the visual identity translates across digital and print surfaces.]',
    creativeObjective:
      '[Editable Objective — Establish an unmistakable visual mark and disciplined editorial typography.]',
    designApproach:
      '[Editable Approach — Modular vector drafting in Illustrator paired with high-resolution surface mockups in Photoshop.]',
    toolsUsed: ['Adobe Illustrator', 'Adobe Photoshop'],
    mainImage: {
      id: 'p02-main',
      src: '',
      alt: 'Project 02 Monogram Identity placeholder',
      caption: 'Main Artwork Slot · Replace with exported PNG',
      aspectHint: 'landscape',
      patternId: 'p02-brand-monogram',
    },
    supportingImages: [
      {
        id: 'p02-sup-1',
        src: '',
        alt: 'Project 02 supporting brand guidelines',
        caption: 'Supporting Visual 01 · Type Hierarchy & Mark Usage',
        layout: 'full',
        aspectHint: 'wide',
        patternId: 'p01-brand-grid',
      },
    ],
  },
  {
    id: 'project-03',
    number: '03',
    title: 'Project 03 — Editorial Social Carousel',
    category: 'Social Media Design',
    year: '2026',
    shortDescription:
      '[Editable short description — Multi-slide storytelling layout designed for high visual retention.]',
    overview:
      '[Editable Overview — Replace with details on the social campaign structure, visual pacing across slides, and typography hierarchy.]',
    creativeObjective:
      '[Editable Objective — Create cohesive, scroll-stopping social media frames with clean visual balance.]',
    designApproach:
      '[Editable Approach — Designed modular 4:5 and 1:1 grid templates ensuring consistent framing across exported PNG frames.]',
    toolsUsed: ['Adobe Photoshop', 'Adobe Illustrator'],
    mainImage: {
      id: 'p03-main',
      src: '',
      alt: 'Project 03 Social Media Carousel placeholder',
      caption: 'Main Artwork Slot · Replace with exported PNG',
      aspectHint: 'square',
      patternId: 'p03-social-carousel',
    },
    supportingImages: [
      {
        id: 'p03-sup-1',
        src: '',
        alt: 'Project 03 supporting social frames',
        caption: 'Supporting Visual 01 · Carousel Sequence Preview',
        layout: 'full',
        aspectHint: 'landscape',
        patternId: 'p04-social-story',
      },
    ],
  },
  {
    id: 'project-04',
    number: '04',
    title: 'Project 04 — Campaign Story Series',
    category: 'Social Media Design',
    year: '2025',
    shortDescription:
      '[Editable short description — Vertical visual story frames and promotional feed graphics.]',
    overview:
      '[Editable Overview — Summarize the social series concept, launch cadence, and visual consistency.]',
    creativeObjective:
      '[Editable Objective — Unify story formats and square feed layouts under a bold visual system.]',
    designApproach:
      '[Editable Approach — Layered photo treatment, crisp display type, and clean margins across mobile viewports.]',
    toolsUsed: ['Adobe Photoshop', 'Adobe Illustrator'],
    mainImage: {
      id: 'p04-main',
      src: '',
      alt: 'Project 04 Campaign Story Series placeholder',
      caption: 'Main Artwork Slot · Replace with exported PNG',
      aspectHint: 'landscape',
      patternId: 'p04-social-story',
    },
    supportingImages: [
      {
        id: 'p04-sup-1',
        src: '',
        alt: 'Project 04 supporting grid',
        caption: 'Supporting Visual 01 · Feed Layout Composition',
        layout: 'full',
        aspectHint: 'landscape',
        patternId: 'p03-social-carousel',
      },
    ],
  },
  {
    id: 'project-05',
    number: '05',
    title: 'Project 05 — Commercial Key Visual',
    category: 'Advertising Creatives',
    year: '2026',
    shortDescription:
      '[Editable short description — High-contrast advertising artwork and promotional layout composition.]',
    overview:
      '[Editable Overview — Detail the advertising creative concept, focal hierarchy, and campaign placements.]',
    creativeObjective:
      '[Editable Objective — Communicate the product value proposition instantly through bold visual framing.]',
    designApproach:
      '[Editable Approach — Studio lighting retouching, composite layering, and sharp headline alignment in Photoshop.]',
    toolsUsed: ['Adobe Photoshop', 'Adobe Illustrator'],
    mainImage: {
      id: 'p05-main',
      src: '',
      alt: 'Project 05 Commercial Key Visual placeholder',
      caption: 'Main Artwork Slot · Replace with exported PNG',
      aspectHint: 'wide',
      patternId: 'p05-ad-keyvisual',
    },
    supportingImages: [
      {
        id: 'p05-sup-1',
        src: '',
        alt: 'Project 05 supporting ad variations',
        caption: 'Supporting Visual 01 · Campaign Format Adaptations',
        layout: 'split',
        aspectHint: 'landscape',
        patternId: 'p06-ad-campaign',
      },
      {
        id: 'p05-sup-2',
        src: '',
        alt: 'Project 05 typography layout',
        caption: 'Supporting Visual 02 · Headline & CTA Lockup',
        layout: 'split',
        aspectHint: 'landscape',
        patternId: 'p11-poster-swiss',
      },
    ],
  },
  {
    id: 'project-06',
    number: '06',
    title: 'Project 06 — Launch Ad Creative Suite',
    category: 'Advertising Creatives',
    year: '2025',
    shortDescription:
      '[Editable short description — Multi-format digital display banners and outdoor ad concepts.]',
    overview:
      '[Editable Overview — Outline the launch campaign art direction and cross-channel visual adaptations.]',
    creativeObjective:
      '[Editable Objective — Deliver cohesive advertising visuals across wide, square, and vertical placements.]',
    designApproach:
      '[Editable Approach — Precision framing and contrast hierarchy engineered for both print and digital ads.]',
    toolsUsed: ['Adobe Photoshop', 'Adobe Illustrator'],
    featuredWide: true,
    mainImage: {
      id: 'p06-main',
      src: '',
      alt: 'Project 06 Launch Ad Creative Suite placeholder',
      caption: 'Main Artwork Slot · Replace with exported PNG',
      aspectHint: 'landscape',
      patternId: 'p06-ad-campaign',
    },
    supportingImages: [
      {
        id: 'p06-sup-1',
        src: '',
        alt: 'Project 06 supporting campaign banner',
        caption: 'Supporting Visual 01 · Display Banner Grid',
        layout: 'full',
        aspectHint: 'wide',
        patternId: 'p05-ad-keyvisual',
      },
    ],
  },
  {
    id: 'project-07',
    number: '07',
    title: 'Project 07 — Digital Product Interface',
    category: 'Product Design',
    year: '2026',
    shortDescription:
      '[Editable short description — Visual product presentation, clean interface layout, and showcase frames.]',
    overview:
      '[Editable Overview — Describe the product design exploration, user interface visual system, and presentation framing.]',
    creativeObjective:
      '[Editable Objective — Craft an intuitive, visually refined product experience with clear information hierarchy.]',
    designApproach:
      '[Editable Approach — Component-driven spacing, minimal monochrome accents, and high-resolution screen mockups.]',
    toolsUsed: ['Other Creative Tools', 'Adobe Illustrator'],
    mainImage: {
      id: 'p07-main',
      src: '',
      alt: 'Project 07 Digital Product Interface placeholder',
      caption: 'Main Artwork Slot · Replace with exported PNG',
      aspectHint: 'landscape',
      patternId: 'p07-product-ui',
    },
    supportingImages: [
      {
        id: 'p07-sup-1',
        src: '',
        alt: 'Project 07 product component sheet',
        caption: 'Supporting Visual 01 · Component & Grid System',
        layout: 'full',
        aspectHint: 'landscape',
        patternId: 'p08-product-spec',
      },
    ],
  },
  {
    id: 'project-08',
    number: '08',
    title: 'Project 08 — Product Visual System',
    category: 'Product Design',
    year: '2025',
    shortDescription:
      '[Editable short description — Product presentation screens, feature callouts, and visual specs.]',
    overview:
      '[Editable Overview — Summarize the product concept, design architecture, and visual asset system.]',
    creativeObjective:
      '[Editable Objective — Showcase product features through clean editorial layouts and visual clarity.]',
    designApproach:
      '[Editable Approach — Crisp layout geometry paired with balanced contrast and legible typographic scales.]',
    toolsUsed: ['Other Creative Tools', 'Adobe Photoshop'],
    mainImage: {
      id: 'p08-main',
      src: '',
      alt: 'Project 08 Product Visual System placeholder',
      caption: 'Main Artwork Slot · Replace with exported PNG',
      aspectHint: 'landscape',
      patternId: 'p08-product-spec',
    },
    supportingImages: [
      {
        id: 'p08-sup-1',
        src: '',
        alt: 'Project 08 supporting screen layout',
        caption: 'Supporting Visual 01 · Interface Overview',
        layout: 'full',
        aspectHint: 'wide',
        patternId: 'p07-product-ui',
      },
    ],
  },
  {
    id: 'project-09',
    number: '09',
    title: 'Project 09 — Packaging Dieline & Box',
    category: 'Packaging Design',
    year: '2026',
    shortDescription:
      '[Editable short description — Tactile packaging architecture, structural label placement, and print finishes.]',
    overview:
      '[Editable Overview — Describe the product packaging concept, shelf presence, and material aesthetic.]',
    creativeObjective:
      '[Editable Objective — Create memorable unboxing and tactile retail packaging with clean typographic order.]',
    designApproach:
      '[Editable Approach — Accurate vector dielines in Illustrator combined with realistic PNG packaging renders.]',
    toolsUsed: ['Adobe Illustrator', 'Adobe Photoshop'],
    mainImage: {
      id: 'p09-main',
      src: '',
      alt: 'Project 09 Packaging Dieline placeholder',
      caption: 'Main Artwork Slot · Replace with exported PNG',
      aspectHint: 'wide',
      patternId: 'p09-pack-dieline',
    },
    supportingImages: [
      {
        id: 'p09-sup-1',
        src: '',
        alt: 'Project 09 label detail',
        caption: 'Supporting Visual 01 · Front Label Typography',
        layout: 'split',
        aspectHint: 'landscape',
        patternId: 'p10-pack-label',
      },
      {
        id: 'p09-sup-2',
        src: '',
        alt: 'Project 09 secondary packaging view',
        caption: 'Supporting Visual 02 · Structural Sleeve Study',
        layout: 'split',
        aspectHint: 'landscape',
        patternId: 'p01-brand-grid',
      },
    ],
  },
  {
    id: 'project-10',
    number: '10',
    title: 'Project 10 — Artisan Label System',
    category: 'Packaging Design',
    year: '2025',
    shortDescription:
      '[Editable short description — Minimalist bottle/pouch label typography and SKU variation grid.]',
    overview:
      '[Editable Overview — Detail the SKU architecture, label hierarchy, and print contrast.]',
    creativeObjective:
      '[Editable Objective — Maintain effortless readability across compact packaging surfaces.]',
    designApproach:
      '[Editable Approach — Swiss typographic alignment with distinct variant coding and uncropped label PNGs.]',
    toolsUsed: ['Adobe Illustrator', 'Adobe Photoshop'],
    mainImage: {
      id: 'p10-main',
      src: '',
      alt: 'Project 10 Artisan Label System placeholder',
      caption: 'Main Artwork Slot · Replace with exported PNG',
      aspectHint: 'landscape',
      patternId: 'p10-pack-label',
    },
    supportingImages: [
      {
        id: 'p10-sup-1',
        src: '',
        alt: 'Project 10 dieline overview',
        caption: 'Supporting Visual 01 · Packaging Lineup',
        layout: 'full',
        aspectHint: 'wide',
        patternId: 'p09-pack-dieline',
      },
    ],
  },
  {
    id: 'project-11',
    number: '11',
    title: 'Project 11 — Typographic Poster Series',
    category: 'Posters & Editorial Design',
    year: '2026',
    shortDescription:
      '[Editable short description — Expressive poster exploration driven by bold scale, rhythm, and contrast.]',
    overview:
      '[Editable Overview — Share the inspiration behind this poster exploration, typographic tension, and grid rules.]',
    creativeObjective:
      '[Editable Objective — Push display typography and negative space into a striking vertical poster composition.]',
    designApproach:
      '[Editable Approach — Vertical aspect-ratio framing preserved in full without cropping edges or margins.]',
    toolsUsed: ['Adobe Illustrator', 'Adobe Photoshop'],
    featuredWide: true,
    mainImage: {
      id: 'p11-main',
      src: '',
      alt: 'Project 11 Typographic Poster Series placeholder',
      caption: 'Main Artwork Slot · Vertical Poster PNG Supported',
      aspectHint: 'portrait',
      patternId: 'p11-poster-swiss',
    },
    supportingImages: [
      {
        id: 'p11-sup-1',
        src: '',
        alt: 'Project 11 poster series grid',
        caption: 'Supporting Visual 01 · Companion Poster Variations',
        layout: 'full',
        aspectHint: 'landscape',
        patternId: 'p12-editorial-spread',
      },
    ],
  },
  {
    id: 'project-12',
    number: '12',
    title: 'Project 12 — Editorial Monograph Spread',
    category: 'Posters & Editorial Design',
    year: '2025',
    shortDescription:
      '[Editable short description — Magazine spread design, column balance, and print editorial pacing.]',
    overview:
      '[Editable Overview — Outline the publication concept, multi-column grid structure, and visual storytelling.]',
    creativeObjective:
      '[Editable Objective — Achieve effortless editorial flow between photography frames and long-form typography.]',
    designApproach:
      '[Editable Approach — Baseline grid discipline with generous margins and subtle typographic hierarchy.]',
    toolsUsed: ['Adobe Illustrator', 'Adobe Photoshop', 'Other Creative Tools'],
    mainImage: {
      id: 'p12-main',
      src: '',
      alt: 'Project 12 Editorial Monograph Spread placeholder',
      caption: 'Main Artwork Slot · Replace with exported PNG',
      aspectHint: 'landscape',
      patternId: 'p12-editorial-spread',
    },
    supportingImages: [
      {
        id: 'p12-sup-1',
        src: '',
        alt: 'Project 12 vertical poster insert',
        caption: 'Supporting Visual 01 · Editorial Poster Insert',
        layout: 'full',
        aspectHint: 'portrait',
        patternId: 'p11-poster-swiss',
      },
    ],
  },
  {
    id: 'project-13',
    number: '13',
    title: 'Project 13 — Kinetic Brand Motion',
    category: 'Motion Graphics',
    year: '2026',
    shortDescription:
      '[Editable short description — Logo reveal, kinetic typography system, and smooth easing transitions.]',
    overview:
      '[Editable Overview — Describe the motion language, timing curves, and visual rhythm created for this motion piece.]',
    creativeObjective:
      '[Editable Objective — Translate static identity elements into fluid, expressive screen motion.]',
    designApproach:
      '[Editable Approach — Vector assets rigged from Illustrator into After Effects with custom velocity curves.]',
    toolsUsed: ['Adobe After Effects', 'Adobe Illustrator'],
    mainImage: {
      id: 'p13-main',
      src: '',
      alt: 'Project 13 Kinetic Brand Motion placeholder',
      caption: 'Main Artwork / Styleframe Slot · PNG / Video Supported',
      aspectHint: 'wide',
      patternId: 'p13-motion-keyframes',
    },
    supportingImages: [
      {
        id: 'p13-sup-1',
        src: '',
        alt: 'Project 13 motion styleframes',
        caption: 'Supporting Visual 01 · Keyframe Styleframe Sequence',
        layout: 'full',
        aspectHint: 'landscape',
        patternId: 'p14-motion-type',
      },
    ],
    videoPreview: {
      type: 'mp4',
      url: '',
      durationLabel: '00:45 · 60 FPS',
      caption: 'Video Preview Slot · Add MP4 URL or YouTube/Vimeo embed URL in portfolioData.ts',
    },
  },
  {
    id: 'project-14',
    number: '14',
    title: 'Project 14 — Animated Title Typography',
    category: 'Motion Graphics',
    year: '2025',
    shortDescription:
      '[Editable short description — Rhythmic title sequence exploring kinetic type and spatial depth.]',
    overview:
      '[Editable Overview — Explain the title sequence concept, typographic choreography, and frame transitions.]',
    creativeObjective:
      '[Editable Objective — Keep kinetic typography crisp, legible, and emotionally paced.]',
    designApproach:
      '[Editable Approach — Layered matte transitions and audio-synced keyframe timing in After Effects.]',
    toolsUsed: ['Adobe After Effects', 'Adobe Premiere Pro'],
    mainImage: {
      id: 'p14-main',
      src: '',
      alt: 'Project 14 Animated Title Typography placeholder',
      caption: 'Main Styleframe Slot · Replace with exported PNG',
      aspectHint: 'landscape',
      patternId: 'p14-motion-type',
    },
    supportingImages: [
      {
        id: 'p14-sup-1',
        src: '',
        alt: 'Project 14 motion keyframe breakdown',
        caption: 'Supporting Visual 01 · Timeline & Motion Curves',
        layout: 'full',
        aspectHint: 'wide',
        patternId: 'p13-motion-keyframes',
      },
    ],
    videoPreview: {
      type: 'mp4',
      url: '',
      durationLabel: '00:30 · 24 FPS',
      caption: 'Video Preview Slot · Add MP4 or embed URL to enable playback',
    },
  },
  {
    id: 'project-15',
    number: '15',
    title: 'Project 15 — Cinematic Brand Edit',
    category: 'Video Editing',
    year: '2026',
    shortDescription:
      '[Editable short description — Narrative commercial cut, sound design pacing, and color grading.]',
    overview:
      '[Editable Overview — Detail the narrative arc, editorial assembly, pacing shifts, and final master output.]',
    creativeObjective:
      '[Editable Objective — Build emotional momentum through disciplined rhythmic cuts and sound integration.]',
    designApproach:
      '[Editable Approach — Multi-track editorial assembly in Premiere Pro paired with custom title overlays from After Effects.]',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    mainImage: {
      id: 'p15-main',
      src: '',
      alt: 'Project 15 Cinematic Brand Edit placeholder',
      caption: 'Main Video Still Slot · Replace with exported PNG/JPG',
      aspectHint: 'landscape',
      patternId: 'p15-video-timeline',
    },
    supportingImages: [
      {
        id: 'p15-sup-1',
        src: '',
        alt: 'Project 15 color grade still',
        caption: 'Supporting Visual 01 · Color Grading & Frame Composition',
        layout: 'full',
        aspectHint: 'wide',
        patternId: 'p16-video-color',
      },
    ],
    videoPreview: {
      type: 'mp4',
      url: '',
      durationLabel: '01:20 · 24 FPS',
      caption: 'Video Preview Slot · Add MP4 or embed URL in portfolioData.ts',
    },
  },
  {
    id: 'project-16',
    number: '16',
    title: 'Project 16 — Visual Showreel & Cutdown',
    category: 'Video Editing',
    year: '2025',
    shortDescription:
      '[Editable short description — Fast-paced visual reel, seamless match cuts, and atmospheric color grade.]',
    overview:
      '[Editable Overview — Summarize the reel structure, shot selection, and rhythm synchronization.]',
    creativeObjective:
      '[Editable Objective — Showcase dynamic editorial storytelling across short-form and widescreen formats.]',
    designApproach:
      '[Editable Approach — Precision match cuts, clean audio transitions, and restrained color toning.]',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Photoshop'],
    featuredWide: true,
    mainImage: {
      id: 'p16-main',
      src: '',
      alt: 'Project 16 Visual Showreel placeholder',
      caption: 'Main Video Still Slot · Replace with exported PNG/JPG',
      aspectHint: 'landscape',
      patternId: 'p16-video-color',
    },
    supportingImages: [
      {
        id: 'p16-sup-1',
        src: '',
        alt: 'Project 16 timeline cut breakdown',
        caption: 'Supporting Visual 01 · Sequence Structure & Pacing',
        layout: 'full',
        aspectHint: 'wide',
        patternId: 'p15-video-timeline',
      },
    ],
    videoPreview: {
      type: 'mp4',
      url: '',
      durationLabel: '01:05 · 24 FPS',
      caption: 'Video Preview Slot · Add MP4 or embed URL in portfolioData.ts',
    },
  },
];

export const SERVICES_LIST: ServiceCategory[] = [
  {
    number: '01',
    title: 'Graphic Design',
    description:
      '[Editable Description — Visual communication across posters, social creatives, editorial layouts, advertising visuals, and digital artwork built with crisp typographic hierarchy.]',
    deliverables: ['Posters & Print', 'Social Media Creatives', 'Editorial Layouts'],
    graphicVariant: 'graphic',
  },
  {
    number: '02',
    title: 'Brand Identity & Visual Design',
    description:
      '[Editable Description — Cohesive brand marks, typography pairings, color systems, packaging direction, and visual guidelines designed for lasting recognition.]',
    deliverables: ['Brand Marks', 'Visual Systems', 'Packaging & Guidelines'],
    graphicVariant: 'brand',
  },
  {
    number: '03',
    title: 'Motion Graphics',
    description:
      '[Editable Description — Kinetic typography, animated brand elements, title sequences, and smooth visual transitions that elevate static design into motion.]',
    deliverables: ['Kinetic Typography', 'Logo Animation', 'Title Sequences'],
    graphicVariant: 'motion',
  },
  {
    number: '04',
    title: 'Video Editing',
    description:
      '[Editable Description — Story-driven editorial assembly, rhythmic pacing, audio-synced transitions, and atmospheric color grading for brands and creators.]',
    deliverables: ['Commercial Edits', 'Showreels & Cutdowns', 'Color & Pacing'],
    graphicVariant: 'video',
  },
];

export const SOFTWARE_TOOLKIT: SoftwareTool[] = [
  {
    code: 'Ai',
    name: 'Adobe Illustrator',
    category: 'Vector & Brand Systems',
    usageNote: 'Logo construction, geometric marks, packaging dielines, and scalable vector graphics.',
  },
  {
    code: 'Ps',
    name: 'Adobe Photoshop',
    category: 'Visual Compositing & Print',
    usageNote: 'Key visuals, high-resolution retouching, campaign art, and mockup presentations.',
  },
  {
    code: 'Pr',
    name: 'Adobe Premiere Pro',
    category: 'Editorial & Video Cuts',
    usageNote: 'Narrative video editing, rhythmic pacing, sound assembly, and color grading.',
  },
  {
    code: 'Ae',
    name: 'Adobe After Effects',
    category: 'Motion & Visual Effects',
    usageNote: 'Kinetic typography, animated identity systems, and custom visual transitions.',
  },
  {
    code: '+',
    name: 'Other Creative Tools',
    category: 'Design & Workflow Utilities',
    usageNote: '[Editable — Figma, layout utilities, typography tools, and multi-format PNG/WebP export pipelines.]',
  },
];

/**
 * Set `enabled: false` to hide the Testimonials section until you have genuine client quotes.
 */
export const TESTIMONIALS_CONFIG = {
  enabled: true,
  heading: "What It's Like to Work With Me",
  placeholderNotice:
    'Editable testimonial placeholders — replace with genuine client feedback or toggle enabled: false in portfolioData.ts to hide.',
  items: [
    {
      id: 't-01',
      quote:
        '[Editable Testimonial Placeholder 01 — Replace this quote with genuine feedback from a client or collaborator describing your creative direction, communication, and visual execution.]',
      clientName: '[Client Name Placeholder]',
      clientRole: '[Role / Studio Placeholder]',
      projectType: 'Brand Identity & Visual Design',
      avatarUrl: '',
    },
    {
      id: 't-02',
      quote:
        '[Editable Testimonial Placeholder 02 — Share real client remarks on your video editing pacing, motion graphics clarity, or attention to visual detail.]',
      clientName: '[Client Name Placeholder]',
      clientRole: '[Role / Company Placeholder]',
      projectType: 'Motion Graphics & Video Editing',
      avatarUrl: '',
    },
    {
      id: 't-03',
      quote:
        '[Editable Testimonial Placeholder 03 — Add verified client feedback highlighting how your graphic design or campaign creatives helped their project.]',
      clientName: '[Client Name Placeholder]',
      clientRole: '[Role / Brand Placeholder]',
      projectType: 'Graphic Design & Campaign Visuals',
      avatarUrl: '',
    },
  ] as TestimonialItem[],
};

export const CONTACT_CONFIG = {
  heading: 'Have a Creative Project in Mind?',
  supportingText: "Let's create something meaningful together.",
  /**
   * Replace emailAddress with your real email (e.g. "hello@amankamat.com") when ready.
   */
  emailAddress: '',
  emailPlaceholderDisplay: '[your-email@placeholder.com]',
  emailSubject: 'Creative Project Inquiry — Aman Kamat',
  socials: [
    {
      label: 'Instagram',
      handle: '[Instagram Handle Placeholder]',
      href: '#contact',
      note: 'Design explorations, posters & visual snippets',
      isConfigured: false,
    },
    {
      label: 'LinkedIn',
      handle: '[LinkedIn Profile Placeholder]',
      href: '#contact',
      note: 'Professional profile & collaborations',
      isConfigured: false,
    },
    {
      label: 'Behance',
      handle: '[Behance Portfolio Placeholder]',
      href: '#contact',
      note: 'Extended case studies & visual presentations',
      isConfigured: false,
    },
  ] as SocialChannel[],
};
