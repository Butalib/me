import { Injectable, computed, signal } from '@angular/core';
import type { LoadView } from '../models/shared/load-view';
import type { SkillGroup } from '../models/skills/skill';
import { SKILL_GROUPS } from '../models/skills/skill-groups';

@Injectable({ providedIn: 'root' })
export class SkillsService {
  private readonly skillGroups = signal<readonly SkillGroup[]>(SKILL_GROUPS);

  readonly groups = this.skillGroups.asReadonly();
  readonly view = computed<LoadView>(() => (this.skillGroups().length > 0 ? 'content' : 'empty'));
}
