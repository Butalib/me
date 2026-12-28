import { ChangeDetectionStrategy, Component } from '@angular/core';
import { notFoundCopy } from '../../../core/models/layout/copy';

@Component({
  selector: 'app-not-found',
  standalone: false,
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  protected readonly copy = notFoundCopy;
}
