import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Project } from '../../../core/models/projects/project';

@Component({
  selector: 'app-project-card',
  standalone: false,
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCard {
  /** Null while the project is loading. */
  readonly project = input.required<Project | null>();
}
