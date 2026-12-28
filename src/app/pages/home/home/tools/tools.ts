import { ChangeDetectionStrategy, Component } from '@angular/core';
import { toolsCopy } from '../../../../core/models/home/copy';
import { MAIN_SKILLS } from '../../../../core/models/skills/skill-groups';

@Component({
  selector: 'app-tools',
  standalone: false,
  templateUrl: './tools.html',
  styleUrl: './tools.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tools {
  protected readonly copy = toolsCopy;
  protected readonly skills = MAIN_SKILLS;
}
