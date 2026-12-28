import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { notFoundCopy } from '../../../core/models/layout/copy';
import { LanguageService } from '../../../core/service/language.service';

@Component({
  selector: 'app-not-found',
  standalone: false,
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  protected readonly copy = inject(LanguageService).choose(notFoundCopy);
}
