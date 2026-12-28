import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent } from 'rxjs';
import { RippleTrail } from '../../../../core/service/ripple-trail';
import { whenIdle } from '../../../../core/service/when-idle';
import type { WaterRenderer } from './water-renderer';

/** One canvas pixel per layout pixel keeps the full-page drawing light on dense screens. */
const PIXEL_RATIO = 1;
const FORCE_EASE = 0.1;
const SETTLED_DISTANCE = 0.01;

@Component({
  selector: 'app-water',
  standalone: false,
  template: '<!-- skeleton: none (decorative drawing) --><canvas class="water" aria-hidden="true" #canvas></canvas>',
  styleUrl: './water.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Water {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly trail = new RippleTrail();
  private readonly pointer = { x: 0, y: 0, force: 0 };
  private pointerTarget = 0;
  private renderer: WaterRenderer | null = null;
  private frameId = 0;

  constructor() {
    afterNextRender(() => this.start());
  }

  /** The drawing is decoration, so its code loads after the page is readable. */
  private async start(): Promise<void> {
    await whenIdle();
    const { WaterRenderer } = await import('./water-renderer');
    if (this.destroyRef.destroyed) {
      return;
    }
    const canvas = this.canvas().nativeElement;
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: true });
    if (!gl) {
      return;
    }
    this.renderer = new WaterRenderer(gl);
    this.watchSize(canvas);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.watchVisitor();
    }
  }

  private watchSize(canvas: HTMLCanvasElement): void {
    const observer = new ResizeObserver(() => {
      this.renderer?.resize(canvas.clientWidth, canvas.clientHeight, PIXEL_RATIO);
      this.drawFrame(performance.now());
    });
    observer.observe(canvas);
    this.destroyRef.onDestroy(() => {
      observer.disconnect();
      cancelAnimationFrame(this.frameId);
    });
  }

  private watchVisitor(): void {
    this.listen<PointerEvent>('pointermove', (event) => this.followPointer(event));
    this.listen<PointerEvent>('pointerdown', ({ clientX, clientY }) =>
      this.trail.press(clientX, clientY, performance.now()),
    );
    this.listen<PointerEvent>('pointerout', (event) => this.releasePointer(event));
    this.listen('scroll', () => undefined);
  }

  private listen<T extends Event>(eventName: string, handler: (event: T) => void): void {
    fromEvent<T>(this.document, eventName, { passive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((event) => {
        handler(event);
        this.requestFrame();
      });
  }

  private followPointer({ clientX, clientY, pointerType }: PointerEvent): void {
    this.trail.move(clientX, clientY, performance.now());
    this.pointer.x = clientX;
    this.pointer.y = clientY;
    this.pointerTarget = pointerType === 'mouse' ? 1 : 0;
  }

  private releasePointer(event: PointerEvent): void {
    if (!event.relatedTarget) {
      this.pointerTarget = 0;
    }
  }

  private requestFrame(): void {
    if (!this.frameId) {
      this.frameId = requestAnimationFrame((now) => {
        this.frameId = 0;
        if (this.drawFrame(now)) {
          this.requestFrame();
        }
      });
    }
  }

  /** Returns whether the surface is still moving. */
  private drawFrame(now: number): boolean {
    const ripples = this.trail.listActive(now);
    this.pointer.force += (this.pointerTarget - this.pointer.force) * FORCE_EASE;
    this.renderer?.draw({
      now,
      ripples,
      pointer: this.pointer,
      scrollOffset: this.document.documentElement.scrollTop,
    });
    return ripples.length > 0 || Math.abs(this.pointerTarget - this.pointer.force) > SETTLED_DISTANCE;
  }
}
