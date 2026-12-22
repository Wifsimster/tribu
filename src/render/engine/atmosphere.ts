import { BufferAttribute, BufferGeometry, Color, Mesh, ShaderMaterial, Vector2, Vector3, Vector4 } from 'three'
import type { IUniform } from 'three'
import { FULLSCREEN_VERT } from './shaders'

export const AIR = {
  uSkyTop: { value: new Color() },
  uSkyHaze: { value: new Color() },
  uSunTint: { value: new Color() },
  uSun: { value: new Vector4(0, 2, 0.08, 0) },
  uSunGlow: { value: 0 },
  uMoon: { value: new Vector4(0, 2, 0.062, 0) },
  uMoonGlow: { value: 0 },
  uStars: { value: 0 },
  uAurora: { value: 0 },
  uHorizon: { value: 0.8 },
  uLensHalf: { value: new Vector2(1, 1) },
  uTurn: { value: 0 },
  uAirTime: { value: 0 },
  uSunDir: { value: new Vector3(0, 1, 0) },
  uSunPower: { value: 1 },
} satisfies Record<string, IUniform>

export const SKY_GLSL = `
uniform vec3 uSkyTop;
uniform vec3 uSkyHaze;
uniform vec3 uSunTint;
uniform vec4 uSun;
uniform float uSunGlow;
uniform vec4 uMoon;
uniform float uMoonGlow;
uniform float uStars;
uniform float uAurora;
uniform float uHorizon;
uniform vec2 uLensHalf;
uniform float uTurn;
uniform float uAirTime;

float skyHash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float starField(vec2 dir) {
  vec2 g = dir * 34.0;
  vec2 cell = floor(g);
  float pick = skyHash(cell);
  if (pick > 0.42) return 0.0;
  vec2 at = 0.2 + 0.6 * vec2(skyHash(cell + 17.3), skyHash(cell + 71.9));
  float size = 0.034 + 0.034 * skyHash(cell + 5.1);
  float d = length(fract(g) - at);
  float blink = 0.72 + 0.28 * sin(uAirTime * (1.2 + pick * 7.0) + pick * 90.0);
  return (1.0 - smoothstep(0.0, size, d)) * blink * (0.4 + 2.2 * pick);
}

vec3 curtain(float turn, float v) {
  float sway = sin(turn * 7.0 + uAirTime * 0.11) * 0.55 + sin(turn * 17.0 - uAirTime * 0.17) * 0.25;
  float at = v - 0.16 - 0.12 * sway;
  float band = smoothstep(-0.02, 0.07, at) * exp(-max(at, 0.0) * 3.4);
  float rays = 0.45 + 0.55 * (0.5 + 0.5 * sin(turn * 120.0 + sway * 9.0 + uAirTime * 0.35) * sin(turn * 47.0 - uAirTime * 0.21));
  return mix(vec3(0.12, 0.95, 0.48), vec3(0.16, 0.42, 0.85), smoothstep(0.05, 0.6, at)) * band * rays;
}

vec3 skyAt(vec2 ndc) {
  float h = ndc.y - uHorizon;
  vec3 c = mix(uSkyHaze, uSkyTop, smoothstep(0.0, 0.85, h));
  float aspect = uLensHalf.x / uLensHalf.y;
  vec2 lens = vec2(aspect, 1.0);

  float ds = length((ndc - uSun.xy) * lens);
  float low = exp(-abs(h) * 5.0) * exp(-abs(ndc.x - uSun.x) * aspect * 0.9);
  vec3 ember = uSunTint * uSunTint;
  c += ember * uSunGlow * (exp(-ds * 3.0) * 0.55 + exp(-ds * 9.0) * 1.2 + low * 0.4);
  c = mix(c, (ember + vec3(0.12, 0.1, 0.06)) * 6.0, uSun.w * (1.0 - smoothstep(uSun.z * 0.94, uSun.z, ds)));

  float turn = uTurn - atan(ndc.x * uLensHalf.x);
  if (uAurora > 0.01) c += curtain(turn, h / max(0.3, 1.0 - uHorizon)) * uAurora;

  if (uStars > 0.01) {
    vec2 dir = vec2(turn, h * uLensHalf.y);
    c += vec3(0.75, 0.85, 1.0) * starField(dir) * uStars * smoothstep(0.02, 0.3, h);
  }

  vec2 m = (ndc - uMoon.xy) * lens / uMoon.z;
  float dm = length(m);
  if (uMoon.w > 0.01) {
    float disc = 1.0 - smoothstep(0.94, 1.0, dm);
    float seas = (1.0 - smoothstep(0.1, 0.62, length(m - vec2(-0.28, 0.22)))) * 0.2;
    seas += (1.0 - smoothstep(0.1, 0.42, length(m - vec2(0.34, -0.2)))) * 0.16;
    seas += (1.0 - smoothstep(0.05, 0.26, length(m - vec2(0.1, 0.52)))) * 0.12;
    float limb = 0.82 + 0.18 * sqrt(max(0.0, 1.0 - dm * dm));
    c = mix(c, vec3(0.93, 0.97, 1.08) * (1.0 - seas) * limb * 3.6, disc * uMoon.w);
    c += vec3(0.30, 0.45, 0.72) * uMoonGlow * (exp(-max(0.0, dm - 1.0) * 0.55) * 0.5 + exp(-max(0.0, dm - 1.0) * 0.14) * 0.16);
  }
  return c;
}`

export function skyMesh(): Mesh {
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))
  const mat = new ShaderMaterial({
    vertexShader: FULLSCREEN_VERT.replace('0.0, 1.0)', '1.0, 1.0)'),
    fragmentShader: `
varying vec2 vUv;
${SKY_GLSL}
void main() {
  gl_FragColor = vec4(skyAt(vUv * 2.0 - 1.0), 1.0);
}`,
    uniforms: AIR,
    depthWrite: false,
  })
  const mesh = new Mesh(geo, mat)
  mesh.frustumCulled = false
  mesh.renderOrder = 1000
  return mesh
}
