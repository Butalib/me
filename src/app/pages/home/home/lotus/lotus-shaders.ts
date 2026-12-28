export const LOTUS_VERTEX_SHADER = `
attribute vec4 aPosition;
attribute vec4 aShape;
uniform float uTime;
uniform float uBloom;
uniform float uPixelRatio;
uniform float uScale;
uniform vec2 uAspect;
uniform vec2 uCenter;
uniform vec2 uPointer;
uniform float uPointerForce;
uniform float uOnLight;
varying vec3 vColor;
varying float vAlpha;

const float TILT = 0.50;
const vec3 RED = vec3(1.0, 0.10, 0.13);
const vec3 BLUE = vec3(0.10, 0.36, 1.0);
const vec3 PALE = vec3(0.86, 0.91, 1.0);
const vec3 NAVY = vec3(0.04, 0.10, 0.42);

void main() {
  float angle = aPosition.x;
  float along = aPosition.y;
  float across = aPosition.z;
  float seed = aPosition.w;

  float breath = sin(uTime * 0.55 + angle * 2.0) * 0.035;
  float baseLean = mix(0.10, aShape.z, uBloom);
  float curve = mix(-0.22, aShape.w, uBloom) - baseLean + breath;
  curve = abs(curve) < 0.01 ? 0.01 : curve;
  float lean = baseLean + curve * along;
  float radius = 0.05 + aShape.x * (cos(baseLean) - cos(lean)) / curve;
  float height = aShape.x * (sin(lean) - sin(baseLean)) / curve;

  float halfWidth = aShape.y * pow(sin(3.14159 * pow(along, 0.82)), 0.9) * (1.05 - 0.25 * along);
  float side = across * halfWidth;
  float cup = across * across * halfWidth * 0.55;
  radius -= cup * cos(lean);
  height += cup * sin(lean);

  float wander = step(0.93, seed);
  float life = fract(uTime * 0.05 + seed * 37.0);
  radius += wander * life * 0.5;
  height += wander * life * (0.15 + 0.5 * fract(seed * 91.0));

  float turn = angle + uTime * 0.05;
  vec3 point = vec3(
    cos(turn) * radius - sin(turn) * side,
    height - 0.42,
    sin(turn) * radius + cos(turn) * side
  );
  float tiltedY = point.y * cos(TILT) - point.z * sin(TILT);
  float depth = point.y * sin(TILT) + point.z * cos(TILT);
  float perspective = 2.9 / (2.9 - depth);
  vec2 screen = vec2(point.x, tiltedY) * perspective * uScale * uAspect + uCenter;

  vec2 away = (screen - uPointer) / uAspect;
  float reach = exp(-dot(away, away) * 14.0) * uPointerForce;
  float scatter = 0.35 + seed * 1.3;
  screen += normalize(away + 0.0001) * uAspect * reach * 0.17 * scatter;

  float edge = smoothstep(0.96, 1.0, abs(across));
  float petalTint = 0.5 + 0.5 * sin(angle * 3.0 + aShape.x * 9.0);
  float blueness = smoothstep(0.22, 0.78, along + (petalTint - 0.5) * 0.55);
  vColor = mix(RED, BLUE, blueness);
  vColor = mix(vColor, mix(PALE, NAVY, uOnLight), edge * 0.45 + smoothstep(0.82, 1.0, along) * 0.45);
  vColor = mix(vColor, RED, reach * 0.8);

  float front = smoothstep(-1.1, 1.0, depth);
  float fold = 0.45 + 0.55 * abs(across);
  vAlpha = (0.12 + 0.50 * front) * fold + edge * 0.28 * front;
  vAlpha *= mix(1.0, (1.0 - life) * 0.9, wander);
  vAlpha *= smoothstep(0.0, 0.12, along);

  gl_Position = vec4(screen, 0.0, 1.0);
  gl_PointSize = (1.15 + 0.9 * front + wander * 0.9) * uPixelRatio * perspective;
}
`;

export const LOTUS_FRAGMENT_SHADER = `
precision mediump float;
varying vec3 vColor;
varying float vAlpha;

void main() {
  float distanceToCenter = length(gl_PointCoord - 0.5);
  float alpha = vAlpha * smoothstep(0.5, 0.15, distanceToCenter);
  gl_FragColor = vec4(vColor * alpha, alpha);
}
`;
