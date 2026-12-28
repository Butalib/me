import { ChangeDetectionStrategy, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { heroCopy } from '../../../../core/models/home/copy';
import { profile } from '../../../../core/models/profile/profile';
import type { PointerPosition } from '../../../../core/models/home/lotus';
import { LanguageService } from '../../../../core/service/language.service';

@Component({
  selector: 'app-hero',
  standalone: false,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  private readonly lotus = viewChild.required('lotus', { read: ElementRef<HTMLElement> });

  protected readonly copy = inject(LanguageService).choose(heroCopy);
  protected readonly cvUrl = profile.cvUrl;
  protected readonly pointer = signal<PointerPosition | null>(null);

  protected followPointer(event: PointerEvent): void {
    const bounds = this.lotus().nativeElement.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width;
    const vertical = (event.clientY - bounds.top) / bounds.height;
    this.pointer.set({ x: horizontal * 2 - 1, y: 1 - vertical * 2 });
  }

  protected releasePointer(): void {
    this.pointer.set(null);
  }
}
