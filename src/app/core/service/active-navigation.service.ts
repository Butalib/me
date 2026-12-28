import { Injectable, computed, inject } from '@angular/core';
import { NAVIGATION_ITEMS, type NavigationItem } from '../models/layout/navigation';
import { LanguageService } from './language.service';

@Injectable({ providedIn: 'root' })
export class ActiveNavigationService {
  private readonly pagePath = inject(LanguageService).pagePath;

  readonly activeItem = computed<NavigationItem | undefined>(() =>
    NAVIGATION_ITEMS.find((item) => containsPath(item, this.pagePath())),
  );
}

/** A project page belongs to Projects, so child paths count as well. */
function containsPath({ path }: NavigationItem, openPath: string): boolean {
  return openPath === path || openPath.startsWith(`${path}/`);
}
