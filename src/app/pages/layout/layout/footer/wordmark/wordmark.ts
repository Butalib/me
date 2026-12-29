import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

/** In percent of the name, so the light keeps its place when the window changes size. */
interface LightPosition {
  x: number;
  y: number;
}

/** The name drawn in points like the lotus, with a light that follows the pointer. */
@Component({
  selector: 'app-wordmark',
  standalone: false,
  templateUrl: './wordmark.html',
  styleUrl: './wordmark.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Wordmark {
  readonly name = input.required<string>();

  protected readonly light = signal<LightPosition | null>(null);

  protected followPointer(event: PointerEvent): void {
    const { left, top, width, height } = (
      event.currentTarget as HTMLElement
    ).getBoundingClientRect();
    this.light.set({
      x: ((event.clientX - left) / width) * 100,
      y: ((event.clientY - top) / height) * 100,
    });
  }

  protected releasePointer(): void {
    this.light.set(null);
  }
}
