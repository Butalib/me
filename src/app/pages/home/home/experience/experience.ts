import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { experienceCopy } from '../../../../core/models/home/copy';
import { LanguageService } from '../../../../core/service/language.service';

@Component({
  selector: 'app-experience',
  standalone: false,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly copy = inject(LanguageService).choose(experienceCopy);
}
