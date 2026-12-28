import type { ProjectId } from '../projects/project';
import type { TechnologyName } from '../shared/technology';

export interface SkillProject {
  id: ProjectId;
  name: string;
}

export interface Skill {
  name: TechnologyName;
  usedIn: readonly ProjectId[];
}

export interface SkillGroup {
  id: string;
  name: string;
  skills: readonly Skill[];
}
