import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared-module';
import { About } from './about/about';
import { OffDuty } from './about/off-duty/off-duty';

const routes: Routes = [{ path: '', component: About, title: 'About Ahmed Kamal Abotalib, full stack developer' }];

@NgModule({
  declarations: [About, OffDuty],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class AboutModule {}
