import { Injectable, computed, signal } from '@angular/core';
import type { Project } from '../models/projects/project';
import { PROJECTS } from '../models/projects/projects';
import type { LoadView } from '../models/shared/load-view';

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  private readonly projects = signal<readonly Project[]>(PROJECTS);

  readonly all = this.projects.asReadonly();
  readonly featured = computed(() => this.projects().filter((project) => project.isFeatured));
  readonly view = computed<LoadView>(() => (this.projects().length > 0 ? 'content' : 'empty'));

  find(projectId: string): Project | undefined {
    return this.projects().find(({ id }) => id === projectId);
  }

  /** The project to read after this one; the last leads back to the first. */
  findNext(projectId: string): Project {
    const projects = this.projects();
    const index = projects.findIndex(({ id }) => id === projectId);
    return projects[(index + 1) % projects.length];
  }
}
