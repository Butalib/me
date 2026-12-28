import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared-module';
import { Experience } from './home/experience/experience';
import { Featured } from './home/featured/featured';
import { Hero } from './home/hero/hero';
import { Home } from './home/home';
import { Lotus } from './home/lotus/lotus';
import { Tools } from './home/tools/tools';

const routes: Routes = [{ path: '', component: Home, title: 'Ahmed Kamal Abotalib, full stack developer in Egypt' }];

@NgModule({
  declarations: [Home, Hero, Lotus, Featured, Tools, Experience],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class HomeModule {}
