import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { LOTUS_LAYERS, type PointerPosition } from '../../../../core/models/home/lotus';
import type { Theme } from '../../../../core/models/layout/theme';
import { ThemeService } from '../../../../core/service/theme.service';
import { whenIdle } from '../../../../core/service/when-idle';
import type { LotusRenderer } from './lotus-renderer';

const BLOOM_SECONDS = 3.2;
const POINTER_EASE = 0.12;
const MAX_PIXEL_RATIO = 1.25;
const COMPACT_WIDTH = 768;
const COMPACT_POINTS_PER_PETAL = 900;
const REGULAR_POINTS_PER_PETAL = 2400;

@Component({
  selector: 'app-lotus',
  standalone: false,
  template: '<!-- skeleton: none (decorative drawing) --><canvas class="lotus" aria-hidden="true" #canvas></canvas>',
  styleUrl: './lotus.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Lotus {
  readonly pointer = input<PointerPosition | null>(null);

  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);
  private readonly theme = inject(ThemeService).theme;
  private renderer: LotusRenderer | null = null;
  private frameId = 0;
  private startTime = 0;
  private isStill = false;
  private readonly easedPointer: PointerPosition = { x: 0, y: 0 };
  private pointerForce = 0;

  constructor() {
    afterNextRender(() => this.start());
    effect(() => this.followTheme(this.theme()));
  }

  /** The drawing is decoration, so its code loads after the page is readable. */
  private async start(): Promise<void> {
    await whenIdle();
    const [{ LotusRenderer }, { buildLotus }] = await Promise.all([
      import('./lotus-renderer'),
      import('../../../../core/service/lotus-geometry'),
    ]);
    if (this.destroyRef.destroyed) {
      return;
    }
    const canvas = this.canvas().nativeElement;
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: true });
    if (!gl) {
      return;
    }
    const pointsPerPetal = canvas.clientWidth < COMPACT_WIDTH ? COMPACT_POINTS_PER_PETAL : REGULAR_POINTS_PER_PETAL;
    this.renderer = new LotusRenderer(gl, buildLotus(LOTUS_LAYERS, pointsPerPetal));
    this.renderer.setTheme(this.theme());
    this.isStill = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.startTime = performance.now();
    this.watchSize(canvas);
    this.watchVisibility(canvas);
  }

  private followTheme(theme: Theme): void {
    this.renderer?.setTheme(theme);
    this.drawFrame(performance.now());
  }

  private watchSize(canvas: HTMLCanvasElement): void {
    const observer = new ResizeObserver(() => {
      this.renderer?.resize(canvas.clientWidth, canvas.clientHeight, Math.min(devicePixelRatio, MAX_PIXEL_RATIO));
      this.drawFrame(performance.now());
    });
    observer.observe(canvas);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  private watchVisibility(canvas: HTMLCanvasElement): void {
    const observer = new IntersectionObserver(([entry]) => {
      this.pause();
      if (entry.isIntersecting && !this.isStill) {
        this.play();
      }
    });
    observer.observe(canvas);
    this.destroyRef.onDestroy(() => {
      observer.disconnect();
      this.pause();
    });
  }

  private play(): void {
    this.frameId = requestAnimationFrame((now) => {
      this.drawFrame(now);
      this.play();
    });
  }

  private pause(): void {
    cancelAnimationFrame(this.frameId);
  }

  private drawFrame(now: number): void {
    const time = Math.max(0, now - this.startTime) / 1000;
    this.easePointer();
    this.renderer?.draw({
      time,
      bloom: this.isStill ? 1 : easeOut(Math.min(1, time / BLOOM_SECONDS)),
      pointer: this.easedPointer,
      pointerForce: this.pointerForce,
    });
  }

  private easePointer(): void {
    const target = this.pointer();
    this.pointerForce += ((target ? 1 : 0) - this.pointerForce) * POINTER_EASE;
    if (target) {
      this.easedPointer.x += (target.x - this.easedPointer.x) * POINTER_EASE;
      this.easedPointer.y += (target.y - this.easedPointer.y) * POINTER_EASE;
    }
  }
}

function easeOut(progress: number): number {
  return 1 - (1 - progress) ** 3;
}
