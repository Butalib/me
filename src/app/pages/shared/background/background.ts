import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent } from 'rxjs';
import { BackgroundStateService } from '../../../core/service/background-state.service';
import type { Theme } from '../../../core/models/layout/theme';
import { ThemeService } from '../../../core/service/theme.service';
import { whenIdle } from '../../../core/service/when-idle';
import { BackgroundRenderer } from './background-renderer';

/** One canvas pixel per layout pixel keeps the full-page drawing light on dense screens. */
const PIXEL_RATIO = 1;

/** The dotted surface behind every page. It needs nothing from the pages and the pages need nothing from it. */
@Component({
  selector: 'app-background',
  standalone: false,
  template: `<!-- skeleton: none (decorative drawing) -->
    <canvas
      class="background"
      [class.background--drawn]="isDrawn()"
      aria-hidden="true"
      (webglcontextlost)="stop($event)"
      (webglcontextrestored)="open()"
      #canvas
    ></canvas>`,
  styleUrl: './background.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Background {
  protected readonly isDrawn = signal(false);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly state = inject(BackgroundStateService);
  private readonly theme = inject(ThemeService).theme;
  private renderer: BackgroundRenderer | null = null;
  private frameId = 0;

  constructor() {
    afterNextRender(() => this.start());
    effect(() => this.followTheme(this.theme()));
  }

  /** Runs again when the browser gives the graphics context back after taking it. */
  protected open(): void {
    const gl = this.canvas().nativeElement.getContext('webgl', { antialias: false, premultipliedAlpha: true });
    this.renderer = gl && new BackgroundRenderer(gl);
    this.renderer?.setTheme(this.theme());
    this.fit();
  }

  /** Without this cancel the browser never gives a lost context back. */
  protected stop(event: Event): void {
    event.preventDefault();
    this.renderer = null;
  }

  private async start(): Promise<void> {
    await whenIdle();
    if (this.destroyRef.destroyed) {
      return;
    }
    this.open();
    this.isDrawn.set(true);
    this.watchSize();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.watchVisitor();
    }
  }

  private followTheme(theme: Theme): void {
    if (this.renderer) {
      this.renderer.setTheme(theme);
      this.requestFrame();
    }
  }

  private watchSize(): void {
    const observer = new ResizeObserver(() => this.fit());
    observer.observe(this.canvas().nativeElement);
    this.destroyRef.onDestroy(() => {
      observer.disconnect();
      cancelAnimationFrame(this.frameId);
    });
  }

  private watchVisitor(): void {
    this.listen<PointerEvent>('pointermove', ({ clientX, clientY, pointerType }) =>
      this.state.movePointer(clientX, clientY, performance.now(), pointerType === 'mouse'),
    );
    this.listen<PointerEvent>('pointerdown', ({ clientX, clientY }) =>
      this.state.press(clientX, clientY, performance.now()),
    );
    this.listen<PointerEvent>('pointerout', ({ relatedTarget }) => {
      if (!relatedTarget) {
        this.state.releasePointer();
      }
    });
    this.listen('scroll', () => this.state.scrollTo(this.document.documentElement.scrollTop));
  }

  private listen<T extends Event>(eventName: string, handler: (event: T) => void): void {
    fromEvent<T>(this.document, eventName, { passive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((event) => {
        handler(event);
        this.requestFrame();
      });
  }

  private fit(): void {
    const { clientWidth, clientHeight } = this.canvas().nativeElement;
    this.renderer?.resize(clientWidth, clientHeight, PIXEL_RATIO);
    this.draw(performance.now());
  }

  /** Draws only while something moves, so a resting page costs nothing. */
  private requestFrame(): void {
    if (this.frameId) {
      return;
    }
    this.frameId = requestAnimationFrame((now) => {
      this.frameId = 0;
      this.draw(now);
      if (this.renderer && this.state.isMoving(now)) {
        this.requestFrame();
      }
    });
  }

  private draw(now: number): void {
    this.renderer?.draw(this.state.advance(now));
  }
}
