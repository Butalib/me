import { signal } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { Theme } from '../../../core/models/layout/theme';
import { ThemeService } from '../../../core/service/theme.service';
import { Background } from './background';
import { BackgroundModule } from './background-module';
import { BackgroundRenderer } from './background-renderer';

describe('Background', () => {
  let fixture: ComponentFixture<Background>;
  let canvas: HTMLCanvasElement;
  const theme = signal<Theme>('dark');
  const draw = vi.spyOn(BackgroundRenderer.prototype, 'draw').mockReturnValue();
  const resize = vi.spyOn(BackgroundRenderer.prototype, 'resize').mockReturnValue();

  /** Answers every call the renderer makes while it starts. */
  const fakeGl = new Proxy({}, { get: () => () => ({}) });
  const nextFrame = (): Promise<unknown> => new Promise((resolve) => requestAnimationFrame(resolve));

  beforeEach(async () => {
    vi.stubGlobal('requestIdleCallback', (run: () => void) => run());
    vi.stubGlobal('ResizeObserver', class {
      observe(): void {}
      disconnect(): void {}
    });
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(fakeGl as WebGLRenderingContext);
    theme.set('dark');
    await TestBed.configureTestingModule({
      imports: [BackgroundModule],
      providers: [{ provide: ThemeService, useValue: { theme } }],
    }).compileComponents();
    fixture = TestBed.createComponent(Background);
    await fixture.whenStable();
    await nextFrame();
    canvas = (fixture.nativeElement as HTMLElement).querySelector('canvas')!;
    draw.mockClear();
    resize.mockClear();
  });

  afterEach(() => vi.unstubAllGlobals());

  it('answers a press anywhere on the page', async () => {
    document.dispatchEvent(new MouseEvent('pointerdown', { clientX: 30, clientY: 50 }));
    await nextFrame();
    expect(draw).toHaveBeenCalled();
    expect(draw.mock.lastCall?.[0].ripples).toEqual([expect.objectContaining({ x: 30, y: 50 })]);
  });

  it('comes back with the same ripples after the browser takes the graphics context', async () => {
    document.dispatchEvent(new MouseEvent('pointerdown', { clientX: 30, clientY: 50 }));
    const lost = new Event('webglcontextlost', { cancelable: true });
    canvas.dispatchEvent(lost);
    expect(lost.defaultPrevented).toBe(true);
    await nextFrame();
    expect(draw).not.toHaveBeenCalled();
    canvas.dispatchEvent(new Event('webglcontextrestored'));
    expect(resize).toHaveBeenCalled();
    expect(draw.mock.lastCall?.[0].ripples.length).toBe(1);
  });

  it('takes the colour of the press from the theme', async () => {
    const setTheme = vi.spyOn(BackgroundRenderer.prototype, 'setTheme');
    theme.set('light');
    await fixture.whenStable();
    expect(setTheme).toHaveBeenLastCalledWith('light');
  });

  it('stops listening when it is removed', async () => {
    fixture.destroy();
    document.dispatchEvent(new MouseEvent('pointerdown', { clientX: 30, clientY: 50 }));
    await nextFrame();
    expect(draw).not.toHaveBeenCalled();
  });
});
