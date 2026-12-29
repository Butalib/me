import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BackgroundModule } from '../shared/background/background-module';
import { IconModule } from '../shared/icon/icon-module';
import { PagePathModule } from '../shared/page-path/page-path-module';
import { AskButton } from './layout/assistant/ask-button/ask-button';
import { Assistant } from './layout/assistant/assistant';
import { Conversation } from './layout/assistant/conversation/conversation';
import { Footer } from './layout/footer/footer';
import { Wordmark } from './layout/footer/wordmark/wordmark';
import { Layout } from './layout/layout';
import { ToTop } from './layout/to-top/to-top';
import { Navigation } from './layout/top-bar/navigation/navigation';
import { TopBar } from './layout/top-bar/top-bar';

const pages: Routes = [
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
    path: 'skills/ai',
    loadChildren: () => import('../ai-work/ai-work-module').then((module) => module.AiWorkModule),
  },
  {
    path: 'contact',
    loadChildren: () => import('../contact/contact-module').then((module) => module.ContactModule),
  },
  {
    path: '404',
    loadChildren: () => import('../not-found/not-found-module').then((module) => module.NotFoundModule),
  },
  {
    path: '**',
    loadChildren: () => import('../not-found/not-found-module').then((module) => module.NotFoundModule),
  },
];

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [{ path: 'ar', children: pages }, ...pages],
  },
];

@NgModule({
  declarations: [AskButton, Assistant, Conversation, Footer, Layout, Navigation, ToTop, TopBar, Wordmark],
  imports: [RouterModule.forChild(routes), BackgroundModule, IconModule, PagePathModule],
})
export class LayoutModule {}
