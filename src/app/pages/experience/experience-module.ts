import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared-module';
import { Experience } from './experience/experience';
import { Role } from './experience/role/role';

const routes: Routes = [{ path: '', component: Experience, title: 'Experience at MD Soft, Ahmed Kamal Abotalib' }];

@NgModule({
  declarations: [Experience, Role],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class ExperienceModule {}
