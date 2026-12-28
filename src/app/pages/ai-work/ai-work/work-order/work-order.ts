import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { workOrderCopy } from '../../../../core/models/ai-work/copy';
import { LanguageService } from '../../../../core/service/language.service';

@Component({
  selector: 'app-work-order',
  standalone: false,
  templateUrl: './work-order.html',
  styleUrl: './work-order.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkOrder {
  protected readonly copy = inject(LanguageService).choose(workOrderCopy);
}
