import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AI_TOOLS } from '../../../core/models/ai-work/ai-tools';
import { aiToolsCopy } from '../../../core/models/ai-work/copy';
import { LanguageService } from '../../../core/service/language.service';

@Component({
  selector: 'app-ai-tools',
  standalone: false,
  templateUrl: './ai-tools.html',
  styleUrl: './ai-tools.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiTools {
  protected readonly copy = inject(LanguageService).choose(aiToolsCopy);
  protected readonly tools = AI_TOOLS;
}
