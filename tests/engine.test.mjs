import { test } from 'node:test'
import assert from 'node:assert/strict'

const { Governor, TIERS, firstTier, tierNamed } = await import('../src/render/engine/quality.ts')
const { tone, untone } = await import('../src/render/engine/tone.ts')
const { shoreField, SHORE_REACH } = await import('../src/render/engine/shore.ts')
const { cloudGeometry } = await import('../src/render/engine/clouds.ts')
const { waterline } = await import('../src/render/engine/waterline.ts')
const { plantInWind } = await import('../src/render/engine/wind.ts')
const { groundMaterial } = await import('../src/render/engine/ground-material.ts')
const { BoxGeometry, InstancedMesh, MeshToonMaterial, ShaderLib, SphereGeometry } = await import('three')
const { mergeGeometries } = await import('three/examples/jsm/utils/BufferGeometryUtils.js')
const { PALETTE } = await import('../src/render/palette.ts')

const warm = (g, ms = 16) => {
  for (let t = 0; t <= Governor.WARMUP_MS; t += ms) assert.equal(g.feed(ms), false)
}
const run = (g, ms, windows) => {
  let drops = 0
  for (let i = 0; i < windows * Governor.WINDOW; i++) if (g.feed(ms)) drops++
  return drops
}

test('qualité : un appareil à 60 images par seconde garde son palier', () => {
  const g = new Governor(0)
  warm(g)
  assert.equal(run(g, 16.7, 40), 0)
  assert.equal(g.current, 0)
})

test('qualité : une lenteur installée descend d’un palier à la fois, jamais sous le dernier', () => {
  const g = new Governor(0)
  warm(g, 40)
  assert.equal(run(g, 40, Governor.STRIKES), 1)
  assert.equal(g.current, 1)
  run(g, 34, 200)
  assert.equal(g.current, TIERS.length - 1)
  assert.equal(run(g, 34, 50), 0)
})

test('qualité : une cadence bridée par le système rend son palier à l’appareil', () => {
  const g = new Governor(1)
  warm(g, 33.3)
  assert.equal(run(g, 33.3, 200), TIERS.length - 1)
  assert.equal(g.current, 1)
  assert.equal(run(g, 33.3, 200), 0)
})

test('qualité : un à-coup ou un retour d’onglet ne coûte pas de palier', () => {
  const g = new Governor(0)
  warm(g)
  for (let w = 0; w < 30; w++) {
    run(g, 16, 1)
    for (let i = 0; i < 8; i++) assert.equal(g.feed(60), false)
    assert.equal(g.feed(90_000), false)
  }
  assert.equal(g.current, 0)
})

test('qualité : un appareil à trois images par seconde finit au dernier palier en moins d’une minute et demie', () => {
  const g = new Governor(0)
  let ms = 0
  while (g.current < TIERS.length - 1 && ms < 90_000) {
    const pace = 330 - g.current * 60
    g.feed(pace)
    ms += pace
  }
  assert.equal(g.current, TIERS.length - 1)
})

test('qualité : après avoir rendu le palier, une vraie lenteur le fait redescendre', () => {
  const g = new Governor(0)
  warm(g, 33.3)
  assert.equal(run(g, 33.3, 200), TIERS.length)
  assert.equal(g.current, 0)
  assert.equal(run(g, 33.3, 100), 0)
  for (let i = 0; i < 2000; i++) g.feed(g.current === 0 ? 60 : 18)
  assert.equal(g.current, 1)
})

test('qualité : un palier qui a tenu devient le point de retour', () => {
  const g = new Governor(0)
  warm(g, 40)
  run(g, 40, Governor.STRIKES)
  assert.equal(g.current, 1)
  warm(g)
  assert.equal(run(g, 16.7, 5), 0)
  run(g, 30, 200)
  assert.equal(g.current, 1)
})

test('qualité : ?q= fige le palier et ignore un nom inconnu', () => {
  assert.equal(tierNamed('sobre'), 2)
  assert.equal(tierNamed('ultra'), null)
  assert.equal(tierNamed(null), null)
  const g = new Governor(0, true)
  assert.equal(run(g, 90, 50), 0)
  assert.equal(firstTier(false), 0)
  assert.equal(firstTier(true), 1)
})

test('qualité : chaque palier coûte au plus autant que le précédent', () => {
  for (let i = 1; i < TIERS.length; i++)
    for (const k of ['maxDpr', 'samples', 'aoSlices', 'aoSteps', 'bloomLevels', 'shadowSize'])
      assert.ok(TIERS[i][k] <= TIERS[i - 1][k], `${TIERS[i].label}.${k}`)
})

test('ton : untone puis ACES rend la couleur de la palette à l’écran', () => {
  for (const name of ['sky', 'haze', 'water', 'waterDeep', 'sand', 'grass']) {
    const want = PALETTE[name]
    const got = tone(untone(want.clone()))
    for (const c of ['r', 'g', 'b']) {
      assert.ok(untone(want.clone())[c] >= 0, `${name}.${c} négatif`)
      assert.ok(Math.abs(got[c] - want[c]) < 0.02, `${name}.${c} : ${got[c]} pour ${want[c]}`)
    }
  }
})

test('rivage : la distance est exacte, signée et bornée', () => {
  const half = 4
  const corner = [[-half, -half], [half, -half], [half, half], [-half, half]]
  const edges = corner.map(([ax, az], i) => {
    const [bx, bz] = corner[(i + 1) % 4]
    return { ax, az, bx, bz, beach: i === 0 }
  })
  const span = half + SHORE_REACH + 0.5
  const f = shoreField(edges, span, (x, z) => Math.abs(x) < half && Math.abs(z) < half, 128)
  const step = (2 * span) / f.size
  for (let k = 0; k < f.dist.length; k += 7) {
    const x = ((k % f.size) + 0.5) * step - span
    const z = (Math.floor(k / f.size) + 0.5) * step - span
    const out = Math.hypot(Math.max(Math.abs(x) - half, 0), Math.max(Math.abs(z) - half, 0))
    const want = out > 0 ? Math.min(out, SHORE_REACH) : Math.max(Math.abs(x), Math.abs(z)) - half
    assert.ok(Math.abs(f.dist[k] - want) < 1e-3, `(${x.toFixed(2)}, ${z.toFixed(2)}) : ${f.dist[k]} pour ${want}`)
  }
  const at = (x, z) => Math.floor((z + span) / step) * f.size + Math.floor((x + span) / step)
  assert.ok(f.beach[at(0, -half - 1)] > 0.8, 'le côté plage est une plage')
  assert.ok(f.beach[at(0, half + 1)] < 0.1, 'le côté opposé est une falaise')
})

test('nuages : base plate et budget de triangles tenu', () => {
  const pos = cloudGeometry().attributes.position
  assert.ok(pos.count / 3 < 320, `${pos.count / 3} triangles`)
  let low = Infinity
  for (let i = 0; i < pos.count; i++) low = Math.min(low, pos.getY(i))
  assert.ok(low >= -0.19)
})

test('flottaison : la coupe suit la coque au ras de l’eau, pas sa boîte englobante', () => {
  const raft = waterline(new BoxGeometry(4, 0.4, 2).translate(1, 0.1, -0.5))
  assert.ok(Math.abs(raft.halfX - 2) < 1e-6 && Math.abs(raft.halfZ - 1) < 1e-6)
  assert.ok(Math.abs(raft.x - 1) < 1e-6 && Math.abs(raft.z + 0.5) < 1e-6)
  assert.equal(raft.boxy, true)
  const hull = waterline(new SphereGeometry(1, 24, 16).scale(2, 0.5, 1), -0.4)
  assert.ok(hull.halfX < 1.3 && hull.halfX > 1)
  assert.equal(hull.boxy, false)
  const pole = mergeGeometries([new BoxGeometry(4, 0.4, 2), new BoxGeometry(0.05, 2, 0.05).translate(0, 0, 3)])
  assert.ok(Math.abs(waterline(pole).halfZ - 1) < 1e-6)
  assert.ok(waterline(new BoxGeometry(2, 0.4, 2), 5).halfX > 0)
})

const compiled = (mat, lib) => {
  const shader = { uniforms: {}, vertexShader: lib.vertexShader, fragmentShader: lib.fragmentShader }
  mat.onBeforeCompile(shader)
  return shader
}

test('vent : l’arbre et son ombre reçoivent la même déformation, sans perdre le réglage d’origine', () => {
  const mat = new MeshToonMaterial()
  let kept = 0
  mat.onBeforeCompile = () => kept++
  const mesh = new InstancedMesh(new BoxGeometry(), mat, 1)
  plantInWind(mesh, { foot: -1, height: 2, give: 0.4 })
  const tree = compiled(mat, ShaderLib.toon)
  const shadow = compiled(mesh.customDepthMaterial, ShaderLib.depth)
  assert.equal(kept, 1)
  const push = (s) => s.vertexShader.match(/vec2 root[\s\S]*?#endif/)?.[0]
  assert.ok(push(tree))
  assert.equal(push(tree), push(shadow))
  assert.equal(tree.uniforms.uTime, shadow.uniforms.uTime)
  let freed = false
  mesh.customDepthMaterial.addEventListener('dispose', () => (freed = true))
  mat.dispose()
  assert.ok(freed)
})

test('sol : les morceaux de shader remplacés existent toujours dans three.js', () => {
  const ground = compiled(groundMaterial(1, 0.88), ShaderLib.lambert)
  for (const piece of ['float wet =', 'float inset =', 'float bounce =', 'varying vec3 vGround;']) assert.ok(ground.fragmentShader.includes(piece), piece)
  assert.ok(ground.vertexShader.includes('vGround = position;'))
})
