import { ChangeDetectionStrategy, Component, ElementRef, inject, input, output, viewChild } from '@angular/core';
import { projectCopy } from '../../../../core/models/projects/copy';
import type { DemoStep } from '../../../../core/models/projects/project';
import { LanguageService } from '../../../../core/service/language.service';

const KEEPS_OPEN_SELECTOR = 'img, button';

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

  private readonly language = inject(LanguageService);
  protected readonly copy = this.language.choose(projectCopy);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open(): void {
    this.dialog().nativeElement.showModal();
  }

  /** The right arrow means next in English and previous in Arabic. */
  protected moveTowards(right: number): void {
    this.moved.emit(this.language.direction() === 'rtl' ? -right : right);
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** Everything around the picture closes it, the title bar included. */
  protected closeOutside(event: MouseEvent): void {
    if (event.target instanceof Element && !event.target.closest(KEEPS_OPEN_SELECTOR)) {
      this.close();
    }
  }
}
