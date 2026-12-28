import { DOCUMENT, DestroyRef, Injectable, computed, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent } from 'rxjs';
import { LIGHT_THEME_QUERY, THEME_COLORS, THEME_STORAGE_KEY, type Theme } from '../models/layout/theme';
import { PreferenceStorageService } from './preference-storage.service';

/** Follows the device until the visitor picks the other theme. `index.html` applies the same rule before the first paint. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly storage = inject(PreferenceStorageService);
  private readonly query = this.document.defaultView?.matchMedia?.(LIGHT_THEME_QUERY) ?? null;
  private readonly device = signal<Theme>(this.readDevice());
  private readonly choice = signal<Theme | null>(this.readChoice());

  readonly theme = computed(() => this.choice() ?? this.device());

  constructor() {
    if (this.query) {
      fromEvent(this.query, 'change')
        .pipe(takeUntilDestroyed(inject(DestroyRef)))
        .subscribe(() => this.device.set(this.readDevice()));
      effect(() => this.apply(this.theme()));
    }
  }

  /** Going back to the theme of the device also goes back to following it. */
  toggle(): void {
    const theme = this.theme() === 'light' ? 'dark' : 'light';
    const choice = theme === this.device() ? null : theme;
    this.choice.set(choice);
    this.storage.write(THEME_STORAGE_KEY, choice ?? '');
  }

  private apply(theme: Theme): void {
    this.document.documentElement.dataset['theme'] = theme;
    this.document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  }

  private readDevice(): Theme {
    return this.query?.matches ? 'light' : 'dark';
  }

  private readChoice(): Theme | null {
    const stored = this.storage.read(THEME_STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  }
}
