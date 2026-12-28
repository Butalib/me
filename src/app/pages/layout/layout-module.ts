import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IconModule } from '../shared/icon/icon-module';
import { Layout } from './layout/layout';
import { Navigation } from './layout/top-bar/navigation/navigation';
import { TopBar } from './layout/top-bar/top-bar';
import { Water } from './layout/water/water';

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadChildren: () => import('../home/home-module').then((module) => module.HomeModule),
      },
      {
        path: 'projects',
        loadChildren: () => import('../projects/projects-module').then((module) => module.ProjectsModule),
      },
      {
        path: 'projects/:projectId',
        loadChildren: () => import('../project/project-module').then((module) => module.ProjectModule),
      },
      {
        path: 'about',
        loadChildren: () => import('../about/about-module').then((module) => module.AboutModule),
      },
      {
        path: 'experience',
        loadChildren: () => import('../experience/experience-module').then((module) => module.ExperienceModule),
      },
      {
        path: 'skills',
        loadChildren: () => import('../skills/skills-module').then((module) => module.SkillsModule),
      },
      {
        path: 'contact',
        loadChildren: () => import('../contact/contact-module').then((module) => module.ContactModule),
      },
      {
        path: '**',
        loadChildren: () => import('../not-found/not-found-module').then((module) => module.NotFoundModule),
      },
    ],
  },
];

@NgModule({
  declarations: [Layout, Navigation, TopBar, Water],
  imports: [RouterModule.forChild(routes), IconModule],
})
export class LayoutModule {}
