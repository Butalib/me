import { ChangeDetectionStrategy, Component, ElementRef, input, output, viewChild } from '@angular/core';
import { projectCopy } from '../../../../core/models/projects/copy';
import type { DemoStep } from '../../../../core/models/projects/project';

@Component({
  selector: 'app-viewer',
  standalone: false,
  templateUrl: './viewer.html',
  styleUrl: './viewer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Viewer {
  readonly step = input.required<DemoStep>();
  /** 1 for the next screen, -1 for the previous one. */
  readonly moved = output<number>();

  protected readonly copy = projectCopy;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open(): void {
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected closeOutside(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }
}
