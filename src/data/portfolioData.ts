import { buildWhatsAppUrl, OWNER_WHATSAPP_INTL } from '../utils/whatsapp';

export const ASSETS = {
  cutout: '/assets/hiruka-cutout.webp',
  cutoutPng: '/assets/hiruka-cutout.png',
  headshot: '/assets/hiruka-headshot.jpg',
  studioBlack: '/assets/aistudio/IMG-20261228-WA0003_00119e6a.jpg',
  bannerWebDesign: '/assets/aistudio/IMG-20261228-WA0004_93838462.jpg',
  bannerTriptychFull: '/assets/aistudio/IMG-20261228-WA0002_d87d2d59.jpg',
  bannerTriptych: '/assets/banner-triptych.jpg',
  yellowPortraitCard: '/assets/hiruka-yellow-card.jpg',
  videos: {
    coffeeSpiral: '/assets/aistudio/coffee-spiral-scroll_56baab2b.mp4',
    burgerStack: '/assets/aistudio/burger-stack_dd9ae8ec.mp4',
    gelatoLab: '/assets/aistudio/gelato-lab-recording-720_9bdd3f8d.mp4',
    blendySmoothie: '/assets/aistudio/blendy-smoothie-slider-720_c80e024c.mp4',
    seoulStreet: '/assets/aistudio/seoul-street-menu_e2792fd3.mp4',
  },
  posters: {
    coffeeSpiral: '/assets/posters/coffee-spiral.jpg',
    burgerStack: '/assets/posters/burger-stack.jpg',
    gelatoLab: '/assets/posters/gelato-lab.jpg',
    blendySmoothie: '/assets/posters/blendy-smoothie.jpg',
    seoulStreet: '/assets/posters/seoul-street.jpg',
  },
} as const;

export const PROFILE = {
  firstName: 'Hiruka',
  fullName: 'Hiruka Lakdiya',
  displayRole: 'Creative Web Designer & Motion Studio',
  scriptTag: 'web-design',
  whatsappLocal: '071 073 4716',
  whatsappDigits: OWNER_WHATSAPP_INTL,
  year: '2026',
  tagline: 'A creative web designer crafting striking websites, bold banners, and unforgettable digital brands.',
  sinhalaIntro: 'ඔබේ Business එකට modern website එකක්, banners හෝ creative design එකක් හදාගන්න WhatsApp message එකක් දාන්න.',
  aboutParagraph:
    'With a sharp eye for bold layouts, motion, and brand storytelling, I design websites and visual identities that help businesses stand out and win clients. Every project combines clean structure, fast performance, and expressive visuals built around your real brand.',
  quickWhatsAppUrl: buildWhatsAppUrl([
    'Hi Hiruka Lakdiya,',
    'I saw your portfolio website and would like to discuss a project.',
  ]),
} as const;

export interface ServiceItem {
  number: string;
  name: string;
  sinhalaHint: string;
  description: string;
  whatsappUrl: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Creative Web Design',
    sinhalaHint: 'Modern Websites & Landing Pages',
    description:
      'Custom responsive websites crafted to showcase your business clearly on phones and desktops, built for speed and strong first impressions.',
    whatsappUrl: buildWhatsAppUrl([
      'Hi Hiruka Lakdiya,',
      'I am interested in: Creative Web Design',
      'Please share details and pricing.',
    ]),
  },
  {
    number: '02',
    name: 'Brand Banners & Campaigns',
    sinhalaHint: 'Promotional Banners & Covers',
    description:
      'High-impact promotional banners, social covers, and launch graphics combining crisp portrait retouching, bold typography, and color contrast.',
    whatsappUrl: buildWhatsAppUrl([
      'Hi Hiruka Lakdiya,',
      'I am interested in: Brand Banners & Campaigns',
      'Please share details and pricing.',
    ]),
  },
  {
    number: '03',
    name: 'Motion & Scroll Storytelling',
    sinhalaHint: 'Interactive Animations',
    description:
      'Smooth scroll-driven transitions, interactive hero showcases, and visual case study decks that keep visitors engaged from top to bottom.',
    whatsappUrl: buildWhatsAppUrl([
      'Hi Hiruka Lakdiya,',
      'I am interested in: Motion & Scroll Storytelling',
      'Please share details and pricing.',
    ]),
  },
  {
    number: '04',
    name: 'Visual Identity Systems',
    sinhalaHint: 'Logos, Color Palettes & Style',
    description:
      'Cohesive brand visuals across web, social profiles, and print materials so customers recognize your style at a glance.',
    whatsappUrl: buildWhatsAppUrl([
      'Hi Hiruka Lakdiya,',
      'I am interested in: Visual Identity Systems',
      'Please share details and pricing.',
    ]),
  },
  {
    number: '05',
    name: 'Business Portfolio & Order Pages',
    sinhalaHint: 'WhatsApp Ready Shop & Portfolio Sites',
    description:
      'Direct WhatsApp-connected sites where customers browse your work or services and send pre-filled messages in one tap.',
    whatsappUrl: buildWhatsAppUrl([
      'Hi Hiruka Lakdiya,',
      'I am interested in: Business Portfolio & Order Pages',
      'Please share details and pricing.',
    ]),
  },
];

export interface LaptopCaseItem {
  id: string;
  ticketTitle: string;
  ticketRows: [string, string, string];
  keyLabel: string;
  description: string;
  video?: string;
  poster?: string;
  image?: string;
  imageAlt: string;
  accentBg: string;
  serviceLabel: string;
}

export const LAPTOP_CASES: LaptopCaseItem[] = [
  {
    id: 'coffee-spiral',
    ticketTitle: 'OAT & EMBER',
    ticketRows: ['COFFEE & DRINKS', 'SCROLL MOTION', '2026'],
    keyLabel: 'coffee spiral scroll',
    description:
      '— a rich espresso pour animation that spirals seamlessly into roastery product storytelling and tasting cards.',
    video: ASSETS.videos.coffeeSpiral,
    poster: ASSETS.posters.coffeeSpiral,
    imageAlt: 'Oat and Ember coffee spiral scroll website preview',
    accentBg: '#1c120d',
    serviceLabel: 'Motion & Scroll Storytelling',
  },
  {
    id: 'burger-stack',
    ticketTitle: 'EMBER & BUN',
    ticketRows: ['FOOD & BURGERS', 'INTERACTIVE MENU', '2026'],
    keyLabel: 'burger stack build',
    description:
      '— a dark editorial burger site where ingredients stack layer by layer with sizzling sauce pours and menu cards.',
    video: ASSETS.videos.burgerStack,
    poster: ASSETS.posters.burgerStack,
    imageAlt: 'Ember and Bun interactive burger stack website preview',
    accentBg: '#0c0b09',
    serviceLabel: 'Creative Web Design',
  },
  {
    id: 'gelato-lab',
    ticketTitle: 'GELATO LAB',
    ticketRows: ['DESSERTS', 'PRODUCT SLIDER', '2026'],
    keyLabel: 'gelato lab wheel',
    description:
      '— a colorful rotating gelato showcase where every scoop shifts the whole theme palette and flavor details.',
    video: ASSETS.videos.gelatoLab,
    poster: ASSETS.posters.gelatoLab,
    imageAlt: 'Gelato Lab rotating flavor wheel website preview',
    accentBg: '#8c7ab5',
    serviceLabel: 'Creative Web Design',
  },
  {
    id: 'blendy-smoothie',
    ticketTitle: 'BLENDY DRINKS',
    ticketRows: ['COFFEE & DRINKS', 'COLOR SLIDER', '2026'],
    keyLabel: 'blendy smoothie slider',
    description:
      '— a playful juice and smoothie slider gliding across berry, kiwi, banana, and strawberry scenes.',
    video: ASSETS.videos.blendySmoothie,
    poster: ASSETS.posters.blendySmoothie,
    imageAlt: 'Blendy smoothie flavor slider website preview',
    accentBg: '#b8a8dc',
    serviceLabel: 'Motion & Scroll Storytelling',
  },
  {
    id: 'seoul-street',
    ticketTitle: 'SEOUL STREET',
    ticketRows: ['RESTAURANT MENU', 'ORDER EXPERIENCE', '2026'],
    keyLabel: 'seoul street menu',
    description:
      '— a dramatic Korean street-food menu bringing stone bowls, steamers, and glazed chicken right into view.',
    video: ASSETS.videos.seoulStreet,
    poster: ASSETS.posters.seoulStreet,
    imageAlt: 'Seoul Street animated restaurant menu website preview',
    accentBg: '#0f0c09',
    serviceLabel: 'Business Portfolio & Order Pages',
  },
];

export type ProjectCategory =
  | 'All'
  | 'Coffee & Drinks'
  | 'Food & Burgers'
  | 'Desserts'
  | 'Restaurant Menu';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Coffee & Drinks',
  'Food & Burgers',
  'Desserts',
  'Restaurant Menu',
];

export interface ProjectShowcaseItem {
  id: string;
  number: string;
  category: Exclude<ProjectCategory, 'All'>;
  title: string;
  summary: string;
  video: string;
  poster: string;
  posterAlt: string;
  durationLabel: string;
  whatsappUrl: string;
}

export const PROJECTS: ProjectShowcaseItem[] = [
  {
    id: 'oat-and-ember',
    number: '01',
    category: 'Coffee & Drinks',
    title: 'Oat & Ember Coffee',
    summary:
      'Scroll-driven espresso pour experience opening from an iris frame into a swirling coffee wave and minimalist roastery product shelf.',
    video: ASSETS.videos.coffeeSpiral,
    poster: ASSETS.posters.coffeeSpiral,
    posterAlt: 'Oat and Ember coffee spiral scroll video preview',
    durationLabel: 'Web Demo',
    whatsappUrl: buildWhatsAppUrl([
      'Hi Hiruka Lakdiya,',
      'I want a website like: 01 Oat & Ember Coffee (Coffee & Drinks)',
    ]),
  },
  {
    id: 'ember-and-bun',
    number: '02',
    category: 'Food & Burgers',
    title: 'Ember & Bun Burgers',
    summary:
      'Dark smash-burger landing page with floating layer breakdowns, sauce pours, and bold order-now calls to action built for food brands.',
    video: ASSETS.videos.burgerStack,
    poster: ASSETS.posters.burgerStack,
    posterAlt: 'Ember and Bun burger stack animation video preview',
    durationLabel: 'Web Demo',
    whatsappUrl: buildWhatsAppUrl([
      'Hi Hiruka Lakdiya,',
      'I want a website like: 02 Ember & Bun Burgers (Food & Burgers)',
    ]),
  },
  {
    id: 'gelato-lab',
    number: '03',
    category: 'Desserts',
    title: 'Gelato Lab Artisan',
    summary:
      'Playful dessert showcase featuring rotating overhead gelato bowls and smooth pastel theme transitions for every signature flavor.',
    video: ASSETS.videos.gelatoLab,
    poster: ASSETS.posters.gelatoLab,
    posterAlt: 'Gelato Lab artisan dessert showcase video preview',
    durationLabel: 'Web Demo',
    whatsappUrl: buildWhatsAppUrl([
      'Hi Hiruka Lakdiya,',
      'I want a website like: 03 Gelato Lab Artisan (Desserts)',
    ]),
  },
  {
    id: 'blendy-smoothies',
    number: '04',
    category: 'Coffee & Drinks',
    title: 'Blendy Smoothie Bar',
    summary:
      'High-energy beverage product slider sweeping across Berry, Kiwi, Banana, and Strawberry flavors with matching backdrops and fruit motion.',
    video: ASSETS.videos.blendySmoothie,
    poster: ASSETS.posters.blendySmoothie,
    posterAlt: 'Blendy smoothie slider animation video preview',
    durationLabel: 'Web Demo',
    whatsappUrl: buildWhatsAppUrl([
      'Hi Hiruka Lakdiya,',
      'I want a website like: 04 Blendy Smoothie Bar (Coffee & Drinks)',
    ]),
  },
  {
    id: 'seoul-street',
    number: '05',
    category: 'Restaurant Menu',
    title: 'Seoul Street Kitchen',
    summary:
      'Sizzling restaurant menu experience presenting bibimbap bowls, steamed dumplings, and crispy chicken with quick add-to-order actions.',
    video: ASSETS.videos.seoulStreet,
    poster: ASSETS.posters.seoulStreet,
    posterAlt: 'Seoul Street restaurant menu showcase video preview',
    durationLabel: 'Web Demo',
    whatsappUrl: buildWhatsAppUrl([
      'Hi Hiruka Lakdiya,',
      'I want a website like: 05 Seoul Street Kitchen (Restaurant Menu)',
    ]),
  },
];

export interface MarqueeTile {
  id: string;
  type: 'image' | 'poster';
  image?: string;
  alt?: string;
  objectPosition?: string;
  title?: string;
  subtitle?: string;
  theme?: 'dark' | 'emerald' | 'yellow';
}

export const MARQUEE_ROW_1: MarqueeTile[] = [
  {
    id: 'm1-web',
    type: 'image',
    image: ASSETS.bannerWebDesign,
    alt: 'Creative Web Design banner by Hiruka Lakdiya',
  },
  {
    id: 'm1-poster-1',
    type: 'poster',
    title: 'HIRUKA LAKDIYA',
    subtitle: 'Web Design · Motion · Banners',
    theme: 'emerald',
  },
  {
    id: 'm1-triptych',
    type: 'image',
    image: ASSETS.bannerTriptych,
    alt: 'Win Clients With Case Studies triptych banner',
  },
  {
    id: 'm1-portrait',
    type: 'image',
    image: ASSETS.studioBlack,
    alt: 'Hiruka Lakdiya studio portrait',
    objectPosition: 'center 22%',
  },
  {
    id: 'm1-poster-2',
    type: 'poster',
    title: 'ORDER ON WHATSAPP',
    subtitle: 'Direct reply · 071 073 4716',
    theme: 'dark',
  },
  {
    id: 'm1-yellow',
    type: 'image',
    image: ASSETS.yellowPortraitCard,
    alt: 'Hiruka Lakdiya yellow graphic portrait',
    objectPosition: 'center 15%',
  },
];

export const MARQUEE_ROW_2: MarqueeTile[] = [
  {
    id: 'm2-poster-1',
    type: 'poster',
    title: 'WIN CLIENTS',
    subtitle: 'With Sharp Visual Case Studies',
    theme: 'yellow',
  },
  {
    id: 'm2-triptych-full',
    type: 'image',
    image: ASSETS.bannerTriptychFull,
    alt: 'Full dark and yellow case study showcase frame',
  },
  {
    id: 'm2-headshot',
    type: 'image',
    image: ASSETS.headshot,
    alt: 'Hiruka Lakdiya portrait close-up',
    objectPosition: 'center 20%',
  },
  {
    id: 'm2-poster-2',
    type: 'poster',
    title: 'STUDIO 2026',
    subtitle: 'Creative Identity & Launch Kits',
    theme: 'emerald',
  },
  {
    id: 'm2-web-2',
    type: 'image',
    image: ASSETS.bannerWebDesign,
    alt: 'Professional creative web design banner',
  },
  {
    id: 'm2-studio-2',
    type: 'image',
    image: ASSETS.studioBlack,
    alt: 'Hiruka Lakdiya white blazer portrait',
    objectPosition: 'center 18%',
  },
];
