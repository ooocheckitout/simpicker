// Every part of the picker. Its key names its files: assets/models/<key>.glb and assets/pictures/<key>.webp
// store = the maker's own product page, in its Euro version
// price = the regular price there on 28 December 2026, in euros, without discounts. It
// includes VAT: Dutch at Sim-Lab, German at Next Level Racing, Polish (23%) at Simucube. Shops may change it with the visitor's country
// MOZA sells the R5, ES and SR-P Lite only together, as the R5 Bundle
// Thrustmaster and Logitech sell each wheel only together with its pedals
const T300_SET = { store: 'https://shop.thrustmaster.com/en_eu/t300-rs-gt-edition.html', price: 399.99 }
const G29_SET = { store: 'https://www.logitechg.com/en-eu/shop/p/driving-force-racing-wheel', price: 349.99 }
const R5_SET = { store: 'https://eu.mozaracing.com/products/r5-racing-bundle', price: 479 }
const MOZA = 'https://eu.mozaracing.com/products/'
const FANATEC = 'https://www.fanatec.com/eu/en/p/pedals/'
const TREQ = 'https://www.treq-sim.com/shop/accessories-5/'

// id = the part's number in shared links. Never change one, and never give the id of a removed part to a new one.
// Removed: 13, 21, 22, 23
export const CATALOG = {
  gt1: {
    id: 0,
    name: 'GT1 Evo cockpit',
    store: 'https://sim-lab.eu/en-nl/products/gt1-evo-sim-racing-cockpit',
    price: 379,
  },
  ws: {
    id: 1,
    name: 'Wheel Stand 2.0',
    store: 'https://nextlevelracing.com/en-de/products/racing-wheel-stand-2-0/',
    price: 229,
  },
  r5: { id: 2, name: 'R5 wheelbase', ...R5_SET },
  es: { id: 3, name: 'ES wheel', ...R5_SET },
  cs: { id: 4, name: 'CS V2P wheel', store: MOZA + 'cs-v2p-wheel', price: 279 },
  lite: { id: 5, name: 'SR-P Lite pedals', ...R5_SET },
  r9: { id: 6, name: 'R9 wheelbase', store: MOZA + 'r9-wheelbase', price: 399 },
  crp2: {
    id: 7,
    name: 'CRP2 pedals',
    store: MOZA + 'crp2-pedals',
    price: 449,
  },
  clutch: { id: 8, name: 'Clutch pedal', store: MOZA + 'crp2-clutch', price: 109 },
  t300: { id: 9, name: 'T300RS GT wheel', ...T300_SET },
  t3pa: { id: 10, name: 'T3PA-GT pedals', ...T300_SET },
  g29: { id: 11, name: 'G29 wheel', ...G29_SET },
  lg: { id: 12, name: 'G29 / G923 pedals', ...G29_SET },
  hbp: { id: 14, name: 'HBP handbrake', store: MOZA + 'hbp-handbrake', price: 109 },
  sgp: { id: 15, name: 'SGP shifter', store: MOZA + 'sgp-shifter', price: 139 },
  hgp: { id: 16, name: 'HGP shifter', store: MOZA + 'hgp-shifter', price: 159 },
  seat: {
    id: 17,
    name: 'SLIDE R1 seat',
    store: 'https://slide.com.pl/product-eng-21986-Racing-seat-Slide-R1-material-black-L.html',
    price: 247.81,
  },
  sim: {
    id: 18,
    name: 'Sim-Lab tray',
    store: 'https://sim-lab.eu/en-nl/products/keyboard-tray-sim-racing-accessories',
    price: 69,
  },
  treq: { id: 19, name: 'TREQ tray', store: TREQ + 'keyboard-tray-98', price: 59.97 },
  adv: { id: 20, name: 'TREQ Advanced tray', store: TREQ + 'advanced-keyboard-tray-63', price: 100.64 },
  // With the profile, as in the model
  pad: { id: 24, name: 'TREQ Mouse Pad', store: TREQ + 'mouse-pad-478', price: 45.74 },
  sc3pro: { id: 25, name: 'Simucube 3 Pro', store: 'https://simucube.com/products/simucube-3-pro', price: 1523.97 },
  sc3sport: { id: 26, name: 'Simucube 3 Sport', store: 'https://simucube.com/products/simucube-3-sport', price: 1277.97 },
  // Same size as the G29, and the same pedals: lg
  g923: {
    id: 27,
    name: 'G923 wheel',
    store: 'https://www.logitechg.com/en-eu/shop/p/g923-trueforce-sim-racing-wheel',
    price: 379.99,
  },
  trophy: {
    id: 28,
    name: 'Playseat Trophy',
    store: 'https://www.logitechg.com/en-eu/shop/p/playseat-trophy-sim-racing-seat',
    price: 599.99,
  },
  challenge: {
    id: 29,
    name: 'Playseat Challenge X',
    store: 'https://www.logitechg.com/en-eu/shop/p/playseat-challenge-x-sim-racing-seat',
    price: 299.99,
  },
  // Without a seat
  cgt: {
    id: 30,
    name: 'ClubSport GT Cockpit',
    store: 'https://www.fanatec.com/eu/en/p/cockpits/cs_gt_c_blk/clubsport-gt-cockpit-black',
    price: 914.95,
  },
  cslc: {
    id: 31,
    name: 'CSL Cockpit V1.5',
    store: 'https://www.fanatec.com/eu/en/p/cockpits/crd-9010009-ww/csl-cockpit-v1-5',
    price: 249.95,
  },
} satisfies Record<string, Part>

type Part = { id: number; name: string; store: string; price: number }
export type PartId = keyof typeof CATALOG
/** The frames. There is always exactly one. */
export const RIGS = ['gt1', 'ws', 'trophy', 'challenge', 'cgt', 'cslc'] as const satisfies PartId[]
export type RigId = (typeof RIGS)[number]
export const PART_IDS = Object.keys(CATALOG) as PartId[]
if (new Set(PART_IDS.map((key) => CATALOG[key].id)).size < PART_IDS.length) throw new Error('Two parts have the same id')

export const SHELVES: [title: string, parts: PartId[]][] = [
  ['Rig', [...RIGS]],
  ['Wheelbase', ['r9', 'r5', 'sc3pro', 'sc3sport', 't300', 'g29', 'g923']],
  ['Steering wheel', ['es', 'cs', 'rsw', 'csf1', 'p1v2', 'gtdx']],
  ['Pedals', ['crp2', 'lite', 'clutch', 't3pa', 'lg']],
  ['Shifter', ['sgp', 'hgp']],
  ['Handbrake', ['hbp']],
  ['Seat', ['seat', 'gtseat', 'cslseat']],
  ['Accessories', ['sim', 'treq', 'adv', 'pad']],
]

/** What is on the rig at first. */
export const START: PartId[] = ['gt1', 'r9', 'cs', 'crp2', 'clutch', 'hbp', 'sgp', 'seat']

/** Each part has its own model file. MOZA's mounting plate has one too, because it comes with any shifter or handbrake. */
export type ModelId = PartId | 'plate'
export const MODEL_IDS: ModelId[] = [...PART_IDS, 'plate']

/** The price of these parts. Parts sold only together share a store page, and are paid for once. */
export function total(parts: PartId[]) {
  // The G923 comes with the same pedals as the G29
  const sold = parts.map((id) => CATALOG[id === 'lg' && parts.includes('g923') ? 'g923' : id])
  return [...new Map(sold.map((part) => [part.store, part.price])).values()].reduce((sum, price) => sum + price, 0)
}

const EUROS = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })
export const money = (price: number) => EUROS.format(price)
