import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { experiencePageCopy } from '../../../core/models/experience/copy';
import { ExperienceService } from '../../../core/service/experience.service';
import { LanguageService } from '../../../core/service/language.service';

@Component({
  selector: 'app-experience-page',
  standalone: false,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  private readonly experienceService = inject(ExperienceService);

  protected readonly copy = inject(LanguageService).choose(experiencePageCopy);
  protected readonly roles = this.experienceService.roles;
  protected readonly view = this.experienceService.view;
}
