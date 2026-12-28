import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from './core/models/projects/projects';

export const serverRoutes: ServerRoute[] = [
  ...['projects/:projectId', 'ar/projects/:projectId'].map(
    (path): ServerRoute => ({
      path,
      renderMode: RenderMode.Prerender,
      getPrerenderParams: async () => PROJECTS.map(({ id }) => ({ projectId: id })),
    }),
  ),
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
