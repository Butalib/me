import { DOCUMENT, Injectable, inject, signal } from '@angular/core';
import { DEFAULT_THEME, THEME_COLORS, THEME_STORAGE_KEY, type Theme } from '../models/layout/theme';
import { PreferenceStorageService } from './preference-storage.service';

/** `index.html` applies the stored theme before the first paint, so both read the same key. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly storage = inject(PreferenceStorageService);
  private readonly current = signal<Theme>(this.storage.read(THEME_STORAGE_KEY) === 'light' ? 'light' : DEFAULT_THEME);

  readonly theme = this.current.asReadonly();

  toggle(): void {
    const theme = this.current() === 'light' ? 'dark' : 'light';
    this.current.set(theme);
    this.storage.write(THEME_STORAGE_KEY, theme);
    this.document.documentElement.dataset['theme'] = theme;
    this.document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  }
}
