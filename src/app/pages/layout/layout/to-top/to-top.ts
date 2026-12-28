import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { layoutCopy } from '../../../../core/models/layout/copy';
import { LanguageService } from '../../../../core/service/language.service';

/** Shown on desktop after one screen of scrolling. On phones and tablets the open tab does this job. */
@Component({
  selector: 'app-to-top',
  standalone: false,
  templateUrl: './to-top.html',
  styleUrl: './to-top.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToTop {
  readonly pressed = output<void>();

  private readonly firstScreen = viewChild.required<ElementRef<HTMLElement>>('firstScreen');
  private readonly destroyRef = inject(DestroyRef);

  protected readonly copy = inject(LanguageService).choose(layoutCopy);
  protected readonly isPastFirstScreen = signal(false);

  constructor() {
    afterNextRender(() => this.watchFirstScreen());
  }

  private watchFirstScreen(): void {
    const observer = new IntersectionObserver(([entry]) => this.isPastFirstScreen.set(!entry.isIntersecting));
    observer.observe(this.firstScreen().nativeElement);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
