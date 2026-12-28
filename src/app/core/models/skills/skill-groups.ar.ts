import { ARABIC_PROJECT_TEXTS } from '../projects/projects.ar';
import type { SkillGroup, SkillProject } from './skill';
import { SKILL_GROUPS, SKILL_PROJECTS } from './skill-groups';

const GROUP_NAMES: Readonly<Record<string, string>> = {
  frontend: 'الشاشات',
  'state-and-data': 'البيانات',
  platforms: 'السيرفر والمنصات',
};

export const ARABIC_SKILL_GROUPS: readonly SkillGroup[] = SKILL_GROUPS.map((group) => ({
  ...group,
  name: GROUP_NAMES[group.id],
}));

export const ARABIC_SKILL_PROJECTS: readonly SkillProject[] = SKILL_PROJECTS.map(({ id }) => ({
  id,
  name: ARABIC_PROJECT_TEXTS[id].title,
}));
