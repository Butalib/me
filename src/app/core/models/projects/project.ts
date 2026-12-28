import type { IconName } from '../shared/icon';
import type { TechnologyName } from '../shared/technology';

export type ProjectId =
  | 'qimmat-dhofar'
  | 'learnova'
  | 'zubair'
  | 'pharmacy-pos'
  | 'tasky'
  | 'gelokit-admin'
  | 'dr-makram'
  | 'nusq'
  | 'cinemaverse'
  | 'hotel';

export interface ProjectScreen {
  source: string;
  compactSource: string;
  /** What the visitor sees, for people who cannot see the image. */
  description: string;
}

export interface Project {
  id: ProjectId;
  title: string;
  category: string;
  icon: IconName;
  summary: string;
  cover: ProjectScreen;
  /** The company or the kind of work it was made for. Null when neither applies. */
  madeFor: string | null;
  isFeatured: boolean;
}

export interface DemoStep {
  title: string;
  caption: string;
  screen: ProjectScreen;
}

export interface ProjectDecision {
  title: string;
  reason: string;
}

export interface ProjectFolder {
  path: string;
  purpose: string;
}

export interface ProjectState {
  summary: string;
  /** The path a value takes, in order. */
  flow: readonly string[];
}

/** What happened where the project is used, with a photo from there. */
export interface ProjectVisit {
  heading: string;
  text: string;
  photo: ProjectScreen;
}

export interface ProjectDetails {
  id: ProjectId;
  role: string | null;
  status: string;
  /** Null for private projects. */
  sourceCodeUrl: string | null;
  liveUrl: string | null;
  demo: readonly DemoStep[];
  visit?: ProjectVisit;
  technologies: readonly TechnologyName[];
  decisions: readonly ProjectDecision[];
  structure: readonly ProjectFolder[];
  state: ProjectState;
}

export function createScreen(name: string, description: string): ProjectScreen {
  return {
    source: `projects/${name}-1440.webp`,
    compactSource: `projects/${name}-720.webp`,
    description,
  };
}
