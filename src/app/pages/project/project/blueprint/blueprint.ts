import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { projectCopy } from '../../../../core/models/projects/copy';
import type { ProjectDetails } from '../../../../core/models/projects/project';
import { LanguageService } from '../../../../core/service/language.service';

@Component({
  selector: 'app-blueprint',
  standalone: false,
  templateUrl: './blueprint.html',
  styleUrl: './blueprint.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Blueprint {
  readonly details = input.required<ProjectDetails>();

  protected readonly copy = inject(LanguageService).choose(projectCopy);
}
