import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { assistantCopy } from '../../../../../core/models/assistant/copy';
import { LanguageService } from '../../../../../core/service/language.service';

@Component({
  selector: 'app-ask-button',
  standalone: false,
  templateUrl: './ask-button.html',
  styleUrl: './ask-button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AskButton {
  readonly pressed = output<void>();

  protected readonly copy = inject(LanguageService).choose(assistantCopy);
}
