import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { createScreen, type DemoStep } from '../../../../core/models/projects/project';
import { ProjectModule } from '../../project-module';
import { Demo } from './demo';

const STEPS: readonly DemoStep[] = ['Sell', 'Stock', 'Reports'].map((title) => ({
  title,
  caption: `${title} caption`,
  screen: createScreen(title.toLowerCase(), `${title} screen`),
}));

describe('Demo', () => {
  let fixture: ComponentFixture<Demo>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProjectModule] }).compileComponents();
    fixture = TestBed.createComponent(Demo);
    fixture.componentRef.setInput('steps', STEPS);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  async function press(selector: string): Promise<void> {
    element.querySelector<HTMLButtonElement>(selector)?.click();
    await fixture.whenStable();
  }

  const readImage = (): string => element.querySelector('img')?.alt ?? '';

  it('shows the screen of the chosen step', async () => {
    await press('li:nth-child(2) button');
    expect(readImage()).toBe('Stock screen');
    expect(element.querySelector('figcaption')?.textContent).toBe('Stock caption');
  });

  it('goes round in both directions', async () => {
    await press('[aria-label="Previous screen"]');
    expect(readImage()).toBe('Reports screen');
    await press('[aria-label="Next screen"]');
    expect(readImage()).toBe('Sell screen');
  });

  it('starts again when another project opens', async () => {
    await press('li:nth-child(3) button');
    fixture.componentRef.setInput('steps', STEPS.slice(0, 2));
    await fixture.whenStable();
    expect(readImage()).toBe('Sell screen');
  });
});
