const SKILLS_FOLDER = 'https://github.com/Butalib/me/blob/main/.agents/skills';

export const RULES_URL = 'https://github.com/Butalib/me/blob/main/AGENTS.md';

export const SKILL_FILE_GROUPS = {
  process: ['plan', 'project-context', 'state', 'architecture', 'ui', 'implementation', 'verify'],
  code: [
    'clean-code-naming',
    'clean-code-functions',
    'clean-code-classes',
    'clean-code-objects-and-data-structures',
    'clean-code-error-handling',
    'clean-code-comments',
  ],
} as const;

export type SkillFileGroup = keyof typeof SKILL_FILE_GROUPS;
export type SkillFileId = (typeof SKILL_FILE_GROUPS)[SkillFileGroup][number];

export function buildSkillFileUrl(id: SkillFileId): string {
  return `${SKILLS_FOLDER}/${id}/SKILL.md`;
}
