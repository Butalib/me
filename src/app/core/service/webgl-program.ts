export function createWebglProgram(
  gl: WebGLRenderingContext,
  vertexSource: string,
  fragmentSource: string,
): WebGLProgram {
  const program = gl.createProgram();
  gl.attachShader(program, compileShader(gl, gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`WebGL program did not link: ${gl.getProgramInfoLog(program)}`);
  }
  return program;
}

export function bindWebglAttribute(
  gl: WebGLRenderingContext,
  program: WebGLProgram,
  attribute: { name: string; values: Float32Array; valuesPerPoint: number },
): void {
  const location = gl.getAttribLocation(program, attribute.name);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, attribute.values, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, attribute.valuesPerPoint, gl.FLOAT, false, 0, 0);
}

function compileShader(gl: WebGLRenderingContext, type: GLenum, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) {
    throw new Error('WebGL shader could not be created: the context is lost');
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(`WebGL shader did not compile: ${gl.getShaderInfoLog(shader)}`);
  }
  return shader;
}
