import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { MODEL_IDS, PART_IDS, STEPS, type CockpitId, type ModelId, type PartId } from './catalog'
import { against, hostFor, sound, toggled } from './fit'

const MODEL_URLS = import.meta.glob<string>('./assets/models/*.glb', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
})
const modelUrl = (id: ModelId) => MODEL_URLS[`./assets/models/${id}.glb`]!
for (const id of MODEL_IDS) if (!modelUrl(id)) throw new Error(`src/assets/models/${id}.glb is missing`)

type Mesh = T.Mesh<T.BufferGeometry, T.Material>
export type Viewer = Awaited<ReturnType<typeof createViewer>>

export async function createViewer(
  canvas: HTMLCanvasElement,
  parts: readonly PartId[],
  onChange: (on: PartId[], loading: PartId[]) => void,
) {
  const meshes: Mesh[] = []
  const stage = canvas.parentElement!,
    gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  gl.toneMapping = T.NeutralToneMapping
  gl.shadowMap.enabled = true
  gl.shadowMap.type = T.PCFShadowMap
  gl.shadowMap.autoUpdate = false
  gl.shadowMap.needsUpdate = true
  const scene = new T.Scene()
  scene.background = new T.Color('#e9ebed')
  scene.environment = new T.PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.75
  const cam = new T.PerspectiveCamera(24, 1, 0.05, 40),
    ctl = new OrbitControls(cam, gl.domElement)
  ctl.enablePan = false
  ctl.minDistance = 0.6
  ctl.maxDistance = 16
  const render = () => gl.render(scene, cam)
  let frameAsked = 0
  const draw = () => {
    frameAsked ||= requestAnimationFrame(() => {
      frameAsked = 0
      render()
    })
  }
  ctl.addEventListener('change', draw)
  const tone = (color: string, roughness: number, metalness: number) =>
      new T.MeshStandardMaterial({
        color,
        roughness,
        metalness,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }),
    line = new T.LineBasicMaterial({ color: '#0b0c0d', transparent: true, opacity: 0.55 })
  const HOUSING = tone('#575a5e', 0.5, 0.3),
    PROFILE = tone('#4b4e52', 0.45, 0.4)
  const tones: [RegExp, T.Material][] = [
    [/^sc3\w+_accent/, tone('#f07800', 0.5, 0)],
    [/^(g923|trophy|challenge|rsw|rsp)_accent/, tone('#0a9fd8', 0.5, 0)],
    [/^p1v2_accent|^gtdx_marker_accent/, tone('#1f5fd6', 0.5, 0)],
    [/^csf1_carbon/, tone('#343941', 0.35, 0.3)],
    [/^csp3_accent/, tone('#b8202c', 0.4, 0.3)],
    [/accent/, tone('#ffc800', 0.5, 0)],
    [
      /_cap|_covers|treqp_mat|grip|_pad|_heel|rubber|feet|slots|seams|belt|end_caps|corner_brackets/,
      tone('#2c2d2f', 0.8, 0),
    ],
    [
      /bolts|_nut|j\d_pin|(tray|treq.)_\w*(joint|bolt|screws)|screws|pins|damper|_rod|shaft|flange|lever|t3pa_heads|lg_heads|hgp_(ports|marks)|slide|(clutch|brake|throttle)_arm|^ws_bolts/,
      tone('#aab0b6', 0.3, 0.9),
    ],
    [/^(gt|csl)?seat_(cover|shell|cushion)|_fabric/, tone('#45474b', 0.62, 0)],
    [/^(cgt|cslc)_/, tone('#36383b', 0.5, 0.3)],
    [/^((gt|csl)?seat|pivot|wheel|pedal)_/, HOUSING],
  ]
  const k = Math.PI / 180,
    named = (o: RegExp) => meshes.filter((m) => o.test(m.userData.n)),
    at = (x: number, y: number, z = 0) => new T.Vector3(x, z, -y).divideScalar(1000)
  const HOMES: [RegExp, T.Object3D][] = []
  const homeOf = (i: ModelId, m: Mesh) => HOME[i] ?? HOMES.find(([o]) => o.test(m.userData.n))?.[1] ?? scene
  const inner = (p: T.Object3D) => {
    const g = new T.Group()
    p.add(g)
    return g
  }
  const MOUNTS = {
    wheel: inner(scene),
    pedals: inner(scene),
    hbp: inner(scene),
    sgp: inner(scene),
    hgp: inner(scene),
    seat: inner(scene),
  }
  const r5 = inner(MOUNTS.wheel),
    rims = inner(MOUNTS.wheel),
    t300 = inner(MOUNTS.wheel),
    g29 = inner(MOUNTS.wheel),
    t3pa = inner(MOUNTS.pedals),
    lg = inner(MOUNTS.pedals),
    lite = inner(MOUNTS.pedals),
    fan = inner(MOUNTS.pedals)
  const gtseat = inner(MOUNTS.seat)
  const edge = (x: number, z: number, a: number, y = 290) =>
      new T.Matrix4().makeRotationZ(-a * k).setPosition(at(x, y, z)),
    K = 0.9152,
    DROP = 149 * (1 - K)
  interface Frame {
    at: Partial<Record<keyof typeof MOUNTS, T.Matrix4>>
    gtseat?: T.Matrix4
    along?: [T.Object3D, mm: number, tilt: number, left?: number][]
  }
  const FRAMES: Record<CockpitId, Frame> = {
    gt1: {
      at: {
        wheel: edge(777 - DROP, 701 + DROP * Math.tan(9.1 * k), 9.1),
        pedals: edge(1290, 252, -4.2),
        hbp: edge(558.05, 509, 0, -35.73),
        sgp: edge(544.65, 509, 0, 56.575),
        hgp: edge(550, 509, 0, 90.15),
        seat: edge(52, 140, 0),
      },
    },
    ws: {
      at: {
        wheel: edge(602, 781, 5),
        pedals: edge(1152, 192, -11),
        hbp: edge(391.3, 594, 0, -191.8),
        hgp: edge(391.6, 594, 0, -100.8),
      },
      along: [
        [r5, 12.9, 9.1],
        [t300, -13.6, 9.1],
        [g29, -12, 9.1],
        [t3pa, -48.6, -4.2],
        [lg, -5.2, -4.2],
        [fan, -76.6, -4.2],
      ],
    },
    trophy: {
      at: { wheel: edge(764, 612, 5), pedals: edge(1322, 135, -10) },
      along: [
        [t3pa, 28, -4.2],
        [lg, 0, -4.2, -9],
      ],
    },
    challenge: {
      at: { wheel: edge(764, 704, 5), pedals: edge(1289, 162, -18) },
      along: [
        [t3pa, 71, -4.2],
        [lg, 80, -4.2],
        [lite, 80, -4.2],
        [fan, 40, -4.2],
      ],
    },
    cgt: {
      at: { wheel: edge(764, 603, 5), pedals: edge(1378, 218, -12), seat: edge(185.9, 64.7, -5.51) },
      along: [
        [t3pa, 10, -4.2],
        [lg, 0, -4.2, -5],
      ],
      gtseat: edge(183.1, 68.8, -3.95),
    },
    cslc: {
      at: { wheel: edge(764, 668, 5), pedals: edge(1287, 240, -14), seat: edge(56, 149, 0) },
      along: [
        [t3pa, -9, -4.2],
        [lg, -37, -4.2],
      ],
    },
  }
  const HALVES = [1, -1].map((side) => {
    const g = inner(scene)
    HOMES.push([new RegExp(`^(cgt|cslc)_seat_.*_${side > 0 ? 'L' : 'R'}$`), g])
    return [side, g] as const
  })
  const along = (g: T.Object3D, mm: number, a: number, left = 0) =>
    g.position.set(mm * Math.cos(a * k), -mm * Math.sin(a * k), -left).divideScalar(1000)
  const SHAFTS: Partial<Record<PartId, [along: number, up: number]>> = {
    r9: [-26.7, 0],
    rs50: [40.3, 19],
    csdd: [40.1, 22.8],
    csldd: [26.4, 23],
  }
  function carry(rig: CockpitId) {
    for (const i of Object.keys(MOUNTS) as (keyof typeof MOUNTS)[]) {
      const g = MOUNTS[i],
        to = FRAMES[rig].at[i]
      ;(to?.clone().multiply(FRAMES.gt1.at[i]!.clone().invert()) ?? new T.Matrix4()).decompose(
        g.position,
        g.quaternion,
        g.scale,
      )
    }
    for (const g of [r5, t300, g29, t3pa, lg, lite, fan]) g.position.set(0, 0, 0)
    for (const a of FRAMES[rig].along ?? []) along(...a)
    const shaft = SHAFTS[[...on].find((i) => SHAFTS[i])!]
    if (shaft) {
      along(rims, shaft[0], 9.1)
      rims.position.add(new T.Vector3(Math.sin(9.1 * k), Math.cos(9.1 * k), 0).multiplyScalar(shaft[1] / 1000))
    } else rims.position.copy(r5.position)
    const slim = on.has('seat') || on.has('gtseat')
    for (const [side, g] of HALVES) {
      const hole = at(197, 290 + side * 226),
        flush = rig === 'cgt' && on.has('gtseat')
      g.rotation.y = flush ? side * 1.58 * k : 0
      g.position.copy(hole).sub(hole.applyEuler(g.rotation))
      g.position.z -= (side * (flush ? 1 : rig === 'cslc' && slim ? -35 : 0)) / 1000
    }
    const own = FRAMES[rig].gtseat,
      drawn = FRAMES.gt1.at.seat!
    ;(own
      ? drawn.clone().multiply(FRAMES[rig].at.seat!.clone().invert()).multiply(own).multiply(drawn.clone().invert())
      : new T.Matrix4()
    ).decompose(gtseat.position, gtseat.quaternion, gtseat.scale)
  }
  const HOME: Partial<Record<ModelId, T.Object3D>> = {
    r9: MOUNTS.wheel,
    sc3pro: MOUNTS.wheel,
    sc3sport: MOUNTS.wheel,
    rs50: MOUNTS.wheel,
    csdd: MOUNTS.wheel,
    csldd: MOUNTS.wheel,
    r5,
    t300,
    g29,
    g923: g29,
    es: rims,
    cs: rims,
    rsw: rims,
    csf1: rims,
    p1v2: rims,
    gtdx: rims,
    crp2: MOUNTS.pedals,
    clutch: MOUNTS.pedals,
    lite,
    t3pa,
    lg,
    rsp: fan,
    csp3: fan,
    cslp: fan,
    hbp: MOUNTS.hbp,
    sgp: MOUNTS.sgp,
    hgp: MOUNTS.hgp,
    seat: MOUNTS.seat,
    gtseat,
    cslseat: MOUNTS.seat,
  }
  const OWN = Object.fromEntries(MODEL_IDS.map((i) => [i, []])) as unknown as Record<ModelId, Mesh[]>
  const on = new Set<PartId>()
  const frame = () => STEPS.Cockpit.find((i) => on.has(i)) ?? 'gt1',
    gt1 = () => frame() === 'gt1'
  function set(parts: readonly PartId[]) {
    on.clear()
    for (const i of parts) on.add(i)
    apply()
  }
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),
    loading = new Set<PartId>()
  async function prepare(i: ModelId) {
    const { scene: model } = await loader.loadAsync(modelUrl(i))
    model.updateMatrixWorld(true)
    const own = model.getObjectsByProperty('isMesh', true) as Mesh[]
    for (const m of own) {
      const n: string = (m.userData.n = m.name || m.parent!.name),
        soft = /^(gt|csl)?seat_(cover|shell|cushion|seams)/.test(n)
      m.material = tones.find((t) => t[0].test(n))?.[1] ?? (i === 'gt1' ? PROFILE : HOUSING)
      m.castShadow = m.receiveShadow = true
      if (!/^(gt|csl)?seat_cushion/.test(n)) m.add(new T.LineSegments(new T.EdgesGeometry(m.geometry, soft ? 70 : 35), line))
    }
    return own
  }
  async function need(parts: Iterable<PartId>) {
    const ids = new Set<ModelId>(parts)
    if (ids.has('hbp') || ids.has('sgp') || ids.has('hgp')) ids.add('plate')
    const missing = [...ids].filter((i) => !OWN[i].length),
      models = await Promise.all(missing.map(prepare))
    if (!missing.length) return
    missing.forEach((i, at) => {
      for (const m of models[at]!) {
        m.matrixWorld.decompose(m.position, m.quaternion, m.scale)
        homeOf(i, m).add(m)
      }
      OWN[i].push(...models[at]!)
      meshes.push(...models[at]!)
    })
    apply()
  }
  let queue: Promise<unknown> = Promise.resolve()
  function inTurn(job: () => Promise<void>): Promise<void> {
    const done = queue.then(job)
    queue = done.catch(() => {})
    return done
  }
  async function fetchAll(parts: PartId[], show = parts) {
    for (const i of show) if (!OWN[i].length) loading.add(i)
    const slow = setTimeout(report, 100)
    try {
      await need(parts)
    } finally {
      clearTimeout(slow)
      loading.clear()
      report()
    }
  }
  function toggle(i: PartId): Promise<void> {
    return inTurn(async () => {
      if (!on.has(i)) {
        if (against(i, [...on]).length) return
        const host = hostFor(i, [...on])
        await fetchAll(host ? [host, i] : [i], [i])
      }
      set(toggled(i, [...on]))
      refit()
      report()
    })
  }
  function open(parts: readonly PartId[]): Promise<void> {
    return inTurn(async () => {
      const next = sound(parts)
      await fetchAll(next)
      set(next)
      refit()
      rest(0)
      report()
    })
  }
  function apply() {
    carry(frame())
    for (const i of PART_IDS) for (const m of OWN[i]) m.visible = on.has(i)
    for (const m of OWN.plate) m.visible = gt1() && (on.has('hbp') || on.has('sgp') || on.has('hgp'))
    for (const i of ['hbp', 'hgp'] as const)
      for (const m of OWN[i])
        if (m.userData.n.startsWith('bolts_'))
          m.visible = on.has(i) && /_stand/.test(m.userData.n) !== gt1()
    for (const m of named(/^bolts_r5_front/)) m.visible = on.has('r5') && !on.has('ws')
    for (const m of named(/^seat_(slide|side)|^bolts_seat/)) m.visible &&= frame() !== 'cgt'
    for (const m of named(/^gtseat_(slide|side)|^bolts_gtseat/)) m.visible &&= frame() !== 'cgt'
    for (const m of named(/^bolts_(base|lite)/)) m.visible &&= gt1()
    for (const m of named(/^bolts_(t3pa|lg|rsp|csp3|cslp)/)) m.visible &&= frame() !== 'challenge'
    scene.updateMatrixWorld()
  }
  const report = () => onChange([...on], [...loading])
  const first = sound(parts)
  await need(first)
  set(first)
  const box = new T.Box3(),
    c = new T.Vector3()
  const sun = new T.DirectionalLight('#fff', 2.6)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5, near: 0.1, far: 6 })
  Object.assign(sun.shadow, { bias: -0.0005, normalBias: 0.003, radius: 7 })
  const floor = new T.Mesh(
    new T.PlaneGeometry(9, 9),
    new T.ShadowMaterial({ opacity: 0.2, depthWrite: false }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  const fill = new T.DirectionalLight('#fff', 0.9)
  fill.target = sun.target
  scene.add(sun, sun.target, fill, floor)
  const d = new T.Vector3(-0.75, 0.55, 1).normalize(),
    x = new T.Vector3(0, 1, 0).cross(d).normalize(),
    y = d.clone().cross(x),
    R = 5
  type Point = [number, number, number]
  const flat = (ms: Mesh[], c: T.Vector3) =>
    ms.flatMap((m) => {
      const a = m.geometry.attributes.position!
      return Array.from({ length: a.count }, (_, i): Point => {
        const p = new T.Vector3().fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld).sub(c)
        return [p.dot(x), p.dot(y), p.dot(d)]
      })
    })
  let pts: Point[] = []
  function aimAt() {
    const seen = meshes.filter((m) => m.visible)
    if (!seen.length) return
    box.makeEmpty()
    for (const m of seen) box.expandByObject(m)
    box.getCenter(c)
    floor.position.set(c.x, box.min.y - 0.001, c.z)
    sun.position.set(-0.95, 2.6, 1.5).add(c)
    sun.target.position.copy(c)
    fill.position.set(2, 0.8, 0.6).add(c)
    pts = flat(seen, c)
    const mid = (k: 0 | 1) => {
        let lo = 9,
          hi = -9
        for (const p of pts) {
          const q = p[k] / (R - p[2])
          lo = Math.min(lo, q)
          hi = Math.max(hi, q)
        }
        return ((lo + hi) / 2) * R
      },
      mx = mid(0),
      my = mid(1)
    c.addScaledVector(x, mx).addScaledVector(y, my)
    for (const p of pts) {
      p[0] = Math.abs(p[0] - mx)
      p[1] = Math.abs(p[1] - my)
    }
  }
  aimAt()
  function refit() {
    const off = cam.position.clone().sub(c)
    aimAt()
    cam.position.copy(c).add(off)
    ctl.target.copy(c)
    size()
    gl.shadowMap.needsUpdate = true
    draw()
  }
  let fit = 0
  function size() {
    const w = stage.clientWidth,
      h = stage.clientHeight,
      v = Math.tan((cam.fov * Math.PI) / 360),
      zoom = fit ? cam.position.distanceTo(c) / fit : 1
    if (!w || !h) return
    if (!fit) {
      cam.position.copy(c).add(d)
      ctl.target.copy(c)
    }
    fit = 0
    for (const [a, b, z] of pts) fit = Math.max(fit, a / v / (w / h) + z, b / v + z)
    fit = fit * 1.08 || 3
    cam.position
      .sub(c)
      .setLength(fit * zoom)
      .add(c)
    gl.setPixelRatio(Math.min(devicePixelRatio * 1.25, 2))
    gl.setSize(w, h)
    cam.aspect = w / h
    cam.updateProjectionMatrix()
    ctl.update()
    draw()
  }
  await gl.compileAsync(scene, cam)
  size()
  report()
  const resize = new ResizeObserver(() => {
    size()
    render()
  })
  resize.observe(stage)
  ctl.autoRotateSpeed = 0.5
  let idle = 0,
    turning = 0
  function turn(last: number) {
    turning = requestAnimationFrame((now) => {
      if (on.size) ctl.update(Math.min(now - last, 100) / 1000)
      turn(now)
    })
  }
  function hold() {
    clearTimeout(idle)
    cancelAnimationFrame(turning)
    ctl.autoRotate = false
  }
  function rest(ms: number) {
    hold()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    idle = window.setTimeout(() => {
      ctl.autoRotate = true
      turn(performance.now())
    }, ms)
  }
  ctl.addEventListener('start', hold)
  ctl.addEventListener('end', () => rest(5000))
  rest(0)
  async function usdz(): Promise<Blob> {
    const { USDZExporter } = await import('three/addons/exporters/USDZExporter.js')
    scene.updateMatrixWorld()
    const seen = meshes.filter((m) => m.visible),
      all = new T.Box3()
    for (const m of seen) all.expandByObject(m, true)
    const mid = all.getCenter(new T.Vector3()),
      toFloor = new T.Matrix4().makeTranslation(-mid.x, -all.min.y, -mid.z),
      rig = new T.Group()
    for (const m of seen) {
      const copy = new T.Mesh(m.geometry, m.material)
      copy.matrixAutoUpdate = false
      copy.matrix.multiplyMatrices(toFloor, m.matrixWorld)
      rig.add(copy)
    }
    return new Blob([await new USDZExporter().parseAsync(rig)], { type: 'model/vnd.usdz+zip' })
  }
  function dispose() {
    hold()
    resize.disconnect()
    cancelAnimationFrame(frameAsked)
    ctl.dispose()
    gl.dispose()
  }
  return {
    toggle,
    open,
    usdz,
    dispose,
    inside: { gl, scene, floor, cam, draw: render, meshes, OWN, need, flat, d, x, y },
  }
}
