import { MAX_RIPPLES, PRESS_STRENGTH, RIPPLE_LIFE_MILLISECONDS, TRAIL_SPACING } from '../models/shared/background';
import { RippleTrail } from './ripple-trail';

describe('RippleTrail', () => {
  it('makes a full ripple for a press', () => {
    const trail = new RippleTrail();
    trail.press(10, 20, 0);
    expect(trail.listActive(0)).toEqual([{ x: 10, y: 20, startTime: 0, strength: PRESS_STRENGTH }]);
  });

  it('leaves a ripple only after the pointer has travelled far enough', () => {
    const trail = new RippleTrail();
    trail.move(0, 0, 0);
    trail.move(TRAIL_SPACING - 1, 0, 0);
    expect(trail.listActive(0).length).toBe(0);
    trail.move(TRAIL_SPACING, 0, 0);
    expect(trail.listActive(0).length).toBe(1);
  });

  it('forgets ripples that have faded, so drawing can stop', () => {
    const trail = new RippleTrail();
    trail.press(0, 0, 0);
    expect(trail.listActive(RIPPLE_LIFE_MILLISECONDS).length).toBe(0);
  });

  it('keeps only the newest ripples', () => {
    const trail = new RippleTrail();
    for (let x = 0; x <= MAX_RIPPLES; x++) {
      trail.press(x, 0, 0);
    }
    const active = trail.listActive(0);
    expect(active.length).toBe(MAX_RIPPLES);
    expect(active[0].x).toBe(1);
  });
});
