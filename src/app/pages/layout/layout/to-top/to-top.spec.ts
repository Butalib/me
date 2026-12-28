import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LayoutModule } from '../../layout-module';
import { ToTop } from './to-top';

describe('ToTop', () => {
  let fixture: ComponentFixture<ToTop>;
  let report: (isFirstScreenVisible: boolean) => Promise<void>;

  beforeEach(async () => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(notify: (entries: { isIntersecting: boolean }[]) => void) {
          report = async (isIntersecting) => {
            notify([{ isIntersecting }]);
            await fixture.whenStable();
          };
        }
        observe(): void {}
        disconnect(): void {}
      },
    );
    await TestBed.configureTestingModule({ imports: [LayoutModule], providers: [provideRouter([])] }).compileComponents();
    fixture = TestBed.createComponent(ToTop);
    await fixture.whenStable();
  });

  afterEach(() => vi.unstubAllGlobals());

  const findButton = (): HTMLButtonElement | null => fixture.nativeElement.querySelector('button');

  it('appears only after the first screen', async () => {
    await report(true);
    expect(findButton()).toBeNull();
    await report(false);
    expect(findButton()?.getAttribute('aria-label')).toBe('Back to the top');
  });

  it('tells the page when it is pressed', async () => {
    const pressed = vi.fn();
    fixture.componentInstance.pressed.subscribe(pressed);
    await report(false);
    findButton()?.click();
    expect(pressed).toHaveBeenCalledOnce();
  });
});
