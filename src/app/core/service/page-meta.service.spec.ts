import { TestBed } from '@angular/core/testing';
import { PROJECTS } from '../models/projects/projects';
import { PAGE_DESCRIPTIONS } from '../models/shared/page-meta';
import { PageMetaService } from './page-meta.service';

const ORIGIN = 'https://example.com';

describe('PageMetaService', () => {
  const readMeta = (selector: string): string | null | undefined =>
    document.head.querySelector(`meta[${selector}]`)?.getAttribute('content');

  afterEach(() => document.head.querySelectorAll('meta, script, link[rel="canonical"]').forEach((tag) => tag.remove()));

  it('describes a project page with its own summary, picture and address', () => {
    const service = TestBed.inject(PageMetaService);
    service.write(service.describe('/projects/zubair', 'Zubair'), ORIGIN);
    expect(readMeta('name="description"')).toContain('Arabic care store');
    expect(readMeta('property="og:image"')).toBe(`${ORIGIN}/og/zubair.jpg`);
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${ORIGIN}/projects/zubair`);
  });

  it('keeps one canonical link and valid structured data after moving between pages', () => {
    const service = TestBed.inject(PageMetaService);
    service.write(service.describe('/projects/zubair', 'Zubair'), ORIGIN);
    service.write(service.describe('/about', 'About'), ORIGIN);
    expect(document.head.querySelectorAll('link[rel="canonical"]').length).toBe(1);
    const data = JSON.parse(document.getElementById('structured-data')?.textContent ?? '') as { '@graph': { '@type': string }[] };
    expect(data['@graph'].map((node) => node['@type'])).toEqual(['Person', 'WebSite', 'ProfilePage']);
  });

  it('keeps unknown pages out of search results', () => {
    const service = TestBed.inject(PageMetaService);
    service.write(service.describe('/projects/unknown', 'Missing'), ORIGIN);
    expect(readMeta('name="robots"')).toBe('noindex');
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });

  it('writes no address before the domain is connected', () => {
    const service = TestBed.inject(PageMetaService);
    service.write(service.describe('/', 'Home'), '');
    expect(document.head.querySelector('link[rel="canonical"], meta[property="og:url"]')).toBeNull();
  });

  it('has descriptions that fit a search result', () => {
    const descriptions = [...Object.values(PAGE_DESCRIPTIONS), ...PROJECTS.map(({ summary }) => summary)];
    descriptions.forEach((text) => expect(text.length).toBeLessThanOrEqual(160));
  });
});
