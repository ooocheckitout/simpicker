// The parts in a link. Every set of parts has its own number, and the link is that number, scrambled, in 47 letters.
// Never change anything here that the check in src/dev/link.check.ts holds on to: links people have shared would open other rigs
import { CATALOG, PART_IDS, STEP_NAMES, type PartId } from './catalog.ts'

const LETTERS = '2346789BCDFGHJKLMNPQRTVWXYZbcdfghjkmnpqrstvwxyz' // no vowels, so no words, and nothing that looks like 0, 1 or 5
const BASE = BigInt(LETTERS.length)
const SHORTEST = 6
const LONGEST = 12

/** One part of each step, and the clutch. */
const MOST = 10
if (STEP_NAMES.length + 1 > MOST) throw new Error('A rig can have more parts than a link can hold. See Share links in README.md')

/** How many sets of up to `most` parts there are with ids below `id`. */
function sets(id: number, most: number) {
  let all = 1n
  for (let size = 1, ways = 1n; size <= most; size++) all += ways = (ways * BigInt(id - size + 1)) / BigInt(size)
  return all
}
// Sets are in the order of their highest id, then the next one, and so on. So a new part, with a higher id, only adds
// numbers at the end, and those of all other sets stay the same
function numberOf(ids: number[]) {
  return ids.sort((a, b) => b - a).reduce((n, id, i) => n + sets(id, MOST - i), 0n)
}
function idsOf(n: bigint) {
  const ids: number[] = []
  while (n) {
    const most = MOST - ids.length
    let id = 0
    while (sets(id + 1, most) <= n) id++
    ids.push(id)
    n -= sets(id, most)
  }
  return ids
}

// Neighbouring numbers get links that look nothing alike. BACK undoes TIMES: their product is 1 more than a multiple of 47 ** LONGEST
const TIMES = 71810285764589540523n
const BACK = 95954393705574515993n
const PLUS = 31584119715676040282n

export function write(parts: readonly PartId[]) {
  const n = numberOf(parts.map((key) => CATALOG[key].id))
  let length = SHORTEST
  while (n >= BASE ** BigInt(length)) length++
  let rest = (n * TIMES + PLUS) % BASE ** BigInt(length),
    link = ''
  for (; link.length < length; rest /= BASE) link = LETTERS[Number(rest % BASE)] + link
  return link
}

/** The parts in a link, without those that are gone from the catalog. Null when it is broken. */
export function read(link: string): PartId[] | null {
  if (link.length < SHORTEST || link.length > LONGEST) return null
  let all = 0n
  for (const letter of link) {
    const value = LETTERS.indexOf(letter)
    if (value < 0) return null
    all = all * BASE + BigInt(value)
  }
  const size = BASE ** BigInt(link.length),
    ids = idsOf(((((all - PLUS) * BACK) % size) + size) % size),
    parts = PART_IDS.filter((key) => ids.includes(CATALOG[key].id))
  return parts.length || !ids.length ? parts : null
}
