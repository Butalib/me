import { DOCUMENT, Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PageScrollService {
  private readonly window = inject(DOCUMENT).defaultView;

  /** The style sheet decides whether this glides, so reduced motion is respected. */
  scrollToTop(): void {
    this.window?.scrollTo({ top: 0 });
  }
}
