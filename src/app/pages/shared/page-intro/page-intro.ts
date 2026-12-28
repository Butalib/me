import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-page-intro',
  standalone: false,
  templateUrl: './page-intro.html',
  styleUrl: './page-intro.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageIntro {
  readonly heading = input.required<string>();
  readonly lead = input.required<string>();
  /** The page this one belongs to, such as `/skills`. */
  readonly parentPath = input<string>();
  readonly parentLabel = input<string>();
}
