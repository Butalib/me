import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { aboutCopy } from '../../../core/models/about/copy';
import { LanguageService } from '../../../core/service/language.service';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly copy = inject(LanguageService).choose(aboutCopy);
}
