import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { projectCopy } from '../../../core/models/projects/copy';
import type { LoadView } from '../../../core/models/shared/load-view';
import { ProjectDetailsService } from '../../../core/service/project-details.service';
import { ProjectsService } from '../../../core/service/projects.service';
import { LanguageService } from '../../../core/service/language.service';

@Component({
  selector: 'app-project',
  standalone: false,
  templateUrl: './project.html',
  styleUrl: './project.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Project {
  private readonly projectsService = inject(ProjectsService);
  private readonly detailsService = inject(ProjectDetailsService);
  private readonly projectId = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params) => params.get('projectId') ?? '')),
    { initialValue: '' },
  );

  protected readonly copy = inject(LanguageService).choose(projectCopy);
  protected readonly project = computed(() => this.projectsService.find(this.projectId()));
  protected readonly details = computed(() => this.detailsService.find(this.projectId()));
  protected readonly nextProject = computed(() => this.projectsService.findNext(this.projectId()));
  protected readonly view = computed<LoadView>(() => (this.details() ? 'content' : 'empty'));
}
