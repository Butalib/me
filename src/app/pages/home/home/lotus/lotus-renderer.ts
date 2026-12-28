import type { LotusGeometry, PointerPosition } from '../../../../core/models/home/lotus';
import type { Theme } from '../../../../core/models/layout/theme';
import { bindWebglAttribute, createWebglProgram } from '../../../../core/service/webgl-program';
import { LOTUS_FRAGMENT_SHADER, LOTUS_VERTEX_SHADER } from './lotus-shaders';

const VALUES_PER_POINT = 4;
const WIDE_ASPECT = 1.1;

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

  resize(width: number, height: number, pixelRatio: number): void {
    const { gl } = this;
    const aspect = width / height;
    const isWide = aspect > WIDE_ASPECT;
    gl.canvas.width = width * pixelRatio;
    gl.canvas.height = height * pixelRatio;
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    this.setPair('uAspect', isWide ? [1 / aspect, 1] : [1, aspect]);
    this.setPair('uCenter', isWide ? [0.44, 0.18] : [0, 0.34]);
    this.setNumber('uScale', isWide ? 0.7 : 0.72);
    this.setNumber('uPixelRatio', pixelRatio);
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
