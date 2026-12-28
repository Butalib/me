import { TestBed } from '@angular/core/testing';
import { RIPPLE_LIFE_MILLISECONDS } from '../models/shared/background';
import { BackgroundStateService } from './background-state.service';

describe('BackgroundStateService', () => {
  const createState = (): BackgroundStateService => TestBed.inject(BackgroundStateService);

  it('rests until the visitor does something', () => {
    expect(createState().isMoving(0)).toBe(false);
  });

  it('draws a ripple where the visitor pressed, then rests when it has faded', () => {
    const state = createState();
    state.press(40, 60, 0);
    expect(state.advance(0).ripples).toEqual([expect.objectContaining({ x: 40, y: 60 })]);
    expect(state.isMoving(0)).toBe(true);
    expect(state.isMoving(RIPPLE_LIFE_MILLISECONDS)).toBe(false);
  });

  it('brings the glow in under a mouse and out when it leaves', () => {
    const state = createState();
    state.movePointer(10, 20, 0, true);
    const first = state.advance(0).pointer.force;
    const second = state.advance(16).pointer.force;
    expect(second).toBeGreaterThan(first);
    state.releasePointer();
    expect(state.advance(32).pointer.force).toBeLessThan(second);
  });

  it('keeps the glow off for touch', () => {
    const state = createState();
    state.movePointer(10, 20, 0, false);
    expect(state.advance(0).pointer.force).toBe(0);
  });

  it('follows the scroll', () => {
    const state = createState();
    state.scrollTo(320);
    expect(state.advance(0).scrollOffset).toBe(320);
  });
});
