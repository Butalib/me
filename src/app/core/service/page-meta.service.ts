import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { TitleStrategy, type RouterStateSnapshot } from '@angular/router';
import type { Project } from '../models/projects/project';
import { PROJECTS } from '../models/projects/projects';
import { ARABIC_PROJECTS } from '../models/projects/projects.ar';
import { LANGUAGES, buildPath, readLanguage, readPagePath, type Language, type Localized } from '../models/shared/language';
import { HOME_IMAGE, META_TEXTS, SITE_ORIGIN, type PageMeta } from '../models/shared/page-meta';
import { buildStructuredData } from './structured-data';

const PROJECT_PATH = '/projects/';
const STRUCTURED_DATA_ID = 'structured-data';
const PROJECTS_BY_LANGUAGE: Localized<readonly Project[]> = { en: PROJECTS, ar: ARABIC_PROJECTS };
const LANGUAGE_CODES = Object.keys(LANGUAGES) as Language[];

/** Writes what search engines and shared links read, each time a page opens. */
@Injectable({ providedIn: 'root' })
export class PageMetaService extends TitleStrategy {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly pageTitle = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.write(this.describe(snapshot.url.split(/[?#]/)[0] || '/'), SITE_ORIGIN);
  }

  write(page: PageMeta, origin: string): void {
    this.pageTitle.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ name: 'robots', content: page.isListed ? 'index, follow, max-image-preview:large' : 'noindex' });
    this.meta.updateTag({ property: 'og:title', content: page.title });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:locale', content: LANGUAGES[page.language].locale });
    if (origin && page.isListed) {
      this.writeAddresses(page, origin);
    }
  }

  describe(path: string): PageMeta {
    const language = readLanguage(path);
    const pagePath = readPagePath(path);
    const { pages, missingTitle, projectTitle } = META_TEXTS[language];
    const project = findProject(pagePath, language);
    const page = project
      ? { title: projectTitle(project.title, project.category), description: project.summary }
      : pages[pagePath];
    return {
      title: page?.title ?? missingTitle,
      description: page?.description ?? pages['/'].description,
      language,
      pagePath,
      image: project ? `/og/${project.id}.jpg` : HOME_IMAGE,
      isListed: page !== undefined,
    };
  }

  /** Search engines accept only full addresses here, so these wait for the domain. */
  private writeAddresses(page: PageMeta, origin: string): void {
    const address = origin + buildPath(page.pagePath, page.language);
    this.meta.updateTag({ property: 'og:url', content: address });
    this.meta.updateTag({ property: 'og:image', content: origin + page.image });
    this.findOrCreate('link[rel="canonical"]', 'link', { rel: 'canonical' }).setAttribute('href', address);
    LANGUAGE_CODES.forEach((language) => this.linkTranslation(language, origin + buildPath(page.pagePath, language)));
    this.findOrCreate(`#${STRUCTURED_DATA_ID}`, 'script', {
      id: STRUCTURED_DATA_ID,
      type: 'application/ld+json',
    }).textContent = JSON.stringify(buildStructuredData(origin, page));
  }

  /** Tells search engines that both addresses are one page in two languages. */
  private linkTranslation(language: Language, address: string): void {
    this.findOrCreate(`link[hreflang="${language}"]`, 'link', { rel: 'alternate', hreflang: language }).setAttribute(
      'href',
      address,
    );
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

function findProject(pagePath: string, language: Language): Project | undefined {
  return PROJECTS_BY_LANGUAGE[language].find(({ id }) => pagePath === PROJECT_PATH + id);
}
