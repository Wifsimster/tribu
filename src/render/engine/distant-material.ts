import { MeshBasicMaterial } from 'three'
import { AIR } from './atmosphere'
import { SEA } from './water'

export function distantMaterial(): MeshBasicMaterial {
  const mat = new MeshBasicMaterial({ vertexColors: true, fog: false })
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSunDir = AIR.uSunDir
    shader.uniforms.uSkyHaze = AIR.uSkyHaze
    shader.uniforms.uSunPower = AIR.uSunPower
    shader.uniforms.uFogSpan = SEA.uFogSpan
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vFar;\nvarying float vAway;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFar = (modelMatrix * vec4(position, 1.0)).xyz;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvAway = gl_Position.w;')
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vFar;\nvarying float vAway;\nuniform vec2 uFogSpan;\nuniform vec3 uSunDir;\nuniform vec3 uSkyHaze;\nuniform float uSunPower;',
      )
      .replace(
        '#include <opaque_fragment>',
        [
          'vec3 facet = normalize(cross(dFdx(vFar), dFdy(vFar)));',
          'outgoingLight *= 0.72 + 0.56 * uSunPower * max(0.0, dot(facet, uSunDir));',
          'float low = exp(-max(vFar.y, 0.0) * 0.55);',
          'float thick = smoothstep(uFogSpan.x, mix(uFogSpan.x, uFogSpan.y, 0.7), vAway);',
          'outgoingLight = mix(outgoingLight, uSkyHaze, mix(0.4, 0.86, low) * mix(0.35, 1.0, thick));',
          '#include <opaque_fragment>',
        ].join('\n'),
      )
  }
  return mat
}
