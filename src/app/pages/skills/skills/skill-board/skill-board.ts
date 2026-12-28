import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import type { LoadView } from '../../../../core/models/shared/load-view';
import { skillBoardCopy } from '../../../../core/models/skills/copy';
import { TECHNOLOGY_ICONS, TECHNOLOGY_LABELS } from '../../../../core/models/shared/technology';
import type { Skill, SkillGroup, SkillProject } from '../../../../core/models/skills/skill';
import { LanguageService } from '../../../../core/service/language.service';

@Component({
  selector: 'app-skill-board',
  standalone: false,
  templateUrl: './skill-board.html',
  styleUrl: './skill-board.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillBoard {
  readonly view = input.required<LoadView>();
  readonly groups = input.required<readonly SkillGroup[]>();
  readonly projects = input.required<readonly SkillProject[]>();

  protected readonly copy = inject(LanguageService).choose(skillBoardCopy);
  protected readonly labels = inject(LanguageService).choose(TECHNOLOGY_LABELS);
  protected readonly icons = TECHNOLOGY_ICONS;
  protected readonly skeletonItems = [1, 2, 3, 4, 5];
  protected readonly selectedProject = signal<SkillProject | null>(null);
  protected readonly usedSkills = computed(() => this.listUsedSkills(this.selectedProject()));
  protected readonly summary = computed(() => {
    const project = this.selectedProject();
    return project ? this.copy().describeProject(project.name, this.usedSkills().size) : this.copy().hint;
  });

  protected toggleProject(project: SkillProject): void {
    this.selectedProject.update((selected) => (selected === project ? null : project));
  }

  protected describeUsage({ usedIn }: Skill): string {
    return usedIn.length > 0 ? this.copy().countProjects(usedIn.length) : '';
  }

  private listUsedSkills(project: SkillProject | null): ReadonlySet<string> {
    const skills = this.groups().flatMap((group) => group.skills);
    return new Set(skills.filter((skill) => project && skill.usedIn.includes(project.id)).map(({ name }) => name));
  }
}
