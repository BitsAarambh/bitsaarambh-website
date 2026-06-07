/**
 * Site-wide configuration and constants.
 * Update these values to rebrand the site.
 */

export const SITE = {
  /** Canonical production URL — update before deploying. */
  url: 'https://bitsaarambh.com',
  name: 'BitsAarambh',
  /** Short tagline used in the header and meta. */
  tagline: 'Senior software engineering & contracting',
  /** Default meta description used as a fallback. */
  description:
    'BitsAarambh is the software-development and contracting practice of Dhiraj Pandit — a senior engineer with 10 years across banking, insurance, logistics, and SaaS. Java/Spring Boot, microservices, Apache Camel, and AWS serverless integration.',
  /** Default Open Graph image (lives in /public). Replace the SVG placeholder
   * with a 1200×630 PNG/JPG for the widest social-platform support. */
  defaultOgImage: '/og-default.svg',
  locale: 'en_US',
  lang: 'en',
} as const;

/** The person behind the practice — powers Person/Organization JSON-LD. */
export const AUTHOR = {
  name: 'BitsAarambh',
  founder: 'Dhiraj Pandit',
  jobTitle: 'Senior Software Engineer',
  email: 'dhirajpandit2@gmail.com',
  location: 'Pune, Maharashtra, India',
  /** Twitter/X handle for Twitter Card meta. */
  twitter: '@dhirupandit72',
  social: {
    github: 'https://github.com/Dhirajpandit',
    linkedin: 'https://www.linkedin.com/in/dhiraj-pandit-42478162/',
    x: 'https://x.com/dhirupandit72',
  },
} as const;

/** Primary navigation links. */
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/blog', label: 'Blog' },
  { href: '/tools', label: 'Tools' },
  { href: '/certifications', label: 'Certifications' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

/** Services summarised on the home page. */
export const SERVICES = [
  {
    title: 'Backend & Microservices',
    description:
      'Java 21 / Spring Boot services, Apache Camel integrations, and secure REST APIs built for banking-grade reliability.',
  },
  {
    title: 'Cloud & Serverless Integration',
    description:
      'Event-driven AWS integrations with Lambda, API Gateway, Step Functions, EventBridge, SNS/SQS, and CDK — connecting systems end to end.',
  },
  {
    title: 'Platform Modernization',
    description:
      'Monolith-to-microservices migration and orchestration with Nomad, Podman, Consul, Puppet, Docker, and Kubernetes.',
  },
] as const;

/**
 * Web3Forms access key for the contact form.
 * Create a free key at https://web3forms.com and paste it here (it is safe to expose).
 * Leave empty to fall back to a mailto link.
 */
export const WEB3FORMS_ACCESS_KEY = '';
