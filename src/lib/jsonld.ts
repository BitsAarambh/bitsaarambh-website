import { SITE, AUTHOR } from '@/consts';

const base = SITE.url;

/** Person + Organization graph describing the practice. Used site-wide. */
export function personOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${base}/#person`,
        name: AUTHOR.founder,
        jobTitle: AUTHOR.jobTitle,
        email: `mailto:${AUTHOR.email}`,
        url: base,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Pune',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
        knowsAbout: [
          'Java',
          'Spring Boot',
          'Microservices',
          'Apache Camel',
          'AWS',
          'Serverless',
          'Cloud-native development',
          'Backend engineering',
        ],
        sameAs: Object.values(AUTHOR.social),
        worksFor: { '@id': `${base}/#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${base}/#organization`,
        name: SITE.name,
        url: base,
        description: SITE.description,
        founder: { '@id': `${base}/#person` },
        sameAs: Object.values(AUTHOR.social),
      },
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: base,
        name: SITE.name,
        description: SITE.description,
        publisher: { '@id': `${base}/#organization` },
      },
    ],
  };
}

interface ArticleInput {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  tags?: string[];
}

/** Article schema for a blog post. */
export function articleSchema(input: ArticleInput): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    url: input.url,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    ...(input.image ? { image: input.image } : {}),
    ...(input.tags?.length ? { keywords: input.tags.join(', ') } : {}),
    author: { '@type': 'Person', name: AUTHOR.founder, url: base },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: base,
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': input.url },
  };
}

/** BreadcrumbList for nested pages. Pass ordered [name, path] pairs. */
export function breadcrumbSchema(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(item.path, base).toString(),
    })),
  };
}
