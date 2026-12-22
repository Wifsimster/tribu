import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  DepthTexture,
  HalfFloatType,
  LinearFilter,
  Mesh,
  NearestFilter,
  NoBlending,
  OrthographicCamera,
  RGBAFormat,
  RGFormat,
  Scene,
  ShaderMaterial,
  UnsignedByteType,
  UnsignedIntType,
  Vector2,
  Vector4,
  WebGLRenderTarget,
} from 'three'
import type { IUniform, PerspectiveCamera, Texture, WebGLRenderer } from 'three'
import type { Quality } from './quality'
import {
  AO_BLUR_FRAG,
  AO_FRAG,
  BLOOM_DOWN_FRAG,
  BLOOM_UP_FRAG,
  COMPOSITE_FRAG,
  ECHO_FRAG,
  FULLSCREEN_VERT,
  TILT_FRAG,
} from './shaders'
import { SEA } from './water'

type Uniforms = Record<string, IUniform>

function triangle(): BufferGeometry {
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))
  return geo
}

function pass(fragmentShader: string, uniforms: Uniforms, defines: Record<string, number> = {}): ShaderMaterial {
  return new ShaderMaterial({
    vertexShader: FULLSCREEN_VERT,
    fragmentShader,
    uniforms,
    defines,
    depthTest: false,
    depthWrite: false,
    blending: NoBlending,
  })
}

export class Pipeline {
  readonly look = {
    aoRadius: 1.5,
    aoStrength: 1,
    bloom: 0.55,
    vignette: 1,
    tilt: 0,
    fogNear: 1e4,
    fogFar: 2e4,
    night: 0,
    warmth: 0,
  }

  private readonly quad: Mesh
  private readonly stage = new Scene()
  private readonly eye = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private readonly colorType: typeof HalfFloatType | typeof UnsignedByteType

  private sceneTarget: WebGLRenderTarget | null = null
  private aoTarget: WebGLRenderTarget | null = null
  private aoSmooth: WebGLRenderTarget | null = null
  private echo: WebGLRenderTarget | null = null
  private bloom: WebGLRenderTarget[] = []
  private tiltTargets: [WebGLRenderTarget, WebGLRenderTarget] | null = null

  private readonly ao: ShaderMaterial
  private readonly aoBlur: ShaderMaterial
  private readonly echoCopy: ShaderMaterial
  private readonly down: ShaderMaterial
  private readonly downFirst: ShaderMaterial
  private readonly up: ShaderMaterial
  private readonly tiltX: ShaderMaterial
  private readonly tiltY: ShaderMaterial
  private readonly composite: ShaderMaterial
  private readonly size = new Vector2()

  constructor(
    private readonly renderer: WebGLRenderer,
    private readonly scene: Scene,
    private readonly camera: PerspectiveCamera,
    private quality: Quality,
  ) {
    const ext = renderer.extensions
    this.colorType =
      ext.has('EXT_color_buffer_float') || ext.has('EXT_color_buffer_half_float') ? HalfFloatType : UnsignedByteType
    this.quad = new Mesh(triangle())
    this.quad.frustumCulled = false
    this.stage.add(this.quad)
    this.stage.matrixWorldAutoUpdate = false

    const lens = { value: new Vector4() }
    const planes = { value: new Vector2() }
    this.ao = pass(AO_FRAG, {
      tDepth: { value: null },
      uLens: lens,
      uPlanes: planes,
      uSize: { value: new Vector2() },
      uRadius: { value: 1 },
      uPixels: { value: 1 },
    })
    this.aoBlur = pass(AO_BLUR_FRAG, { tAo: { value: null }, uTexel: { value: new Vector2() } })
    this.echoCopy = pass(ECHO_FRAG, { tScene: { value: null }, tDepth: { value: null }, uPlanes: planes, uTexel: { value: new Vector2() } })
    this.downFirst = pass(BLOOM_DOWN_FRAG, { tSource: { value: null }, uTexel: { value: new Vector2() } }, { FIRST: 1 })
    this.down = pass(BLOOM_DOWN_FRAG, { tSource: { value: null }, uTexel: { value: new Vector2() } })
    this.up = pass(BLOOM_UP_FRAG, { tSource: { value: null }, uTexel: { value: new Vector2() } })
    this.up.blending = AdditiveBlending
    this.up.transparent = true

    const shared: Uniforms = {
      tScene: { value: null },
      tDepth: { value: null },
      tAo: { value: null },
      uPlanes: planes,
      uAoTexel: { value: new Vector2() },
      uAoStrength: { value: 1 },
      uFog: { value: new Vector2() },
    }
    const focus = { value: new Vector4(0.5, 0.12, 0.3, 2.6) }
    this.tiltX = pass(TILT_FRAG, { ...shared, uDir: { value: new Vector2() }, uFocus: focus })
    this.tiltY = pass(TILT_FRAG, { tScene: { value: null }, uDir: { value: new Vector2() }, uFocus: focus })
    this.composite = pass(COMPOSITE_FRAG, {
      ...shared,
      tBloom: { value: null },
      uBloomTexel: { value: new Vector2() },
      uBloom: { value: 0 },
      uVignette: { value: 1 },
      uPhoto: { value: 0 },
      uNight: { value: 0 },
      uWarmth: { value: 0 },
    })
  }

  get tier(): Quality {
    return this.quality
  }

  setQuality(q: Quality): void {
    this.quality = q
    this.resize()
  }

  resize(): void {
    this.release()
    this.renderer.getDrawingBufferSize(this.size)
    const w = Math.max(1, this.size.x)
    const h = Math.max(1, this.size.y)
    const q = this.quality
    const depth = new DepthTexture(w, h, UnsignedIntType)
    depth.minFilter = depth.magFilter = NearestFilter
    this.sceneTarget = new WebGLRenderTarget(w, h, {
      type: this.colorType,
      format: RGBAFormat,
      minFilter: LinearFilter,
      magFilter: LinearFilter,
      samples: q.samples,
      depthTexture: depth,
      stencilBuffer: false,
      generateMipmaps: false,
    })
    if (this.withAo) {
      const make = (): WebGLRenderTarget => this.flat(Math.ceil(w / 2), Math.ceil(h / 2), RGFormat, NearestFilter)
      this.aoTarget = make()
      this.aoSmooth = make()
      this.ao.defines = { SLICES: q.aoSlices, STEPS: q.aoSteps }
      this.ao.needsUpdate = true
    }
    this.define(this.composite, 'AO', this.withAo)
    this.define(this.tiltX, 'AO', this.withAo)
    if (q.reflections && this.colorType === HalfFloatType)
      this.echo = this.flat(Math.ceil(w / 2), Math.ceil(h / 2), RGBAFormat, LinearFilter)
    SEA.tEcho.value = this.echo?.texture ?? null
    SEA.uEcho.value = 0
    if (this.withBloom)
      for (let i = 0; i < q.bloomLevels; i++) {
        const k = 2 ** (i + 1)
        if (Math.min(w, h) / k < 4) break
        this.bloom.push(this.flat(Math.ceil(w / k), Math.ceil(h / k), RGBAFormat, LinearFilter))
      }
    this.define(this.composite, 'BLOOM', this.bloom.length > 0)
  }

  render(): void {
    if (!this.sceneTarget) this.resize()
    const target = this.sceneTarget!
    const r = this.renderer
    r.setRenderTarget(target)
    r.render(this.scene, this.camera)

    this.readCamera()
    if (this.withAo) {
      this.set(this.ao, 'tDepth', target.depthTexture)
      ;(this.ao.uniforms.uSize!.value as Vector2).set(target.width, target.height)
      this.draw(this.ao, this.aoTarget)
      this.set(this.aoBlur, 'tAo', this.aoTarget!.texture)
      this.texel(this.aoBlur, 'uTexel', this.aoTarget!)
      this.draw(this.aoBlur, this.aoSmooth)
    }

    if (this.echo) {
      this.set(this.echoCopy, 'tScene', target.texture)
      this.set(this.echoCopy, 'tDepth', target.depthTexture)
      this.texel(this.echoCopy, 'uTexel', target)
      this.draw(this.echoCopy, this.echo)
      SEA.uEchoView.value.copy(this.camera.matrixWorldInverse)
      SEA.uEchoProj.value.copy(this.camera.projectionMatrix)
      SEA.uEcho.value = 1
    }

    let color: Texture = target.texture
    this.bindScene(this.composite, color)
    if (this.look.tilt > 0.01) color = this.drawTilt(color)
    else this.dropTilt()
    this.define(this.composite, 'AO', this.withAo && color === target.texture)
    this.set(this.composite, 'tScene', color)

    if (this.bloom.length > 0) this.drawBloom(color)

    this.set(this.composite, 'uVignette', this.look.vignette)
    this.set(this.composite, 'uPhoto', this.look.tilt)
    this.set(this.composite, 'uNight', this.look.night)
    this.set(this.composite, 'uWarmth', this.look.warmth)
    this.draw(this.composite, null)
  }

  private get withAo(): boolean {
    return this.quality.aoSlices > 0 && this.colorType === HalfFloatType
  }

  private get withBloom(): boolean {
    return this.quality.bloomLevels > 1 && this.colorType === HalfFloatType
  }

  private readCamera(): void {
    const c = this.camera
    const tan = Math.tan((c.fov * Math.PI) / 360)
    const u = this.ao.uniforms
    ;(u.uLens!.value as Vector4).set(2 * tan * c.aspect, 2 * tan, -tan * c.aspect, -tan)
    ;(u.uPlanes!.value as Vector2).set(c.near, c.far)
    u.uRadius!.value = this.look.aoRadius
    u.uPixels!.value = this.size.y / (2 * tan)
  }

  private bindScene(m: ShaderMaterial, color: Texture): void {
    const t = this.sceneTarget!
    this.set(m, 'tScene', color)
    this.set(m, 'tDepth', t.depthTexture)
    this.set(m, 'uAoStrength', this.look.aoStrength)
    ;(m.uniforms.uFog!.value as Vector2).set(this.look.fogNear, this.look.fogFar)
    if (!this.aoSmooth) return
    this.set(m, 'tAo', this.aoSmooth.texture)
    this.texel(m, 'uAoTexel', this.aoSmooth)
  }

  private drawTilt(color: Texture): Texture {
    const w = this.size.x
    const h = this.size.y
    if (!this.tiltTargets)
      this.tiltTargets = [this.flat(w, h, RGBAFormat, LinearFilter), this.flat(w, h, RGBAFormat, LinearFilter)]
    const [a, b] = this.tiltTargets
    const reach = this.renderer.getPixelRatio() * this.look.tilt
    ;(this.tiltX.uniforms.uDir!.value as Vector2).set(reach / w, 0)
    ;(this.tiltY.uniforms.uDir!.value as Vector2).set(0, reach / h)
    this.set(this.tiltX, 'tScene', color)
    this.draw(this.tiltX, a)
    this.set(this.tiltY, 'tScene', a.texture)
    this.draw(this.tiltY, b)
    return b.texture
  }

  private dropTilt(): void {
    for (const t of this.tiltTargets ?? []) t.dispose()
    this.tiltTargets = null
  }

  private drawBloom(color: Texture): void {
    let from = color
    let fromSize = this.sceneTarget!
    this.bloom.forEach((to, i) => {
      const m = i === 0 ? this.downFirst : this.down
      this.set(m, 'tSource', from)
      this.texel(m, 'uTexel', fromSize)
      this.draw(m, to)
      from = to.texture
      fromSize = to
    })
    for (let i = this.bloom.length - 1; i > 1; i--) {
      this.set(this.up, 'tSource', this.bloom[i]!.texture)
      this.texel(this.up, 'uTexel', this.bloom[i]!)
      this.draw(this.up, this.bloom[i - 1]!, false)
    }
    const out = this.bloom[Math.min(1, this.bloom.length - 1)]!
    this.set(this.composite, 'tBloom', out.texture)
    this.texel(this.composite, 'uBloomTexel', out)
    this.set(this.composite, 'uBloom', this.look.bloom / Math.max(1, this.bloom.length - 1))
  }

  private draw(m: ShaderMaterial, to: WebGLRenderTarget | null, clear = true): void {
    const r = this.renderer
    const was = r.autoClear
    r.autoClear = clear && m.blending === NoBlending && to !== null
    this.quad.material = m
    r.setRenderTarget(to)
    r.render(this.stage, this.eye)
    r.autoClear = was
  }

  private flat(w: number, h: number, format: typeof RGBAFormat | typeof RGFormat, filter: typeof LinearFilter | typeof NearestFilter): WebGLRenderTarget {
    return new WebGLRenderTarget(w, h, {
      type: this.colorType,
      format,
      minFilter: filter,
      magFilter: filter,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    })
  }

  private set(m: ShaderMaterial, name: string, value: unknown): void {
    m.uniforms[name]!.value = value
  }

  private texel(m: ShaderMaterial, name: string, of: WebGLRenderTarget): void {
    ;(m.uniforms[name]!.value as Vector2).set(1 / of.width, 1 / of.height)
  }

  private define(m: ShaderMaterial, name: string, on: boolean): void {
    const has = m.defines[name] !== undefined
    if (has === on) return
    if (on) m.defines[name] = 1
    else delete m.defines[name]
    m.needsUpdate = true
  }

  private release(): void {
    this.sceneTarget?.depthTexture?.dispose()
    for (const t of [this.sceneTarget, this.aoTarget, this.aoSmooth, this.echo, ...this.bloom]) t?.dispose()
    this.sceneTarget = this.aoTarget = this.aoSmooth = this.echo = null
    this.bloom = []
    this.dropTilt()
  }
}
