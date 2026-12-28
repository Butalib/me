import { Injectable, inject } from '@angular/core';
import type { ProjectDetails } from '../models/projects/project';
import { PROJECT_DETAILS } from '../models/projects/project-details';
import { ARABIC_PROJECT_DETAILS } from '../models/projects/project-details.ar';
import { LanguageService } from './language.service';

/** Kept apart from ProjectsService so that lists do not download every project's story. */
@Injectable({ providedIn: 'root' })
export class ProjectDetailsService {
  private readonly details = inject(LanguageService).choose<readonly ProjectDetails[]>({
    en: PROJECT_DETAILS,
    ar: ARABIC_PROJECT_DETAILS,
  });

  find(projectId: string): ProjectDetails | undefined {
    return this.details().find(({ id }) => id === projectId);
  }
}
