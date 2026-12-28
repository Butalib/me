import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { aiWorkCopy } from '../../../core/models/ai-work/copy';
import { LanguageService } from '../../../core/service/language.service';

@Component({
  selector: 'app-ai-work',
  standalone: false,
  templateUrl: './ai-work.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiWork {
  protected readonly copy = inject(LanguageService).choose(aiWorkCopy);
}
