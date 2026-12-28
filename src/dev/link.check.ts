// Checks the links in src/link.ts: node src/dev/link.check.ts
import { PART_IDS, type PartId } from '../catalog.ts'
import { read, write } from '../link.ts'

function same(got: unknown, want: unknown) {
  if (`${got}` !== `${want}`) throw new Error(`got ${got}, not ${want}`)
}
// Links that people may have shared. Add to these, but never change one
const SHARED: Record<string, PartId[]> = {
  PCPzrH: [],
  Rr4q7c: ['r9'],
  mrkBnX: ['gt1'],
  hL2kWN: ['trophy', 'rs50', 'rsw', 'rsp'],
  x43t3Q: ['cgt', 'csdd', 'csf1', 'csp3', 'gtseat'],
  WBnt2x: ['ws', 't300', 't3pa'],
  jJvQ67: ['gt1', 'r9', 'cs', 'crp2', 'clutch', 'hgp', 'hbp', 'seat', 'sim', 'pad'],
  '6VdbXN': ['cslseat'],
}
for (const [link, parts] of Object.entries(SHARED)) {
  same(write(parts), link)
  same(write([...parts].reverse()), link) // in any order
  same([...read(link)!].sort(), [...parts].sort())
}
// Any rig comes back from its link, and no two have the same one
const seen = new Map<string, string>()
for (let n = 0; n < 10000; n++) {
  const parts = PART_IDS.filter(() => Math.random() < 0.15).slice(0, 10),
    link = write(parts)
  same(link.length, 6)
  same(read(link), parts)
  same(seen.get(link) ?? parts, parts)
  seen.set(link, `${parts}`)
}
for (const broken of ['', '40', '2KJMn', '2KJMn0', '2KJMné', '#2KJMn', '2'.repeat(13)]) same(read(broken), null)
for (let n = 0; n < 20000; n++) {
  // No link of the right form may crash the page
  const link = Array.from({ length: 6 + (n % 7) }, () => 'BCDFGHJKLM2346789xyz'[Math.floor(Math.random() * 20)]).join('')
  read(link)
}
console.log('link: ok')
