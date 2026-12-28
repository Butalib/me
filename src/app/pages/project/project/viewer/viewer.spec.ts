import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { createScreen } from '../../../../core/models/projects/project';
import { ProjectModule } from '../../project-module';
import { Viewer } from './viewer';

describe('Viewer', () => {
  let fixture: ComponentFixture<Viewer>;
  let dialog: HTMLDialogElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProjectModule] }).compileComponents();
    fixture = TestBed.createComponent(Viewer);
    fixture.componentRef.setInput('step', { title: 'Sell', caption: '', screen: createScreen('sell', 'Sale screen') });
    await fixture.whenStable();
    dialog = (fixture.nativeElement as HTMLElement).querySelector('dialog') as HTMLDialogElement;
    dialog.showModal = () => dialog.setAttribute('open', '');
    dialog.close = () => dialog.removeAttribute('open');
    fixture.componentInstance.open();
  });

  it('closes from its button', () => {
    expect(dialog.hasAttribute('open')).toBe(true);
    dialog.querySelector<HTMLButtonElement>('.viewer__control--close')?.click();
    expect(dialog.hasAttribute('open')).toBe(false);
  });

  it('closes from the space around the screen, not from the screen', () => {
    dialog.querySelector<HTMLElement>('.viewer__screen')?.click();
    expect(dialog.hasAttribute('open')).toBe(true);
    dialog.querySelector<HTMLElement>('.viewer__stage')?.click();
    expect(dialog.hasAttribute('open')).toBe(false);
  });

  it('closes from the title bar, not from the arrows in it', () => {
    dialog.querySelector<HTMLElement>('.viewer__control')?.click();
    expect(dialog.hasAttribute('open')).toBe(true);
    dialog.querySelector<HTMLElement>('.viewer__title')?.click();
    expect(dialog.hasAttribute('open')).toBe(false);
  });

  it('asks for the next and the previous screen', () => {
    const moves: number[] = [];
    fixture.componentInstance.moved.subscribe((step) => moves.push(step));
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect(moves).toEqual([1, -1]);
  });
});
