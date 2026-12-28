import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { projectsCopy } from '../../../core/models/projects/copy';
import { ProjectsService } from '../../../core/service/projects.service';

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private readonly projectsService = inject(ProjectsService);

  protected readonly copy = projectsCopy;
  protected readonly projects = this.projectsService.all;
  protected readonly view = this.projectsService.view;
  protected readonly skeletonCards = [1, 2, 3, 4];
}
