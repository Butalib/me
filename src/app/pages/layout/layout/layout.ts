import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { layoutCopy } from '../../../core/models/layout/copy';
import { InteractionSoundService } from '../../../core/service/interaction-sound.service';
import { LanguageService } from '../../../core/service/language.service';
import { PageScrollService } from '../../../core/service/page-scroll.service';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Layout {
  protected readonly copy = inject(LanguageService).choose(layoutCopy);

  private readonly pageScroll = inject(PageScrollService);

  constructor() {
    const interactionSound = inject(InteractionSoundService);
    afterNextRender(() => interactionSound.start());
  }

  protected focusContent(content: HTMLElement): void {
    content.focus();
  }

  /** The button disappears at the top, so the focus moves on before it is lost. */
  protected returnToTop(content: HTMLElement): void {
    content.focus({ preventScroll: true });
    this.pageScroll.scrollToTop();
  }
}
