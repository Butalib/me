import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { roleCopy } from '../../../../core/models/experience/copy';
import type { WorkRole } from '../../../../core/models/experience/work-role';
import type { LoadView } from '../../../../core/models/shared/load-view';
import { LanguageService } from '../../../../core/service/language.service';

@Component({
  selector: 'app-role',
  standalone: false,
  templateUrl: './role.html',
  styleUrl: './role.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Role {
  readonly view = input.required<LoadView>();
  readonly roles = input.required<readonly WorkRole[]>();

  protected readonly copy = inject(LanguageService).choose(roleCopy);
  protected readonly skeletonLines = [1, 2, 3];
}
