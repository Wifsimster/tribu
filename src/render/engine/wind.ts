import { MeshDepthMaterial } from 'three'
import type { InstancedMesh, WebGLProgramParametersWithUniforms } from 'three'
import { SEA } from './water'

export interface Stem {
  readonly foot: number
  readonly height: number
  readonly give: number
}

function bend(shader: WebGLProgramParametersWithUniforms, stem: Stem): void {
  shader.uniforms.uTime = SEA.uTime
  shader.uniforms.uStorm = SEA.uStorm
  const n = (v: number): string => v.toFixed(4)
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uStorm;')
    .replace(
      '#include <begin_vertex>',
      [
        '#include <begin_vertex>',
        '#ifdef USE_INSTANCING',
        'vec2 root = instanceMatrix[3].xz;',
        `float climb = max(0.0, (position.y - ${n(stem.foot)}) / ${n(stem.height)});`,
        'float front = dot(root, vec2(0.88, 0.47));',
        'float gust = 0.5 + 0.5 * sin(front * 0.23 - uTime * 0.7) * sin(front * 0.09 - uTime * 0.31 + 1.7);',
        'float own = fract(sin(dot(root, vec2(12.9898, 78.233))) * 43758.5453) * 6.2832;',
        'float quiver = sin(uTime * 1.9 + own) * 0.3 + sin(uTime * 3.7 + own * 2.3 + climb * 2.6) * 0.12;',
        `float lean = climb * climb * ${n(stem.give)} * (0.55 + 1.5 * uStorm) * (gust + quiver);`,
        'vec3 push = vec3(0.88, 0.0, 0.47) * lean + vec3(-0.47, 0.0, 0.88) * lean * 0.35 * sin(uTime * 1.3 + own);',
        'mat3 basis = mat3(instanceMatrix);',
        'transformed += push * basis / vec3(dot(basis[0], basis[0]), dot(basis[1], basis[1]), dot(basis[2], basis[2]));',
        '#endif',
      ].join('\n'),
    )
}

export function plantInWind(mesh: InstancedMesh, stem: Stem): void {
  const mat = mesh.material
  if (Array.isArray(mat)) return
  const before = mat.onBeforeCompile
  mat.onBeforeCompile = (shader, renderer) => {
    before.call(mat, shader, renderer)
    bend(shader, stem)
  }
  const depth = new MeshDepthMaterial()
  depth.onBeforeCompile = (shader) => bend(shader, stem)
  mat.addEventListener('dispose', () => depth.dispose())
  mesh.customDepthMaterial = depth
}
