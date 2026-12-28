import { NgTemplateOutlet } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../shared/shared-module';
import { AiWork } from './ai-work/ai-work';
import { FactRule } from './ai-work/fact-rule/fact-rule';
import { Markdown } from './ai-work/skill-files/markdown/markdown';
import { SkillFile } from './ai-work/skill-files/skill-file/skill-file';
import { SkillFiles } from './ai-work/skill-files/skill-files';
import { WorkOrder } from './ai-work/work-order/work-order';

const routes: Routes = [{ path: '', component: AiWork }];

@NgModule({
  declarations: [AiWork, FactRule, Markdown, SkillFile, SkillFiles, WorkOrder],
  imports: [RouterModule.forChild(routes), NgTemplateOutlet, SharedModule],
})
export class AiWorkModule {}
