import { DataTexture, DataUtils, HalfFloatType, LinearFilter, RGFormat } from 'three'

export interface ShoreEdge {
  ax: number
  az: number
  bx: number
  bz: number
  beach: boolean
}

export interface ShoreField {
  size: number
  span: number
  dist: Float32Array
  beach: Float32Array
}

export const SHORE_REACH = 8

export function shoreField(
  edges: readonly ShoreEdge[],
  span: number,
  inside: (x: number, z: number) => boolean,
  size = 256,
): ShoreField {
  const n = size * size
  const dist = new Float32Array(n).fill(SHORE_REACH)
  const sum = new Float32Array(n)
  const weight = new Float32Array(n)
  const step = (2 * span) / size
  const at = (i: number): number => (i + 0.5) * step - span
  const clampCell = (v: number): number => Math.min(size - 1, Math.max(0, v))
  for (const e of edges) {
    const i0 = clampCell(Math.floor((Math.min(e.ax, e.bx) - SHORE_REACH + span) / step))
    const i1 = clampCell(Math.ceil((Math.max(e.ax, e.bx) + SHORE_REACH + span) / step))
    const j0 = clampCell(Math.floor((Math.min(e.az, e.bz) - SHORE_REACH + span) / step))
    const j1 = clampCell(Math.ceil((Math.max(e.az, e.bz) + SHORE_REACH + span) / step))
    const ex = e.bx - e.ax
    const ez = e.bz - e.az
    const inv = 1 / (ex * ex + ez * ez)
    const sand = e.beach ? 1 : 0
    for (let j = j0; j <= j1; j++) {
      const pz = at(j) - e.az
      for (let i = i0; i <= i1; i++) {
        const px = at(i) - e.ax
        const t = Math.min(1, Math.max(0, (px * ex + pz * ez) * inv))
        const dx = px - ex * t
        const dz = pz - ez * t
        const d2 = dx * dx + dz * dz
        if (d2 > SHORE_REACH * SHORE_REACH) continue
        const k = j * size + i
        const w = 1 / (d2 * d2 + 0.4)
        sum[k]! += w * sand
        weight[k]! += w
        const d = Math.sqrt(d2)
        if (d < dist[k]!) dist[k] = d
      }
    }
  }
  const beach = new Float32Array(n)
  for (let k = 0; k < n; k++) {
    beach[k] = weight[k]! > 0 ? sum[k]! / weight[k]! : 0
    if (dist[k]! < SHORE_REACH && inside(at(k % size), at(Math.floor(k / size)))) dist[k] = -dist[k]!
  }
  return { size, span, dist, beach }
}

export function shoreTexture(field: ShoreField): DataTexture {
  const n = field.size * field.size
  const data = new Uint16Array(n * 2)
  for (let k = 0; k < n; k++) {
    data[k * 2] = DataUtils.toHalfFloat(field.dist[k]!)
    data[k * 2 + 1] = DataUtils.toHalfFloat(field.beach[k]!)
  }
  const tex = new DataTexture(data, field.size, field.size, RGFormat, HalfFloatType)
  tex.minFilter = LinearFilter
  tex.magFilter = LinearFilter
  tex.needsUpdate = true
  return tex
}
