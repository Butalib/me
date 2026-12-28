import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DIRECTIONAL_ICONS, ICONS, type IconDrawing, type IconName } from '../../../core/models/shared/icon';

@Component({
  selector: 'app-icon',
  standalone: false,
  templateUrl: './icon.html',
  styleUrl: './icon.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class Icon {
  readonly name = input.required<IconName>();

  protected readonly isDirectional = computed(() => DIRECTIONAL_ICONS.includes(this.name()));
  protected readonly drawing = computed<IconDrawing>(() => ICONS[this.name()]);
}
