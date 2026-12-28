import { ChangeDetectionStrategy, Component } from '@angular/core';
import { aboutCopy } from '../../../core/models/about/copy';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly copy = aboutCopy;
}
