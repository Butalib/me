import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { factRuleCopy } from '../../../../core/models/ai-work/copy';
import { LanguageService } from '../../../../core/service/language.service';

@Component({
  selector: 'app-fact-rule',
  standalone: false,
  templateUrl: './fact-rule.html',
  styleUrl: './fact-rule.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FactRule {
  protected readonly copy = inject(LanguageService).choose(factRuleCopy);
}
