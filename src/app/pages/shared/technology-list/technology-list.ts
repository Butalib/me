import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { TECHNOLOGY_ICONS, TECHNOLOGY_LABELS, type TechnologyName } from '../../../core/models/shared/technology';
import { LanguageService } from '../../../core/service/language.service';

@Component({
  selector: 'app-technology-list',
  standalone: false,
  templateUrl: './technology-list.html',
  styleUrl: './technology-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechnologyList {
  readonly technologies = input.required<readonly TechnologyName[]>();

  protected readonly icons = TECHNOLOGY_ICONS;
  protected readonly labels = inject(LanguageService).choose(TECHNOLOGY_LABELS);
}
