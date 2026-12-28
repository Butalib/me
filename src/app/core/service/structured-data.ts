import { profile } from '../models/profile/profile';
import { buildPath } from '../models/shared/language';
import { META_TEXTS, SITE_NAME, type PageMeta } from '../models/shared/page-meta';

type SchemaNode = Record<string, unknown>;

/** Describes the person, the site and the page to search engines, in the schema.org vocabulary. */
export function buildStructuredData(origin: string, page: PageMeta): SchemaNode {
  const nodes = [describePerson(origin), describeSite(origin), describePage(origin, page)];
  return {
    '@context': 'https://schema.org',
    '@graph': page.pagePath.startsWith('/projects/') ? [...nodes, describeTrail(origin, page)] : nodes,
  };
}

function describePerson(origin: string): SchemaNode {
  return {
    '@type': 'Person',
    '@id': `${origin}/#person`,
    name: profile.name,
    alternateName: 'Ahmed Kamal',
    jobTitle: profile.role,
    url: `${origin}/`,
    image: `${origin}/ahmed/portrait-720.webp`,
    address: { '@type': 'PostalAddress', addressLocality: 'Meet Ghamr', addressCountry: 'EG' },
    knowsAbout: ['Angular', 'React', 'TypeScript', 'RxJS', 'NestJS', 'Express', 'SQL', 'MongoDB', 'REST APIs'],
    sameAs: [profile.linkedInUrl, profile.githubUrl],
  };
}

function describeSite(origin: string): SchemaNode {
  return {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    name: SITE_NAME,
    url: `${origin}/`,
    inLanguage: ['en', 'ar'],
    publisher: { '@id': `${origin}/#person` },
  };
}

function describePage(origin: string, page: PageMeta): SchemaNode {
  const isAbout = page.pagePath === '/about';
  const address = origin + buildPath(page.pagePath, page.language);
  return {
    '@type': isAbout ? 'ProfilePage' : 'WebPage',
    '@id': address,
    url: address,
    inLanguage: page.language,
    name: page.title,
    description: page.description,
    primaryImageOfPage: origin + page.image,
    isPartOf: { '@id': `${origin}/#website` },
    [isAbout ? 'mainEntity' : 'about']: { '@id': `${origin}/#person` },
  };
}

function describeTrail(origin: string, page: PageMeta): SchemaNode {
  const trail = [
    { name: META_TEXTS[page.language].pages['/projects'].title, item: origin + buildPath('/projects', page.language) },
    { name: page.title, item: origin + buildPath(page.pagePath, page.language) },
  ];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, index) => ({ '@type': 'ListItem', position: index + 1, ...step })),
  };
}
