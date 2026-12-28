export interface PetalLayer {
  petalCount: number;
  length: number;
  width: number;
  /** Lean from the vertical axis at the petal's base and tip, in radians. */
  baseLean: number;
  tipLean: number;
  turnOffset: number;
}

export interface LotusGeometry {
  /** angle, along, across, seed */
  positions: Float32Array;
  /** length, width, baseLean, tipLean */
  shapes: Float32Array;
  pointCount: number;
}

export interface PointerPosition {
  /** Both axes run from -1 to 1, with up as positive. */
  x: number;
  y: number;
}

export const LOTUS_LAYERS: readonly PetalLayer[] = [
  { petalCount: 9, length: 1.24, width: 0.3, baseLean: 1.05, tipLean: 1.42, turnOffset: 0 },
  { petalCount: 9, length: 1.2, width: 0.29, baseLean: 0.78, tipLean: 0.98, turnOffset: 0.5 },
  { petalCount: 8, length: 1.08, width: 0.27, baseLean: 0.55, tipLean: 0.5, turnOffset: 0.2 },
  { petalCount: 6, length: 0.92, width: 0.23, baseLean: 0.34, tipLean: 0.06, turnOffset: 0.6 },
];
