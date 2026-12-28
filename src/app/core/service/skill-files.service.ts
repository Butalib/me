import { Injectable } from '@angular/core';
import type { MarkdownBlock } from '../models/ai-work/markdown';
import type { SkillFileId } from '../models/ai-work/skill-files';
import { parseMarkdown } from './markdown';

type FileLoader = () => Promise<{ default: string }>;

/** Each file is its own download, so the page loads only the ones a visitor opens. */
const FILE_LOADERS: Readonly<Record<SkillFileId, FileLoader>> = {
  plan: () => import('../../../../.agents/skills/plan/SKILL.md'),
  'project-context': () => import('../../../../.agents/skills/project-context/SKILL.md'),
  state: () => import('../../../../.agents/skills/state/SKILL.md'),
  architecture: () => import('../../../../.agents/skills/architecture/SKILL.md'),
  ui: () => import('../../../../.agents/skills/ui/SKILL.md'),
  implementation: () => import('../../../../.agents/skills/implementation/SKILL.md'),
  verify: () => import('../../../../.agents/skills/verify/SKILL.md'),
  'clean-code-naming': () => import('../../../../.agents/skills/clean-code-naming/SKILL.md'),
  'clean-code-functions': () => import('../../../../.agents/skills/clean-code-functions/SKILL.md'),
  'clean-code-classes': () => import('../../../../.agents/skills/clean-code-classes/SKILL.md'),
  'clean-code-objects-and-data-structures': () => import('../../../../.agents/skills/clean-code-objects-and-data-structures/SKILL.md'),
  'clean-code-error-handling': () => import('../../../../.agents/skills/clean-code-error-handling/SKILL.md'),
  'clean-code-comments': () => import('../../../../.agents/skills/clean-code-comments/SKILL.md'),
};

@Injectable({ providedIn: 'root' })
export class SkillFilesService {
  async load(id: SkillFileId): Promise<readonly MarkdownBlock[]> {
    const file = await FILE_LOADERS[id]();
    return parseMarkdown(file.default);
  }
}
