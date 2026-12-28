import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { NAVIGATION_ITEMS, type NavigationItem } from '../models/layout/navigation';

@Injectable({ providedIn: 'root' })
export class ActiveNavigationService {
  private readonly router = inject(Router);
  private readonly path = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => readPath(event.urlAfterRedirects)),
    ),
    { initialValue: readPath(this.router.url) },
  );

  readonly activeItem = computed<NavigationItem | undefined>(() =>
    NAVIGATION_ITEMS.find((item) => containsPath(item, this.path())),
  );
}

/** A project page belongs to Projects, so child paths count as well. */
function containsPath({ path }: NavigationItem, openPath: string): boolean {
  return openPath === path || openPath.startsWith(`${path}/`);
}

function readPath(url: string): string {
  return url.split(/[?#]/)[0] || '/';
}
