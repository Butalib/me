import { TestBed } from '@angular/core/testing';
import { PROJECTS } from '../models/projects/projects';
import { ARABIC_DETAILS_TEXTS } from '../models/projects/project-details.ar';
import { SKILL_GROUPS } from '../models/skills/skill-groups';
import { ProjectDetailsService } from './project-details.service';
import { ProjectsService } from './projects.service';

const PUBLIC_REPOSITORIES = [
  'https://github.com/Butalib/elmansory',
  'https://github.com/Butalib/zubair',
  'https://github.com/Butalib/tasky-angular',
  'https://github.com/Butalib/cinmaVerse',
  'https://github.com/Butalib/Hotel-Fnadeq',
];

describe('ProjectDetailsService', () => {
  const findAll = () => PROJECTS.map(({ id }) => TestBed.inject(ProjectDetailsService).find(id));

  it('tells the whole story of every listed project', () => {
    for (const details of findAll()) {
      expect(details?.demo.length).toBeGreaterThan(1);
      expect(details?.decisions.length).toBeGreaterThan(1);
      expect(details?.structure.length).toBeGreaterThan(1);
      expect(details?.state.flow.length).toBeGreaterThan(1);
    }
  });

  it('translates every step, decision and folder', () => {
    for (const details of findAll()) {
      const text = details && ARABIC_DETAILS_TEXTS[details.id];
      expect(text?.demo.length).toBe(details?.demo.length);
      expect(text?.decisions.length).toBe(details?.decisions.length);
      expect(text?.purposes.length).toBe(details?.structure.length);
      expect(text?.state.flow.length).toBe(details?.state.flow.length);
    }
  });

  it('links only the public repositories', () => {
    const links = findAll().flatMap((details) => details?.sourceCodeUrl ?? []);
    expect(links.sort()).toEqual([...PUBLIC_REPOSITORIES].sort());
  });

  it('names no technology that the skills page does not credit to the project', () => {
    const skills = SKILL_GROUPS.flatMap((group) => group.skills);
    for (const details of findAll()) {
      const credited = skills.filter((skill) => details && skill.usedIn.includes(details.id)).map(({ name }) => name);
      const unknown = details?.technologies.filter((name) => !credited.includes(name));
      expect(unknown).toEqual([]);
    }
  });

  it('leads from the last project back to the first', () => {
    const lastProject = PROJECTS[PROJECTS.length - 1];
    expect(TestBed.inject(ProjectsService).findNext(lastProject.id)).toBe(PROJECTS[0]);
  });
});
