import type { BufferGeometry } from 'three'

export interface Waterline {
  readonly x: number
  readonly z: number
  readonly halfX: number
  readonly halfZ: number
  readonly boxy: boolean
}

const BOXY = 0.86
const STRAY = 0.03

type Cut = readonly [x: number, z: number, weight: number]

function reach(cut: readonly Cut[], axis: 0 | 1, total: number): [middle: number, half: number] {
  const sorted = [...cut].sort((a, b) => a[axis] - b[axis])
  const edge = (from: number, step: number): number => {
    let sum = 0
    for (let i = from; i >= 0 && i < sorted.length; i += step) {
      sum += sorted[i]![2]
      if (sum >= total * STRAY) return sorted[i]![axis]
    }
    return 0
  }
  const lo = edge(0, 1)
  const hi = edge(sorted.length - 1, -1)
  return [(lo + hi) / 2, Math.max(0.01, (hi - lo) / 2)]
}

export function waterline(geo: BufferGeometry, level = 0): Waterline {
  const pos = geo.attributes.position!
  const index = geo.index
  const count = index ? index.count : pos.count
  const vertex = (i: number): number => (index ? index.getX(i) : i)

  const cut: Cut[] = []
  let total = 0
  for (let i = 0; i < count; i += 3) {
    const ends: [number, number][] = []
    for (let e = 0; e < 3; e++) {
      const a = vertex(i + e)
      const b = vertex(i + ((e + 1) % 3))
      const ya = pos.getY(a) - level
      const yb = pos.getY(b) - level
      if (ya < 0 === yb < 0) continue
      const t = ya / (ya - yb)
      ends.push([pos.getX(a) + (pos.getX(b) - pos.getX(a)) * t, pos.getZ(a) + (pos.getZ(b) - pos.getZ(a)) * t])
    }
    if (ends.length !== 2) continue
    const [p, q] = ends as [[number, number], [number, number]]
    const half = Math.hypot(p[0] - q[0], p[1] - q[1]) / 2
    cut.push([p[0], p[1], half], [q[0], q[1], half])
    total += half * 2
  }
  if (total === 0) return { x: 0, z: 0, halfX: 0.01, halfZ: 0.01, boxy: false }

  const [x, halfX] = reach(cut, 0, total)
  const [z, halfZ] = reach(cut, 1, total)
  const corner = [0, 0, 0, 0]
  for (const [px, pz] of cut) {
    const u = (px - x) / halfX
    const v = (pz - z) / halfZ
    const full = Math.min(Math.abs(u), Math.abs(v))
    const at = (u > 0 ? 1 : 0) + (v > 0 ? 2 : 0)
    if (Math.max(Math.abs(u), Math.abs(v)) < 1.01) corner[at] = Math.max(corner[at]!, full)
  }
  return { x, z, halfX, halfZ, boxy: Math.min(...corner) > BOXY }
}
