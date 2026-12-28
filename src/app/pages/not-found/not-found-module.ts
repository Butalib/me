import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotFound } from './not-found/not-found';
import { PagePathModule } from '../shared/page-path/page-path-module';

const routes: Routes = [{ path: '', component: NotFound }];

@NgModule({
  declarations: [NotFound],
  imports: [RouterModule.forChild(routes), PagePathModule],
})
export class NotFoundModule {}
