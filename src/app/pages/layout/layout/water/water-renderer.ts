import { MAX_RIPPLES, type Ripple } from '../../../../core/models/layout/water';
import { createWebglProgram } from '../../../../core/service/webgl-program';
import { WATER_FRAGMENT_SHADER, WATER_VERTEX_SHADER } from './water-shaders';

const SPACING = 22;
const ROW_PAIR = SPACING * 2;
const DRIFT_SHARE = 0.3;
const VALUES_PER_RIPPLE = 4;

export interface WaterFrame {
  now: number;
  ripples: readonly Ripple[];
  pointer: { x: number; y: number; force: number };
  scrollOffset: number;
}

export class WaterRenderer {
  private readonly program: WebGLProgram;
  private readonly rippleValues = new Float32Array(MAX_RIPPLES * VALUES_PER_RIPPLE);
  private readonly locations = new Map<string, WebGLUniformLocation | null>();
  private pointCount = 0;

  constructor(private readonly gl: WebGLRenderingContext) {
    this.program = createWebglProgram(gl, WATER_VERTEX_SHADER, WATER_FRAGMENT_SHADER);
    gl.useProgram(this.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    const location = gl.getAttribLocation(this.program, 'aPosition');
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  resize(width: number, height: number, pixelRatio: number): void {
    const { gl } = this;
    gl.canvas.width = width * pixelRatio;
    gl.canvas.height = height * pixelRatio;
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    const positions = buildSurface(width, height);
    this.pointCount = positions.length / 2;
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
    gl.uniform2f(this.locate('uSize'), width, height);
    gl.uniform1f(this.locate('uPixelRatio'), pixelRatio);
  }

  draw({ now, ripples, pointer, scrollOffset }: WaterFrame): void {
    const { gl } = this;
    this.rippleValues.fill(0);
    ripples.forEach(({ x, y, startTime, strength }, index) =>
      this.rippleValues.set([x, y, (now - startTime) / 1000, strength], index * VALUES_PER_RIPPLE),
    );
    gl.uniform4fv(this.locate('uRipples'), this.rippleValues);
    gl.uniform3f(this.locate('uPointer'), pointer.x, pointer.y, pointer.force);
    gl.uniform1f(this.locate('uDrift'), (scrollOffset * DRIFT_SHARE) % ROW_PAIR);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, this.pointCount);
  }

  private locate(name: string): WebGLUniformLocation | null {
    if (!this.locations.has(name)) {
      this.locations.set(name, this.gl.getUniformLocation(this.program, name));
    }
    return this.locations.get(name) ?? null;
  }
}

/** Every second row is shifted by half a step; two spare rows cover the scroll drift. */
function buildSurface(width: number, height: number): Float32Array {
  const columns = Math.ceil(width / SPACING) + 1;
  const rows = Math.ceil((height + ROW_PAIR) / SPACING) + 1;
  const positions = new Float32Array(columns * rows * 2);
  for (let index = 0; index < columns * rows; index++) {
    const row = Math.floor(index / columns);
    const shift = (row % 2) * (SPACING / 2);
    positions.set([(index % columns) * SPACING + shift, row * SPACING], index * 2);
  }
  return positions;
}
