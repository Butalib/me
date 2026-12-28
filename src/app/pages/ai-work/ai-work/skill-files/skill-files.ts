import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { skillFilesCopy } from '../../../../core/models/ai-work/copy';
import {
  RULES_URL,
  SKILL_FILE_GROUPS,
  type SkillFileGroup,
} from '../../../../core/models/ai-work/skill-files';
import { LanguageService } from '../../../../core/service/language.service';

const GROUP_NAMES = Object.keys(SKILL_FILE_GROUPS) as SkillFileGroup[];

@Component({
  selector: 'app-skill-files',
  standalone: false,
  templateUrl: './skill-files.html',
  styleUrl: './skill-files.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillFiles {
  protected readonly copy = inject(LanguageService).choose(skillFilesCopy);
  protected readonly rulesUrl = RULES_URL;
  protected readonly groups = GROUP_NAMES.map((name) => ({
    name,
    files: SKILL_FILE_GROUPS[name],
  }));
}
