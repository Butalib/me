import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { heroCopy } from '../../../core/models/home/copy';
import { ProjectsService } from '../../../core/service/projects.service';
import { LanguageService } from '../../../core/service/language.service';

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
  protected readonly copy = inject(LanguageService).choose(heroCopy);
}
