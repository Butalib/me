import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProjectsService } from '../../../core/service/projects.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly projectsService = inject(ProjectsService);

  protected readonly projects = this.projectsService.featured;
  protected readonly projectsView = this.projectsService.view;
}
