import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { projectCopy } from '../../../../core/models/projects/copy';
import type { ProjectDetails } from '../../../../core/models/projects/project';

@Component({
  selector: 'app-blueprint',
  standalone: false,
  templateUrl: './blueprint.html',
  styleUrl: './blueprint.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Blueprint {
  readonly details = input.required<ProjectDetails>();

  protected readonly copy = projectCopy;
}
