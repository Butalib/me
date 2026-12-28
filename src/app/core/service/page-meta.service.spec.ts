import { TestBed } from '@angular/core/testing';
import { PROJECTS } from '../models/projects/projects';
import { ARABIC_PROJECTS } from '../models/projects/projects.ar';
import { META_TEXTS } from '../models/shared/page-meta';
import { PageMetaService } from './page-meta.service';

const ORIGIN = 'https://example.com';

describe('PageMetaService', () => {
  const readMeta = (selector: string): string | null | undefined =>
    document.head.querySelector(`meta[${selector}]`)?.getAttribute('content');

  afterEach(() => document.head.querySelectorAll('meta, script, link[rel="canonical"], link[hreflang]').forEach((tag) => tag.remove()));

  it('describes a project page with its own summary, picture and address', () => {
    const service = TestBed.inject(PageMetaService);
    service.write(service.describe('/projects/zubair'), ORIGIN);
    expect(readMeta('name="description"')).toContain('Arabic care store where customers');
    expect(readMeta('property="og:image"')).toBe(`${ORIGIN}/og/zubair.jpg`);
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${ORIGIN}/projects/zubair`);
  });

  it('keeps one canonical link and valid structured data after moving between pages', () => {
    const service = TestBed.inject(PageMetaService);
    service.write(service.describe('/projects/zubair'), ORIGIN);
    service.write(service.describe('/about'), ORIGIN);
    expect(document.head.querySelectorAll('link[rel="canonical"]').length).toBe(1);
    const data = JSON.parse(document.getElementById('structured-data')?.textContent ?? '') as { '@graph': { '@type': string }[] };
    expect(data['@graph'].map((node) => node['@type'])).toEqual(['Person', 'WebSite', 'ProfilePage']);
  });

  it('gives an Arabic page its own words and address, and names the English one', () => {
    const service = TestBed.inject(PageMetaService);
    service.write(service.describe('/ar/projects/hotel'), ORIGIN);
    const readLink = (selector: string) => document.head.querySelector(`link[${selector}]`)?.getAttribute('href');
    expect(document.title).toBe('فنادق، صفحة تعريفية لمنتج، أحمد كمال');
    expect(readMeta('property="og:locale"')).toBe('ar_EG');
    expect(readLink('rel="canonical"')).toBe(`${ORIGIN}/ar/projects/hotel`);
    expect(readLink('hreflang="en"')).toBe(`${ORIGIN}/projects/hotel`);
    expect(readLink('hreflang="ar"')).toBe(`${ORIGIN}/ar/projects/hotel`);
  });

  it('keeps unknown pages out of search results', () => {
    const service = TestBed.inject(PageMetaService);
    service.write(service.describe('/projects/unknown'), ORIGIN);
    expect(readMeta('name="robots"')).toBe('noindex');
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });

  it('writes no address before the domain is connected', () => {
    const service = TestBed.inject(PageMetaService);
    service.write(service.describe('/'), '');
    expect(document.head.querySelector('link[rel="canonical"], meta[property="og:url"]')).toBeNull();
  });

  it('has descriptions that fit a search result', () => {
    const pages = Object.values(META_TEXTS).flatMap((texts) => Object.values(texts.pages));
    const descriptions = [...pages.map(({ description }) => description), ...[...PROJECTS, ...ARABIC_PROJECTS].map(({ summary }) => summary)];
    descriptions.forEach((text) => expect(text.length).toBeLessThanOrEqual(160));
  });
});
