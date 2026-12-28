import { Injectable } from '@angular/core';
import type { ProjectDetails } from '../models/projects/project';
import { PROJECT_DETAILS } from '../models/projects/project-details';

/** Kept apart from ProjectsService so that lists do not download every project's story. */
@Injectable({ providedIn: 'root' })
export class ProjectDetailsService {
  find(projectId: string): ProjectDetails | undefined {
    return PROJECT_DETAILS.find(({ id }) => id === projectId);
  }
}
