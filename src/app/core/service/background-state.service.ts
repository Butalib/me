import { Injectable } from '@angular/core';
import type { BackgroundFrame } from '../models/shared/background';
import { RippleTrail } from './ripple-trail';

const FORCE_EASE = 0.1;
const SETTLED_DISTANCE = 0.01;

/**
 * Everything the visitor has done to the background. It lives outside the component,
 * so a new canvas or a restored graphics context carries on from the same point.
 */
@Injectable({ providedIn: 'root' })
export class BackgroundStateService {
  private readonly trail = new RippleTrail();
  private readonly pointer = { x: 0, y: 0, force: 0 };
  private pointerTarget = 0;
  private scrollOffset = 0;

  press(x: number, y: number, now: number): void {
    this.trail.press(x, y, now);
  }

  /** Only a mouse keeps a glow under it, because a finger leaves the screen. */
  movePointer(x: number, y: number, now: number, isMouse: boolean): void {
    this.trail.move(x, y, now);
    this.pointer.x = x;
    this.pointer.y = y;
    this.pointerTarget = isMouse ? 1 : 0;
  }

  releasePointer(): void {
    this.pointerTarget = 0;
  }

  scrollTo(offset: number): void {
    this.scrollOffset = offset;
  }

  /** Moves the state one step on and returns what to draw. */
  advance(now: number): BackgroundFrame {
    this.pointer.force += (this.pointerTarget - this.pointer.force) * FORCE_EASE;
    return {
      now,
      ripples: this.trail.listActive(now),
      pointer: { ...this.pointer },
      scrollOffset: this.scrollOffset,
    };
  }

  isMoving(now: number): boolean {
    return (
      this.trail.listActive(now).length > 0 || Math.abs(this.pointerTarget - this.pointer.force) > SETTLED_DISTANCE
    );
  }
}
