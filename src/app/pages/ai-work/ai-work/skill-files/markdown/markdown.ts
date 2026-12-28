import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { MarkdownBlock } from '../../../../../core/models/ai-work/markdown';

@Component({
  selector: 'app-markdown',
  standalone: false,
  templateUrl: './markdown.html',
  styleUrl: './markdown.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Markdown {
  readonly blocks = input.required<readonly MarkdownBlock[]>();
}
