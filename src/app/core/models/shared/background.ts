export interface Ripple {
  x: number;
  y: number;
  /** Milliseconds on the animation clock. */
  startTime: number;
  strength: number;
}

export const MAX_RIPPLES = 10;
export const RIPPLE_LIFE_MILLISECONDS = 1500;
export const PRESS_STRENGTH = 1;
export const TRAIL_STRENGTH = 0.42;
export const TRAIL_SPACING = 90;

export interface BackgroundFrame {
  now: number;
  ripples: readonly Ripple[];
  /** Force runs from 0, no pointer on the page, to 1. */
  pointer: { x: number; y: number; force: number };
  scrollOffset: number;
}
