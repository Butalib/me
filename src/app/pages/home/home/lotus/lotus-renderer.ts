import type { LotusGeometry, PointerPosition } from '../../../../core/models/home/lotus';
import type { Theme } from '../../../../core/models/layout/theme';
import { bindWebglAttribute, createWebglProgram } from '../../../../core/service/webgl-program';
import { LOTUS_FRAGMENT_SHADER, LOTUS_VERTEX_SHADER } from './lotus-shaders';

const VALUES_PER_POINT = 4;
/** Past this width the points grow with the flower, or it would look thin. */
const FULL_INK_WIDTH = 1440;

/** Below this the hero centers its text, so the flower stands beside it. Matches the aspect ratio in hero.scss. */
const WIDE_ASPECT = 1.5;

/** From here the window is wider than it is tall, as `orientation: landscape` in hero.scss. */
const LANDSCAPE_ASPECT = 1.0001;

/** Measured from the drawing: how much of half a canvas the open flower takes at scale 1. */
const FLOWER = { halfWidth: 1.34, drop: 0.12 };

export interface LotusCanvas {
  width: number;
  height: number;
  /** The whole window with its scroll bar, as the media queries of hero.scss measure it. */
  window: { width: number; height: number };
  pixelRatio: number;
  /** Puts the flower on the left, for text that starts from the right. */
  isMirrored: boolean;
}

/** Room is the share of the width the flower may take, and the center runs from -1 to 1 across the canvas. */
interface LotusPlacement {
  fromWidth: number;
  /** A window narrower than this for its height skips the placement. */
  fromAspect: number;
  room: number;
  center: number;
  /** Null puts the flower in the middle of the height. */
  height: number | null;
  largestScale: number;
}

const PLACEMENTS: readonly LotusPlacement[] = [
  { fromWidth: 1600, fromAspect: WIDE_ASPECT, room: 0.52, center: 0.47, height: 0.04, largestScale: 0.72 },
  { fromWidth: 1200, fromAspect: WIDE_ASPECT, room: 0.59, center: 0.44, height: 0.08, largestScale: 0.7 },
  { fromWidth: 1024, fromAspect: WIDE_ASPECT, room: 0.49, center: 0.52, height: 0.08, largestScale: 0.7 },
  { fromWidth: 768, fromAspect: 0, room: 0.5, center: 0.5, height: null, largestScale: 1.2 },
  { fromWidth: 576, fromAspect: LANDSCAPE_ASPECT, room: 0.5, center: 0.5, height: null, largestScale: 1.2 },
  { fromWidth: 0, fromAspect: 0, room: 1, center: 0, height: null, largestScale: 1.2 },
];

function choosePlacement({ width, height }: LotusCanvas['window']): LotusPlacement {
  const aspect = width / height;
  return PLACEMENTS.find(({ fromWidth, fromAspect }) => width >= fromWidth && aspect >= fromAspect)!;
}

export interface LotusFrame {
  time: number;
  bloom: number;
  pointer: PointerPosition;
  pointerForce: number;
}

export class LotusRenderer {
  private readonly program: WebGLProgram;

  constructor(
    private readonly gl: WebGLRenderingContext,
    private readonly geometry: LotusGeometry,
  ) {
    this.program = createWebglProgram(gl, LOTUS_VERTEX_SHADER, LOTUS_FRAGMENT_SHADER);
    gl.useProgram(this.program);
    bindWebglAttribute(gl, this.program, { name: 'aPosition', values: geometry.positions, valuesPerPoint: VALUES_PER_POINT });
    bindWebglAttribute(gl, this.program, { name: 'aShape', values: geometry.shapes, valuesPerPoint: VALUES_PER_POINT });
    gl.enable(gl.BLEND);
  }

  /** Points add up to light on a dark page, and cover it like ink on a light one. */
  setTheme(theme: Theme): void {
    const { gl } = this;
    const isLight = theme === 'light';
    gl.blendFunc(gl.ONE, isLight ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
    this.setNumber('uOnLight', isLight ? 1 : 0);
  }

  resize({ width, height, window, pixelRatio, isMirrored }: LotusCanvas): void {
    const { gl } = this;
    const aspect = width / height;
    const { room, center, height: middle, largestScale } = choosePlacement(window);
    const scale = Math.min(largestScale, (room * aspect) / FLOWER.halfWidth);
    gl.canvas.width = width * pixelRatio;
    gl.canvas.height = height * pixelRatio;
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    this.setPair('uAspect', [1 / aspect, 1]);
    this.setPair('uCenter', [isMirrored ? -center : center, middle ?? FLOWER.drop * scale]);
    this.setNumber('uScale', scale);
    this.setNumber('uPixelRatio', pixelRatio * Math.max(1, width / FULL_INK_WIDTH));
  }

  draw({ time, bloom, pointer, pointerForce }: LotusFrame): void {
    this.setNumber('uTime', time);
    this.setNumber('uBloom', bloom);
    this.setPair('uPointer', [pointer.x, pointer.y]);
    this.setNumber('uPointerForce', pointerForce);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT);
    this.gl.drawArrays(this.gl.POINTS, 0, this.geometry.pointCount);
  }

  private setNumber(name: string, value: number): void {
    this.gl.uniform1f(this.gl.getUniformLocation(this.program, name), value);
  }

  private setPair(name: string, value: [number, number]): void {
    this.gl.uniform2f(this.gl.getUniformLocation(this.program, name), ...value);
  }
}
