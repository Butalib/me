import {
  MAX_RIPPLES,
  PRESS_STRENGTH,
  RIPPLE_LIFE_MILLISECONDS,
  TRAIL_SPACING,
  TRAIL_STRENGTH,
  type Ripple,
} from '../models/shared/background';

export class RippleTrail {
  private ripples: Ripple[] = [];
  private lastTrailPoint: { x: number; y: number } | null = null;

  press(x: number, y: number, now: number): void {
    this.add({ x, y, startTime: now, strength: PRESS_STRENGTH });
  }

  move(x: number, y: number, now: number): void {
    if (!this.lastTrailPoint) {
      this.lastTrailPoint = { x, y };
      return;
    }
    if (Math.hypot(x - this.lastTrailPoint.x, y - this.lastTrailPoint.y) >= TRAIL_SPACING) {
      this.lastTrailPoint = { x, y };
      this.add({ x, y, startTime: now, strength: TRAIL_STRENGTH });
    }
  }

  listActive(now: number): readonly Ripple[] {
    this.ripples = this.ripples.filter((ripple) => now - ripple.startTime < RIPPLE_LIFE_MILLISECONDS);
    return this.ripples;
  }

  private add(ripple: Ripple): void {
    this.ripples = [...this.ripples, ripple].slice(-MAX_RIPPLES);
  }
}
