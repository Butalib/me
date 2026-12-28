import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import type { LoadView } from '../../../../core/models/shared/load-view';
import { skillBoardCopy } from '../../../../core/models/skills/copy';
import { TECHNOLOGY_ICONS } from '../../../../core/models/shared/technology';
import type { SkillGroup, SkillProject } from '../../../../core/models/skills/skill';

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

  protected readonly copy = skillBoardCopy;
  protected readonly icons = TECHNOLOGY_ICONS;
  protected readonly skeletonItems = [1, 2, 3, 4, 5];
  protected readonly selectedProject = signal<SkillProject | null>(null);
  protected readonly usedSkills = computed(() => this.listUsedSkills(this.selectedProject()));
  protected readonly summary = computed(() => {
    const project = this.selectedProject();
    return project ? `${project.name} uses ${this.usedSkills().size} of these skills.` : this.copy.hint;
  });

  protected toggleProject(project: SkillProject): void {
    this.selectedProject.update((selected) => (selected === project ? null : project));
  }

  private listUsedSkills(project: SkillProject | null): ReadonlySet<string> {
    const skills = this.groups().flatMap((group) => group.skills);
    return new Set(skills.filter((skill) => project && skill.usedIn.includes(project.id)).map(({ name }) => name));
  }
}
