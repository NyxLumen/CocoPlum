export interface NavItem {
  label: string;
  href: string;
}

export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  location: string;
  image: string;
  video?: string;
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

export interface OfficeLocation {
  title: string;
  addressLine1: string;
  addressLine2: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'AGENCY', href: '#manifesto' },
  { label: 'PROJECTS', href: '#featured' },
  { label: 'CAREERS', href: '#skills' },
  { label: 'CONTACT', href: '#contact' },
];

export const HERO_DATA = {
  chapeau: 'ARCHITECTURE & DESIGN STUDIO',
  titleLine1: 'FROM CONCEPT',
  titleItalicPrefix: 'to',
  titleLine2: 'CREATION',
  exploreLabel: 'EXPLORE',
  videoSrc: '/media/videos/hero-film.mp4',
  posterSrc: '/media/images/hero-poster.jpg',
};

export const MANIFESTO_DATA = {
  leftChapeau: 'ABOUT US',
  rightChapeau: 'EST. IN THE FRENCH ALPS',
  headlineLine1: 'FROM THE FIRST SKETCH',
  headlineLine2: 'TO THE LAST OBJECT.',
  portraitSrc: '/media/images/thomas-capezzone.webp',
  portraitAlt: 'Thomas Capezzone, Founder',
  portraitCaption: 'THOMAS CAPEZZONE, FOUNDER',
  leadParagraphs: [
    'Capezzone Architecture is an architecture and interior design studio founded by Thomas Capezzone, with offices in Courchevel, Val d’Isère and Annecy.',
    'We create exceptional luxury hotels, private chalets, villas, resorts and retail spaces in a wide range of settings, from the French Alps to the Maldives. Bringing together architecture and interior design, we craft distinctive spaces defined by timeless elegance, refined materials and meticulous attention to every detail — from the first sketch to the final object.',
  ],
  bodyCopy:
    'Our in-house team of architects, interior designers and 3D artists brings each project to life through a seamless, highly personal and fully integrated creative process.',
  ctaLabel: 'DISCOVER THE AGENCY',
  ctaHref: '#figures',
};

export const FEATURED_INTRO = {
  chapeau: 'SELECTED PROJECTS',
  heading: 'LUXURY HOSPITALITY & PRIVATE RESIDENCES',
  body: 'A curated selection of hospitality landmarks and private residences shaped across the French Alps and international destinations.',
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'balma',
    index: '01',
    title: 'BALMÂ',
    location: 'Private residences, Val d’Isère - France',
    image: '/media/images/featured-balma.webp',
    href: '#contact',
  },
  {
    id: 'kids-world',
    index: '02',
    title: 'KIDS WORLD',
    location: 'Le K2 Palace, Courchevel - France',
    image: '/media/images/featured-kids-world.webp',
    video: '/media/videos/featured-kids-world.mp4',
    href: '#contact',
  },
  {
    id: 'maldives',
    index: '03',
    title: 'LE K2 MALDIVES',
    location: 'Private island resort, Maldives',
    image: '/media/images/featured-maldives.webp',
    href: '#contact',
  },
  {
    id: 'chalets',
    index: '04',
    title: '5 SUITES-CHALETS',
    location: 'Le K2 Palace extension, Courchevel - France',
    image: '/media/images/featured-chalets.webp',
    video: '/media/videos/featured-chalets.mp4',
    href: '#contact',
  },
];

export const KEY_FIGURES_DATA = {
  chapeau: 'KEY FIGURES',
  lead: 'The design partner of Le K2 Collections, shaping exceptional properties from the French Alps to destinations around the world.',
  items: [
    {
      id: 'milestone',
      digits: '2016',
      label: 'FIRST MILESTONE',
      description:
        'Le K2 Altitude, Courchevel: the opening entry of our architectural timeline.',
    },
    {
      id: 'addresses',
      digits: '04',
      label: 'LE K2 COLLECTIONS ADDRESSES',
      description:
        'Palace, Altitude, Djola and Chogori, with further destinations and projects soon to come.',
    },
    {
      id: 'commission',
      digits: '50 000',
      unit: 'sqm',
      label: 'LARGEST COMMISSION',
      description:
        'Le K2 Maldives: masterplan, architecture and interiors of a 56-villa resort.',
    },
  ] satisfies KeyFigure[],
};

export const SKILLS_DATA = {
  wordLeft: 'OUR',
  wordRight: 'SKILLS',
  ctaLabel: 'VIEW ALL PROJECTS',
  ctaHref: '#featured',
  items: [
    {
      id: 'hotel',
      label: 'HOTEL',
      image: '/media/images/skill-hotel.webp',
      href: '#featured',
    },
    {
      id: 'residential',
      label: 'RESIDENTIAL',
      image: '/media/images/skill-residential.webp',
      href: '#featured',
    },
    {
      id: 'commercial',
      label: 'COMMERCIAL',
      image: '/media/images/skill-commercial.webp',
      href: '#featured',
    },
  ] satisfies SkillItem[],
};

export const QUOTE_DATA = {
  image: '/media/images/quote-maldives.webp',
  lines: ['AN ELEGANT BEAUTY,', 'CAREFULLY CREATED', 'AND CURATED.'],
  italicLine: 'You’re here. Home.',
  caption: 'LE K2 MALDIVES',
};

export const INSTAGRAM_DATA = {
  chapeau: 'INSTAGRAM',
  followLabel: 'FOLLOW THE ACCOUNT',
  accountHandle: '@capezzonearchitecture',
  accountHref: 'https://www.instagram.com/capezzonearchitecture/',
  posts: [
    {
      id: 'ig-01',
      index: '01',
      image: '/media/images/ig-01.webp',
      isVideo: true,
      caption: 'A very special gift awaits you!',
      date: '11 DECEMBER 2026',
      href: 'https://www.instagram.com/capezzonearchitecture/',
    },
    {
      id: 'ig-02',
      index: '02',
      image: '/media/images/ig-02.webp',
      isVideo: true,
      caption:
        '25 years of shaping places, creating emotions and bringing visions to life.',
      date: '10 DECEMBER 2026',
      href: 'https://www.instagram.com/capezzonearchitecture/',
    },
    {
      id: 'ig-03',
      index: '03',
      image: '/media/images/ig-03.webp',
      isVideo: true,
      caption: 'We have a little surprise for you.',
      date: '01 DECEMBER 2026',
      href: 'https://www.instagram.com/capezzonearchitecture/',
    },
    {
      id: 'ig-04',
      index: '04',
      image: '/media/images/ig-04.webp',
      isVideo: false,
      caption: 'Thinking of redesigning your interiors?',
      date: '20 NOVEMBER 2026',
      href: 'https://www.instagram.com/capezzonearchitecture/',
    },
  ] satisfies InstagramPost[],
};

export const CONTACT_DATA = {
  coverImage: '/media/images/footer-cover.webp',
  chapeau: 'CONTACT',
  ctaPrefix: 'Let’s',
  ctaItalic: 'talk',
  email: 'welcome@capezzonearchitecture.com',
  phone: '+33 (0)4 79 40 08 80',
  phoneHref: 'tel:+33479400880',
  intro:
    'Hotels, chalets, villas, resorts, boutiques: tell us about your project and its location. We answer every request personally.',
  headquarters: {
    title: 'ANNECY OFFICE',
    addressLine1: '110 impasse du Bois,',
    addressLine2: '74210 Doussard, France',
  } satisfies OfficeLocation,
  studios: [
    {
      title: 'VAL D’ISÈRE OFFICE',
      addressLine1: '143 avenue du Prariond,',
      addressLine2: '73150 Val-d’Isère, France',
    },
    {
      title: 'COURCHEVEL OFFICE',
      addressLine1: '238 rue des Clarines,',
      addressLine2: '73120 Courchevel, France',
    },
  ] satisfies OfficeLocation[],
  buttonLabel: 'WRITE TO US',
};

export const FOOTER_DATA = {
  copyright: 'COPYRIGHT © 2026 CREATIVE ALTITUDE X CAPEZZONE ARCHITECTURE',
  legalLabel: 'TERMS & PRIVACY POLICY',
};
