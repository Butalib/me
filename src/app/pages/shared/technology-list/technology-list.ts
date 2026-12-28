import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TECHNOLOGY_ICONS, type TechnologyName } from '../../../core/models/shared/technology';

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
}
