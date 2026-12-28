import { TestBed } from '@angular/core/testing';
import { SKILL_FILE_GROUPS } from '../models/ai-work/skill-files';
import { parseMarkdown } from './markdown';
import { SkillFilesService } from './skill-files.service';

describe('SkillFilesService', () => {
  const ids = [...SKILL_FILE_GROUPS.process, ...SKILL_FILE_GROUPS.code];

  it.each(ids)('turns every line of %s into a block without loose Markdown signs', async (id) => {
    const blocks = await TestBed.inject(SkillFilesService).load(id);
    const plainText = JSON.stringify(blocks, (key, value) => (value?.kind === 'code' ? null : value));

    expect(blocks.length).toBeGreaterThan(3);
    expect(plainText).not.toMatch(/\*\*|```|\|---|"text":"#/);
  });
});

describe('parseMarkdown', () => {
  it('leaves out the front matter and the title', () => {
    expect(parseMarkdown('---\nname: a\n---\n\n# Title\n\nText')).toEqual([
      { kind: 'paragraph', line: [{ kind: 'text', text: 'Text' }] },
    ]);
  });

  it('keeps an indented item under the item before it', () => {
    const [list] = parseMarkdown('1. One\n   - Inside\n2. Two');

    expect(list).toMatchObject({ kind: 'list', isOrdered: true, items: [{ nested: [[{ text: 'Inside' }]] }, { nested: [] }] });
  });

  it('reads a table without its ruler', () => {
    const [table] = parseMarkdown('| A | B |\n|---|---|\n| `x` | y |');

    expect(table).toMatchObject({ kind: 'table', rows: [[[{ kind: 'code', text: 'x' }], [{ kind: 'text', text: 'y' }]]] });
  });
});
