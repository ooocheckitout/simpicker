import { STEP_NAMES, STEPS, type CockpitId, type PartId, type Step } from './catalog.ts'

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
  PROFILES: PartId[] = [...STEPS.Mounts, ...STEPS.Accessories]
const NOT: Record<CockpitId, readonly PartId[]> = {
  gt1: ['cslseat'],
  ws: [...SEATS, ...PROFILES, 'sgp'],
  trophy: [...SEATS, ...PROFILES, ...LEVERS, 'sc3pro', 'sc3sport'],
  challenge: [...SEATS, ...PROFILES, ...LEVERS, 'sc3pro', 'sc3sport', 'csdd', 'csldd', 'crp2', 'clutch'],
  cgt: [...PROFILES, ...LEVERS, 'cslseat'],
  cslc: [...PROFILES, ...LEVERS],
}

const isIn = (step: Step, i: PartId) => (STEPS[step] as readonly PartId[]).includes(i)
export const swaps = (a: PartId, b: PartId) =>
  a !== 'clutch' && b !== 'clutch' && STEP_NAMES.some((step) => isIn(step, a) && isIn(step, b))
const hosts = (i: PartId) => (i === 'clutch' ? (['crp2'] as const) : isIn('Wheel', i) ? BASES[i] : undefined)
export const seated = (i: PartId, on: readonly PartId[]) => hosts(i)?.some((h) => on.includes(h)) ?? true

const clash = (a: PartId, b: PartId) =>
  (isIn('Cockpit', a) && NOT[a as CockpitId].includes(b)) ||
  (isIn('Wheelbase', a) && !!BASES[b] && !BASES[b].includes(a)) ||
  (a === 'clutch' && isIn('Pedals', b) && b !== 'crp2')

export function against(i: PartId, on: readonly PartId[]): PartId[] {
  const all = on.filter((x) => x !== i && !swaps(i, x) && (clash(i, x) || (x !== 'clutch' && clash(x, i))))
  return all.length || seated(i, on) || hostFor(i, on) ? all : against(hosts(i)![0]!, on)
}
export const hostFor = (i: PartId, on: readonly PartId[]) =>
  seated(i, on) ? undefined : hosts(i)!.find((h) => !against(h, on).length)

export function toggled(i: PartId, on: readonly PartId[]): PartId[] {
  let next = on.filter((x) => x !== i)
  if (next.length === on.length)
    for (const x of [hostFor(i, on), i]) if (x) next = [...next.filter((y) => !swaps(x, y)), x]
  return next.filter((x) => seated(x, next))
}
export function sound(parts: readonly PartId[]): PartId[] {
  const on: PartId[] = []
  for (const i of [...STEPS.Cockpit, ...STEP_NAMES.flatMap((step) => STEPS[step])])
    if (parts.includes(i) && !on.some((x) => x === i || swaps(i, x)) && !against(i, on).length && seated(i, on)) on.push(i)
  return on
}
