import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { projectCopy } from '../../../../core/models/projects/copy';
import type { ProjectDecision } from '../../../../core/models/projects/project';

@Component({
  selector: 'app-decisions',
  standalone: false,
  templateUrl: './decisions.html',
  styleUrl: './decisions.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Decisions {
  readonly decisions = input.required<readonly ProjectDecision[]>();

  protected readonly copy = projectCopy;
}
