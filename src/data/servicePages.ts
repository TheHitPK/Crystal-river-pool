/**
 * Content for the four service pages.
 *
 * Visibility rules preserved from the original Elementor pages:
 *  - `mobileHeading`: heading that was `hidden-desktop` (only shown below lg).
 *  - `introDesktopOnly`: intro block that was `hidden-tablet` + `hidden-mobile`
 *    (only shown on lg and up).
 */

import { up } from './media';

export type ServicePage = {
  slug: string;
  service: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  mobileHeading?: string;
  introDesktopOnly: boolean;
  intro: string[];
  features: { icon: string; title: string; text: string }[];
  projectsTitle: string;
  projects: { src: string; city: string; alt: string }[];
  why: { eyebrow: string; title: string; points: string[]; image: string };
  showReviews: boolean;
  heroImage: string;
};

const intro = [
  'Most of our summer memories are made in our pool — swimming, playing, jumping, running (even when you weren’t supposed to) fill our warmest days.',
  'None of this fun would be possible without a professional pool maintenance and repair service like ours. We want you to enjoy your pool without worrying about its maintenance.',
];

const p = (path: string, city: string, label: string) => ({
  src: up(`2026/03/${path}`),
  city,
  alt: `${label} project in ${city}`,
});

export const servicePages: ServicePage[] = [
  {
    slug: 'pool-construction',
    service: 'Pool Construction',
    metaTitle: 'Pool Construction in Katy, Fulshear & Brookshire, TX',
    metaDescription:
      'Custom pool design and construction in Katy, Fulshear, Brookshire, Houston and Richmond, TX. Quality materials, clear communication, no long waiting list.',
    eyebrow: 'Custom Pool Design',
    heading: 'Pool Construction Services',
    mobileHeading: 'Pool Construction in Katy, Fulshear & Brookshire, TX',
    introDesktopOnly: true,
    intro,
    features: [
      { icon: 'eye', title: 'Custom Design', text: 'We create pool designs tailored to your space, style, and needs.' },
      { icon: 'wrench', title: 'Professional Installation', text: 'Built with quality materials and expert craftsmanship for long-lasting results.' },
    ],
    projectsTitle: 'Construction Projects',
    projects: [
      p('construccion-3-1.jpg', 'Katy, TX', 'Pool construction'),
      p('construccion-4.jpg', 'Fulshear, TX', 'Pool construction'),
      p('construccion-2.jpg', 'Brookshire, TX', 'Pool construction'),
      { src: up('2026/03/construccion-1.jpg'), city: 'New Residential Pool', alt: 'New residential pool construction' },
    ],
    why: {
      eyebrow: 'Built with quality. Backed with experience',
      title: 'Why Choose Us To Build Your Pool',
      points: [
        'Over a decade of hands-on pool industry experience.',
        'Quality equipment and materials from trusted industry brands.',
        'Clear communication and updates throughout every stage of construction.',
        'Personalized designs built around your backyard, needs, and lifestyle.',
        'No long waiting list — we’re ready to get your project moving.',
        'Complete pool orientation and start-up included when your project is finished.',
      ],
      image: up('2026/03/5041932546698054620.jpg'),
    },
    showReviews: true,
    heroImage: up('2026/03/construccion.jpg'),
  },
  {
    slug: 'pool-maintenance',
    service: 'Pool Maintenance',
    metaTitle: 'Pool Cleaning & Maintenance in Katy, Fulshear & Houston, TX',
    metaDescription:
      'Scheduled pool cleaning, water treatment and preventative care in Katy, Fulshear, Brookshire, Houston and Richmond, TX. Clean, safe, ready-to-use pools.',
    eyebrow: 'Professional Pool Maintenance',
    heading: 'Pool Cleaning & Maintenance',
    introDesktopOnly: false,
    intro,
    features: [
      { icon: 'wrench', title: 'Regular Cleaning', text: 'We keep your pool clean, balanced, and ready to enjoy with scheduled maintenance services.' },
      { icon: 'droplets', title: 'Water Treatment', text: 'Proper chemical balancing to ensure safe, clear, and healthy water at all times.' },
    ],
    projectsTitle: 'Maintenance Projects',
    projects: [
      p('Maintenace-3-1.jpg', 'Katy, TX', 'Pool maintenance'),
      p('Maintenace-1.jpg', 'Fulshear, TX', 'Pool maintenance'),
      p('Maintenace-2.jpg', 'Brookshire, TX', 'Pool maintenance'),
      p('Maintenace-4-1.jpg', 'Brookshire, TX', 'Pool maintenance'),
    ],
    why: {
      eyebrow: 'Consistent, reliable, professional',
      title: 'Why Choose Our Pool Maintenance Services',
      points: [
        'Regular cleaning and water balancing.',
        'Preventative care to avoid costly repairs.',
        'Experienced and detail-oriented technicians.',
        'Flexible maintenance schedules.',
        'Clean, safe, and ready-to-use pools.',
        'Peace of mind all year round.',
      ],
      image: up('2026/03/image_pool_cleaning_maintenance_kit_vacuum_cleaner_ph_test_leaf-scaled.jpg'),
    },
    showReviews: false,
    heroImage: up('2026/03/mantenimiento.jpg'),
  },
  {
    slug: 'pool-remodeling',
    service: 'Pool Remodeling',
    metaTitle: 'Pool Remodeling & Renovation in Katy, Fulshear & Houston, TX',
    metaDescription:
      'Pool resurfacing, tile upgrades, lighting and modern enhancements in Katy, Fulshear, Brookshire, Houston and Richmond, TX.',
    eyebrow: 'Upgrade Your Pool',
    heading: 'Pool Remodeling & Renovation',
    introDesktopOnly: false,
    intro,
    features: [
      { icon: 'shovel', title: 'Surface & Tile Upgrades', text: 'Replace worn finishes, tiles, and surfaces to refresh your pool’s look.' },
      { icon: 'sparkles', title: 'Modern Enhancements', text: 'Add lighting, features, and design upgrades to improve style and functionality.' },
    ],
    projectsTitle: 'Remodeling Projects',
    projects: [
      p('Remodeling-1.jpg', 'Katy, TX', 'Pool remodeling'),
      p('Remodeling-4.jpg', 'Fulshear, TX', 'Pool remodeling'),
      p('Remodeling-3.jpg', 'Brookshire, TX', 'Pool remodeling'),
      p('Remodeling-2.jpg', 'Brookshire, TX', 'Pool remodeling'),
    ],
    why: {
      eyebrow: 'Reliable, modern, professional',
      title: 'Why Choose Us for Your Pool Remodeling',
      points: [
        'Transform outdated pools into modern spaces.',
        'High-end finishes and upgrade options.',
        'Improved functionality and aesthetics.',
        'Expert recommendations based on your needs.',
        'Clean and efficient remodeling process.',
        'Results that increase comfort and value.',
      ],
      image: up('2026/03/6269.jpg'),
    },
    showReviews: false,
    heroImage: up('2026/03/remodeling.jpg'),
  },
  {
    slug: 'pool-repair',
    service: 'Pool Repairs',
    metaTitle: 'Pool Repair in Katy, Fulshear & Brookshire, TX',
    metaDescription:
      'Pool equipment and system repairs, leak detection and structural fixes in Katy, Fulshear, Brookshire, Houston and Richmond, TX.',
    eyebrow: 'Fast & Reliable Solutions',
    heading: 'Pool Equipment & System Repairs',
    mobileHeading: 'Pool Repair in Katy, Fulshear & Brookshire, TX',
    introDesktopOnly: true,
    intro,
    features: [
      { icon: 'settings', title: 'Equipment Repair', text: 'We fix pumps, filters, heaters, and other essential pool systems.' },
      { icon: 'search', title: 'Leak Detection', text: 'Identify and repair leaks to prevent damage and water loss.' },
    ],
    projectsTitle: 'Repair Projects',
    projects: [
      p('Repair-4.jpg', 'Katy, TX', 'Pool repair'),
      p('Repair-3.jpg', 'Fulshear, TX', 'Pool repair'),
      p('Repair-2.jpg', 'Brookshire, TX', 'Pool repair'),
      p('Repair-1.jpg', 'Brookshire, TX', 'Pool repair'),
    ],
    why: {
      eyebrow: 'Fast, reliable, professional',
      title: 'Why Trust Us for Pool Repairs',
      points: [
        'Accurate diagnosis of pool issues.',
        'Fast and reliable repair solutions.',
        'Expertise in pumps, filters, and systems.',
        'Leak detection and structural fixes.',
        'Use of quality replacement parts.',
        'Service you can depend on.',
      ],
      image: up('2026/03/equipment-repair.jpg'),
    },
    showReviews: true,
    heroImage: up('2026/03/repair-5.jpg'),
  },
];
