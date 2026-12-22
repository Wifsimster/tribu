export const FULLSCREEN_VERT = `
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`

const LINEAR_DEPTH = `
uniform sampler2D tDepth;
uniform vec2 uPlanes;
float linearDepth(vec2 uv) {
  float d = texture2D(tDepth, uv).r;
  return uPlanes.x * uPlanes.y / (uPlanes.y - d * (uPlanes.y - uPlanes.x));
}`

export const AO_FRAG = `
varying vec2 vUv;
uniform vec4 uLens;
uniform vec2 uSize;
uniform vec2 uPlanes;
uniform float uRadius;
uniform float uPixels;
uniform sampler2D tDepth;
const float PI_ = 3.14159265;
const float HALF_PI_ = 1.57079633;

vec3 viewAt(ivec2 at) {
  ivec2 c = clamp(at, ivec2(0), ivec2(uSize) - 1);
  float d = texelFetch(tDepth, c, 0).r;
  float z = uPlanes.x * uPlanes.y / (uPlanes.y - d * (uPlanes.y - uPlanes.x));
  return vec3(((vec2(c) + 0.5) / uSize * uLens.xy + uLens.zw) * z, z);
}

vec3 normalAt(vec3 p, ivec2 at) {
  vec3 l = p - viewAt(at - ivec2(1, 0));
  vec3 r = viewAt(at + ivec2(1, 0)) - p;
  vec3 b = p - viewAt(at - ivec2(0, 1));
  vec3 t = viewAt(at + ivec2(0, 1)) - p;
  ivec2 last = ivec2(uSize) - 1;
  vec3 dx = at.x > 0 && (at.x >= last.x || abs(l.z) < abs(r.z)) ? l : r;
  vec3 dy = at.y > 0 && (at.y >= last.y || abs(b.z) < abs(t.z)) ? b : t;
  vec3 n = normalize(cross(dx, dy));
  return dot(n, p) > 0.0 ? -n : n;
}

void main() {
  ivec2 cell = ivec2(gl_FragCoord.xy);
  ivec2 here = min(cell * 2, ivec2(uSize) - 1);
  vec3 p = viewAt(here);
  if (p.z > uPlanes.y * 0.4) {
    gl_FragColor = vec4(1.0, p.z, 0.0, 1.0);
    return;
  }
  vec3 n = normalAt(p, here);
  vec3 v = normalize(-p);
  float turn = float((((cell.x + cell.y) & 3) << 2) + (cell.x & 3)) / 16.0;
  float slip = float((cell.y - cell.x) & 3) / 4.0;
  float reach = clamp(uRadius * uPixels / p.z, 3.0, 160.0);
  float open = 0.0;
  for (int s = 0; s < SLICES; s++) {
    float phi = PI_ * (float(s) + turn) / float(SLICES);
    vec2 dir = vec2(cos(phi), sin(phi));
    vec3 d = vec3(dir, 0.0);
    vec3 ortho = d - dot(d, v) * v;
    vec3 axis = normalize(cross(ortho, v));
    vec3 flatN = n - axis * dot(n, axis);
    float len = max(length(flatN), 1e-4);
    float cosN = clamp(dot(flatN, v) / len, 0.0, 1.0);
    float bend = sign(dot(ortho, flatN)) * acos(cosN);
    float lowA = cos(bend + HALF_PI_);
    float lowB = cos(bend - HALF_PI_);
    float hA = lowA;
    float hB = lowB;
    for (int k = 0; k < STEPS; k++) {
      float t = (float(k) + slip + 0.25) / float(STEPS);
      ivec2 o = ivec2(round(dir * (1.5 + t * t * reach)));
      vec3 a = viewAt(here + o) - p;
      vec3 b = viewAt(here - o) - p;
      float la = max(length(a), 1e-4);
      float lb = max(length(b), 1e-4);
      float fa = step(2e-4, la) * clamp(1.0 - la * la / (uRadius * uRadius), 0.0, 1.0);
      float fb = step(2e-4, lb) * clamp(1.0 - lb * lb / (uRadius * uRadius), 0.0, 1.0);
      hA = max(hA, mix(lowA, dot(a, v) / la, fa));
      hB = max(hB, mix(lowB, dot(b, v) / lb, fb));
    }
    float a0 = bend + clamp(acos(clamp(hA, -1.0, 1.0)) - bend, -HALF_PI_, HALF_PI_);
    float a1 = bend + clamp(-acos(clamp(hB, -1.0, 1.0)) - bend, -HALF_PI_, HALF_PI_);
    float arcA = (cosN + 2.0 * a0 * sin(bend) - cos(2.0 * a0 - bend)) * 0.25;
    float arcB = (cosN + 2.0 * a1 * sin(bend) - cos(2.0 * a1 - bend)) * 0.25;
    open += len * (arcA + arcB);
  }
  gl_FragColor = vec4(clamp(open / float(SLICES), 0.0, 1.0), p.z, 0.0, 1.0);
}`

export const AO_BLUR_FRAG = `
varying vec2 vUv;
uniform sampler2D tAo;
uniform vec2 uTexel;
void main() {
  vec2 mid = texture2D(tAo, vUv).rg;
  float slack = 0.02 * mid.g + 0.05;
  float sum = 0.0;
  float weight = 0.0;
  for (int y = -2; y < 2; y++) {
    for (int x = -2; x < 2; x++) {
      vec2 s = texture2D(tAo, vUv + (vec2(float(x), float(y)) + 0.5) * uTexel + uTexel * 0.01).rg;
      float w = max(0.0, 1.0 - abs(s.g - mid.g) / slack) + 1e-4;
      sum += s.r * w;
      weight += w;
    }
  }
  gl_FragColor = vec4(sum / weight, mid.g, 0.0, 1.0);
}`

export const ECHO_FRAG = `
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tDepth;
uniform vec2 uPlanes;
void main() {
  float d = texelFetch(tDepth, min(ivec2(gl_FragCoord.xy) * 2, textureSize(tDepth, 0) - 1), 0).r;
  float z = uPlanes.x * uPlanes.y / (uPlanes.y - d * (uPlanes.y - uPlanes.x));
  gl_FragColor = vec4(min(texture2D(tScene, vUv).rgb, vec3(8.0)), z);
}`

export const BLOOM_DOWN_FRAG = `
varying vec2 vUv;
uniform sampler2D tSource;
uniform vec2 uTexel;

vec3 tap(float x, float y) {
  vec3 c = texture2D(tSource, vUv + vec2(x, y) * uTexel).rgb;
  #ifdef FIRST
    c = min(c, vec3(24.0));
    float l = max(c.r, max(c.g, c.b));
    float soft = clamp(l - 0.85, 0.0, 0.5);
    c *= max(soft * soft, l - 1.1) / max(l, 1e-4);
  #endif
  return c;
}

vec3 calm(vec3 c) {
  #ifdef FIRST
    return c / (1.0 + max(c.r, max(c.g, c.b)));
  #else
    return c;
  #endif
}

void main() {
  vec3 a = tap(-2.0, 2.0), b = tap(0.0, 2.0), c = tap(2.0, 2.0);
  vec3 d = tap(-2.0, 0.0), e = tap(0.0, 0.0), f = tap(2.0, 0.0);
  vec3 g = tap(-2.0, -2.0), h = tap(0.0, -2.0), i = tap(2.0, -2.0);
  vec3 j = tap(-1.0, 1.0), k = tap(1.0, 1.0), l = tap(-1.0, -1.0), m = tap(1.0, -1.0);
  vec3 sum = calm((j + k + l + m) * 0.25) * 0.5;
  sum += calm((a + b + d + e) * 0.25) * 0.125;
  sum += calm((b + c + e + f) * 0.25) * 0.125;
  sum += calm((d + e + g + h) * 0.25) * 0.125;
  sum += calm((e + f + h + i) * 0.25) * 0.125;
  #ifdef FIRST
    sum /= max(1.0 - max(sum.r, max(sum.g, sum.b)), 0.04);
  #endif
  gl_FragColor = vec4(sum, 1.0);
}`

const TENT = `
vec3 tent(sampler2D map, vec2 uv, vec2 texel) {
  vec3 s = texture2D(map, uv).rgb * 4.0;
  s += (texture2D(map, uv + vec2(texel.x, 0.0)).rgb + texture2D(map, uv - vec2(texel.x, 0.0)).rgb) * 2.0;
  s += (texture2D(map, uv + vec2(0.0, texel.y)).rgb + texture2D(map, uv - vec2(0.0, texel.y)).rgb) * 2.0;
  s += texture2D(map, uv + texel).rgb + texture2D(map, uv - texel).rgb;
  s += texture2D(map, uv + vec2(texel.x, -texel.y)).rgb + texture2D(map, uv + vec2(-texel.x, texel.y)).rgb;
  return s / 16.0;
}`

export const BLOOM_UP_FRAG = `
varying vec2 vUv;
uniform sampler2D tSource;
uniform vec2 uTexel;
${TENT}
void main() {
  gl_FragColor = vec4(tent(tSource, vUv, uTexel), 1.0);
}`

const SCENE_COLOR = `
uniform sampler2D tScene;
#ifdef AO
  ${LINEAR_DEPTH}
  uniform sampler2D tAo;
  uniform vec2 uAoTexel;
  uniform float uAoStrength;
  uniform vec2 uFog;
  float openness(vec2 uv) {
    float z = linearDepth(uv);
    vec2 g = uv / uAoTexel - 0.5;
    vec2 f = fract(g);
    vec2 b = (floor(g) + 0.5) * uAoTexel;
    vec4 w = vec4((1.0 - f.x) * (1.0 - f.y), f.x * (1.0 - f.y), (1.0 - f.x) * f.y, f.x * f.y);
    vec2 s0 = texture2D(tAo, b).rg;
    vec2 s1 = texture2D(tAo, b + vec2(uAoTexel.x, 0.0)).rg;
    vec2 s2 = texture2D(tAo, b + vec2(0.0, uAoTexel.y)).rg;
    vec2 s3 = texture2D(tAo, b + uAoTexel).rg;
    vec4 near = abs(vec4(s0.g, s1.g, s2.g, s3.g) - z);
    w *= 1.0 / (0.02 + near);
    float open = dot(w, vec4(s0.r, s1.r, s2.r, s3.r)) / dot(w, vec4(1.0));
    float veil = smoothstep(uFog.x, mix(uFog.x, uFog.y, 0.6), z);
    return mix(1.0, open, uAoStrength * (1.0 - veil));
  }
#endif
vec3 sceneAt(vec2 uv) {
  vec3 c = texture2D(tScene, uv).rgb;
  #ifdef AO
    float open = openness(uv);
    float peak = max(c.r, max(c.g, c.b));
    vec3 tone = clamp(c / max(peak, 1e-4), 0.0, 1.0) * 0.72;
    vec3 a = 2.0404 * tone - 0.3324;
    vec3 b = -4.7951 * tone + 0.6417;
    vec3 k = 2.7552 * tone + 0.6903;
    vec3 bounce = max(vec3(open), ((open * a + b) * open + k) * open);
    c *= mix(bounce, vec3(1.0), smoothstep(0.9, 2.4, peak));
  #endif
  return c;
}`

export const TILT_FRAG = `
varying vec2 vUv;
uniform vec2 uDir;
uniform vec4 uFocus;
${SCENE_COLOR}
void main() {
  float k = smoothstep(uFocus.y, uFocus.y + uFocus.z, abs(vUv.y - uFocus.x));
  vec2 s = uDir * uFocus.w * k;
  vec3 sum = sceneAt(vUv) * 0.1633;
  sum += (sceneAt(vUv - s) + sceneAt(vUv + s)) * 0.1531;
  sum += (sceneAt(vUv - 2.0 * s) + sceneAt(vUv + 2.0 * s)) * 0.12245;
  sum += (sceneAt(vUv - 3.0 * s) + sceneAt(vUv + 3.0 * s)) * 0.0918;
  sum += (sceneAt(vUv - 4.0 * s) + sceneAt(vUv + 4.0 * s)) * 0.051;
  gl_FragColor = vec4(sum, 1.0);
}`

export const COMPOSITE_FRAG = `
varying vec2 vUv;
uniform float uVignette;
uniform float uPhoto;
uniform float uNight;
uniform float uWarmth;
${SCENE_COLOR}
#ifdef BLOOM
  uniform sampler2D tBloom;
  uniform vec2 uBloomTexel;
  uniform float uBloom;
  ${TENT}
#endif

float hash12(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

void main() {
  vec3 c = sceneAt(vUv);
  #ifdef BLOOM
    c += tent(tBloom, vUv, uBloomTexel) * uBloom;
  #endif
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>

  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  vec3 cool = mix(vec3(0.011, 0.0155, 0.027), vec3(0.003, 0.007, 0.02), uNight);
  gl_FragColor.rgb += cool * (1.0 - smoothstep(0.0, 0.16, l));
  gl_FragColor.rgb *= mix(vec3(1.0), vec3(1.03, 1.0, 0.95), uWarmth * smoothstep(0.1, 0.7, l));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, l * vec3(0.78, 1.0, 1.42), uNight * 0.34 * (1.0 - smoothstep(0.1, 0.42, l)));

  #include <colorspace_fragment>

  vec2 q = vUv - 0.5;
  float edge = smoothstep(0.42, 1.3, length(q) * 2.0) + (1.0 - smoothstep(0.0, 0.45, vUv.y)) * 0.35;
  gl_FragColor.rgb *= 1.0 - edge * vec3(0.095, 0.07, 0.056) * uVignette;
  gl_FragColor.rgb *= 1.0 - 0.32 * uPhoto * smoothstep(0.18, 0.62, dot(q, q) * 1.6);
  gl_FragColor.rgb += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
}`
