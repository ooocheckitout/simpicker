// Every part of the picker. Its key names its files: assets/models/<key>.glb and assets/pictures/<key>.webp
// store = the maker's own product page. MOZA sells the R5, ES and SR-P Lite only together, as the R5 Bundle
// Thrustmaster and Logitech sell each wheel only together with its pedals
const T300_SET = 'https://www.thrustmaster.com/products/t300rs-gt-edition/'
const G29_SET = 'https://www.logitechg.com/en-us/shop/p/driving-force-racing-wheel'
const R5_SET = 'https://eu.mozaracing.com/products/r5-racing-bundle'
const MOZA = 'https://mozaracing.com/products/'
const TREQ = 'https://www.treq-sim.com/shop/accessories-5/'

// id = the part's number in shared links. Never change one, and never give the id of a removed part to a new one
export const CATALOG = {
  gt1: {
    id: 0,
    name: 'GT1 Evo cockpit',
    store: 'https://sim-lab.eu/products/gt1-evo-sim-racing-cockpit',
  },
  ws: {
    id: 1,
    name: 'Wheel Stand 2.0',
    store: 'https://nextlevelracing.com/products/racing-wheel-stand-2-0/',
  },
  r5: { id: 2, name: 'R5 wheelbase', store: R5_SET },
  es: { id: 3, name: 'ES wheel', store: R5_SET },
  cs: { id: 4, name: 'CS V2P wheel', store: MOZA + 'cs-v2p-wheel' },
  lite: { id: 5, name: 'SR-P Lite pedals', store: R5_SET },
  r9: { id: 6, name: 'R9 wheelbase', store: MOZA + 'r9-wheelbase' },
  crp2: {
    id: 7,
    name: 'CRP2 pedals',
    store: MOZA + 'crp2-pedals',
  },
  clutch: { id: 8, name: 'Clutch pedal', store: MOZA + 'crp2-clutch' },
  t300: { id: 9, name: 'T300RS GT wheel', store: T300_SET },
  t3pa: { id: 10, name: 'T3PA-GT pedals', store: T300_SET },
  g29: { id: 11, name: 'G29 wheel', store: G29_SET },
  lg: { id: 12, name: 'G29 / G923 pedals', store: G29_SET },
  alpha: {
    id: 13,
    name: 'Alpha wheelbase',
    store: 'https://simagic.com/pages/details-alpha',
  },
  hbp: { id: 14, name: 'HBP handbrake', store: MOZA + 'hbp-handbrake' },
  sgp: { id: 15, name: 'SGP shifter', store: MOZA + 'sgp-shifter' },
  hgp: { id: 16, name: 'HGP shifter', store: MOZA + 'hgp-shifter' },
  seat: {
    id: 17,
    name: 'SLIDE R1 seat',
    store: 'https://slide.com.pl/product-eng-21986-Racing-seat-Slide-R1-material-black-L.html',
  },
  sim: {
    id: 18,
    name: 'Sim-Lab tray',
    store: 'https://sim-lab.eu/products/keyboard-tray-sim-racing-accessories',
  },
  treq: { id: 19, name: 'TREQ tray', store: TREQ + 'keyboard-tray-98' },
  adv: { id: 20, name: 'TREQ Advanced tray', store: TREQ + 'advanced-keyboard-tray-63' },
  k400: {
    id: 21,
    name: 'K400 Plus keyboard',
    store: 'https://www.logitech.com/en-us/shop/p/k400-plus-touchpad-keyboard',
  },
  rival: {
    id: 22,
    name: 'Rival 3 mouse',
    store: 'https://steelseries.com/gaming-mice/rival-3-wireless',
  },
  qck: {
    id: 23,
    name: 'QcK Small mat',
    store: 'https://steelseries.com/gaming-mousepads/qck?color=black&mousepadSize=small',
  },
  pad: { id: 24, name: 'TREQ Mouse Pad', store: TREQ + 'mouse-pad-478' },
  sc3pro: { id: 25, name: 'Simucube 3 Pro', store: 'https://simucube.com/products/simucube-3-pro' },
  sc3sport: { id: 26, name: 'Simucube 3 Sport', store: 'https://simucube.com/products/simucube-3-sport' },
  // Same size as the G29, and the same pedals: lg
  g923: {
    id: 27,
    name: 'G923 wheel',
    store: 'https://www.logitechg.com/pl-pl/shop/p/g923-trueforce-sim-racing-wheel-refurb',
  },
} satisfies Record<string, { id: number; name: string; store: string }>

export type PartId = keyof typeof CATALOG
export const PART_IDS = Object.keys(CATALOG) as PartId[]
if (new Set(PART_IDS.map((key) => CATALOG[key].id)).size < PART_IDS.length) throw new Error('Two parts have the same id')

export const SHELVES: [title: string, parts: PartId[]][] = [
  ['Rig', ['gt1', 'ws']],
  ['Wheelbase', ['r9', 'r5', 'alpha', 'sc3pro', 'sc3sport', 't300', 'g29', 'g923']],
  ['Steering wheel', ['es', 'cs']],
  ['Pedals', ['crp2', 'lite', 'clutch', 't3pa', 'lg']],
  ['Shifter', ['sgp', 'hgp']],
  ['Handbrake', ['hbp']],
  ['Seat', ['seat']],
  ['Accessories', ['sim', 'treq', 'adv', 'pad']],
  ['Other', ['k400', 'rival', 'qck']],
]

/** What is on the rig at first. */
export const START: PartId[] = [
  'gt1',
  'r9',
  'crp2',
  'clutch',
  'hbp',
  'sgp',
  'seat',
  'sim',
  'k400',
  'rival',
  'qck',
  'pad',
]

/** Each part has its own model file. MOZA's mounting plate has one too, because it comes with any shifter or handbrake. */
export type ModelId = PartId | 'plate'
export const MODEL_IDS: ModelId[] = [...PART_IDS, 'plate']
