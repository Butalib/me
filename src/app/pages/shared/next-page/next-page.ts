import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { layoutCopy } from '../../../core/models/layout/copy';
import { LanguageService } from '../../../core/service/language.service';

@Component({
  selector: 'app-next-page',
  standalone: false,
  templateUrl: './next-page.html',
  styleUrl: './next-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NextPage {
  readonly label = input.required<string>();
  readonly path = input.required<string>();

  protected readonly copy = inject(LanguageService).choose(layoutCopy);
}
