/**
 * GOC Global Network — single source of truth for all website copy.
 *
 * Every piece of text on the site comes from this file; components never hard-code copy.
 * Wording is newly written for the redesign. The facts behind it are unchanged from the
 * original website: company name, service names, figures, leadership and contact details.
 */

// Photos from the current website (see src/assets/images)
import aboutTeam from '../assets/images/about-team.jpg';
import heroTeam from '../assets/images/hero-team.jpg';

export const tbc = (hint) => ({ tbc: hint });

export const images = {
  hero: heroTeam, // original hero photo (old headline digitally removed)
  about: aboutTeam, // original About photo
  // Official portrait of Amb. Godwin Okoro: add /public/images/ceo.jpg and set '/images/ceo.jpg'.
  ceo: '',
};

export const company = {
  name: 'GOC Global Network',
  shortName: 'GOC',
  descriptor: 'Global Network',
  summary:
    'A multi-sector enterprise growing skills, opportunity and enterprise across Africa and beyond.',
  location: 'Gudu-Apo, Abuja',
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
  eyebrow: 'Abuja, Nigeria · Working across Africa and beyond',
  headline: ['We grow people,', 'lift communities', 'and help build nations.'],
  // Short statement used by the moving tagline band
  tagline: ['Growing people', 'Lifting communities', 'Building nations'],
  subheadline:
    'One network bringing together skills development, mentorship, real estate and enterprise solutions — so that growth reaches further and lasts longer.',
  primaryCta: { label: 'Explore what we do', href: '#services' },
  secondaryCta: { label: 'Speak with our team', href: '#contact' },
  focusAreas: ['Skills Development', 'Mentorship', 'Real Estate', 'Enterprise Solutions', 'Community Development'],
};

export const about = {
  eyebrow: 'Our story',
  title: 'Many sectors, one purpose: lasting growth.',
  lead:
    'GOC Global Network brings several areas of expertise under one roof, with a single aim — to help individuals rise, communities flourish and economies grow sustainably across Africa and beyond.',
  paragraphs: [
    'Our work spans mentorship, skills development, real estate and enterprise solutions. Together they open practical routes to progress and create impact that reaches across sectors.',
  ],
  focusTitle: 'Where our work is focused',
  focusAreas: [
    { icon: 'Users', label: 'Mentorship' },
    { icon: 'GraduationCap', label: 'Skills development' },
    { icon: 'Building2', label: 'Real estate' },
    { icon: 'Briefcase', label: 'Enterprise solutions' },
    { icon: 'HeartHandshake', label: 'Community development' },
  ],
};

// Figures as displayed on the existing website. Do not estimate or round.
export const statistics = [
  { value: 500, suffix: '+', label: 'Mentees guided' },
  { value: 8, suffix: '', label: 'Service sectors' },
  { value: 10, suffix: '+', label: 'Years of experience' },
  { value: 1000, suffix: '+', label: 'Lives impacted' },
];

/** The eight service categories (names unchanged); descriptions rewritten from the originals. */
export const services = {
  eyebrow: 'What we do',
  title: 'Eight sectors working as one network.',
  intro: 'Choose a sector to see how we help.',
  items: [
    {
      icon: 'GraduationCap',
      name: 'High Income Skills Development',
      description:
        'We train people in skills the market is asking for — the kind that open doors to better careers and greater financial independence.',
    },
    {
      icon: 'Users',
      name: 'Mentorship Programs',
      description:
        'Structured mentorship that pairs ambitious professionals with experienced leaders for direction, accountability and personal growth.',
    },
    {
      icon: 'BookOpen',
      name: 'Education Support & Special Needs',
      description:
        'Inclusive learning support built around every ability, so that each learner has a fair chance to succeed.',
    },
    {
      icon: 'Building2',
      name: 'Real Estate & Facility Management',
      description:
        'Considered real estate investment and facility solutions that add value and strengthen the communities around them.',
    },
    {
      icon: 'Globe2',
      name: 'Global Marketing Solutions',
      description:
        'Marketing strategy that raises a brand’s profile and reach, at home and in international markets.',
    },
    {
      icon: 'Lightbulb',
      name: 'Technopreneurship & Innovation',
      description:
        'Tools, mentorship and platforms that help technology-driven founders turn ideas into solutions that scale.',
    },
    {
      icon: 'HeartHandshake',
      name: 'Community Development & Outreach',
      description:
        'Grassroots initiatives — youth empowerment, social programmes and civic engagement — that lift communities from within.',
    },
    {
      icon: 'HardHat',
      name: 'General Contracting & Construction',
      description:
        'Infrastructure delivered with care and precision, from homes to commercial developments.',
    },
  ],
  cta: { label: 'Discuss this with our team', href: '#contact' },
};

export const leadership = {
  eyebrow: 'Leadership',
  title: 'The vision behind the network',
  ceo: {
    name: 'Amb. Godwin Okoro',
    initials: 'GO',
    role: 'CEO & Founder',
    organisation: 'GOC Global Network',
    statement:
      'An entrepreneur and strategic development advocate driven by one conviction: when people are empowered, economies grow.',
    bio: [
      'Amb. Godwin Okoro is a visionary entrepreneur and transformational leader with a deep commitment to economic empowerment and the development of human potential.',
      'As Founder and CEO, he has shaped GOC Global Network into a diversified enterprise platform connecting innovation, mentorship, enterprise development and infrastructure. Under his leadership, the network has touched thousands of lives across Africa and beyond, supporting sustainable growth in communities and industries alike.',
    ],
    quote: null,
    credentials: [],
  },
};

/** The four existing advantages (titles unchanged); text rewritten from the originals. */
export const whyChooseUs = {
  eyebrow: 'Why GOC',
  title: 'Four reasons partners choose us',
  intro: null,
  points: [
    {
      icon: 'Globe2',
      title: 'Global Network',
      text: 'An extensive web of partners, mentors and stakeholders that stretches across Africa and beyond.',
    },
    {
      icon: 'TrendingUp',
      title: 'Proven Results',
      text: 'More than ten years of measurable progress in skills development, enterprise growth and community change.',
    },
    {
      icon: 'Award',
      title: 'Expert Mentorship',
      text: 'Direct access to seasoned professionals and thought leaders who help people reach their full potential.',
    },
    {
      icon: 'Heart',
      title: 'Community Impact',
      text: 'Programmes rooted in community life that open real opportunities for young people and the underserved.',
    },
  ],
};

export const contact = {
  eyebrow: 'Contact',
  title: 'Let’s start a conversation.',
  intro: 'Call, email or visit our Abuja office — or send us a message and we’ll take it from there.',
  details: {
    phone: '+234 707 110 8647',
    email: 'gocglobalnetwork@gmail.com',
    addressLines: ['No. 45 David Ejoor Street,', 'Beside Ibeto Hotel, Gudu-Apo,', 'Abuja, Nigeria.'],
  },
  mapQuery: 'No. 45 David Ejoor Street, Gudu-Apo, Abuja, Nigeria',
  form: {
    subjects: ['General enquiry', 'Partnership', 'Services', 'Mentorship', 'Media'],
  },
};

// Social profiles — add the real URLs. Entries with an empty url show the icon without a link.
export const social = [
  { network: 'facebook', label: 'Facebook', url: '' },
  { network: 'instagram', label: 'Instagram', url: '' },
  { network: 'linkedin', label: 'LinkedIn', url: '' },
  { network: 'x', label: 'X (Twitter)', url: '' },
];

export const footer = {
  tagline: 'Growing people. Lifting communities. Building nations.',
  summary: company.summary,
  cta: { title: 'Ready to grow with us?', label: 'Get in touch', href: '#contact' },
  legal: `© ${new Date().getFullYear()} GOC Global Network. All rights reserved.`,
};
