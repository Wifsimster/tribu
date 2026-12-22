import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshToonMaterial,
  PlaneGeometry,
  SphereGeometry,
  Vector3,
} from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { PALETTE } from './palette'
import { floatHull } from './engine/water'
import { loadModels } from './models'
import { BOAT_DRAFT, VEHICLE_SCALE, headingYaw, vehicleGeometry } from './vehicles'

type State = 'away' | 'sailingIn' | 'docked' | 'sailingOut'

const APPROACH = 2.35
const SPAWN_R = 46
const BASE_SCALE = 1.5
const SCALE = BASE_SCALE * VEHICLE_SCALE.merchant
const HALF_LENGTH = 4.286 / 2
const DOCK_R = 19 + HALF_LENGTH * VEHICLE_SCALE.merchant
const TRAVEL = 7

function tinted(geo: BufferGeometry, color: Color, x = 0, y = 0, z = 0): BufferGeometry {
  geo.translate(x, y, z)
  const n = geo.attributes.position!.count
  const rgb = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    rgb[i * 3] = color.r
    rgb[i * 3 + 1] = color.g
    rgb[i * 3 + 2] = color.b
  }
  geo.setAttribute('color', new BufferAttribute(rgb, 3))
  return geo
}

export class Caravan {
  readonly group = new Group()
  private readonly sail: Mesh
  private readonly hull: Mesh
  private modelled = false
  private state: State = 'away'
  private t = 0
  private readonly spawn: Vector3
  private readonly dock: Vector3
  private readonly exit: Vector3
  private isLand: ((x: number, z: number) => boolean) | null = null

  constructor() {
    const wood = PALETTE.trunk
    const woodLight = new Color('#a5794f')
    const clay = new Color('#b3603f')
    const cream = new Color('#efe2c4')

    const hullParts: BufferGeometry[] = [
      tinted(new BoxGeometry(2.0, 0.34, 0.78), wood, 0, 0.22, 0),
      tinted(new BoxGeometry(0.5, 0.3, 0.62).rotateZ(0.5), woodLight, 1.05, 0.38, 0),
      tinted(new BoxGeometry(0.5, 0.3, 0.62).rotateZ(-0.5), woodLight, -1.05, 0.38, 0),
      tinted(new BoxGeometry(1.9, 0.08, 0.9), woodLight, 0, 0.42, 0),
      tinted(new CylinderGeometry(0.1, 0.13, 0.3, 7), clay, -0.45, 0.6, 0.16),
      tinted(new SphereGeometry(0.09, 7, 5), clay, -0.45, 0.79, 0.16),
      tinted(new CylinderGeometry(0.1, 0.13, 0.3, 7), clay, -0.62, 0.6, -0.14),
      tinted(new SphereGeometry(0.09, 7, 5), clay, -0.62, 0.79, -0.14),
      tinted(new BoxGeometry(0.42, 0.26, 0.42), cream, 0.32, 0.58, -0.08),
      tinted(new BoxGeometry(0.34, 0.2, 0.34).rotateY(0.4), woodLight, 0.6, 0.55, 0.18),
      tinted(new CylinderGeometry(0.045, 0.055, 1.7, 6), wood, 0, 1.25, 0),
      tinted(new CylinderGeometry(0.035, 0.035, 1.15, 5).rotateX(Math.PI / 2), wood, 0, 1.95, 0),
    ]

    const hull = new Mesh(
      mergeGeometries(hullParts) ?? new BufferGeometry(),
      new MeshToonMaterial({ vertexColors: true }),
    )
    hull.castShadow = true
    this.hull = hull

    const sailGeo = new PlaneGeometry(1.05, 1.0, 1, 6)
    const stripes = new Float32Array(sailGeo.attributes.position!.count * 3)
    const a = new Color('#f2e8d0')
    const b = new Color('#c96f4e')
    for (let i = 0; i < sailGeo.attributes.position!.count; i++) {
      const y = sailGeo.attributes.position!.getY(i)
      const band = Math.floor((y + 0.5) * 6)
      const c = band % 2 === 0 ? a : b
      stripes[i * 3] = c.r
      stripes[i * 3 + 1] = c.g
      stripes[i * 3 + 2] = c.b
    }
    sailGeo.setAttribute('color', new BufferAttribute(stripes, 3))
    this.sail = new Mesh(
      sailGeo,
      new MeshToonMaterial({ vertexColors: true, side: DoubleSide }),
    )
    this.sail.position.set(0, 1.42, 0)
    this.sail.castShadow = true

    this.group.add(hull, this.sail)
    this.group.scale.setScalar(SCALE)
    this.group.visible = false

    this.spawn = new Vector3(Math.sin(APPROACH) * SPAWN_R, 0, Math.cos(APPROACH) * SPAWN_R)
    this.dock = new Vector3(Math.sin(APPROACH) * DOCK_R, 0, Math.cos(APPROACH) * DOCK_R)
    const exitA = APPROACH + 0.7
    this.exit = new Vector3(Math.sin(exitA) * SPAWN_R, 0, Math.cos(exitA) * SPAWN_R)
  }

  fitShore(isLand: (x: number, z: number) => boolean): void {
    this.isLand = isLand
    this.fitDock()
  }

  private fitDock(): void {
    const isLand = this.isLand
    if (!isLand) return
    const geo = this.hull.geometry
    geo.computeBoundingBox()
    const bb = geo.boundingBox!
    const m = 0.2 / SCALE
    const floats = (x: number, z: number, dx: number, dz: number): boolean => {
      const L = Math.hypot(dx, dz)
      const fx = dx / L
      const fz = dz / L
      for (let u = bb.min.x - m; u <= bb.max.x + m + 1e-6; u += 0.1)
        for (let v = bb.min.z - m; v <= bb.max.z + m + 1e-6; v += 0.1)
          if (isLand(x + (fx * u - fz * v) * SCALE, z + (fz * u + fx * v) * SCALE)) return false
      return true
    }
    const ax = Math.sin(APPROACH)
    const az = Math.cos(APPROACH)
    for (let r = DOCK_R; r <= DOCK_R + 12; r += 0.25) {
      const x = ax * r
      const z = az * r
      let ok = floats(x, z, -ax, -az)
      for (let d = r + 0.5; ok && d < SPAWN_R; d += 0.5) ok = floats(ax * d, az * d, -ax, -az)
      const ex = this.exit.x - x
      const ez = this.exit.z - z
      for (let s = 0.02; ok && s <= 1; s += 0.02) ok = floats(x + ex * s, z + ez * s, ex, ez)
      if (ok) {
        this.dock.set(x, 0, z)
        return
      }
    }
    this.dock.set(ax * DOCK_R, 0, az * DOCK_R)
  }

  get docked(): boolean {
    return this.state === 'docked'
  }

  arrive(): void {
    void loadModels(['merchant']).then(() => this.adopt())
    this.state = 'sailingIn'
    this.t = 0
    this.group.visible = true
    this.group.position.copy(this.spawn)
  }

  private adopt(): void {
    if (this.modelled) return
    const geo = vehicleGeometry('merchant', BASE_SCALE)
    if (!geo) return
    this.hull.geometry.dispose()
    this.hull.geometry = geo
    this.modelled = true
    this.fitDock()
  }

  depart(): void {
    if (this.state === 'away') return
    this.state = 'sailingOut'
    this.t = 0
  }

  update(dt: number, time: number, hasSail: boolean): void {
    floatHull(0, this.group, this.hull, BOAT_DRAFT.merchant)
    if (this.state === 'away') return
    this.sail.visible = hasSail

    if (this.state === 'sailingIn' || this.state === 'sailingOut') {
      this.t += dt
      const k = Math.min(1, this.t / TRAVEL)
      const e = k * k * (3 - 2 * k)
      const from = this.state === 'sailingIn' ? this.spawn : this.dock
      const to = this.state === 'sailingIn' ? this.dock : this.exit
      this.group.position.lerpVectors(from, to, e)
      const dx = to.x - from.x
      const dz = to.z - from.z
      this.group.rotation.y = headingYaw(dx, dz)
      if (k >= 1) {
        if (this.state === 'sailingIn') this.state = 'docked'
        else {
          this.state = 'away'
          this.group.visible = false
        }
      }
    }

    const drive = this.state === 'docked' ? 0.5 : 1
    this.group.position.y = Math.sin(time * 1.7) * 0.05 * drive - BOAT_DRAFT.merchant
    this.group.rotation.z = Math.sin(time * 1.3) * 0.035 * drive
    this.group.rotation.x = Math.sin(time * 2.1) * 0.02 * drive

    const pos = this.sail.geometry.attributes.position!
    const belly = this.state === 'docked' ? 0.04 : 0.16
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i)
      const arc = Math.cos(y * Math.PI) * belly
      pos.setZ(i, arc + Math.sin(time * 2.4 + y * 3) * 0.012 * drive)
    }
    pos.needsUpdate = true
  }
}
