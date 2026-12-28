import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared-module';
import { SkillBoard } from './skills/skill-board/skill-board';
import { Skills } from './skills/skills';

const routes: Routes = [{ path: '', component: Skills, title: 'Full stack skills, Ahmed Kamal Abotalib' }];

@NgModule({
  declarations: [SkillBoard, Skills],
  imports: [RouterModule.forChild(routes), SharedModule],
})
export class SkillsModule {}
