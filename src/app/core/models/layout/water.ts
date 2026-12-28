export interface Ripple {
  x: number;
  y: number;
  /** Milliseconds on the animation clock. */
  startTime: number;
  strength: number;
}

export const MAX_RIPPLES = 10;
export const RIPPLE_LIFE_MILLISECONDS = 2600;
export const PRESS_STRENGTH = 1;
export const TRAIL_STRENGTH = 0.42;
export const TRAIL_SPACING = 90;
