import { profile } from '../models/profile/profile';
import { SITE_NAME, type PageMeta } from '../models/shared/page-meta';

type SchemaNode = Record<string, unknown>;

/** Describes the person, the site and the page to search engines, in the schema.org vocabulary. */
export function buildStructuredData(origin: string, page: PageMeta): SchemaNode {
  const nodes = [describePerson(origin), describeSite(origin), describePage(origin, page)];
  return {
    '@context': 'https://schema.org',
    '@graph': page.path.startsWith('/projects/') ? [...nodes, describeTrail(origin, page)] : nodes,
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
    image: `${origin}/ahmed/gym-960.webp`,
    address: { '@type': 'PostalAddress', addressLocality: 'Meet Ghamr', addressCountry: 'EG' },
    knowsAbout: ['Angular', 'TypeScript', 'RxJS', 'NestJS', 'Express', 'SQL', 'MongoDB', 'REST APIs'],
    sameAs: [profile.linkedInUrl, profile.githubUrl],
  };
}

function describeSite(origin: string): SchemaNode {
  return {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    name: SITE_NAME,
    url: `${origin}/`,
    inLanguage: 'en',
    publisher: { '@id': `${origin}/#person` },
  };
}

function describePage(origin: string, page: PageMeta): SchemaNode {
  return {
    '@type': page.path === '/about' ? 'ProfilePage' : 'WebPage',
    '@id': origin + page.path,
    url: origin + page.path,
    name: page.title,
    description: page.description,
    primaryImageOfPage: origin + page.image,
    isPartOf: { '@id': `${origin}/#website` },
    [page.path === '/about' ? 'mainEntity' : 'about']: { '@id': `${origin}/#person` },
  };
}

function describeTrail(origin: string, page: PageMeta): SchemaNode {
  const trail = [
    { name: 'Projects', item: `${origin}/projects` },
    { name: page.title, item: origin + page.path },
  ];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, index) => ({ '@type': 'ListItem', position: index + 1, ...step })),
  };
}
