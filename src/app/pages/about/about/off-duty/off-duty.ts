import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { aboutCopy } from '../../../../core/models/about/copy';
import { LanguageService } from '../../../../core/service/language.service';

@Component({
  selector: 'app-off-duty',
  standalone: false,
  templateUrl: './off-duty.html',
  styleUrl: './off-duty.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OffDuty {
  protected readonly copy = inject(LanguageService).choose(aboutCopy);
}
