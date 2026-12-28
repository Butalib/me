import { DOCUMENT, Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type { PreloadingStrategy, Route } from '@angular/router';
import { EMPTY, fromEvent, of, switchMap, take, type Observable } from 'rxjs';
import { whenIdle } from './when-idle';

/** Fetches the other pages after this one has loaded, so moving between pages is instant. */
@Injectable({ providedIn: 'root' })
export class IdlePreloadService implements PreloadingStrategy {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  preload(_route: Route, load: () => Observable<unknown>): Observable<unknown> {
    return this.isBrowser ? this.whenLoaded().pipe(switchMap(whenIdle), switchMap(load)) : EMPTY;
  }

  private whenLoaded(): Observable<unknown> {
    const { defaultView, readyState } = this.document;
    return readyState === 'complete' || !defaultView ? of(null) : fromEvent(defaultView, 'load').pipe(take(1));
  }
}
