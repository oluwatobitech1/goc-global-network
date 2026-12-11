/**
 * GOC Global Network — single source of truth for all website copy.
 *
 * HOW TO USE
 * - Every piece of text on the site comes from this file. Components never hard-code copy.
 * - Values written as tbc('…') are placeholders for content that must be copied
 *   word-for-word from the current website (gocglobalnetwork.lovable.app).
 *   They render with a dashed underline so nothing unconfirmed can go live unnoticed.
 *   Replace tbc('…') with a plain string once the real text is pasted in.
 * - Verified from the live site's metadata: company name and the core business message.
 * - Supplied in the brief: CEO name (Amb. Godwin Okoro) and the eight-category services structure.
 */

// Photos taken from the current website (see src/assets/images)
import aboutTeam from '../assets/images/about-team.jpg';
import heroTeam from '../assets/images/hero-team.jpg';

export const tbc = (hint) => ({ tbc: hint });

// Photography (Unsplash, free licence). Swap for GOC's own photography when available.
// Each photo carries a srcSet so phones download a small file and large screens a sharp one.
// For local files use a plain path instead, e.g. hero: '/images/hero.jpg'.
const unsplash = (id, widths) => {
  const url = (w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=78`;
  return {
    src: url(widths[Math.floor(widths.length / 2)]),
    srcSet: widths.map((w) => `${url(w)} ${w}w`).join(', '),
  };
};

export const images = {
  // From the current website's hero (headline text digitally removed)
  hero: heroTeam,
  // From the current website's About section
  about: aboutTeam,
  whyChooseUs: unsplash('photo-1477959858617-67f85cf4f1df', [640, 1024, 1600, 2400]),
  // Official portrait of Amb. Godwin Okoro: add the file to /public/images/ceo.jpg,
  // then set this to '/images/ceo.jpg'. Until then a monogram plate is shown (no broken request).
  ceo: '',
};

export const company = {
  name: 'GOC Global Network',
  shortName: 'GOC',
  descriptor: 'Global Network',
  // From the live site's meta description
  summary:
    'A dynamic multi-sector enterprise empowering individuals, transforming communities and building sustainable economic ecosystems across Africa and beyond.',
};

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  eyebrow: 'Multi-sector enterprise · Africa and beyond',
  // Supplied headline and description (Stage 2 brief)
  headline: ['Empowering People.', 'Transforming Communities.', 'Building Nations.'],
  subheadline: 'A Global Leader in Skills Development, Real Estate, Mentorship & Enterprise Solutions.',
  // The four focus areas named in the description, shown in the band under the hero
  focusAreas: ['Skills Development', 'Real Estate', 'Mentorship', 'Enterprise Solutions'],
  primaryCta: { label: 'Discover More', href: '#about' },
  secondaryCta: { label: 'Contact Us', href: '#contact' },
};

export const about = {
  // Copy as on the current website
  eyebrow: 'About us',
  title: 'Who We Are',
  lead:
    'GOC Global Network is a dynamic multi-sector enterprise committed to empowering individuals, transforming communities and building sustainable economic ecosystems across Africa and beyond.',
  paragraphs: [
    'With a focus on mentorship, skills development, real estate, and enterprise solutions, we create pathways for sustainable growth and meaningful impact across diverse sectors.',
  ],
  focusTitle: 'Where we focus',
  focusAreas: [
    { icon: 'Users', label: 'Mentorship' },
    { icon: 'GraduationCap', label: 'Skills development' },
    { icon: 'Building2', label: 'Real estate' },
    { icon: 'Briefcase', label: 'Enterprise solutions' },
    { icon: 'HeartHandshake', label: 'Community development' },
  ],
};

// Figures as displayed on the existing website (Stage 3 brief). Do not estimate or round.
export const statistics = [
  { value: 500, suffix: '+', label: 'Mentees' },
  { value: 8, suffix: '', label: 'Service Sectors' },
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 1000, suffix: '+', label: 'Lives Impacted' },
];

/**
 * Services — the eight existing service categories.
 * icon: any Lucide icon name exported from src/components/ui/icons.js
 */
/**
 * Services — the eight existing service categories, names, descriptions and icons
 * as on the current website.
 * icon: a name registered in src/components/ui/icons.jsx
 */
export const services = {
  eyebrow: 'What we do',
  title: 'Our Services',
  intro: null,
  items: [
    {
      icon: 'GraduationCap',
      name: 'High Income Skills Development',
      description:
        'Equipping individuals with market-relevant, high-demand skills that drive financial independence and career growth.',
    },
    {
      icon: 'Users',
      name: 'Mentorship Programs',
      description:
        'Structured mentorship connecting aspiring professionals with seasoned leaders for guidance and personal development.',
    },
    {
      icon: 'BookOpen',
      name: 'Education Support & Special Needs',
      description:
        'Inclusive educational programs that support learners of all abilities, fostering equal opportunity in learning.',
    },
    {
      icon: 'Building2',
      name: 'Real Estate & Facility Management',
      description:
        'Strategic real estate investments and facility solutions that drive community development and value creation.',
    },
    {
      icon: 'Globe2',
      name: 'Global Marketing Solutions',
      description:
        'Comprehensive marketing strategies that amplify brand presence across local and international markets.',
    },
    {
      icon: 'Lightbulb',
      name: 'Technopreneurship & Innovation',
      description:
        'Empowering tech-driven entrepreneurs with tools, mentorship, and platforms to build scalable solutions.',
    },
    {
      icon: 'HeartHandshake',
      name: 'Community Development & Outreach',
      description:
        'Grassroots programs that uplift communities through youth empowerment, social programs, and civic engagement.',
    },
    {
      icon: 'HardHat',
      name: 'General Contracting & Construction',
      description:
        'Delivering quality infrastructure projects with precision, from residential builds to commercial developments.',
    },
  ],
  cta: { label: 'Discuss a service with our team', href: '#contact' },
};

export const leadership = {
  eyebrow: 'Our leader',
  title: 'Meet Our CEO',
  ceo: {
    name: 'Amb. Godwin Okoro',
    initials: 'GO',
    role: 'CEO & Founder',
    organisation: 'GOC Global Network',
    // Biography as on the current website
    bio: [
      'Godwin Okoro is a visionary entrepreneur, transformational leader and strategic development advocate with a passion for economic empowerment and human capital advancement.',
      'Founder and CEO of GOC Global Network, he has built a diversified enterprise platform bridging innovation, mentorship, enterprise development and infrastructure solutions. His leadership has impacted thousands of lives across Africa and beyond, driving sustainable growth in communities and industries alike.',
    ],
    // Optional. Leave null / [] unless the current site shows them. Never add unlisted achievements.
    quote: null,
    credentials: [],
  },
};

/** Why Choose Us — the four existing advantages, text and icons as on the current website. */
export const whyChooseUs = {
  eyebrow: 'Our advantage',
  title: 'Why Choose Us',
  intro: null, // optional introductory line
  points: [
    {
      icon: 'Globe2',
      title: 'Global Network',
      text: 'A far-reaching network of partners, mentors and stakeholders across Africa and beyond.',
    },
    {
      icon: 'TrendingUp',
      title: 'Proven Results',
      text: 'Over a decade of measurable impact in skills development, enterprise growth and community transformation.',
    },
    {
      icon: 'Award',
      title: 'Expert Mentorship',
      text: 'Access to seasoned professionals and thought leaders who guide individuals to their fullest potential.',
    },
    {
      icon: 'Heart',
      title: 'Community Impact',
      text: 'Deep roots in community development, empowering youth and underserved populations through actionable programs.',
    },
  ],
};

export const contact = {
  eyebrow: 'Get in touch',
  title: 'Contact Us',
  intro: null,
  // Existing contact information (Stage 5 brief)
  details: {
    phone: '+234 707 110 8647',
    email: 'gocglobalnetwork@gmail.com',
    addressLines: ['No. 45 David Ejoor Street,', 'Beside Ibeto Hotel, Gudu-Apo,', 'Abuja, Nigeria.'],
  },
  // Used for the map embed and the "Get directions" link
  mapQuery: 'No. 45 David Ejoor Street, Gudu-Apo, Abuja, Nigeria',
  form: {
    subjects: ['General enquiry', 'Partnership', 'Services', 'Mentorship', 'Media'],
  },
};

// Social profiles — add the real URLs. Entries with an empty url are shown as inactive.
export const social = [
  { network: 'facebook', label: 'Facebook', url: '' },
  { network: 'instagram', label: 'Instagram', url: '' },
  { network: 'linkedin', label: 'LinkedIn', url: '' },
  { network: 'x', label: 'X (Twitter)', url: '' },
];

export const footer = {
  tagline: 'Empowering People. Transforming Communities. Building Nations.',
  summary: company.summary,
  legal: `© ${new Date().getFullYear()} GOC Global Network. All rights reserved.`,
};
