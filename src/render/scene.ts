import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  ConeGeometry,
  Color,
  CylinderGeometry,
  BoxGeometry,
  IcosahedronGeometry,
  InstancedMesh,
  MeshToonMaterial,
  Object3D,
  DirectionalLight,
  Fog,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { AIR, skyMesh } from './engine/atmosphere'
import { CloudDeck } from './engine/clouds'
import { SEA } from './engine/water'
import { Pipeline } from './engine/pipeline'
import { installToonRamp } from './engine/toon'
import { Governor, TIERS, firstTier, tierNamed } from './engine/quality'
import { untone } from './engine/tone'
import { ORBIT, zoomMin } from './orbit'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { AGES } from '../game/content'
import { ISLAND_RADIUS } from './island'
import { AGE_HAZE_MIX, AGE_SKY_MIX, LIGHT, NIGHT, PALETTE, SUN_DIR, rampTexture, smoothstep } from './palette'

const FOV = 27
const PHOTO_FOV = 13
const PHOTO_POLAR = Math.PI * 0.27
const PHOTO_POLAR_PORTRAIT = Math.PI * 0.2
const PHOTO_FILL_WIDTH = 0.94

const SHADOW_MARGIN = 3
const DUSK_END = -0.06
const FOG_NEAR = 1.16
const FOG_FAR = 2.05
const FOG_SPAN = 30

const BASE_ZOOM = ORBIT.baseZoom
const FILL_WIDTH = 0.76
const FILL_HEIGHT = 0.5

const NOON_AZ = Math.atan2(SUN_DIR.x, SUN_DIR.z)
const ARC = 1.45
const tmpRim = new Vector3()
const tmpUp = new Vector3()
const tmpGlint = new Color()

function skyPart(source: BufferGeometry, color: Color, x = 0, y = 0, z = 0): BufferGeometry {
  const geo = source.index ? source : source.toNonIndexed()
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

const NIGHT_SKY = new Color('#16283f')
const NIGHT_HAZE = new Color('#1c3247')
const SUN_DAY = LIGHT.sunDay
const SUN_LOW = new Color('#ffb36b')
const DUSK_HAZE = new Color('#ffad70')
const DUSK_AIR = new Color('#ffd3b0')
const CLOUD_FAIR = new Color('#f6fbff')
const CLOUD_STORM = new Color('#8d99a6')
const STORM_SKY = new Color('#8d9eab')
const STORM_HAZE = new Color('#b9c4cb')

export class Stage {
  readonly renderer: WebGLRenderer
  readonly scene: Scene
  readonly camera: PerspectiveCamera
  readonly sun: DirectionalLight
  private readonly fog: Fog
  private readonly hemi: HemisphereLight
  private readonly pipeline: Pipeline
  private readonly governor: Governor

  islandRadius = ISLAND_RADIUS

  azimuth = Math.PI * 0.25
  polar = Math.PI * 0.38
  distance: number = BASE_ZOOM
  readonly target = new Vector3(0, 1, 0)

  constructor(canvas: HTMLCanvasElement) {
    installToonRamp()
    this.renderer = new WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      stencil: false,
    })
    this.renderer.info.autoReset = false
    const forced = tierNamed(new URLSearchParams(window.location.search).get('q'))
    this.governor = new Governor(forced ?? firstTier(window.matchMedia('(pointer: coarse)').matches), forced !== null)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.autoUpdate = false
    this.renderer.shadowMap.type = PCFShadowMap
    this.renderer.toneMapping = ACESFilmicToneMapping
    this.renderer.toneMappingExposure = LIGHT.exposure

    this.scene = new Scene()
    const age = AGES[0]!
    this.fog = new Fog(untone(this.hazeFor(age.fog)), 100, 260)
    this.scene.fog = this.fog

    this.camera = new PerspectiveCamera(FOV, 1, 8, 2600)

    this.hemi = new HemisphereLight(LIGHT.hemiSky, LIGHT.hemiGround, LIGHT.hemiIntensity)
    this.scene.add(this.hemi)

    this.sun = new DirectionalLight(SUN_DAY, LIGHT.sunIntensity)
    this.sun.position.set(SUN_DIR.x, SUN_DIR.y, SUN_DIR.z)
    this.sun.castShadow = true
    this.scene.add(this.sun)
    this.scene.add(this.sun.target)

    this.scene.add(this.camera)
    this.pipeline = new Pipeline(this.renderer, this.scene, this.camera, TIERS[this.governor.current]!)
    this.applyTier()

    this.scene.add(skyMesh())

    this.clouds = new CloudDeck(12)
    for (let i = 0; i < 12; i++) {
      const h = (n: number) => {
        const s = Math.sin(i * 37.7 + n * 91.3) * 43758.5453
        return s - Math.floor(s)
      }
      this.cloudState.push({
        x: (h(1) - 0.5) * 72,
        y: 16 + h(2) * 6,
        z: (h(3) - 0.5) * 72,
        s: 0.9 + h(4) * 1.0,
        v: 0.55 + h(5) * 0.7,
        rot: h(6) * Math.PI * 2,
        phase: h(7) < 0.6 ? 'live' : 'wait',
        t: 0,
        life: 20 + h(8) * 40,
        wait: 4 + h(9) * 30,
      })
    }
    this.scene.add(this.clouds)

    const birdMat = new MeshToonMaterial({ color: '#39404a' })
    this.birdBody = new InstancedMesh(new BoxGeometry(0.24, 0.05, 0.09), birdMat, 5)
    const wingGeo = new BoxGeometry(0.1, 0.02, 0.36)
    wingGeo.translate(0, 0, 0.2)
    this.birdWingL = new InstancedMesh(wingGeo, birdMat, 5)
    this.birdWingR = new InstancedMesh(wingGeo.clone().scale(1, 1, -1), birdMat, 5)
    for (const m of [this.birdBody, this.birdWingL, this.birdWingR]) {
      m.frustumCulled = false
      m.visible = false
      this.scene.add(m)
    }

    this.rain = new InstancedMesh(
      new BoxGeometry(0.025, 0.55, 0.025),
      new MeshBasicMaterial({ color: '#a8bfd2', transparent: true, opacity: 0, fog: false }),
      240,
    )
    this.rain.frustumCulled = false
    this.rain.visible = false
    this.scene.add(this.rain)

    const tintGeo = (g: import('three').BufferGeometry, c: Color): import('three').BufferGeometry => {
      const src = g.index ? g.toNonIndexed() : g
      const n = src.attributes.position!.count
      const rgb = new Float32Array(n * 3)
      for (let i = 0; i < n; i++) {
        rgb[i * 3] = c.r
        rgb[i * 3 + 1] = c.g
        rgb[i * 3 + 2] = c.b
      }
      src.setAttribute('color', new (Object.getPrototypeOf(src.attributes.position!).constructor)(rgb, 3))
      return src
    }
    const sailParts = [
      tintGeo(new BoxGeometry(2.1, 0.45, 0.7), new Color('#5c6f7c')),
      tintGeo(new CylinderGeometry(0.001, 1.15, 2.8, 3).translate(0, 1.9, 0), new Color('#e6e1d4')),
    ]
    this.farSails = new InstancedMesh(
      mergeGeometries(sailParts) ?? sailParts[0]!,
      new MeshToonMaterial({ vertexColors: true, fog: false }),
      2,
    )
    this.farSails.frustumCulled = false
    this.farSails.visible = false
    this.scene.add(this.farSails)
    for (let i = 0; i < 2; i++)
      this.sailState.push({ active: false, wait: 40 + i * 130, t: 0, dur: 0, x0: 0, z0: 0, x1: 0, z1: 0 })

    this.shoreFires = new InstancedMesh(
      new PlaneGeometry(1.7, 1.7),
      new MeshBasicMaterial({
        map: rampTexture(32, 32, (u, v, out) => {
          const d = Math.hypot(u - 0.5, v - 0.5) * 2
          out.set('#ffab52')
          return Math.pow(Math.max(0, 1 - d), 2.4)
        }),
        transparent: true,
        blending: AdditiveBlending,
        depthWrite: false,
        fog: false,
        toneMapped: false,
        opacity: 0,
      }),
      3,
    )
    this.shoreFires.frustumCulled = false
    this.shoreFires.visible = false
    this.scene.add(this.shoreFires)

    this.isletSmoke = new InstancedMesh(
      new IcosahedronGeometry(0.6, 0),
      new MeshBasicMaterial({ color: '#dfe6ea', transparent: true, opacity: 0.15, depthWrite: false, fog: false }),
      5,
    )
    this.isletSmoke.frustumCulled = false
    this.scene.add(this.isletSmoke)

    this.resize()
    window.addEventListener('resize', () => this.resize())
    window.addEventListener('orientationchange', () => this.resize())
  }

  eclipseK = 1

  private farSails!: InstancedMesh
  private readonly sailState: {
    active: boolean
    wait: number
    t: number
    dur: number
    x0: number
    z0: number
    x1: number
    z1: number
  }[] = []
  private shoreFires!: InstancedMesh
  private isletSmoke!: InstancedMesh

  private auroraLife = 0
  private auroraDur = 0

  private sleighMesh: Mesh | null = null
  private sleighLife = 0
  private sleighDur = 0

  sleigh(dur = 17): void {
    if (!this.sleighMesh) {
      const p: BufferGeometry[] = []
      const fur = new Color('#8a5a34')
      const furDark = new Color('#6b4326')
      const bone = new Color('#d9c9a8')
      const red = new Color('#c0392b')
      const cream = new Color('#f3ece0')
      const iron = new Color('#4a4038')
      for (let i = 0; i < 6; i++) {
        const bx = 1.3 + i * 1.45
        const dy = i % 2 === 0 ? 0.12 : -0.12
        p.push(skyPart(new BoxGeometry(1.0, 0.5, 0.42), fur, bx, dy, 0))
        p.push(skyPart(new BoxGeometry(0.42, 0.34, 0.34), fur, bx + 0.62, dy + 0.24, 0))
        p.push(skyPart(new BoxGeometry(0.34, 0.12, 0.12), furDark, bx + 0.86, dy + 0.18, 0))
        for (const sgn of [-1, 1]) {
          p.push(
            skyPart(
              new ConeGeometry(0.09, 0.42, 4).rotateZ(sgn * 0.5),
              bone,
              bx + 0.66 + sgn * 0.06,
              dy + 0.6,
              0,
            ),
          )
          p.push(skyPart(new BoxGeometry(0.11, 0.46, 0.11), furDark, bx + sgn * 0.3, dy - 0.44, 0))
        }
      }
      p.push(skyPart(new BoxGeometry(9.4, 0.07, 0.07), furDark, 5.1, -0.05, 0))
      p.push(skyPart(new BoxGeometry(2.9, 0.12, 0.12), iron, -1.3, -0.42, 0))
      p.push(skyPart(new ConeGeometry(0.32, 0.7, 4).rotateZ(1.9), iron, 0.32, -0.3, 0))
      p.push(skyPart(new BoxGeometry(2.3, 0.8, 0.9), red, -1.3, 0.1, 0))
      p.push(skyPart(new BoxGeometry(0.5, 0.9, 0.9), red, -2.35, 0.5, 0))
      p.push(skyPart(new BoxGeometry(0.62, 0.8, 0.6), red, -1.25, 0.85, 0))
      p.push(skyPart(new BoxGeometry(0.66, 0.14, 0.64), cream, -1.25, 0.7, 0))
      p.push(skyPart(new BoxGeometry(0.3, 0.34, 0.4), cream, -1.0, 1.05, 0))
      p.push(skyPart(new ConeGeometry(0.32, 0.5, 6), red, -1.32, 1.5, 0))
      p.push(skyPart(new BoxGeometry(0.2, 0.2, 0.2), cream, -1.5, 1.72, 0))
      p.push(skyPart(new BoxGeometry(0.9, 0.7, 0.7), furDark, -2.1, 0.7, 0))
      p.push(skyPart(new BoxGeometry(0.3, 0.3, 0.3).rotateY(0.5), cream, -2.0, 1.1, 0))
      p.push(skyPart(new BoxGeometry(0.26, 0.26, 0.26).rotateY(1.1), bone, -2.32, 1.14, 0))
      const geo = mergeGeometries(p) ?? new BufferGeometry()
      const mesh = new Mesh(
        geo,
        new MeshBasicMaterial({
          vertexColors: true,
          transparent: true,
          depthTest: false,
          depthWrite: false,
          fog: false,
          toneMapped: false,
          opacity: 0,
        }),
      )
      mesh.renderOrder = 991
      mesh.visible = false
      this.camera.add(mesh)
      this.sleighMesh = mesh
    }
    this.sleighDur = dur
    this.sleighLife = dur
  }

  get sleighFlying(): boolean {
    return this.sleighLife > 0
  }

  tickSleigh(dt: number): void {
    if (this.sleighLife > 0) this.sleighLife = Math.max(0, this.sleighLife - dt)
  }

  aurora(dur = 45): void {
    this.auroraDur = dur
    this.auroraLife = dur
  }

  private readonly clouds: CloudDeck
  private readonly cloudState: { x: number; y: number; z: number; s: number; v: number; rot: number; phase: 'in' | 'live' | 'out' | 'wait'; t: number; life: number; wait: number }[] = []
  private readonly cloudDummy = new Object3D()

  private readonly birdBody: InstancedMesh
  private readonly birdWingL: InstancedMesh
  private readonly birdWingR: InstancedMesh
  private readonly rain: InstancedMesh
  private skyTime = 0
  private weather = { state: 'voile', next: 45 }
  private wTarget = { clouds: 5, grey: 0.2, sun: 0.92, rain: 0 }
  private wCur = { clouds: 5, grey: 0.2, sun: 0.92, rain: 0 }
  private flock = { active: false, t: 0, cooldown: 6, dir: 0.9, y: 18, side: 1 }

  get rainLevel(): number {
    return this.wCur.rain
  }

  outpostRun(): void {
    const sl = this.sailState[0]
    if (!sl || sl.active) return
    sl.active = true
    sl.t = 0
    sl.dur = 46
    sl.x0 = Math.sin(3.95) * 78
    sl.z0 = Math.cos(3.95) * 78
    sl.x1 = Math.sin(3.95) * 26
    sl.z1 = Math.cos(3.95) * 26
  }

  private tickFarWorld(dt: number): void {
    const dummy = this.cloudDummy
    const day = this.lastDaylight

    let anySail = false
    for (let i = 0; i < this.sailState.length; i++) {
      const sl = this.sailState[i]!
      if (!sl.active) {
        sl.wait -= dt
        if (sl.wait <= 0) {
          sl.active = true
          sl.t = 0
          sl.dur = 90 + Math.random() * 70
          const a = Math.random() * Math.PI * 2
          const r = 95 + Math.random() * 35
          const cx = Math.sin(a) * r
          const cz = Math.cos(a) * r
          const tx = Math.cos(a)
          const tz = -Math.sin(a)
          const span = 30 + Math.random() * 25
          sl.x0 = cx - tx * span
          sl.z0 = cz - tz * span
          sl.x1 = cx + tx * span
          sl.z1 = cz + tz * span
        }
        dummy.position.set(0, -50, 0)
        dummy.scale.setScalar(0.001)
      } else {
        sl.t += dt
        const u = sl.t / sl.dur
        if (u >= 1) {
          sl.active = false
          sl.wait = 120 + Math.random() * 240
          dummy.scale.setScalar(0.001)
          dummy.position.set(0, -50, 0)
        } else {
          anySail = true
          const x = sl.x0 + (sl.x1 - sl.x0) * u
          const z = sl.z0 + (sl.z1 - sl.z0) * u
          dummy.position.set(x, Math.sin(this.skyTime * 1.4 + i * 2) * 0.12, z)
          dummy.rotation.set(0, Math.atan2(sl.x1 - sl.x0, sl.z1 - sl.z0) + Math.PI / 2, 0)
          dummy.scale.setScalar(1)
        }
      }
      dummy.updateMatrix()
      this.farSails.setMatrixAt(i, dummy.matrix)
    }
    this.farSails.visible = anySail
    if (anySail) {
      this.farSails.instanceMatrix.needsUpdate = true
      ;(this.farSails.material as MeshToonMaterial).color.setRGB(1, 1, 1).multiplyScalar(0.35 + 0.65 * day)
    }

    const nightK = 1 - day
    this.shoreFires.visible = nightK > 0.15
    if (this.shoreFires.visible) {
      const cx = Math.sin(4.7) * 115
      const cz = Math.cos(4.7) * 115
      const tx = Math.cos(4.7)
      const tz = -Math.sin(4.7)
      const camA = this.azimuth
      for (let i = 0; i < 3; i++) {
        const off = [-13, -2, 9][i]!
        const flick = 0.75 + 0.25 * Math.sin(this.skyTime * (5 + i) + i * 4)
        dummy.position.set(cx + tx * off, 1.5, cz + tz * off)
        dummy.rotation.set(0, camA, 0)
        dummy.scale.setScalar(flick)
        dummy.updateMatrix()
        this.shoreFires.setMatrixAt(i, dummy.matrix)
      }
      this.shoreFires.instanceMatrix.needsUpdate = true
      ;(this.shoreFires.material as MeshBasicMaterial).opacity = Math.min(1, nightK * 1.2)
    }

    this.isletSmoke.visible = day > 0.2
    if (this.isletSmoke.visible) {
      const ix = Math.sin(3.95) * 85
      const iz = Math.cos(3.95) * 85
      for (let i = 0; i < 5; i++) {
        const u = (this.skyTime * 0.1 + i / 5) % 1
        dummy.position.set(ix + u * 2.2 + Math.sin(this.skyTime + i) * 0.3, 4 + u * 6, iz + u * 1.4)
        dummy.rotation.set(i, i * 0.7, 0)
        dummy.scale.setScalar((0.4 + u * 1.1) * (1 - Math.pow(u, 6)))
        dummy.updateMatrix()
        this.isletSmoke.setMatrixAt(i, dummy.matrix)
      }
      this.isletSmoke.instanceMatrix.needsUpdate = true
      ;(this.isletSmoke.material as MeshBasicMaterial).opacity = 0.15 * Math.min(1, day * 1.4)
    }
  }

  private tickAurora(dt: number): void {
    this.auroraLife = Math.max(0, this.auroraLife - dt)
    const t = this.auroraDur > 0 ? 1 - this.auroraLife / this.auroraDur : 1
    AIR.uAurora.value = 0.8 * Math.sin(Math.PI * t) * (1 - this.lastDaylight)
  }

  driftSky(dt: number): void {
    this.skyTime += dt
    this.tickFarWorld(dt)
    this.tickAurora(dt)
    this.tickWeather(dt)
    this.driftClouds(dt)
    this.updateBirds(dt)
    this.updateRain(dt)
  }

  private tickWeather(dt: number): void {
    this.weather.next -= dt
    if (this.weather.next <= 0) {
      const roll = Math.random()
      if (roll < 0.32) {
        this.weather.state = 'clair'
        this.wTarget = { clouds: 2, grey: 0.05, sun: 1, rain: 0 }
      } else if (roll < 0.62) {
        this.weather.state = 'voile'
        this.wTarget = { clouds: 5, grey: 0.2, sun: 0.92, rain: 0 }
      } else if (roll < 0.85) {
        this.weather.state = 'couvert'
        this.wTarget = { clouds: 10, grey: 0.65, sun: 0.6, rain: 0 }
      } else {
        this.weather.state = 'pluie'
        this.wTarget = { clouds: 12, grey: 0.85, sun: 0.45, rain: 1 }
      }
      this.weather.next = 70 + Math.random() * 90
    }
    const k = Math.min(1, dt / 9)
    this.wCur.clouds += (this.wTarget.clouds - this.wCur.clouds) * k
    this.wCur.grey += (this.wTarget.grey - this.wCur.grey) * k
    this.wCur.sun += (this.wTarget.sun - this.wCur.sun) * k
    this.wCur.rain += (this.wTarget.rain - this.wCur.rain) * k
  }

  private readonly rainDummy = new Object3D()

  winter = false

  private updateRain(dt: number): void {
    void dt
    const strength = this.wCur.rain * (0.25 + 0.75 * this.lastDaylight)
    const mat = this.rain.material as MeshBasicMaterial
    mat.opacity = (this.winter ? 0.5 : 0.34) * strength
    mat.color.set(this.winter ? '#f2f7fa' : '#a8bfd2')
    this.rain.visible = strength > 0.04
    if (!this.rain.visible) return
    const h = (n: number, m: number) => {
      const s = Math.sin(n * 127.1 + m * 311.7) * 43758.5453
      return s - Math.floor(s)
    }
    for (let i = 0; i < 240; i++) {
      const r = Math.sqrt(h(i, 1)) * 26
      const a = h(i, 2) * Math.PI * 2
      const speed = this.winter ? 3.5 + h(i, 3) * 2 : 16 + h(i, 3) * 6
      const y = 24 - ((this.skyTime * speed + h(i, 4) * 40) % 26)
      const drift = this.winter ? Math.sin(this.skyTime * 1.3 + i) * 0.6 : 0
      this.rainDummy.position.set(Math.cos(a) * r + drift, y, Math.sin(a) * r)
      this.rainDummy.rotation.set(0, 0, this.winter ? 0 : 0.08)
      this.rainDummy.scale.set(this.winter ? 2.4 : 1, this.winter ? 0.16 : 1, this.winter ? 2.4 : 1)
      this.rainDummy.updateMatrix()
      this.rain.setMatrixAt(i, this.rainDummy.matrix)
    }
    this.rain.instanceMatrix.needsUpdate = true
  }

  private updateBirds(dt: number): void {
    const f = this.flock
    if (!f.active) {
      f.cooldown -= dt
      this.birdBody.visible = this.birdWingL.visible = this.birdWingR.visible = false
      if (f.cooldown <= 0 && this.lastDaylight > 0.6) {
        f.active = true
        f.t = 0
        f.dir = Math.random() * Math.PI * 2
        f.y = 9 + Math.random() * 5
        f.side = Math.random() < 0.5 ? 1 : -1
      }
      return
    }
    f.t += dt / 26
    const birdMeshes = [this.birdBody, this.birdWingL, this.birdWingR]
    if (f.t >= 1 || this.lastDaylight < 0.35) {
      f.active = false
      f.cooldown = 18 + Math.random() * 45
      for (const m of birdMeshes) m.visible = false
      return
    }
    for (const m of birdMeshes) m.visible = true
    const cx = Math.cos(f.dir)
    const sx = Math.sin(f.dir)
    const along = -46 + f.t * 92
    const yaw = -f.dir + Math.PI / 2
    this.cloudDummy.rotation.order = 'YXZ'
    for (let i = 0; i < 5; i++) {
      const rank = Math.ceil(i / 2)
      const lateral = (i % 2 === 0 ? 1 : -1) * rank * 2.1 * f.side
      const back = rank * 2.6
      const px = cx * (along - back) - sx * lateral
      const pz = sx * (along - back) + cx * lateral
      const beat = Math.sin(this.skyTime * 8 + i * 1.7)
      const flap = beat * 0.85
      const py = f.y + Math.sin(this.skyTime * 2.2 + i) * 0.3 + Math.max(0, beat) * 0.06
      this.cloudDummy.position.set(px, py, pz)
      this.cloudDummy.scale.setScalar(1)
      this.cloudDummy.rotation.set(0, yaw, 0)
      this.cloudDummy.updateMatrix()
      this.birdBody.setMatrixAt(i, this.cloudDummy.matrix)
      this.cloudDummy.rotation.set(flap, yaw, 0)
      this.cloudDummy.updateMatrix()
      this.birdWingL.setMatrixAt(i, this.cloudDummy.matrix)
      this.cloudDummy.rotation.set(-flap, yaw, 0)
      this.cloudDummy.updateMatrix()
      this.birdWingR.setMatrixAt(i, this.cloudDummy.matrix)
    }
    this.cloudDummy.rotation.order = 'XYZ'
    for (const m of birdMeshes) m.instanceMatrix.needsUpdate = true
  }

  private activeClouds(): number {
    let n = 0
    for (const c of this.cloudState) if (c.phase !== 'wait') n++
    return n
  }

  private hides(x: number, y: number, z: number): number {
    const eye = this.camera.position
    const drop = eye.y - y
    if (drop <= 0.5) return 0
    const t = eye.y / drop
    const r = Math.hypot(eye.x + (x - eye.x) * t, eye.z + (z - eye.z) * t)
    return 1 - smoothstep(this.islandRadius * 1.3, this.islandRadius * 2, r)
  }

  private driftClouds(dt: number): void {
    const wx = 0.82
    const wz = 0.44
    const dayFade = smoothstep(0.12, 0.55, this.lastDaylight)
    const vis = 0.5 + 0.5 * dayFade
    const mat = this.clouds.material
    mat.opacity = 0.94 * vis
    mat.color.copy(CLOUD_FAIR).lerp(CLOUD_STORM, this.wCur.grey).multiplyScalar(1.5)
    mat.emissive.copy(this.fog.color).multiplyScalar(0.3)
    for (let i = 0; i < this.cloudState.length; i++) {
      const c = this.cloudState[i]!
      let grow = 0
      switch (c.phase) {
        case 'wait':
          c.wait -= dt
          if (c.wait <= 0 && this.activeClouds() < Math.round(this.wCur.clouds)) {
            c.phase = 'in'
            c.t = 0
            const r = (n: number) => {
              const s = Math.sin(i * 51.7 + this.skyTime * 0.13 + n * 97.3) * 43758.5453
              return s - Math.floor(s)
            }
            c.x = -44 + r(1) * 18
            c.z = (r(2) - 0.5) * 68
            c.y = 16 + r(3) * 6
            c.s = 0.9 + r(4) * 1.0
            c.v = 0.55 + r(5) * 0.7
            c.life = 26 + r(6) * 44
          }
          break
        case 'in':
          c.t += dt / 7
          grow = smoothstep(0, 1, Math.min(1, c.t))
          if (c.t >= 1) c.phase = 'live'
          break
        case 'live':
          grow = 1
          c.life -= dt
          if (this.activeClouds() > Math.round(this.wCur.clouds) + 1) c.life -= dt * 3
          if (c.life <= 0 || c.x > 40) {
            c.phase = 'out'
            c.t = 0
          }
          break
        case 'out':
          c.t += dt / 6
          grow = 1 - smoothstep(0, 1, Math.min(1, c.t))
          if (c.t >= 1) {
            c.phase = 'wait'
            c.wait = 5 + ((Math.sin(i * 77.7) * 43758.5453) % 1 + 1) % 1 * 30
          }
          break
      }
      if (c.phase !== 'wait') {
        c.x += wx * c.v * dt
        c.z += wz * c.v * dt
        if (c.z > 44) c.z = -44
      }
      this.cloudDummy.position.set(c.x, c.y, c.z)
      this.cloudDummy.rotation.set(0, c.rot, 0)
      const s = Math.max(0.001, c.s * grow * (1 + this.wCur.grey * 0.7))
      this.cloudDummy.scale.set(s, s * 0.62, s)
      this.cloudDummy.updateMatrix()
      this.clouds.setMatrixAt(i, this.cloudDummy.matrix)
      this.clouds.setFade(i, 1 - this.hides(c.x, c.y, c.z))
    }
    this.clouds.instanceMatrix.needsUpdate = true
  }
  private sunAz = 0
  private sunElev = 1
  private moonAz = 0
  private sunSeen = 0
  private sunHaze = 0
  private moonSeen = 0

  private hazeFor(fog: number): Color {
    return PALETTE.haze.clone().lerp(new Color(fog), AGE_HAZE_MIX)
  }

  applyAge(ageId: number): void {
    this.ageId = Math.min(ageId, AGES.length - 1)
    this.lastDaylight = -1
  }

  private ageId = 0
  private lastDaylight = -1

  setDaylight(u: number): number {
    const age = AGES[this.ageId]!
    const elev = Math.sin(u * Math.PI * 2)
    const az = NOON_AZ - ARC * Math.cos(u * Math.PI * 2) ** 2

    const k = smoothstep(DUSK_END, 0.2, elev) * this.eclipseK
    const w = (1 - smoothstep(0.05, 0.42, elev)) * k

    const r = 52
    const cosE = Math.max(0.25, Math.cos(elev * 0.9))
    this.sun.position.set(
      Math.sin(az) * r * cosE,
      6 + Math.max(0.03, elev) * 54,
      Math.cos(az) * r * cosE,
    )

    this.sunAz = az
    this.sunElev = elev
    const clear = 1 - this.wCur.grey * 0.8
    this.sunSeen = smoothstep(-0.05, 0.02, elev) * (1 - smoothstep(0.3, 0.5, elev)) * clear
    this.sunHaze = smoothstep(-0.16, 0.02, elev) * (1 - smoothstep(0.2, 0.5, elev)) * clear
    const moonElev = -elev
    this.moonSeen = smoothstep(-0.03, 0.1, moonElev) * clear
    AIR.uStars.value = (1 - k) * clear
    AIR.uSunTint.value.copy(SUN_DAY).lerp(SUN_LOW, 1 - smoothstep(0.02, 0.35, elev))
    this.sun.color.copy(SUN_DAY).lerp(SUN_LOW, w)
    this.sun.intensity = LIGHT.sunIntensity * k * this.wCur.sun
    const phase = u >= 0.5 ? (u - 0.5) * 2 : 0
    this.moonAz = NOON_AZ - ARC - 0.3 + phase * 0.6
    const night = elev < DUSK_END
    const moon = night ? smoothstep(-DUSK_END, 0.3, moonElev) : 0
    if (night) {
      this.sun.position.set(Math.sin(this.moonAz) * 44, 26 + moonElev * 20, Math.cos(this.moonAz) * 44)
      this.sun.color.copy(NIGHT.moon)
      this.sun.intensity = NIGHT.moonIntensity * moon * (0.45 + 0.55 * this.wCur.sun)
    }
    this.sun.castShadow = this.sun.intensity > 0.03
    this.hemi.color.copy(NIGHT.hemiSky).lerp(LIGHT.hemiSky, k).lerp(DUSK_AIR, w * 0.55)
    this.hemi.groundColor.copy(NIGHT.hemiGround).lerp(LIGHT.hemiGround, k)
    this.hemi.intensity = (NIGHT.hemiIntensity * (1 - k) + (0.16 + LIGHT.hemiDay + 0.1 * w) * k) * (0.82 + 0.18 * this.wCur.sun)
    this.pipeline.look.night = 1 - k
    this.pipeline.look.bloom = 0.55 - 0.2 * k
    this.pipeline.look.warmth = w

    const storm = smoothstep(0.25, 0.85, this.wCur.grey) * 0.6
    const haze = this.hazeFor(age.fog).lerp(STORM_HAZE, storm).lerp(NIGHT_HAZE, 1 - k)

    this.lastDaylight = k
    untone(
      AIR.uSkyTop.value
        .copy(PALETTE.sky)
        .lerp(new Color(age.sky), AGE_SKY_MIX)
        .lerp(STORM_SKY, storm)
        .lerp(NIGHT_SKY, 1 - k),
    )
    untone(AIR.uSkyHaze.value.copy(haze).lerp(DUSK_HAZE, w * 0.86))
    this.fog.color.copy(AIR.uSkyHaze.value)
    AIR.uSunDir.value.copy(this.sun.position)
    if (night) AIR.uSunDir.value.y *= 0.5
    AIR.uSunDir.value.normalize()
    AIR.uSunPower.value = night ? 0.75 * moon : k * this.wCur.sun
    SEA.uStorm.value = this.wCur.grey
    SEA.uGlint.value
      .copy(this.sun.color)
      .multiply(night ? this.sun.color : tmpGlint.copy(this.sun.color).multiply(this.sun.color))
      .multiplyScalar(night ? 0.8 * moon * clear : (1.4 + 2 * w) * k * this.wCur.sun)
    return k
  }

  resize(): void {
    const w = window.innerWidth
    const h = window.innerHeight
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.pipeline.tier.maxDpr))
    this.renderer.setSize(w, h, true)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.pipeline.resize()
  }

  private applyTier(): void {
    const tier = TIERS[this.governor.current]!
    const shadow = this.sun.shadow
    if (shadow.mapSize.x !== tier.shadowSize) {
      shadow.mapSize.set(tier.shadowSize, tier.shadowSize)
      shadow.map?.dispose()
      shadow.map = null
    }
    this.pipeline.setQuality(tier)
  }

  private fitShadow(): void {
    const half = this.islandRadius + SHADOW_MARGIN
    const c = this.sun.shadow.camera
    const depth = this.sun.position.length()
    const near = Math.max(1, depth - half - SHADOW_MARGIN)
    if (Math.abs(c.right - half) < 0.01 && Math.abs(c.near - near) < 0.01) return
    c.left = c.bottom = -half
    c.right = c.top = half
    c.near = near
    c.far = depth + half + SHADOW_MARGIN
    this.sun.shadow.normalBias = Math.min(0.1, (half / this.sun.shadow.mapSize.x) * 5)
    this.sun.shadow.bias = -0.05 / (c.far - c.near)
    c.updateProjectionMatrix()
  }

  private frameDistance(): number {
    const vTan = Math.tan((this.camera.fov * Math.PI) / 360)
    const hTan = vTan * this.camera.aspect
    const rise = Math.max(0.5, Math.sin(Math.PI / 2 - this.polar))
    const halfV = this.islandRadius * rise + 2.2
    const fillW = FILL_WIDTH + (PHOTO_FILL_WIDTH - FILL_WIDTH) * this.photoK() * (this.camera.aspect < 1 ? 1 : 0)
    return Math.max(halfV / (FILL_HEIGHT * vTan), this.islandRadius / (fillW * hTan))
  }

  private photoK(): number {
    return Math.min(1, Math.max(0, (FOV - this.camera.fov) / (FOV - PHOTO_FOV)))
  }

  private centerIsland(): void {
    const k = this.photoK()
    if (k === 0) return
    this.camera.updateMatrixWorld()
    let lo = Infinity
    let hi = -Infinity
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2
      for (const y of [0, 3]) {
        tmpRim.set(Math.cos(a) * this.islandRadius, y, Math.sin(a) * this.islandRadius).project(this.camera)
        if (tmpRim.y < lo) lo = tmpRim.y
        if (tmpRim.y > hi) hi = tmpRim.y
      }
    }
    const off = ((lo + hi) / 2) * k
    const halfH = Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.distanceTo(this.target)
    tmpUp.set(0, 1, 0).applyQuaternion(this.camera.quaternion)
    tmpRim.copy(this.target).addScaledVector(tmpUp, off * halfH)
    this.camera.lookAt(tmpRim)
  }

  get zoomMin(): number {
    return zoomMin(this.frameDistance(), this.islandRadius)
  }

  updateCamera(): void {
    this.easeLens()
    const frame = this.frameDistance()
    const zoom = Math.max(this.distance, zoomMin(frame, this.islandRadius))
    const d = frame * (zoom / BASE_ZOOM)
    const sinP = Math.sin(this.polar)
    this.camera.position.set(
      this.target.x + d * sinP * Math.sin(this.azimuth),
      this.target.y + d * Math.cos(this.polar),
      this.target.z + d * sinP * Math.cos(this.azimuth),
    )
    this.camera.lookAt(this.target)
    this.centerIsland()

    const halfV = Math.tan((this.camera.fov * Math.PI) / 360)
    const halfU = halfV * this.camera.aspect
    const pitch = Math.PI / 2 - this.polar
    this.fog.near = Math.max(d * FOG_NEAR, d + this.islandRadius * 0.55)
    this.fog.far = Math.max(d * FOG_FAR, this.fog.near + FOG_SPAN)
    this.pipeline.look.fogNear = this.fog.near
    this.pipeline.look.fogFar = this.fog.far
    SEA.uFogSpan.value.set(this.fog.near, this.fog.far)
    const rise = Math.asin(Math.min(1, this.camera.position.y / this.fog.far))
    const horizon = Math.tan(Math.min(1.2, pitch - rise)) / halfV
    const aside = (az: number): number => {
      let a = az - (this.azimuth + Math.PI)
      while (a > Math.PI) a -= Math.PI * 2
      while (a < -Math.PI) a += Math.PI * 2
      return Math.tan(Math.max(-1.45, Math.min(1.45, -a))) / halfU
    }
    AIR.uHorizon.value = horizon
    AIR.uLensHalf.value.set(halfU, halfV)
    AIR.uTurn.value = this.azimuth
    AIR.uAirTime.value = this.skyTime % 3600
    const hz = Math.min(horizon, 0.95)
    AIR.uSun.value.set(aside(this.sunAz), Math.min(hz + Math.max(-0.12, this.sunElev) * 0.75, 0.9), 0.085, this.sunSeen)
    AIR.uSunGlow.value = this.sunHaze
    const moonY = Math.min(hz + Math.max(0, -this.sunElev) * 0.42, 0.88)
    AIR.uMoon.value.set(aside(this.moonAz), moonY, 0.066, this.moonSeen)
    AIR.uMoonGlow.value = this.moonSeen

    const D = 30
    const halfH = halfV * D
    const halfW = halfH * this.camera.aspect
    const sl = this.sleighMesh
    if (sl && this.sleighLife > 0) {
      const t = 1 - this.sleighLife / this.sleighDur
      const x = (t * 2.5 - 1.25) * halfW
      const arc = Math.sin(t * Math.PI) * 0.12
      sl.position.set(x, halfH * (Math.min(hz, 0.74) + arc), -D)
      sl.scale.setScalar((halfH * 0.62) / 11)
      const fade = smoothstep(0, 0.12, t) * (1 - smoothstep(0.88, 1, t))
      ;(sl.material as MeshBasicMaterial).opacity = fade
      sl.visible = fade > 0.01
    } else if (sl && sl.visible) {
      sl.visible = false
    }

  }

  photo = false
  private fovTarget = FOV
  private polarTarget: number | null = null
  private beforePhoto = { polar: 0, distance: 0 }
  private lensAt = 0

  setPhoto(on: boolean): void {
    if (on === this.photo) return
    this.photo = on
    if (on) {
      this.beforePhoto = { polar: this.polar, distance: this.distance }
      this.fovTarget = PHOTO_FOV
      this.polarTarget = this.camera.aspect < 1 ? PHOTO_POLAR_PORTRAIT : PHOTO_POLAR
      this.distance = BASE_ZOOM
    } else {
      this.fovTarget = FOV
      this.polarTarget = this.beforePhoto.polar
      this.distance = this.beforePhoto.distance
    }
  }

  private easeLens(): void {
    const now = performance.now()
    const dt = Math.min(0.25, (now - this.lensAt) / 1000)
    this.lensAt = now
    const k = 1 - Math.exp(-dt * 9)
    if (this.polarTarget !== null) {
      this.polar += (this.polarTarget - this.polar) * k
      if (Math.abs(this.polarTarget - this.polar) < 0.002) {
        this.polar = this.polarTarget
        this.polarTarget = null
      }
    }
    const tilt = this.photo ? 1 : 0
    this.pipeline.look.tilt += (tilt - this.pipeline.look.tilt) * k
    const df = this.fovTarget - this.camera.fov
    if (df === 0) return
    this.camera.fov = Math.abs(df) < 0.02 ? this.fovTarget : this.camera.fov + df * k
    this.camera.updateProjectionMatrix()
  }

  get quality(): string {
    return this.pipeline.tier.label
  }

  pace(ms: number): void {
    if (!this.governor.feed(ms)) return
    this.applyTier()
    this.resize()
  }

  private frames = 0

  render(): void {
    this.fitShadow()
    this.renderer.shadowMap.needsUpdate = this.frames++ % this.pipeline.tier.shadowEvery === 0
    this.renderer.info.reset()
    this.pipeline.render()
  }
}
