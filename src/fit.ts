// What goes with what. A part that does not go with the picked ones cannot be picked
import { STEP_NAMES, STEPS, type CockpitId, type PartId, type Step } from './catalog.ts'

// The bases these parts plug into. MOZA's, Logitech's and Fanatec's quick releases do not fit each other. Every QR2 wheel fits every QR2 base.
// Pedals that are not here, all shifters and all handbrakes have their own USB cable for a PC, and go with every base
const BASES: Partial<Record<PartId, readonly PartId[]>> = {
  es: ['r9', 'r5'],
  cs: ['r9', 'r5'],
  rsw: ['rs50'],
  csf1: ['csdd', 'csldd'],
  p1v2: ['csldd', 'csdd'],
  gtdx: ['csdd', 'csldd'],
  lite: ['r5', 'r9'],
  t3pa: ['t300'],
  lg: ['g29', 'g923'],
  cslp: ['csldd', 'csdd'],
}

const SEATS = STEPS.Seat,
  LEVERS: PartId[] = [...STEPS.Shifter, ...STEPS.Handbrake],
  PROFILES: PartId[] = [...STEPS.Mounts, ...STEPS.Accessories] // these bolt to the GT1 Evo's aluminium profiles
/** What each cockpit has no place for. */
const NOT: Record<CockpitId, readonly PartId[]> = {
  gt1: ['cslseat'], // its four bolts go in from below, 400 mm apart
  ws: [...SEATS, ...PROFILES, 'sgp'], // the SGP's 20 x 125 mm pattern falls between the stand's slots
  // Playseat's Fit Checker says which wheelbases and pedals go on these two. Each has its own seat
  trophy: [...SEATS, ...PROFILES, ...LEVERS, 'sc3pro', 'sc3sport'],
  challenge: [...SEATS, ...PROFILES, ...LEVERS, 'sc3pro', 'sc3sport', 'csdd', 'csldd', 'crp2', 'clutch'],
  // Fanatec sells the shifter mounts of these two separately
  cgt: [...PROFILES, ...LEVERS, 'cslseat'],
  cslc: [...PROFILES, ...LEVERS],
}

const isIn = (step: Step, i: PartId) => (STEPS[step] as readonly PartId[]).includes(i)
/** Whether a part takes the place of another. */
export const swaps = (a: PartId, b: PartId) =>
  a !== 'clutch' && b !== 'clutch' && STEP_NAMES.some((step) => isIn(step, a) && isIn(step, b))
/** What a part needs one of before it has something to sit on. It comes along with the part, and the part goes with it. */
const hosts = (i: PartId) => (i === 'clutch' ? (['crp2'] as const) : isIn('Wheel', i) ? BASES[i] : undefined)
export const seated = (i: PartId, on: readonly PartId[]) => hosts(i)?.some((h) => on.includes(h)) ?? true

/** Whether these two parts do not go together, in this order. */
const clash = (a: PartId, b: PartId) =>
  (isIn('Cockpit', a) && NOT[a as CockpitId].includes(b)) ||
  (isIn('Wheelbase', a) && !!BASES[b] && !BASES[b].includes(a)) ||
  (a === 'clutch' && isIn('Pedals', b) && b !== 'crp2')

/** The picked parts that this one does not go with. Those it takes the place of do not count, nor the clutch, which leaves with its pedals. */
export function against(i: PartId, on: readonly PartId[]): PartId[] {
  const all = on.filter((x) => x !== i && !swaps(i, x) && (clash(i, x) || (x !== 'clutch' && clash(x, i))))
  return all.length || seated(i, on) || hostFor(i, on) ? all : against(hosts(i)![0]!, on)
}
/** What this part needs and can still get. */
export const hostFor = (i: PartId, on: readonly PartId[]) =>
  seated(i, on) ? undefined : hosts(i)!.find((h) => !against(h, on).length)

/** The picked parts after adding this one or taking it away. */
export function toggled(i: PartId, on: readonly PartId[]): PartId[] {
  let next = on.filter((x) => x !== i)
  if (next.length === on.length)
    for (const x of [hostFor(i, on), i]) if (x) next = [...next.filter((y) => !swaps(x, y)), x]
  return next.filter((x) => seated(x, next))
}
/** These parts without those that do not go with the ones before them. The cockpit comes first, then what the others need. */
export function sound(parts: readonly PartId[]): PartId[] {
  const on: PartId[] = []
  for (const i of [...STEPS.Cockpit, ...STEP_NAMES.flatMap((step) => STEPS[step])])
    if (parts.includes(i) && !on.some((x) => x === i || swaps(i, x)) && !against(i, on).length && seated(i, on)) on.push(i)
  return on
}
