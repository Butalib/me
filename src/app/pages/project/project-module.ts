import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared-module';
import { Blueprint } from './project/blueprint/blueprint';
import { Decisions } from './project/decisions/decisions';
import { Demo } from './project/demo/demo';
import { Project } from './project/project';
import { Visit } from './project/visit/visit';
import { Viewer } from './project/viewer/viewer';

const routes: Routes = [{ path: '', component: Project }];

@NgModule({
  declarations: [Blueprint, Decisions, Demo, Project, Viewer, Visit],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class ProjectModule {}
