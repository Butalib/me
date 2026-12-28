import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { TitleStrategy, type RouterStateSnapshot } from '@angular/router';
import { HOME_IMAGE, PAGE_DESCRIPTIONS, SITE_NAME, SITE_ORIGIN, type PageMeta } from '../models/shared/page-meta';
import { ProjectsService } from './projects.service';
import { buildStructuredData } from './structured-data';

const PROJECT_PATH = '/projects/';
const STRUCTURED_DATA_ID = 'structured-data';

/** Writes what search engines and shared links read, each time a page opens. */
@Injectable({ providedIn: 'root' })
export class PageMetaService extends TitleStrategy {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly pageTitle = inject(Title);
  private readonly projects = inject(ProjectsService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.write(this.describe(snapshot.url.split(/[?#]/)[0] || '/', this.buildTitle(snapshot) ?? SITE_NAME), SITE_ORIGIN);
  }

  write(page: PageMeta, origin: string): void {
    this.pageTitle.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ name: 'robots', content: page.isListed ? 'index, follow, max-image-preview:large' : 'noindex' });
    this.meta.updateTag({ property: 'og:title', content: page.title });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    if (origin && page.isListed) {
      this.writeAddresses(page, origin);
    }
  }

  describe(path: string, title: string): PageMeta {
    const project = path.startsWith(PROJECT_PATH) ? this.projects.find(path.slice(PROJECT_PATH.length)) : undefined;
    const description = project?.summary ?? PAGE_DESCRIPTIONS[path];
    return {
      title,
      path,
      description: description ?? PAGE_DESCRIPTIONS['/'],
      image: project ? `/og/${project.id}.jpg` : HOME_IMAGE,
      isListed: description !== undefined,
    };
  }

  /** Search engines accept only full addresses here, so these wait for the domain. */
  private writeAddresses(page: PageMeta, origin: string): void {
    this.meta.updateTag({ property: 'og:url', content: origin + page.path });
    this.meta.updateTag({ property: 'og:image', content: origin + page.image });
    this.findOrCreate('link[rel="canonical"]', 'link', { rel: 'canonical' }).setAttribute('href', origin + page.path);
    this.findOrCreate(`#${STRUCTURED_DATA_ID}`, 'script', {
      id: STRUCTURED_DATA_ID,
      type: 'application/ld+json',
    }).textContent = JSON.stringify(buildStructuredData(origin, page));
  }

  private findOrCreate(selector: string, tagName: string, attributes: Record<string, string>): Element {
    const existing = this.document.head.querySelector(selector);
    if (existing) {
      return existing;
    }
    const element = this.document.createElement(tagName);
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
    return this.document.head.appendChild(element);
  }
}
