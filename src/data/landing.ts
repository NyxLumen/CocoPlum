export interface NavItem {
  label: string;
  href: string;
}

export interface BrandLogo {
  id: string;
  name: string;
  src: string;
}

export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  location: string;
  image: string;
  href: string;
}

export interface KeyFigure {
  id: string;
  digits: string;
  unit?: string;
  label: string;
  description: string;
}

export interface SkillItem {
  id: string;
  label: string;
  image: string;
  href: string;
}

export interface InstagramPost {
  id: string;
  index: string;
  image: string;
  isVideo: boolean;
  caption: string;
  date: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'ABOUT', href: '#manifesto' },
  { label: 'CAPABILITIES', href: '#featured' },
  { label: 'DISCIPLINES', href: '#skills' },
  { label: 'CONTACT', href: '#contact' },
];

export const HERO_DATA = {
  chapeau: 'EVIDENCE-BASED DESIGN & NEUROARCHITECTURE',
  titleLine1: 'DESIGN BACKED',
  titleItalicPrefix: 'by',
  titleLine2: 'SCIENCE',
  exploreLabel: 'EXPLORE',
  slides: [
    {
      src: '/media/cocoplum/oq-hotel.jpg',
      alt: 'The OQ Hotel interior designed by Cocoplum Design Studio',
    },
    {
      src: '/media/cocoplum/gallery/alba-hotel.jpg',
      alt: 'Alba Hotel luxury suite interior',
    },
    {
      src: '/media/cocoplum/gallery/ramada-hotel.jpg',
      alt: 'Ramada hospitality dining interior with vertical timber slats',
    },
    {
      src: '/media/cocoplum/gallery/los-roques.jpg',
      alt: 'Los Roques biophilic resort suite overlooking turquoise water',
    },
  ],
};

export const BRAND_MARQUEE_DATA = {
  chapeau: 'GLOBAL TURNKEY HOSPITALITY EXPERIENCE',
  subtitle:
    'Interior design, FF&E, custom manufacturing and delivery across internationally recognised hotel flags.',
  logos: [
    { id: 'accor', name: 'Accor', src: '/media/hotel-logos/accor.svg' },
    { id: 'marriott', name: 'Marriott International', src: '/media/hotel-logos/marriott.svg' },
    { id: 'hyatt', name: 'Hyatt', src: '/media/hotel-logos/hyatt.svg' },
    { id: 'ihg', name: 'InterContinental Hotels Group', src: '/media/hotel-logos/ihg.svg' },
    { id: 'westin', name: 'Westin Hotels & Resorts', src: '/media/hotel-logos/westin.svg' },
    { id: 'rixos', name: 'Rixos Hotels', src: '/media/hotel-logos/rixos.svg' },
    { id: 'radisson', name: 'Radisson Blu', src: '/media/hotel-logos/radisson.svg' },
    { id: 'sheraton', name: 'Sheraton', src: '/media/hotel-logos/sheraton.svg' },
    { id: 'holiday-inn', name: 'Holiday Inn', src: '/media/hotel-logos/holiday-inn.svg' },
    { id: 'ibis', name: 'ibis', src: '/media/hotel-logos/ibis.svg' },
    { id: 'ramada', name: 'Ramada', src: '/media/hotel-logos/ramada.svg' },
    { id: 'wyndham', name: 'Wyndham Hotels & Resorts', src: '/media/hotel-logos/wyndham.svg' },
  ] satisfies BrandLogo[],
};

export const MANIFESTO_DATA = {
  leftChapeau: 'ABOUT US',
  rightChapeau: 'SYDNEY, AUSTRALIA · EST. 2004',
  headlineLine1: 'EVIDENCE-BASED DESIGN',
  headlineLine2: 'grounded in research.',
  portraitSrc: '/media/cocoplum/gallery/ozge-real.jpg',
  portraitAlt: 'Ozge Fettahlioglu, Founder & Neuroarchitect',
  portraitCaption: 'OZGE FETTAHLIOGLU, FOUNDER & NEUROARCHITECT',
  leadParagraphs: [
    'Cocoplum Design Studio is led by Ozge Fettahlioglu, a neuroarchitecture and biophilic design specialist working across hospitality, multi-residential developments and shared living environments.',
    'We combine neuroarchitecture, biophilic design, interior architecture and FF&E to create spaces that feel better, perform better and hold value longer — translating evidence from neuroscience and environmental psychology into practical design decisions.',
  ],
  bodyCopy:
    'Through Cocoplum and our manufacturing arm Boxareno, this thinking extends from early design strategy through custom furniture, procurement, modular construction and staged delivery under one contract.',
  ctaLabel: 'EXPLORE MORE',
  ctaHref: '#figures',
};

export const FEATURED_INTRO = {
  chapeau: 'WHAT WE DESIGN',
  heading: 'NEUROARCHITECTURE ACROSS HOSPITALITY & LIVING',
  body: 'For hospitality, build-to-rent, apartments, co-living and student accommodation projects across Australia and internationally.',
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'neurodesign',
    index: '01',
    title: 'NEURODESIGN',
    location: 'Strategy & consultation grounded in neuroscience',
    image: '/media/cocoplum/gallery/alba-hotel.jpg',
    href: '#contact',
  },
  {
    id: 'hospitality',
    index: '02',
    title: 'HOTEL RENOVATIONS',
    location: 'Hotels, resorts & flagship refurbishments',
    image: '/media/cocoplum/gallery/ramada-hotel.jpg',
    href: '#contact',
  },
  {
    id: 'biophilic',
    index: '03',
    title: 'BIOPHILIC STRATEGY',
    location: 'Light, acoustics & natural material retrofit',
    image: '/media/cocoplum/gallery/los-roques.jpg',
    href: '#contact',
  },
  {
    id: 'multi-res',
    index: '04',
    title: 'BUILD-TO-RENT',
    location: 'Co-living, student & multi-residential design',
    image: '/media/cocoplum/gallery/ovoo-bodrum.jpg',
    href: '#contact',
  },
];

export const KEY_FIGURES_DATA = {
  chapeau: 'KEY FIGURES',
  lead: 'Trusted across internationally recognised hotel flags — including Rixos, Jumeirah, Marriott, Hyatt, Accor, IHG, Radisson and Wyndham.',
  items: [
    {
      id: 'founded',
      digits: '2004',
      label: 'STUDIO FOUNDED',
      description:
        'Sydney-based evidence-led interior design and neuroarchitecture practice.',
    },
    {
      id: 'projects',
      digits: '33',
      unit: '+',
      label: 'HOTEL & RESORT PROJECTS',
      description:
        'Delivered across 15 countries through Cocoplum, Boxareno and Ozge Fettahlioglu.',
    },
    {
      id: 'rooms',
      digits: '3 900',
      unit: '+',
      label: 'GUEST ROOMS DESIGNED',
      description:
        'Including full FF&E, custom joinery and prototype-to-volume delivery.',
    },
  ] satisfies KeyFigure[],
};

export const SKILLS_DATA = {
  wordLeft: 'OUR',
  wordRight: 'SKILLS',
  ctaLabel: 'VIEW CAPABILITIES',
  ctaHref: '#featured',
  items: [
    {
      id: 'hospitality',
      label: 'HOSPITALITY',
      image: '/media/cocoplum/gallery/saraya-aqaba.jpg',
      href: '#featured',
    },
    {
      id: 'residential',
      label: 'RESIDENTIAL',
      image: '/media/cocoplum/gallery/private-residence.jpg',
      href: '#featured',
    },
    {
      id: 'boxareno',
      label: 'BOXARENO FF&E',
      image: '/media/cocoplum/furniture-ffe.jpg',
      href: '#featured',
    },
  ] satisfies SkillItem[],
};

export const QUOTE_DATA = {
  image: '/media/cocoplum/bedroom-suite.jpg',
  lines: ['MOST BUILDINGS ARE', 'DESIGNED TO IMPRESS.', 'FEW ARE DESIGNED'],
  italicLine: 'to perform.',
  caption: 'DESIGNING FOR HEALTH AND WEALTH · 2026',
};

export const INSTAGRAM_DATA = {
  chapeau: 'PRESS & FEATURED',
  followLabel: 'FOLLOW @COCOPLUMSTYLE',
  accountHandle: '@cocoplumstyle',
  accountHref: 'https://www.instagram.com/cocoplumstyle',
  posts: [
    {
      id: 'press-01',
      index: '01',
      image: '/media/cocoplum/press-inside.jpg',
      isVideo: false,
      caption: 'Inside Magazine — Issue 123 Cover Feature',
      date: 'NOVEMBER 2026',
      href: 'https://cocoplum.com.au/featured/',
    },
    {
      id: 'press-02',
      index: '02',
      image: '/media/cocoplum/book-feature.jpg',
      isVideo: false,
      caption:
        'Designing for Health and Wealth — Gold Medal, Living Now Book Awards 2026',
      date: '2026',
      href: 'https://cocoplum.com.au/product/designing-for-health-and-wealth/',
    },
    {
      id: 'press-03',
      index: '03',
      image: '/media/cocoplum/press-biophilic.jpg',
      isVideo: false,
      caption: 'Journal of Biophilic Design — Issue 23 Workplace Cover',
      date: 'SEPTEMBER 2026',
      href: 'https://cocoplum.com.au/featured/',
    },
    {
      id: 'press-04',
      index: '04',
      image: '/media/cocoplum/sacred-rug.jpg',
      isVideo: false,
      caption: 'Sacred Motifs Rugs — Golden Spiral Edition',
      date: 'MELBOURNE BUILD 2026',
      href: 'https://cocoplum.com.au/sacred-motifs/',
    },
  ] satisfies InstagramPost[],
};

export const FOOTER_DATA = {
  image: '/media/cocoplum/gallery/rixos-bodrum.jpg',
  ctaLabel: 'Read our story',
  ctaHref: '#manifesto',
  links: [
    { label: 'Company philosophy', href: '#manifesto' },
    { label: 'About us', href: '#manifesto' },
    { label: 'Projects', href: '#featured' },
    { label: 'Careers', href: '#contact' },
    { label: 'Collaborations', href: '#skills' },
    { label: 'Boxareno', href: '#skills' },
  ],
  phone: '+61 450 087 897',
  phoneHref: 'tel:+61450087897',
  email: 'info@cocoplum.com.au',
  socials: [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/cocoplumstyle',
      icon: '/media/logos/social-0.svg',
    },
    {
      name: 'LinkedIn',
      href: 'https://au.linkedin.com/company/cocoplumdesign',
      icon: '/media/logos/social-1.svg',
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/cocoplumstyle/',
      icon: '/media/logos/social-2.svg',
    },
  ],
  locationYear: 'Sydney, 2026',
  legalLinks: [
    { label: 'Privacy policy', href: '#contact' },
    { label: 'Legal notice', href: '#contact' },
  ],
};
