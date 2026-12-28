import { Injectable, computed, inject } from '@angular/core';
import type { Project } from '../models/projects/project';
import { PROJECTS } from '../models/projects/projects';
import { ARABIC_PROJECTS } from '../models/projects/projects.ar';
import type { LoadView } from '../models/shared/load-view';
import { LanguageService } from './language.service';

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  readonly all = inject(LanguageService).choose<readonly Project[]>({ en: PROJECTS, ar: ARABIC_PROJECTS });
  readonly featured = computed(() => this.all().filter((project) => project.isFeatured));
  readonly view = computed<LoadView>(() => (this.all().length > 0 ? 'content' : 'empty'));

  find(projectId: string): Project | undefined {
    return this.all().find(({ id }) => id === projectId);
  }

  /** The project to read after this one; the last leads back to the first. */
  findNext(projectId: string): Project {
    const projects = this.all();
    const index = projects.findIndex(({ id }) => id === projectId);
    return projects[(index + 1) % projects.length];
  }
}
