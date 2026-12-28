import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-next-page',
  standalone: false,
  templateUrl: './next-page.html',
  styleUrl: './next-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NextPage {
  readonly label = input.required<string>();
  readonly path = input.required<string>();
}
