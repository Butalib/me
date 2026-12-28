import { MAX_RIPPLES } from '../../../core/models/shared/background';

export const BACKGROUND_VERTEX_SHADER = `
attribute vec2 aPosition;
uniform vec2 uSize;
uniform float uPixelRatio;
uniform float uDrift;
uniform vec4 uRipples[${MAX_RIPPLES}];
uniform vec3 uPointer;
uniform vec3 uCrestColor;
varying vec3 vColor;
varying float vAlpha;

const vec3 BLUE = vec3(0.17, 0.40, 1.0);
const float SPEED = 210.0;
const float CREST_WIDTH = 24.0;
const float FADE = 2.1;

void main() {
  vec2 point = vec2(aPosition.x, aPosition.y - uDrift);
  vec2 shift = vec2(0.0);
  float crest = 0.0;

  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec4 ripple = uRipples[i];
    vec2 away = point - ripple.xy;
    float reach = length(away);
    float offset = (reach - ripple.z * SPEED) / CREST_WIDTH;
    float wave = exp(-offset * offset) * exp(-ripple.z * FADE) * ripple.w;
    shift += away / max(reach, 1.0) * wave * 14.0;
    crest += wave;
  }

  vec2 toPointer = point - uPointer.xy;
  float glow = exp(-dot(toPointer, toPointer) / 24000.0) * uPointer.z;
  float energy = clamp(crest + glow * 0.6, 0.0, 1.0);

  vec2 screen = (point + shift) / uSize * 2.0 - 1.0;
  gl_Position = vec4(screen.x, -screen.y, 0.0, 1.0);
  gl_PointSize = (1.5 + min(crest * 1.35 + glow, 1.7)) * uPixelRatio;
  vColor = mix(BLUE, uCrestColor, smoothstep(0.12, 0.7, crest));
  vAlpha = 0.42 + energy * 0.58;
}
`;

export const BACKGROUND_FRAGMENT_SHADER = `
precision mediump float;
varying vec3 vColor;
varying float vAlpha;

void main() {
  float alpha = vAlpha * smoothstep(0.5, 0.32, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(vColor * alpha, alpha);
}
`;
