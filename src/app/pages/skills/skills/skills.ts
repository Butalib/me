import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { skillsCopy } from '../../../core/models/skills/copy';
import { SKILL_PROJECTS, WORKING_PRACTICES } from '../../../core/models/skills/skill-groups';
import { SkillsService } from '../../../core/service/skills.service';

@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  private readonly skillsService = inject(SkillsService);

  protected readonly copy = skillsCopy;
  protected readonly projects = SKILL_PROJECTS;
  protected readonly practices = WORKING_PRACTICES;
  protected readonly groups = this.skillsService.groups;
  protected readonly view = this.skillsService.view;
}
