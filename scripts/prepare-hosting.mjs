// Runs after every build: writes robots.txt, sitemap.xml and the page hosts show for a wrong address.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';

const output = new URL('../dist/portfolio-angular/', import.meta.url);
const site = new URL('browser/', output);
const { origin } = JSON.parse(readFileSync(new URL('../src/site.config.json', import.meta.url), 'utf8'));
const { routes } = JSON.parse(readFileSync(new URL('prerendered-routes.json', output), 'utf8'));

const listedPaths = Object.keys(routes).filter((path) => !path.endsWith('/404') && !isArabic(path));
const rules = ['User-agent: *', 'Allow: /'];

for (const folder of ['', 'ar/']) {
  copyFileSync(new URL(`${folder}404/index.html`, site), new URL(`${folder}404.html`, site));
}

if (origin) {
  const addresses = listedPaths.flatMap(describeAddresses);
  writeFileSync(
    new URL('sitemap.xml', site),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${addresses.join('\n')}\n</urlset>\n`,
  );
  rules.push('', `Sitemap: ${origin}/sitemap.xml`);
} else {
  console.warn('The domain is not set in src/site.config.json, so sitemap.xml and canonical links were left out.');
}

writeFileSync(new URL('robots.txt', site), `${rules.join('\n')}\n`);

function isArabic(path) {
  return path === '/ar' || path.startsWith('/ar/');
}

/** Each language has its own entry, and every entry names both. */
function describeAddresses(path) {
  const versions = { en: origin + path, ar: `${origin}/ar${path === '/' ? '' : path}` };
  const links = Object.entries(versions).map(
    ([language, address]) => `<xhtml:link rel="alternate" hreflang="${language}" href="${address}"/>`,
  );
  return Object.values(versions).map((address) => `  <url><loc>${address}</loc>${links.join('')}</url>`);
}
