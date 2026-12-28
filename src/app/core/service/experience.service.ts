import { Injectable, computed, signal } from '@angular/core';
import { WORK_ROLES, type WorkRole } from '../models/experience/work-role';
import type { LoadView } from '../models/shared/load-view';

@Injectable({ providedIn: 'root' })
export class ExperienceService {
  private readonly workRoles = signal<readonly WorkRole[]>(WORK_ROLES);

  readonly roles = this.workRoles.asReadonly();
  readonly view = computed<LoadView>(() => (this.workRoles().length > 0 ? 'content' : 'empty'));
}
