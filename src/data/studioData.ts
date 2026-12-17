import heroDeveloperImg from '../assets/images/hero_developer_mockup_1797518148546.jpg';
import liveAureliaImg from '../assets/images/live_aurelia_estate_1797518149027.jpg';
import liveShopeasyImg from '../assets/images/live_shopeasy_1797518149106.jpg';
import liveUrbanPlateImg from '../assets/images/live_urban_plate_1797518149419.jpg';
import demoBusinessImg from '../assets/images/demo_business_concept_1797518149649.jpg';
import demoBusinessDetailImg from '../assets/images/demo_business_detail_1797524926787.jpg';
import demoRestaurantImg from '../assets/images/demo_restaurant_concept_1797524926358.jpg';
import demoRestaurantDetailImg from '../assets/images/demo_restaurant_detail_1797524927628.jpg';
import demoPortfolioImg from '../assets/images/demo_portfolio_concept_1797518150137.jpg';
import demoPortfolioDetailImg from '../assets/images/demo_portfolio_detail_1797524927641.jpg';
import demoEcommerceImg from '../assets/images/demo_ecommerce_concept_1797524927412.jpg';
import demoEcommerceDetailImg from '../assets/images/demo_ecommerce_detail_1797524926888.jpg';

export type CaseStudySlug =
  | 'aurelia-estate'
  | 'shopeasy'
  | 'the-urban-plate';

export type RoutePath =
  | '/'
  | '/services'
  | '/consultation'
  | `/case-study/${CaseStudySlug}`;

export interface ServiceItem {
  id: string;
  title: string;
  serviceValue: string;
  description: string;
  icon:
    | 'briefcase'
    | 'mouse-pointer-click'
    | 'badge-check'
    | 'shopping-bag'
    | 'wand-sparkles'
    | 'wrench';
  accent: 'primary' | 'neutral';
}

export interface DemoConceptDetails {
  primaryCaption: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  secondaryCaption: string;
  overview: string;
  highlights: string[];
  targetAudience: string;
  layoutFocus: string;
  timeline: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  group: 'live' | 'demo';
  badge: 'Live Website' | 'Demo Project';
  isLive: boolean;
  image: string;
  imageAlt: string;
  summary: string;
  modalDescription: string;
  url?: string;
  caseStudyRoute?: `/case-study/${CaseStudySlug}`;
  suggestedService: string;
  demoDetails?: DemoConceptDetails;
}

export interface CaseStudyDeliverable {
  icon: 'layout-grid' | 'smartphone' | 'gauge' | 'shopping-cart' | 'filter' | 'utensils' | 'map-pin';
  accent: 'primary' | 'secondary' | 'success';
  title: string;
  description: string;
}

export interface CaseStudyDetail {
  slug: CaseStudySlug;
  route: `/case-study/${CaseStudySlug}`;
  headerTitle: string;
  categoryLabel: string;
  headline: string;
  subheadline: string;
  projectType: string;
  industry: string;
  techStack: string;
  deploymentLabel: string;
  liveUrl: string;
  image: string;
  imageAlt: string;
  objective: string;
  approach: string;
  deliverables: CaseStudyDeliverable[];
  suggestedService: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: 'compass' | 'pen-tool' | 'terminal' | 'check-square' | 'rocket';
  accent: 'primary' | 'secondary' | 'success';
}

export interface PackageTier {
  id: string;
  kicker: string;
  name: string;
  subtitle: string;
  price: string;
  priceLabel: string;
  recommended?: boolean;
  accent: 'primary' | 'secondary';
  features: string[];
  ctaLabel: string;
  serviceValue: string;
  budgetValue: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_MOCKUP_IMAGE = heroDeveloperImg;

export const CORE_SKILLS: string[] = [
  'React',
  'Vite',
  'Tailwind CSS',
  'JavaScript (ES6+)',
  'Business Analytics',
  'Responsive UI',
  'Semantic HTML5',
  'Accessibility',
];

export const APPROACH_CARDS = [
  {
    id: 'approach',
    title: 'Development Approach',
    description:
      'Clean, semantic code paired with mobile-first layouts so every visitor gets a fast, intuitive experience on any device.',
    icon: 'layers' as const,
    accent: 'primary' as const,
  },
  {
    id: 'analytics',
    title: 'Data-Informed Business Analytics',
    description:
      'Practical tracking of visitor traffic, user journeys, and key conversion actions so you can make informed business decisions.',
    icon: 'bar-chart-3' as const,
    accent: 'primary' as const,
  },
  {
    id: 'quality',
    title: 'Commitment to Quality',
    description:
      'Thoughtful attention to detail, transparent communication at every step, and thorough cross-browser testing before launch.',
    icon: 'shield-check' as const,
    accent: 'success' as const,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-website',
    title: 'Business Website Development',
    serviceValue: 'Business Website',
    description: 'Professional websites for small and medium-sized businesses.',
    icon: 'briefcase',
    accent: 'primary',
  },
  {
    id: 'landing-page',
    title: 'Landing Page Development',
    serviceValue: 'Landing Page',
    description:
      'Conversion-focused landing pages for products, services and campaigns.',
    icon: 'mouse-pointer-click',
    accent: 'primary',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website Development',
    serviceValue: 'Portfolio Website',
    description:
      'Personal portfolios for professionals, creators and freelancers.',
    icon: 'badge-check',
    accent: 'neutral',
  },
  {
    id: 'ecommerce-store',
    title: 'E-commerce Website Development',
    serviceValue: 'E-commerce Store',
    description:
      'Online stores with product displays and shopping functionality.',
    icon: 'shopping-bag',
    accent: 'primary',
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    serviceValue: 'Website Redesign',
    description:
      'Modernize outdated websites with improved layouts and user experiences.',
    icon: 'wand-sparkles',
    accent: 'neutral',
  },
  {
    id: 'website-maintenance',
    title: 'Website Maintenance',
    serviceValue: 'Website Maintenance',
    description: 'Website updates, bug fixes and ongoing improvements.',
    icon: 'wrench',
    accent: 'primary',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aurelia',
    title: 'Aurelia Estate',
    category: 'Real Estate',
    group: 'live',
    badge: 'Live Website',
    isLive: true,
    image: liveAureliaImg,
    imageAlt: 'Aurelia Estate website mockup',
    summary:
      'Modern real estate showcase website featuring property listings, clean architectural layout, and responsive browsing.',
    modalDescription:
      'A live real estate website deployed on Vercel, designed to showcase residential properties with clean photography, structured property details, and responsive navigation across desktop and mobile.',
    url: 'https://aureliaestate-one.vercel.app',
    caseStudyRoute: '/case-study/aurelia-estate',
    suggestedService: 'Business Website',
  },
  {
    id: 'shopeasy',
    title: 'ShopEasy',
    category: 'E-commerce',
    group: 'live',
    badge: 'Live Website',
    isLive: true,
    image: liveShopeasyImg,
    imageAlt: 'ShopEasy e-commerce website mockup',
    summary:
      'Online shopping storefront built with intuitive product discovery, category filtering, and streamlined cart UX.',
    modalDescription:
      'A live e-commerce web application deployed on Vercel featuring product browsing, category structure, and a clean shopping cart workflow.',
    url: 'https://shopeasy-rho-five.vercel.app',
    caseStudyRoute: '/case-study/shopeasy',
    suggestedService: 'E-commerce Store',
  },
  {
    id: 'urbanplate',
    title: 'The Urban Plate',
    category: 'Restaurant',
    group: 'live',
    badge: 'Live Website',
    isLive: true,
    image: liveUrbanPlateImg,
    imageAlt: 'The Urban Plate restaurant website mockup',
    summary:
      'Contemporary restaurant website highlighting seasonal menus, dining atmosphere, and effortless mobile navigation.',
    modalDescription:
      'A live restaurant website deployed on Vercel presenting menus, atmosphere, and dining information in an inviting, mobile-friendly layout.',
    url: 'https://theurbanplate-one.vercel.app/',
    caseStudyRoute: '/case-study/the-urban-plate',
    suggestedService: 'Business Website',
  },
  {
    id: 'demo-business',
    title: 'Business Website Concept',
    category: 'Business Website',
    group: 'demo',
    badge: 'Demo Project',
    isLive: false,
    image: demoBusinessImg,
    imageAlt: 'Business Website Concept desktop homepage mockup',
    summary:
      'A demonstration layout for a B2B consulting firm featuring clear service tiers, trust signals, and lead capture.',
    modalDescription:
      'Demonstration concept built to illustrate how a service-based business can structure its value proposition, service offerings, and lead capture form.',
    suggestedService: 'Business Website',
    demoDetails: {
      primaryCaption: 'Homepage hero, value proposition, and tiered service overview',
      secondaryImage: demoBusinessDetailImg,
      secondaryImageAlt:
        'Service comparison matrix and consultation lead capture form on tablet and laptop',
      secondaryCaption:
        'Interactive service tier comparison, client trust metrics, and consultation intake form',
      overview:
        'Designed for B2B consultancies, agencies, and local service providers that need to communicate authority quickly. The layout pairs an above-the-fold positioning statement with transparent service tiers and an inline proposal request flow so prospective clients never hunt for next steps.',
      highlights: [
        'Side-by-side Essential, Growth, and Enterprise service tier comparison',
        'Verified client retention & outcome metrics placed above the fold',
        'Inline consultation lead-capture form with instant field validation',
        'Mobile-first navigation collapsing cleanly into single-column cards',
      ],
      targetAudience: 'B2B Agencies & Advisory Firms',
      layoutFocus: 'Lead Generation & Clarity',
      timeline: '2–3 Weeks',
    },
  },
  {
    id: 'demo-restaurant',
    title: 'Restaurant Website Concept',
    category: 'Hospitality',
    group: 'demo',
    badge: 'Demo Project',
    isLive: false,
    image: demoRestaurantImg,
    imageAlt: 'Restaurant Website Concept desktop storefront mockup',
    summary:
      'A sample hospitality site concept with scannable menu categories, location details, and table inquiry flow.',
    modalDescription:
      'Demonstration concept highlighting a digital dining menu, opening hours, and reservation inquiry layout for local restaurants and cafes.',
    suggestedService: 'Landing Page',
    demoDetails: {
      primaryCaption: 'Bistro landing header, digital menu categories, and table booking panel',
      secondaryImage: demoRestaurantDetailImg,
      secondaryImageAlt:
        'Mobile menu filter view and tablet reservation request interface',
      secondaryCaption:
        'Mobile-first dietary filter chips, opening hours status, and reservation time selector',
      overview:
        'Crafted for independent bistros, cafes, and neighborhood restaurants where most guests visit from a phone. Rather than burying PDF menus, this concept renders fast, searchable dish categories with dietary labels and an integrated table reservation request flow.',
      highlights: [
        'Scannable digital menu with dietary filters (Vegetarian, Gluten-Free, Vegan)',
        'Chef specials spotlight with clear pricing and dish descriptions',
        'Interactive table booking widget with date, time slot, and party size',
        'At-a-glance opening hours and interactive map location block',
      ],
      targetAudience: 'Restaurants, Cafes & Bistros',
      layoutFocus: 'Mobile Menu & Table Booking',
      timeline: '1–2 Weeks',
    },
  },
  {
    id: 'demo-portfolio',
    title: 'Personal Portfolio Concept',
    category: 'Personal Brand',
    group: 'demo',
    badge: 'Demo Project',
    isLive: false,
    image: demoPortfolioImg,
    imageAlt: 'Personal Portfolio Concept desktop showcase mockup',
    summary:
      'A demonstration personal site for independent creatives and consultants with a focused case-study layout.',
    modalDescription:
      'Demonstration concept designed for consultants, creators, and freelancers looking to present selected work and direct contact options cleanly.',
    suggestedService: 'Portfolio Website',
    demoDetails: {
      primaryCaption: 'Editorial hero typography and curated 6-card case study archive',
      secondaryImage: demoPortfolioDetailImg,
      secondaryImageAlt:
        'Case study breakdown view and slide-out direct project inquiry drawer',
      secondaryCaption:
        'In-depth case study narrative layout paired with a direct inquiry drawer',
      overview:
        'Built for solo consultants, product designers, and independent specialists who win clients through depth of thinking rather than flashy gimmicks. It leads with bold editorial typography, organizes work into scannable case-study grids, and keeps direct contact one click away.',
      highlights: [
        'Editorial typographic hierarchy putting selected work front and center',
        'Structured case study pages covering challenge, approach, and deliverables',
        'Slide-over direct inquiry drawer without leaving the project page',
        'Lightweight, fast-loading static architecture with clean SEO metadata',
      ],
      targetAudience: 'Consultants, Designers & Creators',
      layoutFocus: 'Editorial Storytelling',
      timeline: '1–2 Weeks',
    },
  },
  {
    id: 'demo-ecommerce',
    title: 'E-commerce Website Concept',
    category: 'E-commerce',
    group: 'demo',
    badge: 'Demo Project',
    isLive: false,
    image: demoEcommerceImg,
    imageAlt: 'E-commerce Website Concept desktop catalog mockup',
    summary:
      'A demonstration storefront concept showcasing clean product cards, quick-view drawers, and mobile checkout.',
    modalDescription:
      'Demonstration storefront concept showcasing scannable product grids, clear pricing hierarchy, and mobile-first checkout usability.',
    suggestedService: 'E-commerce Store',
    demoDetails: {
      primaryCaption: 'Storefront catalog with color swatch filters and live slide-out bag',
      secondaryImage: demoEcommerceDetailImg,
      secondaryImageAlt:
        'Quick-view product variant modal and mobile single-page checkout summary',
      secondaryCaption:
        'Quick-view variant selector on desktop and streamlined mobile checkout summary',
      overview:
        'Engineered for boutique retail brands and direct-to-consumer storefronts looking to maximize product discovery and minimize cart abandonment. Shoppers can filter collections by color or category, inspect variants in a quick-view modal, and complete checkout cleanly on mobile.',
      highlights: [
        'Sidebar collection & color swatch filters with instant grid updates',
        'Quick-view modal for size selection and multi-angle product thumbnails',
        'Slide-out shopping bag with quantity steppers and live subtotal math',
        'Distraction-free mobile checkout summary built for thumb-friendly taps',
      ],
      targetAudience: 'DTC Brands & Boutique Retailers',
      layoutFocus: 'Product Discovery & Checkout',
      timeline: '3–4 Weeks',
    },
  },
];

export const CASE_STUDIES: Record<CaseStudySlug, CaseStudyDetail> = {
  'aurelia-estate': {
    slug: 'aurelia-estate',
    route: '/case-study/aurelia-estate',
    headerTitle: 'Case Study — Aurelia Estate',
    categoryLabel: 'Real Estate & Property Showcase',
    headline: 'Aurelia Estate: Modern Property Discovery Experience',
    subheadline:
      'A responsive real estate web application built to showcase residential properties with crisp visual hierarchy, intuitive browsing, and fast page transitions.',
    projectType: 'Live Developer Website',
    industry: 'Real Estate',
    techStack: 'React, Vite, Tailwind CSS',
    deploymentLabel: 'Vercel (Live)',
    liveUrl: 'https://aureliaestate-one.vercel.app',
    image: liveAureliaImg,
    imageAlt: 'Aurelia Estate homepage and property grid interface',
    objective:
      'Real estate websites often suffer from cluttered listing grids, slow-loading photography, and confusing mobile navigation. The goal for Aurelia Estate was to present high-value properties in a calm, editorial layout where key details—location, pricing, and property highlights—are scannable at a glance.',
    approach:
      'Built with modular React components and Tailwind CSS utility tokens, the interface pairs generous whitespace with structured property cards and responsive breakpoints. Semantic HTML landmarks and optimized asset loading keep navigation snappy across mobile and desktop viewports.',
    deliverables: [
      {
        icon: 'layout-grid',
        accent: 'primary',
        title: 'Structured Property Grid',
        description:
          'Clean card hierarchy highlighting property imagery, location, and essential specs without visual noise.',
      },
      {
        icon: 'smartphone',
        accent: 'secondary',
        title: 'Mobile-First Responsiveness',
        description:
          'Adaptive layouts that collapse gracefully from multi-column desktop grids to single-column mobile views.',
      },
      {
        icon: 'gauge',
        accent: 'success',
        title: 'Fast Vite Production Build',
        description:
          'Lightweight component bundle deployed on Vercel with clean URLs and semantic metadata.',
      },
    ],
    suggestedService: 'Business Website',
  },
  shopeasy: {
    slug: 'shopeasy',
    route: '/case-study/shopeasy',
    headerTitle: 'Case Study — ShopEasy',
    categoryLabel: 'E-commerce Storefront & Cart UX',
    headline: 'ShopEasy: Streamlined Online Shopping & Cart Experience',
    subheadline:
      'A modern e-commerce storefront designed around effortless product discovery, clear category filtering, and a friction-free shopping cart workflow.',
    projectType: 'Live Developer Website',
    industry: 'E-commerce Retail',
    techStack: 'React, Vite, Tailwind CSS',
    deploymentLabel: 'Vercel (Live)',
    liveUrl: 'https://shopeasy-rho-five.vercel.app',
    image: liveShopeasyImg,
    imageAlt: 'ShopEasy e-commerce storefront and cart drawer interface',
    objective:
      'Online shoppers frequently abandon stores when product filtering feels sluggish or cart controls are buried across multiple page reloads. ShopEasy was built to make browsing categories, comparing pricing, and managing cart quantities instantaneous on both desktop and mobile.',
    approach:
      'Implemented a reactive product catalog paired with instant category and price-range filtering, alongside a persistent slide-out cart drawer that updates item counts and subtotals in real time without interrupting browsing.',
    deliverables: [
      {
        icon: 'filter',
        accent: 'primary',
        title: 'Instant Category & Search Filtering',
        description:
          'Responsive product discovery allowing shoppers to narrow collections by category and price effortlessly.',
      },
      {
        icon: 'shopping-cart',
        accent: 'secondary',
        title: 'Slide-Out Cart Drawer',
        description:
          'Live item quantity steppers, clear subtotal calculations, and one-tap checkout initiation.',
      },
      {
        icon: 'smartphone',
        accent: 'success',
        title: 'Thumb-Friendly Mobile Storefront',
        description:
          'Touch-optimized product cards and clean typographic pricing scales tested across mobile viewports.',
      },
    ],
    suggestedService: 'E-commerce Store',
  },
  'the-urban-plate': {
    slug: 'the-urban-plate',
    route: '/case-study/the-urban-plate',
    headerTitle: 'Case Study — The Urban Plate',
    categoryLabel: 'Restaurant & Hospitality Experience',
    headline: 'The Urban Plate: Editorial Dining & Menu Showcase',
    subheadline:
      'A contemporary restaurant website crafted to highlight seasonal dishes, dining ambiance, and seamless table reservation access across all devices.',
    projectType: 'Live Developer Website',
    industry: 'Hospitality & Dining',
    techStack: 'React, Vite, Tailwind CSS',
    deploymentLabel: 'Vercel (Live)',
    liveUrl: 'https://theurbanplate-one.vercel.app/',
    image: liveUrbanPlateImg,
    imageAlt: 'The Urban Plate restaurant website menu and reservation view',
    objective:
      'Diners looking up a restaurant on the go want immediate access to the menu, opening hours, and reservation options—not bloated PDF downloads or slow image carousels. The Urban Plate needed an inviting digital presence that captures its culinary craft while remaining instant to navigate.',
    approach:
      'Designed an editorial layout pairing high-contrast culinary photography with structured menu sections (Starters, Mains, Desserts) and clear reservation scheduling controls. Clean semantic markup ensures diners find hours, dishes, and booking actions within seconds.',
    deliverables: [
      {
        icon: 'utensils',
        accent: 'primary',
        title: 'Structured Seasonal Menu',
        description:
          'Web-native menu categories with legible descriptions and aligned pricing instead of hard-to-read PDFs.',
      },
      {
        icon: 'map-pin',
        accent: 'secondary',
        title: 'Reservation & Visit Flow',
        description:
          'Clear date, party size, and dining hours presentation tailored for quick mobile decision-making.',
      },
      {
        icon: 'gauge',
        accent: 'success',
        title: 'High-Contrast Visual Polish',
        description:
          'Warm editorial typography paired with fast-loading hero imagery and accessible contrast ratios.',
      },
    ],
    suggestedService: 'Business Website',
  },
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'Step 1',
    title: 'Discovery',
    description: "Understand the client's business, goals and requirements.",
    icon: 'compass',
    accent: 'primary',
  },
  {
    step: 'Step 2',
    title: 'Planning and Design',
    description: 'Create the website structure, visual design and layout.',
    icon: 'pen-tool',
    accent: 'secondary',
  },
  {
    step: 'Step 3',
    title: 'Development',
    description: 'Build the website using modern technologies.',
    icon: 'terminal',
    accent: 'primary',
  },
  {
    step: 'Step 4',
    title: 'Testing and Revisions',
    description: 'Test responsiveness, functionality and performance.',
    icon: 'check-square',
    accent: 'secondary',
  },
  {
    step: 'Step 5',
    title: 'Launch',
    description: 'Deploy the finished website and hand it over to the client.',
    icon: 'rocket',
    accent: 'success',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Modern and professional designs',
    description:
      'Clean, contemporary layouts tailored to your brand rather than generic templates.',
    icon: 'palette' as const,
    accent: 'primary' as const,
    spanFull: false,
  },
  {
    title: 'Mobile-friendly websites',
    description:
      'Responsive layouts tested across phones, tablets, and desktop screens.',
    icon: 'smartphone' as const,
    accent: 'primary' as const,
    spanFull: false,
  },
  {
    title: 'User-friendly navigation',
    description:
      'Clear information hierarchy so visitors find what they need without friction.',
    icon: 'signpost' as const,
    accent: 'secondary' as const,
    spanFull: false,
  },
  {
    title: 'SEO-friendly structure',
    description:
      'Semantic HTML headings, clean metadata, and fast-loading assets.',
    icon: 'search' as const,
    accent: 'primary' as const,
    spanFull: false,
  },
  {
    title: 'Clear communication',
    description:
      'Regular progress updates and plain-spoken answers throughout the build.',
    icon: 'message-square' as const,
    accent: 'secondary' as const,
    spanFull: false,
  },
  {
    title: 'Attention to detail',
    description:
      'Consistent spacing, accessible contrast, and polished interactive states.',
    icon: 'crosshair' as const,
    accent: 'primary' as const,
    spanFull: false,
  },
  {
    title: 'Reliable project delivery',
    description:
      'Agreed milestones, clean handover, and dependable support after launch.',
    icon: 'clock' as const,
    accent: 'success' as const,
    spanFull: true,
  },
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 'placeholder-1',
    quote:
      '"Client testimonial placeholder — space reserved for verified feedback on communication, design clarity, and project delivery."',
    author: 'Client Name Placeholder',
    role: 'Role & Company',
  },
  {
    id: 'placeholder-2',
    quote:
      '"Client testimonial placeholder — space reserved for verified feedback from upcoming business and startup website launches."',
    author: 'Client Name Placeholder',
    role: 'Role & Company',
  },
];

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: 'starter-landing',
    kicker: 'Starter',
    name: 'Landing Page',
    subtitle: 'Ideal for product launches, campaigns, or personal portfolios.',
    price: '$65',
    priceLabel: 'starting estimate',
    accent: 'primary',
    features: [
      'Single high-conversion scrolling page',
      'Mobile-first responsive layout',
      'Contact form & social links',
      'Typical delivery: 1–2 weeks',
    ],
    ctaLabel: 'Request Starter Scope',
    serviceValue: 'Landing Page',
    budgetValue: 'Under $75',
  },
  {
    id: 'business-website',
    kicker: 'Most Popular',
    name: 'Business Website',
    subtitle: 'Complete multi-page presence for growing businesses and startups.',
    price: '$110',
    priceLabel: 'starting estimate',
    recommended: true,
    accent: 'primary',
    features: [
      'Up to 5 custom-designed pages',
      'Business analytics & visitor insights setup',
      'SEO-friendly semantic HTML structure',
      'Typical delivery: 2–4 weeks',
    ],
    ctaLabel: 'Request Business Scope',
    serviceValue: 'Business Website',
    budgetValue: '$75 - $120',
  },
  {
    id: 'ecommerce-custom',
    kicker: 'Custom & Storefronts',
    name: 'E-commerce / Redesign',
    subtitle:
      'Online stores, full site modernizations, or business analytics dashboards.',
    price: '$180+',
    priceLabel: 'custom quote',
    accent: 'secondary',
    features: [
      'Product catalog & cart experience',
      'Business analytics & conversion tracking',
      'Deployment & post-launch support',
      'Timeline tailored to scope',
    ],
    ctaLabel: 'Discuss Custom Project',
    serviceValue: 'E-commerce Store',
    budgetValue: '$200+',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'getting-started',
    question: 'What do I need to get started?',
    answer:
      'Just a brief overview of your business, your goals for the website, and any examples of styles you like. We will clarify everything else during the Discovery step.',
  },
  {
    id: 'mobile-support',
    question: 'Will my website work on phones and tablets?',
    answer:
      'Yes. Every website is built mobile-first and tested across phone, tablet, and desktop screen sizes before launch.',
  },
  {
    id: 'maintenance',
    question: 'Do you offer ongoing website maintenance?',
    answer:
      'Yes. After launch, I provide support for content updates, bug fixes, and incremental improvements as your business grows.',
  },
];

export const CALL_SLOTS = [
  {
    value: 'Morning (9 AM – 12 PM)',
    label: 'Morning (9–12)',
  },
  {
    value: 'Afternoon (1 PM – 4 PM)',
    label: 'Afternoon (1–4)',
  },
  {
    value: 'Evening (5 PM – 7 PM)',
    label: 'Evening (5–7)',
  },
  {
    value: 'Email Only',
    label: 'Email Only',
  },
];

export const WEBSITE_TYPE_OPTIONS = [
  'Business Website',
  'Landing Page',
  'Portfolio Website',
  'E-commerce Store',
  'Website Redesign',
  'Website Maintenance',
  'Business Analytics',
];

export const BUDGET_OPTIONS = [
  { value: '', label: 'Prefer to discuss' },
  { value: 'Under $75', label: 'Under $75' },
  { value: '$75 - $120', label: '$75 – $120' },
  { value: '$120 - $200', label: '$120 – $200' },
  { value: '$200+', label: '$200+' },
];

export const TIMELINE_OPTIONS = [
  { value: 'Flexible', label: 'Flexible' },
  { value: 'Within 2 weeks', label: 'Within 2 weeks' },
  { value: '1 month', label: 'Within 1 month' },
  { value: '2+ months', label: '2+ months' },
];
