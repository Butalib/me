import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { SKILL_GROUPS, SKILL_PROJECTS } from '../../../../core/models/skills/skill-groups';
import { SkillsModule } from '../../skills-module';
import { SkillBoard } from './skill-board';

describe('SkillBoard', () => {
  let fixture: ComponentFixture<SkillBoard>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SkillsModule] }).compileComponents();
    fixture = TestBed.createComponent(SkillBoard);
    fixture.componentRef.setInput('view', 'content');
    fixture.componentRef.setInput('groups', SKILL_GROUPS);
    fixture.componentRef.setInput('projects', SKILL_PROJECTS);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  async function pick(name: string): Promise<void> {
    const buttons = Array.from(element.querySelectorAll('button'));
    buttons.find((button) => button.textContent?.trim() === name)?.click();
    await fixture.whenStable();
  }

  const listUsed = (): string[] =>
    Array.from(element.querySelectorAll('.board__skill--used'), (skill) => skill.textContent?.trim() ?? '');

  it('marks only the skills the picked project uses', async () => {
    await pick('Nusq');
    expect(listUsed()).toEqual(['Angular', 'TypeScript', 'HTML5', 'CSS3 / SCSS', 'JavaScript', 'Ionic / Capacitor']);
    expect(element.textContent).toContain('Nusq uses 6 of these skills.');
  });

  it('clears the marks when the same project is picked again', async () => {
    await pick('Nusq');
    await pick('Nusq');
    expect(listUsed()).toEqual([]);
  });
});
