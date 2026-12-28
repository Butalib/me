import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { ProjectVisit } from '../../../../core/models/projects/project';

@Component({
  selector: 'app-visit',
  standalone: false,
  templateUrl: './visit.html',
  styleUrl: './visit.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Visit {
  readonly visit = input.required<ProjectVisit>();
}
