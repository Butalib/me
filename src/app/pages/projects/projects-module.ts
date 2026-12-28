import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared-module';
import { Projects } from './projects/projects';

const routes: Routes = [{ path: '', component: Projects, title: 'Web projects by Ahmed Kamal Abotalib' }];

@NgModule({
  declarations: [Projects],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class ProjectsModule {}
