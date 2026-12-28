import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IconModule } from './icon/icon-module';
import { NextPage } from './next-page/next-page';
import { PageIntro } from './page-intro/page-intro';
import { ProjectCard } from './project-card/project-card';
import { Skeleton } from './skeleton/skeleton';
import { TechnologyList } from './technology-list/technology-list';

@NgModule({
  declarations: [NextPage, PageIntro, ProjectCard, Skeleton, TechnologyList],
  imports: [RouterModule, IconModule],
  exports: [IconModule, NextPage, PageIntro, ProjectCard, Skeleton, TechnologyList],
})
export class SharedModule {}
