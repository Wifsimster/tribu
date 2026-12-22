import { MeshLambertMaterial } from 'three'
import { PALETTE } from '../palette'
import { SEA } from './water'

export function groundMaterial(): MeshLambertMaterial {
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
