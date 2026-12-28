import { CATALOG, PART_IDS, STEP_NAMES, type PartId } from './catalog.ts'

const LETTERS = '2346789BCDFGHJKLMNPQRTVWXYZbcdfghjkmnpqrstvwxyz'
const BASE = BigInt(LETTERS.length)
const SHORTEST = 6
const LONGEST = 12

const MOST = 10
if (STEP_NAMES.length + 1 > MOST) throw new Error('A rig can have more parts than a link can hold. See Share links in README.md')

function sets(id: number, most: number) {
  let all = 1n
  for (let size = 1, ways = 1n; size <= most; size++) all += ways = (ways * BigInt(id - size + 1)) / BigInt(size)
  return all
}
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
