import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { acceleratedRaycast, MeshBVH } from 'three-mesh-bvh'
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
type Slot = 'x' | 'y'
type Limit = [value: number, setBy: Mesh[]]

// A moving part. It has one way to move: along its slot (mm from the default) or round its pivot (degrees)
class Part extends T.Group {
  readonly axis: Slot | 'turn'
  readonly v0: number
  v: number
  constructor(name: string, axis: Slot | 'turn', v: number) {
    super()
    this.name = name
    this.axis = axis
    this.v = this.v0 = v
  }
}

export type Viewer = Awaited<ReturnType<typeof createViewer>>

/** Draws these parts on the canvas, which fills its parent. onChange runs whenever parts are added, removed or loading. */
export async function createViewer(
  canvas: HTMLCanvasElement,
  parts: readonly PartId[],
  onChange: (on: PartId[], loading: PartId[]) => void,
) {
  const meshes: Mesh[] = [] // of the models loaded so far
  const stage = canvas.parentElement!,
    gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  gl.toneMapping = T.NeutralToneMapping
  gl.shadowMap.enabled = true
  gl.shadowMap.type = T.PCFShadowMap
  gl.shadowMap.autoUpdate = false // redrawn only when something moves or parts change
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
  /** Renders once before the next paint, however often it is called until then. */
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
  // By mesh name, first match wins: rubber and caps, bare steel, seat, the cockpit's plates. Then every other product is HOUSING and the cockpit's profiles are PROFILE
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
  // ---- The cockpit's brackets, caps and frame bolts come as one mesh each: split them so that every piece goes with its profile. x, y, z = middle of a triangle, rig mm
  const SPLIT: Record<string, (x: number, y: number, z: number) => string> = {
    corner_brackets: (x, _y, z) =>
      x < 250 ? 'rear' : x < 700 ? 'mid' : x > 1100 ? 'posts' : z < 200 ? 'upr' : z < 552 ? 'arm' : 'wheel',
    end_caps: (x, y, z) =>
      y > 50 && y < 530 ? 'rails' : z < 110 ? '' : x < 600 ? 'arm' : x > 1100 ? 'posts' : 'upr',
    bolts: (x, _y, z) => (z > 300 ? 'wheel' : x < 1100 ? 'boltR' : 'boltF'),
  }
  function split(m: Mesh): Mesh[] {
    const n = m.name || m.parent!.name,
      of = SPLIT[n]
    if (!of) return [m]
    const a = m.geometry.attributes.position!,
      ix = m.geometry.index,
      by: Record<string, number[]> = {},
      v = new T.Vector3(),
      c = new T.Vector3()
    for (let i = 0; i < (ix || a).count; i += 3) {
      const t = [0, 1, 2].map((j) => (ix ? ix.getX(i + j) : i + j))
      c.set(0, 0, 0)
      for (const j of t) c.add(v.fromBufferAttribute(a, j).applyMatrix4(m.matrixWorld))
      c.multiplyScalar(1000 / 3)
      ;(by[of(c.x, -c.z, c.y)] ??= []).push(...t)
    }
    return Object.entries(by).map(([g, index]) => {
      const q = m.clone()
      q.geometry = new T.BufferGeometry()
      for (const k in m.geometry.attributes) q.geometry.setAttribute(k, m.geometry.attributes[k]!)
      q.geometry.setIndex(index)
      q.geometry = q.geometry.toNonIndexed()
      q.name = n
      q.userData = { g }
      m.parent!.add(q)
      return q
    })
  }
  const k = Math.PI / 180,
    named = (o: RegExp) => meshes.filter((m) => o.test(m.userData.n)),
    at = (x: number, y: number, z = 0) => new T.Vector3(x, z, -y).divideScalar(1000) // rig mm, z up
  // ---- Where the meshes of the cockpit and the trays hang, by name. Every other model hangs in one place: HOME
  const HOMES: [RegExp, T.Object3D][] = []
  const homeOf = (i: ModelId, m: Mesh) => {
    const { n, g } = m.userData
    return HOME[i] ?? (g === undefined ? HOMES.find(([o]) => o.test(n))?.[1] : PARTS[g])
  }
  // ---- Moving parts. Each carries what is bolted to it and nothing else
  const PARTS: Record<string, Part> = {}
  const part = (
    name: string,
    parent: T.Object3D | undefined,
    axis: Part['axis'],
    v = 0,
    pivot?: T.Vector3,
  ) => {
    const g = new Part(name, axis, v)
    if (pivot) g.position.copy(pivot)
    PARTS[name] = g
    scene.add(g)
    put(g, v)
    g.updateMatrixWorld()
    if (parent) parent.attach(g)
    return g
  }
  function put(p: Part, v: number) {
    if (p.axis === 'turn') p.rotation.y = v * k
    else p.position[p.axis] = v / 1000
  }
  const gather = (g: Part, o?: RegExp) => {
    if (o) HOMES.push([o, g])
    return g
  }
  const slide = (name: string, o?: RegExp, parent?: Part, axis: Slot = 'x') =>
    gather(part(name, parent, axis), o)
  slide('rear', /^cross_rear/)
  slide('mid', /^cross_mid/)
  const rails = slide('rails', /^seat_rail_/)
  const seat = slide('seat', undefined, rails)
  const upr = slide('upr', /^upright_|^(tray|treq.)_base/)
  const wheel = slide('wheel', /^(beam|wheel_deck|pivot_)/, upr, 'y')
  const arm = slide('arm', /^shifter_arm/, upr, 'y')
  const pad = slide('pad', undefined, upr, 'y')
  const posts = slide('posts', /^front_post_/)
  const deck = slide('deck', /^pedal_deck/)
  const boltR = slide('boltR'),
    boltF = slide('boltF')
  // What holds each part, and how far it slides there: [part, held by, least, most], from the bolts and slots of the real parts. Counted between the two, or from the default where the holder carries the part or is the base
  // A bolt's T-nut stays 10 mm inside the end of its slot. A profile that butts on another one stays fully on it
  const JOINTS: [string, string, number, number][] = [
    ['rear', 'base', 0, 1000],
    ['rear', 'mid', -1000, 340], // the brackets of the two cross profiles meet at 340
    ['rails', 'rear', -470, 10],
    ['rails', 'mid', -10, 470], // bracket bolts at 20 and 480 in the 500 mm seat rails
    ['seat', 'rails', -42, 120], // M8 bolts at 52 and 370
    ['upr', 'deck', -40.5, 82.5],
    ['posts', 'deck', -118.5, 1.5], // M8 at 900 in the deck's slot 855-987, at 1270 in 1147-1276
    ['posts', 'base', -1000, 20],
    ['wheel', 'upr', -460, 0],
    ['arm', 'upr', -245, 135],
    ['pad', 'upr', -380, 80],
    ['treq', 'hinge', -65, 65],
  ] // degrees: the hinge's two flanges meet at about 70
  const FRAME: Record<string, RegExp> = {
    base: /^rail_/,
    rear: /^cross_rear/,
    mid: /^cross_mid/,
    rails: /^seat_rail_/,
    upr: /^upright_/,
    deck: /^pedal_deck/,
    posts: /^front_post_/,
    hinge: /^treqk_base/,
  }
  function range(p: Part): [Limit, Limit] {
    // [least, most], each with the meshes that set it
    let lo: Limit = [-1e3, []],
      hi: Limit = [1e3, []]
    for (let [a, b, l, h] of JOINTS) {
      if (b === p.name && PARTS[a]!.parent !== p) [a, b, l, h] = [b, a, -h, -l]
      else if (a !== p.name) continue // the same joint seen from the other side
      const o = PARTS[b],
        at = o && p.parent !== o ? o.v : 0
      if (at + l > lo[0]) lo = [at + l, named(FRAME[b]!)]
      if (at + h < hi[0]) hi = [at + h, named(FRAME[b]!)]
    }
    return [lo, hi]
  }
  function move(p: Part, v: number) {
    p.v = v
    put(p, v)
    for (const [b, o] of [
      [boltR, upr],
      [boltF, posts],
    ] as const) {
      b.position.x = o.v / 1000
      b.position.y = (0.137 * (o.v - deck.v)) / 1000
    } // these stay in the deck's sloping slots
    scene.updateMatrixWorld()
  }
  // ---- Collisions, on the real triangles. Moving meshes are tested 0.3 mm smaller all round, so that faces may slide on each other
  // JOINED: pairs that sit inside each other by design, such as a bolt in its slot
  const JOINED = new Set(
      [
        ['bolts_seat', 'seat_rail_L'],
        ['bolts_seat', 'seat_rail_R'],
        ['bolts_gtseat', 'seat_rail_L'],
        ['bolts_gtseat', 'seat_rail_R'],
        ['pedal_deck', 'bolts:boltF'],
        ['pedal_deck', 'bolts:boltR'],
        ['end_caps:', 'cross_rear'],
        ['end_caps:rails', 'corner_brackets:mid'],
        ['end_caps:rails', 'corner_brackets:rear'],
        ['tray_base_joint', 'tray_j1_pin'],
        ['treqk_base_hinge', 'treqk_j1_hinge'],
        ['treqk_base_hinge', 'treqk_j1_pins'],
        ['treqa_base_hinge', 'treqa_j1_pins'],
        ['treqa_base_hinge', 'treqa_j1_straps'],
        ['treqa_j2_hinge', 'treqa_j1_pins'],
        ['treqa_j2_hinge', 'treqa_j1_straps'],
      ].flatMap(([a, b]) => [`${a} ${b}`, `${b} ${a}`]),
    ),
    holder = (m: T.Object3D) => {
      let p = m.parent
      while (p && !(p instanceof Part)) p = p.parent
      return p
    }
  function* touching(own: Mesh[]) {
    const box = (m: Mesh) => m.geometry.boundingBox!.clone().applyMatrix4(m.matrixWorld),
      rest = meshes.filter((m) => m.visible && !own.includes(m)).map((m) => [m, box(m), holder(m)] as const),
      M = new T.Matrix4()
    for (const a of own)
      if (a.visible) {
        const A = box(a),
          h = holder(a)
        for (const [b, B, g] of rest)
          if (
            h !== g &&
            A.intersectsBox(B) &&
            !JOINED.has(a.userData.key + ' ' + b.userData.key) &&
            (b.geometry.boundsTree as MeshBVH).intersectsGeometry(
              a.geometry,
              M.copy(b.matrixWorld).invert().multiply(a.matrixWorld).multiply(a.userData.less),
            )
          )
            yield b
      }
  }
  // ---- What moves between the frames: on the GT1 Evo each of MOUNTS hangs on a moving part, on the others it is fixed to the scene
  const inner = (p: T.Object3D) => {
    const g = new T.Group()
    p.add(g)
    return g
  }
  const MOUNTS = {
    wheel: inner(wheel),
    pedals: inner(deck),
    hbp: inner(arm),
    sgp: inner(arm),
    hgp: inner(arm),
    seat: inner(seat),
  }
  const r5 = inner(MOUNTS.wheel),
    rims = inner(MOUNTS.wheel),
    t300 = inner(MOUNTS.wheel),
    g29 = inner(MOUNTS.wheel),
    t3pa = inner(MOUNTS.pedals),
    lg = inner(MOUNTS.pedals),
    lite = inner(MOUNTS.pedals),
    fan = inner(MOUNTS.pedals) // Fanatec's hole pattern, 275 x 248 mm, which Logitech uses too
  const gtseat = inner(MOUNTS.seat)
  const edge = (x: number, z: number, a: number, y = 290) =>
      new T.Matrix4().makeRotationZ(-a * k).setPosition(at(x, y, z)),
    K = 0.9152,
    DROP = 149 * (1 - K)
  // What each frame holds, and where. src/fit.ts says what it does not hold.
  // Each place is the front edge of the plate, rig mm, and its tilt in degrees. For the seat it is the middle between its rear bolts, under its slide
  interface Frame {
    at: Partial<Record<keyof typeof MOUNTS, T.Matrix4>>
    gtseat?: T.Matrix4 // its own place, where its holes do not land with the SLIDE R1's
    along?: [T.Object3D, mm: number, tilt: number, left?: number][] // parts that sit further back on this frame's plate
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
        [r5, 12.9, 9.1], // one bolt row of the R5 goes in the R9's holes, the other has none
        [t300, -13.6, 9.1],
        [g29, -12, 9.1], // the stand's plate is deeper than Sim-Lab's deck: the step under each body must clear its edge
        [t3pa, -48.6, -4.2],
        [lg, -5.2, -4.2], // rows 151 and 80 mm behind the front edge of the stand's pedal plate
        [fan, -76.6, -4.2], // rows 151 and 399 mm behind it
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
  // The two Fanatec cockpits hold the seat between a left and a right half, which move to its sides
  const HALVES = [1, -1].map((side) => {
    const g = inner(scene)
    HOMES.push([new RegExp(`^(cgt|cslc)_seat_.*_${side > 0 ? 'L' : 'R'}$`), g])
    return [side, g] as const
  })
  const homes = Object.fromEntries(Object.entries(MOUNTS).map(([i, g]) => [i, g.parent!]))
  const along = (g: T.Object3D, mm: number, a: number, left = 0) =>
    g.position.set(mm * Math.cos(a * k), -mm * Math.sin(a * k), -left).divideScalar(1000) // along a tilted plate, and to the driver's left
  // Where a wheel mates with these bases: mm further from the driver along the shaft than on the R5, and up from it
  const SHAFTS: Partial<Record<PartId, [along: number, up: number]>> = {
    r9: [-26.7, 0],
    rs50: [40.3, 19],
    csdd: [40.1, 22.8],
    csldd: [26.4, 23],
  }
  function carry(rig: CockpitId) {
    for (const i of Object.keys(MOUNTS) as (keyof typeof MOUNTS)[]) {
      const g = MOUNTS[i],
        to = rig === 'gt1' ? undefined : FRAMES[rig].at[i]
      ;(rig === 'gt1' ? homes[i]! : scene).add(g)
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
      // cgt: against the sides of Fanatec's shell, which is 16 mm wider at its front holes. cslc: plates under the seat's bolts, 400 or 330 mm apart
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
  // ---- Trays
  const tilt = (name: string, pivot: T.Vector3, a: number, o: RegExp, parent = upr) =>
    gather(part(name, parent, 'turn', a, pivot), o)
  tilt('sim', at(860, 618), 80, /^tray_j/)
  tilt('treq', at(860, 601), 60, /^treqk_j/)
  tilt('adv2', at(466, 560), 0, /^treqa_j2/, tilt('adv1', at(812, 560), 0, /^treqa_j1/))
  // What each model hangs on. The stand is fixed to the scene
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
    plate: arm,
    seat: MOUNTS.seat,
    gtseat, // side mounted, 290 mm between its bolts, like the SLIDE seat
    cslseat: MOUNTS.seat,
    pad,
  }
  // ---- Parts to add and remove
  const OWN = Object.fromEntries(MODEL_IDS.map((i) => [i, []])) as unknown as Record<ModelId, Mesh[]> // the meshes of each loaded model
  const on = new Set<PartId>()
  /** The cockpit. Without one the parts float where the GT1 Evo would hold them. */
  const cockpit = () => STEPS.Cockpit.find((i) => on.has(i)),
    frame = () => cockpit() ?? 'gt1',
    gt1 = () => frame() === 'gt1'
  function set(parts: readonly PartId[]) {
    on.clear()
    for (const i of parts) on.add(i)
    apply()
  }
  // ---- Loading. A model arrives in the drawn position, so everything goes back there for a moment while its meshes find their groups
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),
    loading = new Set<PartId>()
  function rest() {
    carry('gt1')
    rims.position.set(0, 0, 0)
    for (const p of Object.values(PARTS)) {
      put(p, p.v0)
      if (p.axis === 'x') p.position.y = 0
    }
    scene.updateMatrixWorld()
  }
  /** Loads a model and gets its meshes ready. The lines are slow to find, so each model does this when it arrives, while the others still download. */
  async function prepare(i: ModelId) {
    const { scene: model } = await loader.loadAsync(modelUrl(i))
    model.updateMatrixWorld(true)
    const own = (model.getObjectsByProperty('isMesh', true) as Mesh[]).flatMap((m) => (i === 'gt1' ? split(m) : [m]))
    for (const m of own) {
      const n: string = (m.userData.n = m.name || m.parent!.name),
        soft = /^(gt|csl)?seat_(cover|shell|cushion|seams)/.test(n),
        g = m.geometry
      m.userData.key = m.userData.g === undefined ? n : n + ':' + m.userData.g
      m.material = m.userData.tone = tones.find((t) => t[0].test(n))?.[1] ?? (i === 'gt1' ? PROFILE : HOUSING)
      m.castShadow = m.receiveShadow = true
      if (!/^(gt|csl)?seat_cushion/.test(n)) m.add(new T.LineSegments(new T.EdgesGeometry(g, soft ? 70 : 35), line))
      g.boundsTree ??= new MeshBVH(g)
      m.raycast = acceleratedRaycast
      g.computeBoundingBox()
      const c = g.boundingBox!.getCenter(new T.Vector3()),
        z = g.boundingBox!.getSize(new T.Vector3()),
        w = m.getWorldScale(new T.Vector3()),
        f = (['x', 'y', 'z'] as const).map((i) => 1 - Math.min(0.5, 0.0006 / (z[i] * w[i])))
      m.userData.less = new T.Matrix4()
        .makeTranslation(c)
        .scale(new T.Vector3().fromArray(f))
        .multiply(new T.Matrix4().makeTranslation(c.negate()))
    }
    return own
  }
  /** Loads the models of these parts, and what they need on the rig. */
  async function need(parts: Iterable<PartId>) {
    const ids = new Set<ModelId>(parts)
    if (ids.has('hbp') || ids.has('sgp') || ids.has('hgp')) ids.add('plate')
    const missing = [...ids].filter((i) => !OWN[i].length),
      models = await Promise.all(missing.map(prepare))
    if (!missing.length) return
    rest()
    missing.forEach((i, at) => {
      for (const m of models[at]!) (homeOf(i, m) ?? scene).attach(m)
      OWN[i].push(...models[at]!)
      meshes.push(...models[at]!)
    })
    for (const p of Object.values(PARTS)) if (p !== boltR && p !== boltF) move(p, p.v)
    apply()
  }
  // Clicks wait for each other, because what a click does depends on the one before
  let queue: Promise<unknown> = Promise.resolve()
  function inTurn(job: () => Promise<void>): Promise<void> {
    const done = queue.then(job)
    queue = done.catch(() => {})
    return done
  }
  /** Loads the models of these parts, while the cards of the shown ones say so. */
  async function fetchAll(parts: PartId[], show = parts) {
    for (const i of show) if (!OWN[i].length) loading.add(i)
    const slow = setTimeout(report, 100) // a loaded model needs no sign
    try {
      await need(parts)
    } finally {
      clearTimeout(slow)
      loading.clear()
      report()
    }
  }
  /** Adds the part or removes it. Fails when its model cannot be loaded, and then nothing changes. */
  function toggle(i: PartId): Promise<void> {
    return inTurn(async () => {
      if (!on.has(i)) {
        if (against(i, [...on]).length) return
        const host = hostFor(i, [...on])
        await fetchAll(host ? [host, i] : [i], [i])
      }
      change(i)
    })
  }
  /** Swaps the whole rig for these parts, at their default places, without those that do not go together. Fails like toggle(). */
  function open(parts: readonly PartId[]): Promise<void> {
    return inTurn(async () => {
      const next = sound(parts)
      await fetchAll(next)
      set(next)
      picked = null
      reset()
      refit()
      report()
    })
  }
  function change(i: PartId) {
    const had = [...on],
      was = meshes.filter((m) => m.visible),
      at0 = new Map(meshes.map((m) => [m, holder(m)]))
    set(toggled(i, had))
    const [by] = touching(meshes.filter((m) => m.visible && (!was.includes(m) || holder(m) !== at0.get(m))))
    if (by) set(had) // no room for it where things stand now
    else refit()
    if (!meshes.some((m) => m.visible && holder(m) === picked)) picked = null // it was removed
    mark(by && whole(by))
    if (by) setTimeout(() => mark(), 1500)
    gl.shadowMap.needsUpdate = true
    draw()
    report()
  }
  function apply() {
    carry(frame())
    for (const i of PART_IDS) for (const m of OWN[i]) m.visible = on.has(i)
    for (const m of OWN.plate) m.visible = gt1() && (on.has('hbp') || on.has('sgp') || on.has('hgp')) // MOZA's plate carries them, the stand has its own
    for (const i of ['hbp', 'hgp'] as const)
      for (const m of OWN[i])
        if (m.userData.n.startsWith('bolts_'))
          m.visible = on.has(i) && /_stand/.test(m.userData.n) !== gt1() // four bolts in other threads on the stand than on MOZA's plate
    for (const m of named(/^bolts_r5_front/)) m.visible = on.has('r5') && !on.has('ws') // the stand takes two bolts, not four
    for (const m of named(/^seat_(slide|side)|^bolts_seat/)) m.visible &&= frame() !== 'cgt' // its own brackets hold the shell by the side holes
    for (const m of named(/^gtseat_(slide|side)|^bolts_gtseat/)) m.visible &&= frame() !== 'cgt'
    // Bolts that meet no holes in the makers' plates are not drawn: which holes these sets take there is not known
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
  // One fixed key light from above, with a soft shadow on the parts and the floor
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
  fill.target = sun.target // lifts the seat front, which faces away from the key light
  scene.add(sun, sun.target, fill, floor)
  // Fit: smallest distance along the start direction that keeps every vertex in view, centred on what is seen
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
    if (!seen.length) return // nothing picked: stay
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
  } // same angle and zoom on the parts as they are now
  // ---- Click a part to select it, then drag it. Any other drag turns the view. The part follows the pointer until a joint or another part stops it, and what stops it lights up
  const glow = (c: string) => {
      const m = tone(c, 0.5, 0)
      m.emissive.set(c)
      m.emissiveIntensity = 0.35
      return m
    },
    HOT = glow('#ff4b1f'),
    PICKED = glow('#ffc800')
  let marked: Mesh[] = [],
    picked: Part | null = null
  function mark(ms: Mesh[] = []) {
    marked = ms
    for (const m of meshes)
      m.material = marked.includes(m) ? HOT : picked && holder(m) === picked ? PICKED : m.userData.tone
    draw()
  }
  const whole = (b: Mesh) =>
    meshes.filter((m) => holder(m) === holder(b) && m.userData.n.split('_')[0] === b.userData.n.split('_')[0]) // the product or profile a mesh belongs to
  const ray = new T.Raycaster(),
    el = gl.domElement
  ray.firstHitOnly = true
  interface Grab {
    p: Part
    at: T.Vector3 // the grabbed point, in the part's own frame
  }
  let held: (Grab & { id: number; lo: Limit; hi: Limit; own: Mesh[] }) | null = null,
    tap: { x: number; y: number; p?: Part } | null = null
  const ndc = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    return new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2)
  }
  function hit(e: PointerEvent): Grab | null {
    ray.setFromCamera(ndc(e), cam)
    if (!cockpit()) return null // nothing holds the parts yet
    const h = ray.intersectObjects(
        meshes.filter((m) => m.visible),
        false,
      )[0],
      p = h && holder(h.object)
    return p ? { p, at: p.worldToLocal(h.point) } : null // the base rails hold everything and stay put
  }
  function aim({ p, at }: Grab, m: T.Vector2) {
    // the position that brings the grabbed point closest to the pointer on screen
    const w = new T.Vector3(),
      far = (v: number) => {
        put(p, v)
        p.updateWorldMatrix(false, false)
        p.localToWorld(w.copy(at)).project(cam)
        return Math.hypot((w.x - m.x) * cam.aspect, w.y - m.y)
      }
    let v = p.v,
      min = far(v)
    for (const s of [16, 4, 1, 0.25])
      for (const d of [s, -s])
        for (let n = 0, f: number; n < 100 && (f = far(v + d)) < min; n++) {
          min = f
          v += d
        }
    return v
  }
  function follow(h: NonNullable<typeof held>, m: T.Vector2) {
    const { p, own, lo, hi } = h,
      want = aim(h, m),
      end = want < lo[0] ? lo : want > hi[0] ? hi : null,
      to = end ? end[0] : want
    let v = p.v,
      by = end?.[1],
      s = p.axis === 'turn' ? 0.4 : 2 // small steps, so that nothing is jumped over
    while (v !== to && s > 0.05) {
      const n = v + Math.min(s, Math.max(-s, to - v))
      move(p, n)
      const [b] = touching(own)
      if (b) {
        by = whole(b)
        s /= 4
      } else v = n
    }
    move(p, v)
    gl.shadowMap.needsUpdate = true
    mark(by)
  }
  el.addEventListener(
    'pointerdown',
    (e) => {
      if (held) return e.stopImmediatePropagation() // a second finger must not turn the view while a part is held
      tap = null
      if (!e.isPrimary || e.button) return
      const h = hit(e)
      if (!h || h.p !== picked) {
        tap = { x: e.clientX, y: e.clientY, p: h?.p }
        el.style.cursor = ''
        return
      }
      e.stopImmediatePropagation()
      el.setPointerCapture(e.pointerId)
      el.style.cursor = 'grabbing'
      const [lo, hi] = range(h.p),
        own = h.p.getObjectsByProperty('isMesh', true) as Mesh[]
      held = { ...h, id: e.pointerId, lo, hi, own }
    },
    true,
  )
  el.addEventListener('pointermove', (e) => {
    if (held) {
      if (e.pointerId === held.id) follow(held, ndc(e))
    } else if (!e.buttons && e.pointerType === 'mouse') {
      const p = hit(e)?.p
      el.style.cursor = !p ? '' : p === picked ? 'move' : 'pointer'
    }
  })
  const drop = () => {
    held = null
    el.style.cursor = ''
    mark()
  }
  for (const t of ['pointerup', 'pointercancel'] as const)
    el.addEventListener(t, (e) => {
      if (e.pointerId === held?.id) return drop()
      if (t === 'pointerup' && tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 5) {
        picked = tap.p || null
        mark()
      } // a click, not a turn of the view
      tap = null
    })
  function reset() {
    for (const p of Object.values(PARTS)) if (p !== boltR && p !== boltF) move(p, p.v0)
    gl.shadowMap.needsUpdate = true
    drop()
  }
  let fit = 0
  function size() {
    const w = stage.clientWidth,
      h = stage.clientHeight,
      v = Math.tan((cam.fov * Math.PI) / 360),
      zoom = fit ? cam.position.distanceTo(c) / fit : 1
    if (!w || !h) return // hidden pane
    if (!fit) {
      cam.position.copy(c).add(d)
      ctl.target.copy(c)
    }
    fit = 0
    for (const [a, b, z] of pts) fit = Math.max(fit, a / v / (w / h) + z, b / v + z)
    fit = fit * 1.08 || 3 // nothing picked yet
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
  size()
  report()
  const resize = new ResizeObserver(() => {
    size()
    render() // at once: a new size clears the canvas, and this runs after the frame's own callbacks
  })
  resize.observe(stage)
  /** The rig as it stands now, for AR on an iPhone: true size, the middle of its footprint on the floor at the origin. */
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
      const copy = new T.Mesh(m.geometry, m.userData.tone) // without the edge lines and the highlight
      copy.matrixAutoUpdate = false
      copy.matrix.multiplyMatrices(toFloor, m.matrixWorld)
      rig.add(copy)
    }
    return new Blob([await new USDZExporter().parseAsync(rig)], { type: 'model/vnd.usdz+zip' })
  }
  function dispose() {
    resize.disconnect()
    cancelAnimationFrame(frameAsked)
    ctl.dispose()
    gl.dispose()
  }
  return {
    toggle,
    open,
    reset,
    usdz,
    dispose,
    /** For src/dev/pictures.ts and checks from the console. */
    inside: { gl, scene, floor, cam, draw: render, meshes, OWN, PARTS, need, flat, d, x, y, move, range },
  }
}
