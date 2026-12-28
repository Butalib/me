import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toolsCopy } from '../../../../core/models/home/copy';
import { MAIN_SKILLS } from '../../../../core/models/skills/skill-groups';
import { LanguageService } from '../../../../core/service/language.service';

@Component({
  selector: 'app-tools',
  standalone: false,
  templateUrl: './tools.html',
  styleUrl: './tools.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tools {
  protected readonly copy = inject(LanguageService).choose(toolsCopy);
  protected readonly skills = MAIN_SKILLS;
}
