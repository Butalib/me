import { DOCUMENT, Location } from '@angular/common';
import { Injectable, Signal, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import {
  LANGUAGES,
  buildPath,
  readLanguage,
  readPagePath,
  type Language,
  type Localized,
} from '../models/shared/language';

/** The address decides the language, so a shared link opens in the language it was copied from. */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly path = toSignal(
    inject(Router).events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => removeQuery(event.urlAfterRedirects)),
    ),
    { initialValue: removeQuery(inject(Location).path()) },
  );

  readonly language = computed<Language>(() => readLanguage(this.path()));
  readonly direction = computed(() => LANGUAGES[this.language()].direction);
  /** The open page without its language, such as `/about`. */
  readonly pagePath = computed(() => readPagePath(this.path()));
  readonly otherLanguage = computed<Language>(() => (this.language() === 'ar' ? 'en' : 'ar'));
  readonly otherLanguagePath = computed(() => buildPath(this.pagePath(), this.otherLanguage()));

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.language();
      this.document.documentElement.dir = this.direction();
    });
  }

  choose<Text>(texts: Localized<Text>): Signal<Text> {
    return computed(() => texts[this.language()]);
  }

  buildLink(pagePath: string): string {
    return buildPath(pagePath, this.language());
  }
}

function removeQuery(url: string): string {
  return url.split(/[?#]/)[0] || '/';
}
