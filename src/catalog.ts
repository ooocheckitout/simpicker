// Every part of the picker. Its key names its files: assets/models/<key>.glb and assets/pictures/<key>.webp
// store = the maker's own product page, in its Euro version
// price = the regular price there on 28 December 2026, in euros, without discounts. It
// includes VAT: Dutch at Sim-Lab, German at Next Level Racing, Polish (23%) at Simucube. Shops may change it with the visitor's country
// MOZA sells the R5, ES and SR-P Lite only together, as the R5 Bundle
// Thrustmaster and Logitech sell each wheel only together with its pedals, and the RS50 here is the set with its wheel
const T300_SET = { store: 'https://shop.thrustmaster.com/en_eu/t300-rs-gt-edition.html', price: 399.99 }
const G29_SET = { store: 'https://www.logitechg.com/en-eu/shop/p/driving-force-racing-wheel', price: 349.99 }
const R5_SET = { store: 'https://eu.mozaracing.com/products/r5-racing-bundle', price: 479 }
const MOZA = 'https://eu.mozaracing.com/products/'
const FANATEC = 'https://www.fanatec.com/eu/en/p/'
const TREQ = 'https://www.treq-sim.com/shop/accessories-5/'

// name = the maker and the exact product name, as shown everywhere. brand = the maker alone, for the filter
// id = the part's number in shared links. Never change one, and never give the id of a removed part to a new one.
// Removed: 13, 21, 22, 23
export const CATALOG = {
  gt1: {
    id: 0,
    brand: 'Sim-Lab',
    name: 'Sim-Lab GT1 Evo',
    store: 'https://sim-lab.eu/en-nl/products/gt1-evo-sim-racing-cockpit',
    price: 379,
  },
  ws: {
    id: 1,
    brand: 'Next Level Racing',
    name: 'Next Level Racing Wheel Stand 2.0',
    store: 'https://nextlevelracing.com/en-de/products/racing-wheel-stand-2-0/',
    price: 229,
  },
  r5: { id: 2, brand: 'MOZA', name: 'MOZA R5', ...R5_SET },
  es: { id: 3, brand: 'MOZA', name: 'MOZA ES Steering Wheel', ...R5_SET },
  cs: { id: 4, brand: 'MOZA', name: 'MOZA CS V2P Steering Wheel', store: MOZA + 'cs-v2p-wheel', price: 279 },
  lite: { id: 5, brand: 'MOZA', name: 'MOZA SR-P Lite Pedals', ...R5_SET },
  r9: { id: 6, brand: 'MOZA', name: 'MOZA R9', store: MOZA + 'r9-wheelbase', price: 399 },
  crp2: {
    id: 7,
    brand: 'MOZA',
    name: 'MOZA CRP2 Load Cell Pedals',
    store: MOZA + 'crp2-pedals',
    price: 449,
  },
  clutch: { id: 8, brand: 'MOZA', name: 'MOZA CRP2 Load Cell Clutch Pedal', store: MOZA + 'crp2-clutch', price: 109 },
  t300: { id: 9, brand: 'Thrustmaster', name: 'Thrustmaster T300RS GT Edition', ...T300_SET },
  t3pa: { id: 10, brand: 'Thrustmaster', name: 'Thrustmaster T3PA-GT Pedals', ...T300_SET },
  g29: { id: 11, brand: 'Logitech', name: 'Logitech G29 Driving Force', ...G29_SET },
  lg: { id: 12, brand: 'Logitech', name: 'Logitech G29 / G923 Pedals', ...G29_SET },
  hbp: { id: 14, brand: 'MOZA', name: 'MOZA HBP High-Precision Handbrake', store: MOZA + 'hbp-handbrake', price: 109 },
  sgp: { id: 15, brand: 'MOZA', name: 'MOZA SGP Sequential Shifter', store: MOZA + 'sgp-shifter', price: 139 },
  hgp: { id: 16, brand: 'MOZA', name: 'MOZA HGP Shifter', store: MOZA + 'hgp-shifter', price: 159 },
  seat: {
    id: 17,
    brand: 'SLIDE',
    name: 'SLIDE R1',
    store: 'https://slide.com.pl/product-eng-21986-Racing-seat-Slide-R1-material-black-L.html',
    price: 247.81,
  },
  sim: {
    id: 18,
    brand: 'Sim-Lab',
    name: 'Sim-Lab Keyboard Tray',
    store: 'https://sim-lab.eu/en-nl/products/keyboard-tray-sim-racing-accessories',
    price: 69,
  },
  treq: { id: 19, brand: 'TREQ', name: 'TREQ Keyboard Tray', store: TREQ + 'keyboard-tray-98', price: 59.97 },
  adv: { id: 20, brand: 'TREQ', name: 'TREQ Advanced Keyboard Tray', store: TREQ + 'advanced-keyboard-tray-63', price: 100.64 },
  // With the profile, as in the model
  pad: { id: 24, brand: 'TREQ', name: 'TREQ Mouse Pad', store: TREQ + 'mouse-pad-478', price: 45.74 },
  sc3pro: { id: 25, brand: 'Simucube', name: 'Simucube 3 Pro', store: 'https://simucube.com/products/simucube-3-pro', price: 1523.97 },
  sc3sport: { id: 26, brand: 'Simucube', name: 'Simucube 3 Sport', store: 'https://simucube.com/products/simucube-3-sport', price: 1277.97 },
  // Same size as the G29, and the same pedals: lg
  g923: {
    id: 27,
    brand: 'Logitech',
    name: 'Logitech G923',
    store: 'https://www.logitechg.com/en-eu/shop/p/g923-trueforce-sim-racing-wheel',
    price: 379.99,
  },
  trophy: {
    id: 28,
    brand: 'Playseat',
    name: 'Playseat Trophy',
    store: 'https://www.logitechg.com/en-eu/shop/p/playseat-trophy-sim-racing-seat',
    price: 599.99,
  },
  challenge: {
    id: 29,
    brand: 'Playseat',
    name: 'Playseat Challenge X',
    store: 'https://www.logitechg.com/en-eu/shop/p/playseat-challenge-x-sim-racing-seat',
    price: 299.99,
  },
  // Without a seat
  cgt: {
    id: 30,
    brand: 'Fanatec',
    name: 'Fanatec ClubSport GT Cockpit',
    store: FANATEC + 'cockpits/cs_gt_c_blk/clubsport-gt-cockpit-black',
    price: 914.95,
  },
  cslc: {
    id: 31,
    brand: 'Fanatec',
    name: 'Fanatec CSL Cockpit V1.5',
    store: FANATEC + 'cockpits/crd-9010009-ww/csl-cockpit-v1-5',
    price: 249.95,
  },
  // Sold in the store as a set with its wheel: rsw has the same page and price
  rs50: {
    id: 32,
    brand: 'Logitech',
    name: 'Logitech G RS50 Base',
    store: 'https://www.logitechg.com/en-eu/shop/p/rs50-system',
    price: 649.99,
  },
  csdd: {
    id: 33,
    brand: 'Fanatec',
    name: 'Fanatec ClubSport DD+',
    store: FANATEC + 'wheel-bases/cs_dd+_eu/clubsport-dd-plus-eu',
    price: 799.95,
  },
  csldd: {
    id: 34,
    brand: 'Fanatec',
    name: 'Fanatec CSL DD (5 Nm)',
    store: FANATEC + 'wheel-bases/csl_dd_qr2l_90_eu/csl-dd-qr2l-5-nm-eu',
    price: 329.95,
  },
  // The RS Wheel Hub with the RS Round Wheel, as sold in the RS50 System
  rsw: { id: 35, brand: 'Logitech', name: 'Logitech G RS Round Wheel', store: 'https://www.logitechg.com/en-eu/shop/p/rs50-system', price: 649.99 },
  // Sold only with the ClubSport DD+, as the ClubSport Racing Wheel F1
  csf1: {
    id: 36,
    brand: 'Fanatec',
    name: 'Fanatec ClubSport Steering Wheel F1',
    store: FANATEC + 'racing-wheels/cs_rw_f1_eu/clubsport-racing-wheel-f1-eu',
    price: 1149.95,
  },
  p1v2: {
    id: 37,
    brand: 'Fanatec',
    name: 'Fanatec CSL Steering Wheel P1 V2',
    store: FANATEC + 'steering-wheels/csl_sw_p1_v2r_qr2l/csl-steering-wheel-p1-v2-qr2-lite',
    price: 139.95,
  },
  // Sold only with the ClubSport DD+, as the Gran Turismo DD Extreme
  gtdx: {
    id: 38,
    brand: 'Fanatec',
    name: 'Fanatec Gran Turismo DD Extreme Steering Wheel',
    store: FANATEC + 'sim-racing-bundles/gt_dd_ext_eu/gran-turismo-dd-extreme-eu',
    price: 1099.95,
  },
  rsp: { id: 39, brand: 'Logitech', name: 'Logitech G RS Pedals', store: 'https://www.logitechg.com/en-eu/shop/p/rs-pedals', price: 149.99 },
  csp3: { id: 40, brand: 'Fanatec', name: 'Fanatec ClubSport Pedals V3', store: FANATEC + 'pedals/csp_v3/clubsport-pedals-v3', price: 329.95 },
  cslp: { id: 41, brand: 'Fanatec', name: 'Fanatec CSL Pedals', store: FANATEC + 'pedals/csl_p/csl-pedals', price: 99.95 },
  gtseat: {
    id: 42,
    brand: 'Fanatec',
    name: 'Fanatec GT Cockpit Seat',
    store: FANATEC + 'cockpits/crd-9010003-ww/gt-cockpit-seat-black',
    price: 339.95,
  },
  cslseat: {
    id: 43,
    brand: 'Fanatec',
    name: 'Fanatec CSL Cockpit Seat',
    store: FANATEC + 'cockpits/csl_c_seat/csl-cockpit-seat',
    price: 129.95,
  },
} satisfies Record<string, Part>

type Part = { id: number; brand: string; name: string; store: string; price: number }
export type PartId = keyof typeof CATALOG
export const PART_IDS = Object.keys(CATALOG) as PartId[]
for (const { brand, name } of Object.values(CATALOG)) if (!name.startsWith(brand)) throw new Error(`${name} does not start with its maker, ${brand}`)
if (new Set(PART_IDS.map((key) => CATALOG[key].id)).size < PART_IDS.length) throw new Error('Two parts have the same id')

/** The steps of the builder, in their order. A rig has one part of each at most, but the clutch goes next to its pedals. */
export const STEPS = {
  Wheelbase: ['r9', 'r5', 'sc3pro', 'sc3sport', 't300', 'g29', 'g923', 'rs50', 'csdd', 'csldd'],
  Wheel: ['cs', 'es', 'rsw', 'csf1', 'p1v2', 'gtdx'],
  Pedals: ['crp2', 'clutch', 'lite', 't3pa', 'lg', 'rsp', 'csp3', 'cslp'],
  Shifter: ['sgp', 'hgp'],
  Handbrake: ['hbp'],
  Cockpit: ['gt1', 'ws', 'trophy', 'challenge', 'cgt', 'cslc'],
  Seat: ['seat', 'gtseat', 'cslseat'],
  Mounts: ['sim', 'treq', 'adv'],
  Accessories: ['pad'],
} as const satisfies Record<string, readonly PartId[]>
export type Step = keyof typeof STEPS
export const STEP_NAMES = Object.keys(STEPS) as Step[]
export type CockpitId = (typeof STEPS.Cockpit)[number]

/** What a new rig starts with. */
export const START: PartId[] = ['r9']

/** Each part has its own model file. MOZA's mounting plate has one too, because it comes with any shifter or handbrake. */
export type ModelId = PartId | 'plate'
export const MODEL_IDS: ModelId[] = [...PART_IDS, 'plate']

/** The price of these parts. Parts sold only together share a store page, and are paid for once. */
export function total(parts: PartId[]) {
  // These two wheels come with the ClubSport DD+
  const withBase = parts.includes('csf1') || parts.includes('gtdx')
  const sold = parts
    .filter((id) => id !== 'csdd' || !withBase)
    .map((id) => CATALOG[id === 'lg' && parts.includes('g923') ? 'g923' : id]) // the G923 comes with the same pedals as the G29
  return [...new Map(sold.map((part) => [part.store, part.price])).values()].reduce((sum, price) => sum + price, 0)
}

const EUROS = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })
export const money = (price: number) => EUROS.format(price)
