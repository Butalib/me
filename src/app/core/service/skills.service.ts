import { Injectable, computed, inject } from '@angular/core';
import type { LoadView } from '../models/shared/load-view';
import type { SkillGroup, SkillProject } from '../models/skills/skill';
import { SKILL_GROUPS, SKILL_PROJECTS } from '../models/skills/skill-groups';
import { ARABIC_SKILL_GROUPS, ARABIC_SKILL_PROJECTS } from '../models/skills/skill-groups.ar';
import { LanguageService } from './language.service';

@Injectable({ providedIn: 'root' })
export class SkillsService {
  private readonly language = inject(LanguageService);

  readonly groups = this.language.choose<readonly SkillGroup[]>({ en: SKILL_GROUPS, ar: ARABIC_SKILL_GROUPS });
  readonly projects = this.language.choose<readonly SkillProject[]>({ en: SKILL_PROJECTS, ar: ARABIC_SKILL_PROJECTS });
  readonly view = computed<LoadView>(() => (this.groups().length > 0 ? 'content' : 'empty'));
}
