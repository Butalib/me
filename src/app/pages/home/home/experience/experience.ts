import { ChangeDetectionStrategy, Component } from '@angular/core';
import { experienceCopy } from '../../../../core/models/home/copy';

@Component({
  selector: 'app-experience',
  standalone: false,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly copy = experienceCopy;
}
