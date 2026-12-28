// Checks the rules in src/fit.ts: node src/dev/fit.check.ts
import { PART_IDS, type PartId } from '../catalog.ts'
import { against, sound, toggled } from '../fit.ts'

function same(got: PartId[], want: PartId[]) {
  if (`${got}` !== `${want}`) throw new Error(`got ${got}, not ${want}`)
}
same(against('rs50', ['r9', 'cs']), ['cs'])
same(against('rs50', ['r9']), []) // takes the place of the R9
same(against('cs', ['lg']), ['lg']) // no base goes with both
same(against('ws', ['sgp', 'seat']), ['sgp', 'seat'])
same(toggled('cs', []), ['r9', 'cs']) // brings its base
same(toggled('r9', ['r9', 'cs', 'crp2']), ['crp2']) // the wheel goes with it
same(toggled('lite', ['crp2', 'clutch']), ['lite'])
same(sound(['ws', 'r9', 'cs', 'lg', 'seat']), ['ws', 'r9', 'cs'])
// Any row of allowed clicks gives a sound rig
let on: PartId[] = []
for (let n = 0; n < 20000; n++) {
  const i = PART_IDS[Math.floor(Math.random() * PART_IDS.length)]!
  if (!on.includes(i) && against(i, on).length) continue
  on = toggled(i, on)
  same([...sound(on)].sort(), [...on].sort())
}
console.log('fit: ok')
