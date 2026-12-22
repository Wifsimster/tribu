import { BufferAttribute, BufferGeometry, IcosahedronGeometry, InstancedBufferAttribute, InstancedMesh, MeshLambertMaterial, Vector3 } from 'three'

const PUFFS = [
  { r: 1.55, x: 0, y: 0.42, z: 0 },
  { r: 1.12, x: 1.75, y: 0.18, z: 0.35 },
  { r: 1.02, x: -1.7, y: 0.14, z: -0.2 },
  { r: 0.82, x: 0.55, y: 0.2, z: -1.2 },
  { r: 0.7, x: -0.75, y: 0.1, z: 1.15 },
] as const
const FLOOR = -0.18

export function cloudGeometry(): BufferGeometry {
  const kept: number[] = []
  const tri = [new Vector3(), new Vector3(), new Vector3()]
  const mid = new Vector3()
  for (const puff of PUFFS) {
    const ball = new IcosahedronGeometry(puff.r, 1)
    const src = ball.index ? ball.toNonIndexed() : ball
    const pos = src.attributes.position!
    for (let i = 0; i < pos.count; i += 3) {
      mid.set(0, 0, 0)
      for (let k = 0; k < 3; k++) {
        const v = tri[k]!.fromBufferAttribute(pos, i + k)
        v.set(v.x + puff.x, v.y + puff.y, v.z + puff.z)
        mid.addScaledVector(v, 1 / 3)
      }
      if (PUFFS.some((o) => o !== puff && Math.hypot(mid.x - o.x, mid.y - o.y, mid.z - o.z) < o.r * 0.9)) continue
      if (tri.every((v) => v.y < FLOOR - 0.35)) continue
      for (const v of tri) kept.push(v.x, Math.max(FLOOR, v.y), v.z)
    }
    ball.dispose()
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(new Float32Array(kept), 3))
  geo.computeVertexNormals()
  return geo
}

export class CloudDeck extends InstancedMesh<BufferGeometry, MeshLambertMaterial> {
  private readonly fade: InstancedBufferAttribute

  constructor(count: number) {
    const geo = cloudGeometry()
    const mat = new MeshLambertMaterial({ transparent: true })
    mat.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float aFade;\nvarying float vFade;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFade = aFade;')
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vFade;')
        .replace('#include <opaque_fragment>', 'diffuseColor.a *= vFade;\nif (diffuseColor.a < 0.02) discard;\n#include <opaque_fragment>')
    }
    super(geo, mat, count)
    this.fade = new InstancedBufferAttribute(new Float32Array(count), 1)
    geo.setAttribute('aFade', this.fade)
    this.frustumCulled = false
    this.renderOrder = 20
  }

  setFade(i: number, a: number): void {
    this.fade.setX(i, a)
    this.fade.needsUpdate = true
  }
}
