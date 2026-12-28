import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotFound } from './not-found/not-found';

const routes: Routes = [{ path: '', component: NotFound, title: 'Page not found, Ahmed Kamal Abotalib' }];

@NgModule({
  declarations: [NotFound],
  imports: [RouterModule.forChild(routes)],
})
export class NotFoundModule {}
