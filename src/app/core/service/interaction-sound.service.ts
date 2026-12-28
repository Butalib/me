import { DOCUMENT, DestroyRef, Injectable, inject } from '@angular/core';
import { fromEvent } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SoundService } from './sound.service';
import { whenIdle } from './when-idle';

/** Preparing audio is slow on a cold browser, so the drawings go first. */
const OPENING_DELAY_MILLISECONDS = 600;
const CONTROL_SELECTOR = 'a, button';
const SELF_VOICED_SELECTOR = '[data-self-voiced]';

@Injectable({ providedIn: 'root' })
export class InteractionSoundService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly sound = inject(SoundService);
  private hoveredControl: Element | null = null;

  start(): void {
    void whenIdle().then(() => setTimeout(() => this.sound.start(), OPENING_DELAY_MILLISECONDS));
    ['pointerdown', 'pointerup', 'keydown'].forEach((name) => this.listen(name, (event) => this.startFrom(event)));
    this.listen('visibilitychange', () => this.followVisibility());
    this.listen('click', (event) => this.playPress(event));
    this.listen('pointerover', (event) => this.playHover(event));
  }

  private listen(eventName: string, handler: (event: Event) => void): void {
    fromEvent(this.document, eventName, { passive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(handler);
  }

  /** The sound button decides for itself, so pressing it must not start the sound first. */
  private startFrom(event: Event): void {
    if (!this.findControl(event)?.matches(SELF_VOICED_SELECTOR)) {
      this.sound.start();
    }
  }

  private followVisibility(): void {
    if (this.document.hidden) {
      this.sound.pause();
    } else {
      this.sound.start();
    }
  }

  private playPress(event: Event): void {
    const control = this.findControl(event);
    if (control && !control.matches(SELF_VOICED_SELECTOR)) {
      this.sound.play('press');
    }
  }

  private playHover(event: Event): void {
    const control = this.findControl(event);
    if (control && control !== this.hoveredControl) {
      this.sound.play('hover');
    }
    this.hoveredControl = control;
  }

  private findControl(event: Event): Element | null {
    return event.target instanceof Element ? event.target.closest(CONTROL_SELECTOR) : null;
  }
}
