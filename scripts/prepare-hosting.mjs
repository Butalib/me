// Runs after every build: writes robots.txt, sitemap.xml and the page hosts show for a wrong address.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';

const output = new URL('../dist/portfolio-angular/', import.meta.url);
const site = new URL('browser/', output);
const { origin } = JSON.parse(readFileSync(new URL('../src/site.config.json', import.meta.url), 'utf8'));
const { routes } = JSON.parse(readFileSync(new URL('prerendered-routes.json', output), 'utf8'));

const listedPaths = Object.keys(routes).filter((path) => path !== '/404');
const rules = ['User-agent: *', 'Allow: /'];

copyFileSync(new URL('404/index.html', site), new URL('404.html', site));

if (origin) {
  const addresses = listedPaths.map((path) => `  <url><loc>${origin}${path}</loc></url>`);
  writeFileSync(
    new URL('sitemap.xml', site),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${addresses.join('\n')}\n</urlset>\n`,
  );
  rules.push('', `Sitemap: ${origin}/sitemap.xml`);
} else {
  console.warn('The domain is not set in src/site.config.json, so sitemap.xml and canonical links were left out.');
}

writeFileSync(new URL('robots.txt', site), `${rules.join('\n')}\n`);
