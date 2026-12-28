import { Injectable, computed, inject } from '@angular/core';
import { WORK_ROLES, type WorkRole } from '../models/experience/work-role';
import { ARABIC_WORK_ROLES } from '../models/experience/work-role.ar';
import type { LoadView } from '../models/shared/load-view';
import { LanguageService } from './language.service';

@Injectable({ providedIn: 'root' })
export class ExperienceService {
  readonly roles = inject(LanguageService).choose<readonly WorkRole[]>({ en: WORK_ROLES, ar: ARABIC_WORK_ROLES });
  readonly view = computed<LoadView>(() => (this.roles().length > 0 ? 'content' : 'empty'));
}
