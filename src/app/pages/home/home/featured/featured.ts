import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { featuredCopy } from '../../../../core/models/home/copy';
import type { Project } from '../../../../core/models/projects/project';
import type { LoadView } from '../../../../core/models/shared/load-view';

@Component({
  selector: 'app-featured',
  standalone: false,
  templateUrl: './featured.html',
  styleUrl: './featured.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Featured {
  readonly view = input.required<LoadView>();
  readonly projects = input.required<readonly Project[]>();

  protected readonly copy = featuredCopy;
  protected readonly skeletonCards = [1, 2, 3, 4];
}
