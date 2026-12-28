import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', children: [] }])] });
  });

  afterEach(() => {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  });

  async function openPage(url: string): Promise<LanguageService> {
    const language = TestBed.inject(LanguageService);
    await TestBed.inject(Router).navigateByUrl(url);
    TestBed.tick();
    return language;
  }

  it('turns the page around in Arabic', async () => {
    const language = await openPage('/ar/about');
    expect(language.language()).toBe('ar');
    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
  });

  it('offers the open page in the other language', async () => {
    expect((await openPage('/projects/zubair?from=cv')).otherLanguagePath()).toBe('/ar/projects/zubair');
    expect((await openPage('/ar/projects/zubair')).otherLanguagePath()).toBe('/projects/zubair');
    expect((await openPage('/')).otherLanguagePath()).toBe('/ar');
    expect((await openPage('/ar')).otherLanguagePath()).toBe('/');
  });

  it('keeps links in the open language', async () => {
    const language = await openPage('/ar/skills');
    expect(language.buildLink('/')).toBe('/ar');
    expect(language.buildLink('/contact')).toBe('/ar/contact');
  });

  it('does not take an English page that starts with the same letters for an Arabic one', async () => {
    expect((await openPage('/archive')).language()).toBe('en');
  });
});
