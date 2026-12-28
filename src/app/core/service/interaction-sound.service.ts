import { DOCUMENT, DestroyRef, Injectable, inject } from '@angular/core';
import { fromEvent } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SoundService } from './sound.service';

const CONTROL_SELECTOR = 'a, button';
const SELF_VOICED_SELECTOR = '[data-self-voiced]';

@Injectable({ providedIn: 'root' })
export class InteractionSoundService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly sound = inject(SoundService);

  start(): void {
    fromEvent(this.document, 'click', { passive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((event) => this.playPress(event));
  }

  private playPress(event: Event): void {
    const control = event.target instanceof Element ? event.target.closest(CONTROL_SELECTOR) : null;
    if (control && !control.matches(SELF_VOICED_SELECTOR)) {
      this.sound.play('press');
    }
  }
}
