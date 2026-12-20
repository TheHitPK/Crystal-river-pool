/**
 * Single source of truth for all site content.
 * Texts come from the WordPress export (crystalriverpoolstx.WordPress.2026-12-20.xml),
 * including the copy the old theme injected through CSS `content:` overrides.
 * Images are served from the live WordPress uploads folder.
 */

import { up } from './media';

export const site = {
  name: 'Crystal River Pools TX',
  url: 'https://crystalriverpoolstx.com',
  phoneDisplay: '(832) 853-0314',
  phoneHref: 'tel:+18328530314',
  email: 'info@crystalriverpoolstx.com',
  areas: ['Katy', 'Fulshear', 'Brookshire', 'Houston', 'Richmond'],
  areasLine: 'Serving Houston, Katy, Fulshear, Richmond & surrounding areas',
  description:
    'Custom pool construction, remodeling, repairs and maintenance in Houston, Katy, Fulshear, Brookshire and Richmond, TX. Family-owned, licensed & insured. Get a free quote.',
  logo: up('2026/03/logoheater.png'),
  logoFooter: up('2026/03/logofooter.png'),
  favicon: up('2026/03/cropped-icono.png'),
  schedule: [
    { days: 'Monday – Friday', hours: '8:00 AM – 6:00 PM' },
    { days: 'Saturday', hours: '8:00 AM – 12:00 PM' },
    { days: 'Sunday', hours: 'Closed' },
  ],
  social: {
    tiktok: 'https://www.tiktok.com/@crystalriverpools',
    facebook: 'https://www.facebook.com/profile.php?id=61576791946081',
    instagram: 'https://www.instagram.com/crystal_riverpoolstx/',
  },
  googleReviews:
    'https://www.google.com/search?q=Crystal+River+Pools+TX+reviews',
  video: 'https://ik.imagekit.io/bmcf59fri/copy_55FBAE07-086A-49E5-A861-15D070FA675E.mov',
} as const;

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const services = [
  {
    slug: 'pool-construction',
    title: 'Pool Construction',
    short: 'Turn your vision into the perfect pool. We design and build custom pools tailored to your space and lifestyle.',
    image: up('2026/03/construccion.jpg'),
    icon: 'hardhat',
  },
  {
    slug: 'pool-remodeling',
    title: 'Pool Remodeling',
    short: 'Bring your pool back to life. We restore aging pools with resurfacing, upgrades, and repairs.',
    image: up('2026/03/remodeling.jpg'),
    icon: 'sparkles',
  },
  {
    slug: 'pool-maintenance',
    title: 'Pool Maintenance',
    short: 'Enjoy your pool without the hassle. We keep your pool clean, balanced, and ready to enjoy.',
    image: up('2026/03/mantenimiento.jpg'),
    icon: 'umbrella',
  },
  {
    slug: 'pool-repair',
    title: 'Pool Repairs',
    short: 'Fast, reliable fixes for pumps, filters, heaters, leaks and every system that keeps your pool running.',
    image: up('2026/03/repair-5.jpg'),
    icon: 'wrench',
  },
] as const;

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/#about-us' },
  {
    label: 'Services',
    href: '/#our-services',
    children: [
      { label: 'Pool Construction', href: '/pool-construction/' },
      { label: 'Pool Maintenance', href: '/pool-maintenance/' },
      { label: 'Pool Remodeling', href: '/pool-remodeling/' },
      { label: 'Pool Repairs', href: '/pool-repair/' },
      { label: 'Additional Services', href: '/additional-services/' },
    ],
  },
  { label: 'Projects', href: '/#gallery' },
];

export const quickLinks: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/#about-us' },
  { label: 'Services', href: '/#our-services' },
  { label: 'Projects', href: '/#gallery' },
  { label: 'Contact', href: '/#contact' },
  { label: 'FAQ', href: '/#faq' },
];

/** Options of the "Get a FREE Quote" form (contact-form-7 #1180). */
export const quoteServices = [
  'Pool Maintenance',
  'Pool Construction',
  'Pool Repairs',
  'Pool Remodeling',
  'Pool Lighting',
  'Backyard Remodeling',
  'Green Pool Recovery',
  'Filter Cleaning',
  'Pool Heating & Cooling',
  'Pool Equipment Repair',
] as const;

export const stats = [
  { value: 12, suffix: '+', label: 'Years Experience' },
  { value: 150, suffix: '+', label: 'Projects Completed' },
  { value: 100, suffix: '%', label: 'Commitment' },
  { value: 200, suffix: '+', label: 'Happy Clients' },
] as const;

export const hero = {
  eyebrow: site.areasLine,
  title: 'Your Perfect Pool Starts Here',
  rotating: ['Better', 'Bigger', 'Faster'],
  description: 'Construction, restoration, and maintenance services you can trust.',
  slides: ['Custom Pools built right the first time', 'Turn Your Backyard Into a Private Oasis'],
  image: up('2026/03/5019626204549548907_121.jpg'),
  imageAlt: 'Custom backyard pool built by Crystal River Pools TX',
};

export const financing = {
  title: 'Flexible Pool Financing',
  subtitle: 'Build now, pay over time with our trusted lending partners.',
  partners: [
    { name: 'HFS Financial', logo: up('2026/08/hfs-logo-new.webp'), href: 'https://www.hfsfinancial.net/promo/68ae4d02f6d4e23e55446fda/' },
    { name: 'Lyon Financial', logo: up('2026/08/Lyon-transparent.webp'), href: 'https://www.lyonfinancial.net/apply/?lid=11-22604' },
  ],
  features: [
    { icon: 'check-circle', label: 'Fast Approval' },
    { icon: 'clock', label: '1-2 Months Average Build Time' },
    { icon: 'shield', label: 'Licensed & Insured' },
  ],
};

export const experts = {
  eyebrow: 'Our expert team is here to help',
  title: 'Trusted Pool Experts for Every Stage of Your Pool',
  p1: 'From building your dream pool to restoring and maintaining it, our team delivers reliable service, quality workmanship, and lasting results. We focus on every detail so your pool remains a place to relax, enjoy time with family, and create lasting memories.',
  p2: 'With experienced technicians and modern equipment, we keep your pool clean, safe, and ready to enjoy so you don’t have to worry about maintenance or repairs.',
  image: up('2026/03/img-01-1.png'),
};

export const generalInfo = {
  eyebrow: 'How we can help with your pool',
  title: 'Professional Pool Services',
  description:
    'Every pool is unique and so are its needs. We offer a full range of services, from construction and remodeling to repairs and maintenance, to keep your pool looking great and running smoothly.',
};

export const extras = [
  {
    id: 'equipment',
    title: 'Pool Equipment Repair',
    card: 'Pool Equipment and repair',
    cardText: 'Repair and replacement of pumps, filters, and pool systems.',
    eyebrow: 'Reliable Equipment Solutions',
    description: 'We diagnose and repair pool equipment to ensure proper performance and extend the life of your system.',
    points: [
      'Repair of pumps, filters, heaters and systems',
      'Experienced with Pentair, Jandy, and Hayward equipment',
      'Accurate problem diagnosis',
      'Quality replacement parts',
      'Efficient and reliable repairs',
      'Improved system performance',
    ],
    image: up('2026/03/equipment-repair.jpg'),
    detailImage: up('2026/03/repair-5.jpg'),
    icon: 'wrench',
    service: 'Pool Equipment Repair',
  },
  {
    id: 'remodeling',
    title: 'Backyard Remodeling',
    card: 'Backyard Remodeling',
    cardText: 'Upgrade your pool area with modern decks, tiles, and finishes.',
    eyebrow: 'Transform Your Outdoor Space',
    description: 'We help transform your backyard into a functional and visually appealing outdoor living space.',
    points: [
      'Outdoor space redesign',
      'Improve functionality and layout',
      'Patio and deck upgrades',
      'Enhance property value',
      'Modern and attractive finishes',
      'Customized solutions',
    ],
    image: up('2026/03/Backyard-Remodeling.jpg'),
    detailImage: up('2026/03/Backyard-Remodeling.jpg'),
    icon: 'trees',
    service: 'Backyard Remodeling',
  },
  {
    id: 'green-pool',
    title: 'Green Pool Recovery',
    card: 'Green Pool Recovery',
    cardText: 'Turn green, dirty water into a clean and crystal-clear pool.',
    eyebrow: 'Restore Your Pool',
    description:
      'If your pool has turned green, our specialists apply a structured treatment process to gradually restore water clarity and balance. Depending on the condition of the water, the recovery process may take several visits over a few weeks to achieve optimal results.',
    points: [
      'Professional algae treatment process',
      'Gradual water clarity improvement',
      'Proper chemical balancing',
      'Multiple visits for effective recovery',
      'Water testing and adjustment',
    ],
    image: up('2026/03/pool-recovering.jpg'),
    detailImage: up('2026/03/pool-recovering.jpg'),
    icon: 'droplets',
    service: 'Green Pool Recovery',
  },
  {
    id: 'lighting',
    title: 'Pool Lighting Installation',
    card: 'Pool Lighting',
    cardText: 'Installation and replacement to improve safety and ambiance.',
    eyebrow: 'Enhance Your Pool Design',
    description: 'Upgrade your pool with modern lighting solutions that improve safety and create an attractive atmosphere.',
    points: [
      'LED lighting installation',
      'Improve nighttime visibility',
      'Modern aesthetic enhancement',
      'Energy-efficient options',
      'Safe and professional installation',
    ],
    image: up('2026/03/pool-lighting.jpg'),
    detailImage: up('2026/03/5033016005612997600.jpg'),
    icon: 'lightbulb',
    service: 'Pool Lighting',
  },
  {
    id: 'filter',
    title: 'Pool Filter Cleaning',
    card: 'Filter Cleaning',
    cardText: 'Keep your filtration system clean and working efficiently.',
    eyebrow: 'Better Water Quality',
    description: 'Regular filter cleaning improves water clarity, circulation, and system efficiency.',
    points: [
      'Remove debris and buildup',
      'Improve water circulation',
      'Extend equipment lifespan',
      'Prevent cloudy water',
      'Maintain optimal filtration performance',
      'Recommended periodic maintenance',
    ],
    image: up('2026/03/filter-cleaning.jpg'),
    detailImage: up('2026/03/filter-cleaning.jpg'),
    icon: 'filter',
    service: 'Filter Cleaning',
  },
  {
    id: 'heating-and-cooling',
    title: 'Pool Heating & Cooling Systems',
    card: 'Pool Heating & Cooling',
    cardText: 'Install and maintain systems to keep your pool at the perfect temperature.',
    eyebrow: 'Comfort All Year Round',
    description: 'Control your pool temperature for maximum comfort in any season with efficient heating and cooling solutions.',
    points: [
      'Installation of heating and cooling systems',
      'Energy-efficient solutions',
      'Extend your swimming season',
      'Compatible with modern equipment',
      'Professional installation',
      'Reliable temperature control',
    ],
    image: up('2026/03/heating-cooling.jpg'),
    detailImage: up('2026/03/heating-cooling.jpg'),
    icon: 'thermometer',
    service: 'Pool Heating & Cooling',
  },
] as const;

export const whyChooseUs = {
  eyebrow: 'With 12 years of pool experience',
  title: 'Why Choose Us?',
  items: [
    { icon: 'award', title: '12+ Years of Pool Experience', text: 'We take pride in our dedication to our customers and are proud to share their testimonials.' },
    { icon: 'wrench', title: 'Expert Pool Repairs', text: 'We provide repair services for all pool equipment and accessories.' },
    { icon: 'medal', title: 'Quality Guarantee', text: 'Our weekly pool maintenance customers get our ‘water quality guarantee’ so sign up today.' },
    { icon: 'sparkles', title: 'Total Clean Promise', text: 'We clean your entire pool on every visit — never the “spot cleaning” shortcut some companies use to cut prices.' },
    { icon: 'users', title: 'Experienced Technicians', text: 'We employ highly skilled technicians who are dedicated to providing exceptional service.' },
    { icon: 'clipboard', title: 'Request an Estimate', text: 'Inquire today for a price quote on pool maintenance, pool repair or pool renovation.' },
  ],
};

export const aboutUs = {
  eyebrow: 'Understanding our customers',
  title: 'Your Trusted Pool Experts in Texas',
  storyTitle: 'Our Story',
  story: [
    'Crystal River Pools TX started with a simple idea, do things the right way and build something we could be proud of. Over time, we saw how often homeowners were left dealing with rushed jobs, poor communication, and work that didn’t last. That’s what pushed us to do things differently and stay directly involved in every project we take on. Today, we’ve grown through referrals and word of mouth, working with homeowners who value quality and want things done properly.',
    'To us, it’s not just about building or fixing pools, it’s about creating a space people can actually enjoy with their family and feel good about for years to come.',
  ],
  valuesTitle: 'Our Core Values',
  values: [
    'We strive to attract individuals that have high moral in their everyday lives.',
    'We are in a high service business and as such, we hire and train the best possible professionals.',
    'To maintain our high quality standards we educate, train, motivate and empower our employees at all levels.',
  ],
  image: 'https://res.cloudinary.com/dxokwgw6o/image/upload/v1774237609/tabs-img01-1_drr25u.png',
  footer:
    'Crystal River Pools TX is a family-owned company serving the Houston area, handling builds, remodels, repairs, and maintenance with a focus on quality and lasting results. Clear communication and strong referrals reflect how we work, doing things right and standing behind it.',
};

export const faq = {
  eyebrow: 'Frequently asked questions',
  title: 'Common Questions',
  items: [
    { q: 'What changes can I make to my pool?', a: 'You can upgrade your pool with resurfacing, new tiles, modern equipment, lighting, and design improvements to enhance both its look and performance.' },
    { q: 'Do you offer warranty on your work?', a: 'Yes. We stand behind our work and offer warranty coverage on selected services and equipment. Contact us for more details.' },
    { q: 'How do I know which equipment is best for my pool?', a: 'Our team evaluates your pool’s needs and recommends the most suitable equipment for optimal performance and efficiency. We work with trusted brands such as Pentair, Jandy, and Hayward, ensuring reliable and high-quality solutions.' },
    { q: 'Do I need to be at home for a service call?', a: 'In most cases, it’s not necessary. As long as our technicians have access to the pool area, we can complete the service without you being present.' },
    { q: 'Do you run service calls on the weekends?', a: 'Yes, we offer flexible scheduling, including weekend service calls depending on availability.' },
    { q: 'Is financing available on service work?', a: 'Yes. Contact our team to learn about available financing options and to schedule a free estimate.' },
  ],
};

export type GalleryItem = { src: string; city: string; alt: string };

const normCity = (c: string) => c.replace(/\s*,\s*/, ', ').replace(/^(\w+) TX$/, '$1, TX');

const g = (path: string, city: string, alt?: string): GalleryItem => ({
  src: up(path),
  city: normCity(city),
  alt: alt ?? `Pool project by Crystal River Pools in ${normCity(city)}`,
});

export const gallery: GalleryItem[] = [
  g('2026/03/ESTA.jpg', 'Katy, TX'),
  g('2026/03/banner-scaled.jpg', 'Fulshear, TX'),
  g('2026/03/5033016005612997606.jpg', 'Brookshire, TX'),
  g('2026/03/5033016005612997605.jpg', 'Richmond, TX'),
  g('2026/03/5033016005612997599.jpg', 'Katy, TX'),
  g('2026/03/THIS.jpg', 'Fulshear, TX'),
  g('2026/03/5033016005612997594.jpg', 'Brookshire, TX'),
  g('2026/03/5033016005612997589.jpg', 'Houston TX'),
  g('2026/03/5033016005612997584.jpg', 'Richmond, TX'),
  g('2026/03/5033016005612997604.jpg', 'Katy, TX'),
  g('2026/03/5033016005612997603.jpg', 'Fulshear, TX'),
  g('2026/03/5033016005612997587.jpg', 'Brookshire, TX'),
  g('2026/03/5033016005612997602.jpg', 'Houston, TX'),
  g('2026/03/5033016005612997601.jpg', 'Richmond, TX'),
  g('2026/03/5033016005612997598.jpg', 'Katy, TX'),
  g('2026/03/5033016005612997600.jpg', 'Fulshear, TX'),
  g('2026/03/5033016005612997595.jpg', 'Brookshire, TX'),
  g('2026/03/5033016005612997596.jpg', 'Houston, TX'),
  g('2026/03/5033016005612997593.jpg', 'Richmond, TX'),
  g('2026/03/5033016005612997592.jpg', 'Katy, TX'),
  g('2026/09/2.jpg', 'Katy, TX', 'Pool with fountains in Katy, TX'),
  g('2026/09/4.jpg', 'Brookshire, TX', 'Close view of a finished pool in Brookshire, TX'),
  g('2026/09/5.jpg', 'Houston TX', 'Compact backyard pool in Houston, TX'),
  g('2026/09/6.jpg', 'Richmond, TX'),
  g('2026/09/7.jpg', 'Richmond, TX'),
  g('2026/09/8.jpg', 'Houston, TX', 'Pool at night in Houston, TX'),
  g('2026/09/9.jpg', 'Richmond, TX'),
  g('2026/09/10.jpg', 'Fulshear, TX', 'White finish pool in Fulshear, TX'),
  g('2026/09/11.jpg', 'Richmond, TX'),
  g('2026/09/12.jpg', 'Katy, TX', 'Pool with cabana (bohio) in Katy, TX'),
  g('2026/09/14.jpg', 'Fulshear, TX'),
  g('2026/09/15.jpg', 'Katy, TX', 'Pool with cascade waterfall in Katy, TX'),
];
