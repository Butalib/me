import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { layoutCopy } from '../../../core/models/layout/copy';
import { InteractionSoundService } from '../../../core/service/interaction-sound.service';
import { LanguageService } from '../../../core/service/language.service';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Layout {
  protected readonly copy = inject(LanguageService).choose(layoutCopy);

  constructor() {
    const interactionSound = inject(InteractionSoundService);
    afterNextRender(() => interactionSound.start());
  }

  protected focusContent(content: HTMLElement): void {
    content.focus();
  }
}
