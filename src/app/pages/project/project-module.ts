import { NgModule, inject } from '@angular/core';
import { ActivatedRouteSnapshot, RouterModule, Routes } from '@angular/router';
import { ProjectsService } from '../../core/service/projects.service';
import { SharedModule } from '../shared/shared-module';
import { Blueprint } from './project/blueprint/blueprint';
import { Decisions } from './project/decisions/decisions';
import { Demo } from './project/demo/demo';
import { Project } from './project/project';
import { Viewer } from './project/viewer/viewer';

const routes: Routes = [{ path: '', component: Project, title: createTitle }];

function createTitle(route: ActivatedRouteSnapshot): string {
  const project = inject(ProjectsService).find(route.paramMap.get('projectId') ?? '');
  return project
    ? `${project.title}, ${project.category.toLowerCase()} by Ahmed Kamal Abotalib`
    : 'Project not found, Ahmed Kamal Abotalib';
}

@NgModule({
  declarations: [Blueprint, Decisions, Demo, Project, Viewer],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class ProjectModule {}
