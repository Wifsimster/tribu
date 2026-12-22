import { CircleGeometry, Color, Matrix4, Mesh, ShaderMaterial, UniformsLib, UniformsUtils, Vector2, Vector3, Vector4 } from 'three'
import type { BufferGeometry, DataTexture, IUniform, Object3D, Texture } from 'three'
import { PALETTE } from '../palette'
import { AIR, SKY_GLSL } from './atmosphere'
import { SHORE_REACH } from './shore'
import { waterline, type Waterline } from './waterline'

const AWAY = 1e4
const POSTS = 4
const lines = new WeakMap<BufferGeometry, Waterline>()

export const SEA = {
  uTime: { value: 0 },
  uSeaLight: { value: new Color(1, 1, 1) },
  uGlint: { value: new Color(0, 0, 0) },
  uStorm: { value: 0 },
  uFogSpan: { value: new Vector2(1e4, 2e4) },
  tEcho: { value: null as Texture | null },
  uEchoView: { value: new Matrix4() },
  uEchoProj: { value: new Matrix4() },
  uEcho: { value: 0 },
  uPosts: { value: Array.from({ length: POSTS }, () => new Vector2(AWAY, AWAY)) },
  uHull: { value: [new Vector4(AWAY, AWAY, 1, 0), new Vector4(AWAY, AWAY, 1, 0)] },
  uHullHalf: { value: [new Vector3(1, 1, 0), new Vector3(1, 1, 0)] },
} satisfies Record<string, IUniform>

const SPAN = 1600

export function plantPosts(at: readonly { x: number; z: number }[]): void {
  SEA.uPosts.value.forEach((p, i) => p.set(at[i]?.x ?? AWAY, at[i]?.z ?? AWAY))
}

export function floatHull(slot: 0 | 1, boat: Object3D, hull: Mesh, draft: number): void {
  const at = SEA.uHull.value[slot]!
  if (!boat.visible) {
    at.set(AWAY, AWAY, 1, 0)
    return
  }
  const k = hull.scale.x * boat.scale.x
  let line = lines.get(hull.geometry)
  if (!line) lines.set(hull.geometry, (line = waterline(hull.geometry, draft / k)))
  const c = Math.cos(boat.rotation.y)
  const s = -Math.sin(boat.rotation.y)
  const u = line.x * k
  const v = line.z * k
  at.set(boat.position.x + c * u - s * v, boat.position.z + s * u + c * v, c, s)
  SEA.uHullHalf.value[slot]!.set(line.halfX * k, line.halfZ * k, line.boxy ? 1 : 0)
}

const VERT = `
varying vec3 vWorld;
varying vec3 vClip;
#include <common>
#include <shadowmap_pars_vertex>
void main() {
  vec3 objectNormal = vec3(0.0, 0.0, 1.0);
  vec3 transformedNormal = normalMatrix * objectNormal;
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorld = worldPosition.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
  vClip = gl_Position.xyw;
  #include <shadowmap_vertex>
}`

const FRAG = `
varying vec3 vWorld;
varying vec3 vClip;
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${SKY_GLSL}
uniform vec3 uSunDir;
uniform float uSunPower;
uniform float uTime;
uniform vec3 uSeaLight;
uniform vec3 uGlint;
uniform float uStorm;
uniform vec2 uFogSpan;
uniform sampler2D tShore;
uniform float uSpan;
uniform vec3 uShallow;
uniform vec3 uWater;
uniform vec3 uDeep;
uniform vec3 uSand;
uniform vec3 uEarth;
uniform vec3 uFoam;
uniform vec3 uFoamLine;
uniform sampler2D tEcho;
uniform mat4 uEchoView;
uniform mat4 uEchoProj;
uniform float uEcho;
uniform vec2 uPosts[4];
uniform vec4 uHull[2];
uniform vec3 uHullHalf[2];

vec2 shoreAt(vec2 p) {
  vec2 uv = p / (2.0 * uSpan) + 0.5;
  vec2 s = textureLod(tShore, uv, 0.0).rg;
  vec2 away = max(abs(uv - 0.5) - 0.5, 0.0);
  return vec2(s.r + length(away) * 2.0 * uSpan, s.g);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = skyHash(i);
  float b = skyHash(i + vec2(1.0, 0.0));
  float c = skyHash(i + vec2(0.0, 1.0));
  float d = skyHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float castShadow() {
  float shade = getShadowMask();
  #if NUM_DIR_LIGHT_SHADOWS > 0
    vec3 at = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w;
    vec3 rim = min(at, 1.0 - at);
    shade = mix(1.0, shade, smoothstep(0.0, 0.2, min(rim.x, rim.y)) * smoothstep(0.0, 0.16, 1.0 - at.z));
  #endif
  return mix(1.0, shade, uSunPower);
}

float floating(vec2 p) {
  float d = 1e3;
  for (int i = 0; i < 4; i++) d = min(d, length(p - uPosts[i]) - 0.08);
  for (int i = 0; i < 2; i++) {
    vec2 r = p - uHull[i].xy;
    vec2 b = uHullHalf[i].xy;
    r = abs(vec2(dot(r, uHull[i].zw), dot(r, vec2(-uHull[i].w, uHull[i].z))));
    float k = length(r / b);
    float oval = k * (k - 1.0) / max(length(r / (b * b)), 1e-3);
    vec2 q = r - b;
    float slab = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    d = min(d, mix(oval, slab, uHullHalf[i].z));
  }
  return d;
}

vec2 slope(vec2 p, vec2 dir, float k, float speed, float amp, float grain) {
  float keep = 1.0 - smoothstep(0.35, 1.3, grain * k);
  float w = dot(p, dir) * k + uTime * speed;
  return dir * cos(w + 0.9 * sin(dot(p, dir.yx * vec2(-1.0, 1.0)) * k * 0.55 + uTime * speed * 0.4)) * amp * keep;
}

vec2 waves(vec2 p, float grain) {
  vec2 s = slope(p, vec2(0.88, 0.47), 0.55, 0.85, 0.05, grain);
  s += slope(p, vec2(-0.32, 0.95), 1.1, 1.15, 0.05, grain);
  s += slope(p, vec2(0.71, -0.70), 1.9, 1.5, 0.045, grain);
  s += slope(p, vec2(-0.93, -0.36), 3.1, 1.95, 0.04, grain);
  s += slope(p, vec2(0.18, 0.98), 5.3, 2.6, 0.035, grain);
  return s * (0.8 + 0.9 * uStorm);
}

float bedDepth(vec2 s) {
  float beach = 0.16 + 0.17 * max(s.x, 0.0) + 0.035 * s.x * s.x;
  float cliff = 0.75 + 0.3 * max(s.x, 0.0) + 0.05 * s.x * s.x;
  return mix(cliff, beach, smoothstep(0.15, 0.75, s.y));
}

float caustic(vec2 p) {
  float t = uTime * 0.45;
  vec2 q = p * 2.1 + 0.55 * vec2(sin(p.y * 1.9 + t), cos(p.x * 1.7 - t * 1.1));
  float s = abs(sin(q.x * 1.6 + t) + sin(q.y * 1.8 - t * 0.8) + sin((q.x + q.y) * 1.2 + t * 0.6));
  return pow(1.0 - clamp(s * 0.9, 0.0, 1.0), 4.0);
}

float echoDepth(vec2 uv) {
  ivec2 size = textureSize(tEcho, 0);
  return texelFetch(tEcho, clamp(ivec2(uv * vec2(size)), ivec2(0), size - 1), 0).a;
}

vec4 echoAlong(vec3 from, vec3 dir, float bias) {
  float range = clamp(8.5 / max(dir.y, 0.08), 12.0, 46.0);
  float last = 0.0;
  for (int i = 0; i < 40; i++) {
    float t = 0.05 + range * pow(float(i) / 40.0, 1.6);
    vec4 v = uEchoView * vec4(from + dir * t, 1.0);
    vec4 c = uEchoProj * v;
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
    float z = -v.z;
    float seen = echoDepth(uv);
    if (z > seen + bias && z - seen < 0.7 + (t - last) * 1.8) {
      float lo = last;
      float hi = t;
      float gap = z - seen;
      vec2 at = uv;
      for (int j = 0; j < 5; j++) {
        float mid = 0.5 * (lo + hi);
        v = uEchoView * vec4(from + dir * mid, 1.0);
        c = uEchoProj * v;
        uv = c.xy / c.w * 0.5 + 0.5;
        float past = -v.z - echoDepth(uv);
        if (past > bias) {
          hi = mid;
          gap = past;
          at = uv;
        } else {
          lo = mid;
        }
      }
      if (gap < 1.0 + bias) {
        vec2 edge = smoothstep(vec2(0.0), vec2(0.06), at) * smoothstep(vec2(0.0), vec2(0.06), 1.0 - at);
        return vec4(textureLod(tEcho, at, 0.0).rgb, edge.x * edge.y * (1.0 - smoothstep(0.6, 1.0, t / range)) * (1.0 - smoothstep(0.5, 1.0, gap - bias)));
      }
    }
    last = t;
  }
  return vec4(0.0);
}

void main() {
  vec2 p = vWorld.xz;
  vec2 ndc = vClip.xy / vClip.z;
  float veil = smoothstep(uFogSpan.x, uFogSpan.y, vClip.z);
  if (veil > 0.996) {
    gl_FragColor = vec4(skyAt(ndc), 1.0);
    return;
  }
  vec3 view = normalize(vWorld - cameraPosition);
  float grain = max(length(dFdx(p)), length(dFdy(p)));
  vec2 s = waves(p, grain);
  vec3 n = normalize(vec3(-s.x, 1.0, -s.y));
  vec2 shore = shoreAt(p);
  float near = 1.0 - smoothstep(4.5, 7.5, shore.x);
  float shade = castShadow();

  float path = 9.0;
  vec3 bed = vec3(0.0);
  if (near > 0.0) {
    vec3 down = refract(view, normalize(vec3(-s.x * 0.8, 1.0, -s.y * 0.8)), 0.752);
    float t = 0.0;
    float wall = 0.0;
    float drop = bedDepth(shore);
    vec2 at = p;
    vec2 here = shore;
    for (int i = 0; i < 7; i++) {
      float want = drop / max(-down.y, 0.2);
      t = mix(t, want, 0.55);
      at = p + down.xz * t;
      here = shoreAt(at);
      if (here.x < 0.0) {
        wall = 1.0;
        break;
      }
      drop = bedDepth(here);
    }
    if (wall > 0.5) {
      float lo = 0.0;
      float hi = t;
      for (int i = 0; i < 5; i++) {
        float mid = 0.5 * (lo + hi);
        if (shoreAt(p + down.xz * mid).x < 0.0) hi = mid;
        else lo = mid;
      }
      t = hi;
      at = p + down.xz * t;
      here = shoreAt(at);
    }
    path = mix(t * (1.0 + 0.5 * -down.y), 9.0, smoothstep(3.6, 7.5, shore.x));
    float under = -down.y * t;
    vec3 ground = mix(uEarth * 0.7, mix(uSand, vec3(0.92, 0.95, 0.86), 0.35), smoothstep(0.15, 0.7, here.y));
    float speck = 0.9 + 0.2 * noise2(at * 2.3);
    ground *= mix(speck, 0.62 - 0.12 * step(0.5, fract(under * 1.6)), wall);
    float light = mix(0.62, 1.0, shade) * exp(-under * 0.22);
    float lace = caustic(at + down.xz * 0.2) * smoothstep(0.02, 0.4, under) * exp(-under * 0.55);
    bed = ground * light * (1.0 + lace * 0.75 * shade * (1.0 - uStorm));
  }

  float q = 1.0 - exp(-path * 0.42);
  vec3 body = mix(uShallow, uWater, smoothstep(0.3, 0.88, q));
  body = mix(body, uDeep, smoothstep(0.7, 1.0, q) * 0.7);
  body = mix(body, vec3(dot(body, vec3(0.2126, 0.7152, 0.0722))) * vec3(0.72, 1.02, 1.12), 0.42 * smoothstep(0.3, 0.9, uStorm));
  body *= mix(0.8, 1.0, shade);
  float swell = noise2(p * 0.07 + uTime * 0.03) - 0.5;
  body *= 1.0 + swell * 0.12;
  vec3 through = exp(-(path + 0.2) * vec3(2.3, 0.72, 0.8)) * near;
  vec3 c = mix(body, bed, through);
  c *= uSeaLight;

  float facing = clamp(dot(n, -view), 0.0, 1.0);
  float fresnel = 0.02 + 0.98 * pow(1.0 - facing, 5.0);
  vec3 bounce = reflect(view, n);
  vec3 air = mix(uSkyHaze, uSkyTop, smoothstep(0.05, 0.6, bounce.y)) + vec3(0.05, 0.5, 0.26) * uAurora;
  c = mix(c, air, fresnel * (0.55 + 0.25 * uStorm));

  float reach = 1.0 - smoothstep(uSpan, uSpan + 8.0, length(p));
  if (uEcho > 0.5 && reach > 0.0) {
    vec3 soft = normalize(vec3(-s.x * 0.45, 1.0, -s.y * 0.45));
    vec3 up = reflect(view, soft);
    vec4 echo = echoAlong(vWorld, up, 0.02 + grain * 2.0);
    c = mix(c, echo.rgb * 0.92, echo.a * reach * clamp(fresnel * 3.0 + 0.14, 0.0, 0.66));
  }

  vec3 half_ = normalize(uSunDir - view);
  float align = clamp(dot(n, half_), 0.0, 1.0);
  vec2 heading = normalize(uSunDir.xz + vec2(1e-5));
  float side = dot(view.xz, vec2(-heading.y, heading.x));
  float lane = exp(-side * side * 17.0 / (uLensHalf.x * uLensHalf.x));
  vec2 fine = p * 3.4;
  float spark = noise2(fine + uTime * vec2(0.9, 0.5)) * noise2(fine * 1.7 - uTime * vec2(0.6, 0.8));
  float cut = mix(0.9991, 0.9979, smoothstep(0.1, 0.5, spark));
  float glint = smoothstep(cut, cut + 0.0007, align) * smoothstep(0.1, 0.24, spark);
  float glitter = lane * (glint * 1.7 + pow(align, 160.0) * 0.1);
  c += uGlint * glitter * mix(0.25, 1.0, shade);

  float rag = noise2(p * 1.35 + 40.0);
  float aa = max(fwidth(shore.x), 0.015);
  float heave = sin(uTime * 0.9 + rag * 6.0);
  float girth = noise2(p * 0.62 - 11.0);
  float lap = 0.1 + 0.2 * girth * girth + 0.05 * heave;
  float line = (1.0 - smoothstep(lap - aa, lap + aa, shore.x)) * step(-0.6, shore.x);
  float trail = lap + 0.2 + 0.14 * rag + 0.05 * heave;
  float echoed = (1.0 - smoothstep(0.03, 0.03 + aa, abs(shore.x - trail))) * smoothstep(0.36, 0.6, noise2(p * 1.1 + vec2(3.0, uTime * 0.08)));
  float hug = floating(p);
  float collar = (1.0 - smoothstep(0.07 + 0.03 * heave - aa, 0.07 + 0.03 * heave + aa, hug)) * smoothstep(-0.16 - aa, -0.1, hug);
  float halo = (1.0 - smoothstep(0.02, 0.02 + aa, abs(hug - 0.26 - 0.05 * heave))) * smoothstep(0.35, 0.65, rag);
  line = max(line, collar);
  echoed = max(echoed, halo);
  float roll = fract(shore.x * 0.62 - uTime * 0.13 + rag * 0.35);
  float crest = smoothstep(0.86 - aa, 0.93, roll) * (1.0 - smoothstep(0.985 - aa, 1.0, roll));
  float torn = smoothstep(0.42, 0.62, noise2(p * 0.9 + vec2(uTime * 0.05, 7.0)));
  float ring = crest * torn * smoothstep(0.25, 0.6, shore.x) * (1.0 - smoothstep(1.6, 4.2, shore.x));
  vec2 wind = vec2(dot(p, vec2(0.88, 0.47)), dot(p, vec2(-0.47, 0.88)));
  float chop = noise2(vec2(wind.x * 1.5 - uTime * 0.55, wind.y * 0.42 + 3.0)) * (0.55 + 0.6 * noise2(wind * vec2(0.3, 0.11) + uTime * 0.04));
  float tear = noise2(p * 4.3 + uTime * 0.3) * 0.6 + noise2(p * 9.1 - uTime * 0.2) * 0.4;
  float edgeCap = mix(1.3, 0.7, smoothstep(0.25, 0.85, uStorm));
  float white = smoothstep(edgeCap, edgeCap + 0.2, chop - (1.0 - tear) * 0.34 + 0.12) * smoothstep(5.0, 9.0, shore.x) * (1.0 - smoothstep(0.15, 0.6, grain));
  vec3 foamLight = uSeaLight * mix(0.72, 1.0, shade);
  c = mix(c, uFoam * foamLight, clamp(ring * 0.62 + echoed * 0.55 + white * 0.38, 0.0, 1.0));
  c = mix(c, uFoamLine * 1.6 * foamLight, line * 0.94);

  gl_FragColor = vec4(mix(c, skyAt(ndc), veil), 1.0);
}`

export function seaMesh(shore: DataTexture, span: number): Mesh {
  const mat = new ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    lights: true,
    uniforms: {
      ...UniformsUtils.clone(UniformsLib.lights),
      ...AIR,
      ...SEA,
      tShore: { value: shore },
      uSpan: { value: span },
      uShallow: { value: PALETTE.waterShallow },
      uWater: { value: PALETTE.water },
      uDeep: { value: PALETTE.waterDeep },
      uSand: { value: PALETTE.sand },
      uEarth: { value: PALETTE.earth },
      uFoam: { value: PALETTE.foam },
      uFoamLine: { value: PALETTE.foamLine },
    },
  })
  mat.addEventListener('dispose', () => shore.dispose())
  const mesh = new Mesh(new CircleGeometry(SPAN, 64), mat)
  mesh.rotation.x = -Math.PI / 2
  mesh.receiveShadow = true
  mesh.renderOrder = 10
  return mesh
}

export const SEA_MARGIN = SHORE_REACH + 0.5
