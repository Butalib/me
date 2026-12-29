import { aboutEnglish } from '../app/core/models/about/copy';
import { aiToolsEnglish, aiWorkEnglish } from '../app/core/models/ai-work/copy';
import { contactEnglish } from '../app/core/models/contact/copy';
import { WORK_ROLES, type WorkRole } from '../app/core/models/experience/work-role';
import { heroEnglish } from '../app/core/models/home/copy';
import { profile } from '../app/core/models/profile/profile';
import { PROJECT_DETAILS } from '../app/core/models/projects/project-details';
import type { Project, ProjectDetails } from '../app/core/models/projects/project';
import { PROJECTS } from '../app/core/models/projects/projects';
import { SKILL_GROUPS, WORKING_PRACTICES } from '../app/core/models/skills/skill-groups';
import { skillsEnglish } from '../app/core/models/skills/copy';

/** Written from the same files as the pages, so the assistant never knows more or less than the site. */
export function describeSite(): string {
  return [
    describeSection('Ahmed', describePerson()),
    describeSection('How he works', describeWay()),
    describeSection('Experience', WORK_ROLES.flatMap(describeRole)),
    describeSection('Skills', describeSkills()),
    describeSection('Projects', PROJECTS.map(describeProject)),
    describeSection('Contact', describeContact()),
  ].join('\n\n');
}

function describeSection(heading: string, lines: readonly string[]): string {
  return `## ${heading}\n${lines.join('\n')}`;
}

function describePerson(): string[] {
  const { education, languages, offDuty, story } = aboutEnglish;
  return [
    `${profile.name}, ${profile.role}, ${profile.location}. ${contactEnglish.lead}`,
    heroEnglish.lead,
    aboutEnglish.lead,
    ...story,
    `Education: ${education.title}, ${education.status}. ${education.description}`,
    `Languages: ${languages.map(({ name, level }) => `${name} (${level})`).join(', ')}`,
    `Outside work: ${offDuty.map(({ title }) => title).join(', ')}`,
  ];
}

function describeWay(): string[] {
  return [
    ...[...aboutEnglish.principles, ...skillsEnglish.traits].map(
      ({ title, description }) => `${title}: ${description}`,
    ),
    `AI: ${aiWorkEnglish.lead} ${aiToolsEnglish.lead}`,
  ];
}

function describeRole(role: WorkRole): string[] {
  return [
    `${role.title} at ${role.company}, ${role.period}. ${role.summary}`,
    ...role.contributions,
  ];
}

function describeSkills(): string[] {
  const groups = SKILL_GROUPS.map(
    ({ name, skills }) => `${name}: ${skills.map((skill) => skill.name).join(', ')}`,
  );
  const unused = SKILL_GROUPS.flatMap(({ skills }) => skills)
    .filter(({ usedIn }) => usedIn.length === 0)
    .map(({ name }) => name);
  return [
    ...groups,
    `Practices: ${WORKING_PRACTICES.join(', ')}`,
    `Skills he knows that no project on this site uses: ${unused.join(', ')}`,
  ];
}

function describeProject(project: Project): string {
  const details = PROJECT_DETAILS.find(({ id }) => id === project.id);
  return [
    `### ${project.title} (${project.category})`,
    project.summary,
    ...(project.madeFor ? [`Made for: ${project.madeFor}`] : []),
    ...(details ? describeDetails(details) : []),
  ].join('\n');
}

function describeDetails(details: ProjectDetails): string[] {
  return [
    `Status: ${details.status}`,
    `Screens: ${details.demo.map(({ title }) => title).join(', ')}`,
    ...(details.visit ? [details.visit.text] : []),
    `Built with: ${details.technologies.join(', ')}`,
    `Decisions: ${details.decisions.map(({ title }) => title).join('; ')}`,
    `Source code: ${details.sourceCodeUrl ?? 'private'}`,
    `Live: ${details.liveUrl ?? 'no public link'}`,
  ];
}

function describeContact(): string[] {
  return [
    `WhatsApp and phone: ${profile.phoneLabel}`,
    `Email: ${profile.email}`,
    `LinkedIn: ${profile.linkedInUrl}`,
    `GitHub: ${profile.githubUrl}`,
    'The Contact page has a form that opens WhatsApp with the message written. The CV can be downloaded there.',
  ];
}
