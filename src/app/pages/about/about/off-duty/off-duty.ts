import { ChangeDetectionStrategy, Component } from '@angular/core';
import { aboutCopy } from '../../../../core/models/about/copy';

@Component({
  selector: 'app-off-duty',
  standalone: false,
  templateUrl: './off-duty.html',
  styleUrl: './off-duty.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OffDuty {
  protected readonly copy = aboutCopy;
}
