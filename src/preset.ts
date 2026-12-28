// A link is one hexadecimal number with a bit for each part: its id in CATALOG
import { CATALOG, PART_IDS, type PartId } from './catalog'

const bit = (key: PartId) => 1n << BigInt(CATALOG[key].id)

export const write = (parts: PartId[]) => parts.reduce((all, id) => all | bit(id), 0n).toString(16)

/** The parts in a link, without those that are gone from the catalog. Null when it is broken. */
export function read(link: string): PartId[] | null {
  if (!/^[\da-f]{1,99}$/i.test(link)) return null
  const all = BigInt('0x' + link),
    parts = PART_IDS.filter((id) => all & bit(id))
  return parts.length || !all ? parts : null
}
