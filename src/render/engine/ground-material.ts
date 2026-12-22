import { MeshLambertMaterial } from 'three'
import { PALETTE } from '../palette'
import { SEA } from './water'

const BEVEL = 0.055
const TILT = 0.5

function chisel(radius: number, top: number): string {
  const r = radius.toFixed(5)
  return [
    '#include <normal_fragment_maps>',
    `if (abs(vGround.y - ${top.toFixed(4)}) < 0.01) {`,
    `  vec2 cell = vec2(3.0, 1.7320508) * ${r};`,
    '  vec2 near = mod(vGround.xz + 0.5 * cell, cell) - 0.5 * cell;',
    '  vec2 other = mod(vGround.xz, cell) - 0.5 * cell;',
    '  if (dot(other, other) < dot(near, near)) near = other;',
    '  vec2 q = abs(near);',
    '  float slant = q.x * 0.8660254 + q.y * 0.5;',
    '  vec2 out_ = q.y > slant ? vec2(0.0, sign(near.y)) : sign(near) * vec2(0.8660254, 0.5);',
    `  float inset = 0.8660254 * ${r} - max(q.y, slant);`,
    '  float px = max(fwidth(vGround.x), fwidth(vGround.z));',
    `  float cut = (1.0 - smoothstep(0.0, ${BEVEL} + px * 0.5, inset)) * clamp(${(BEVEL * 2).toFixed(3)} / max(px, 1e-4) - 0.35, 0.0, 1.0);`,
    `  normal = normalize(normal + (viewMatrix * vec4(out_.x, 0.0, out_.y, 0.0)).xyz * cut * ${TILT});`,
    '}',
  ].join('\n')
}

export function groundMaterial(radius: number, top: number): MeshLambertMaterial {
  const mat = new MeshLambertMaterial({ vertexColors: true })
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = SEA.uTime
    shader.uniforms.uWet = { value: PALETTE.waterDeep }
    shader.uniforms.uSeaLight = SEA.uSeaLight
    shader.uniforms.uLagoon = { value: PALETTE.waterShallow }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vGround;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGround = position;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vGround;\nuniform float uTime;\nuniform vec3 uWet;\nuniform vec3 uSeaLight;\nuniform vec3 uLagoon;')
      .replace(
        '#include <color_fragment>',
        [
          '#include <color_fragment>',
          'float lap = 0.2 + 0.05 * sin(uTime * 0.9 + vGround.x * 1.3 + vGround.z * 0.8);',
          'float wet = 1.0 - smoothstep(lap, lap + 0.06, vGround.y);',
          'diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 0.8, uWet, 0.18), wet);',
        ].join('\n'),
      )
      .replace('#include <normal_fragment_maps>', chisel(radius, top))
      .replace(
        '#include <opaque_fragment>',
        [
          'float shimmer = abs(sin(vGround.x * 2.3 + uTime * 0.7) + sin(vGround.z * 2.6 - uTime * 0.6) + sin((vGround.x - vGround.z) * 1.7 + vGround.y * 4.0 + uTime * 0.9));',
          'float bounce = 0.24 * (1.0 - smoothstep(0.0, 0.86, vGround.y)) + 0.4 * (1.0 - smoothstep(0.14, 0.46, vGround.y)) * pow(max(0.0, 1.0 - shimmer), 3.0);',
          'outgoingLight += (diffuseColor.rgb * 0.8 + 0.1) * uLagoon * uSeaLight * bounce;',
          '#include <opaque_fragment>',
        ].join('\n'),
      )
  }
  return mat
}
