import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { skillsCopy } from '../../../core/models/skills/copy';
import { WORKING_PRACTICES } from '../../../core/models/skills/skill-groups';
import { SkillsService } from '../../../core/service/skills.service';
import { LanguageService } from '../../../core/service/language.service';

@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  private readonly skillsService = inject(SkillsService);

  protected readonly copy = inject(LanguageService).choose(skillsCopy);
  protected readonly projects = this.skillsService.projects;
  protected readonly practices = WORKING_PRACTICES;
  protected readonly groups = this.skillsService.groups;
  protected readonly view = this.skillsService.view;
}
