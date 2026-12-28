# Pedal dimensions

Sizes behind `rsp.glb`, `csp3.glb` and `cslp.glb`, in millimetres.

- **Official**: the maker prints the number.
- **Measured**: read off an official drawing or picture, scaled by an official number. The maker does not state it.
- **Estimated**: judged by eye from official pictures. Do not rely on it.

All three sets stand on the same heel holes, 275 apart, with a second row 248 further forward.
"Behind" and "forward" below follow the driver's view: the heel plate is nearest the driver.

## Logitech G RS Pedals (`rsp`)

Sources: [specification][rs-spec], [setup guide][rs-guide].
Modelled without the extenders. The clutch is sold separately and is not modelled.

| Dimension | Value | Source | Kind |
| --- | --- | --- | --- |
| Width x height x depth | 378.8 x 203.5 x 381.6 | [specification][rs-spec] | Official |
| Depth with extenders | 421.8 | [specification][rs-spec] | Official |
| Heel holes, side to side | 275 | [setup guide][rs-guide], p. 11, scaled by the official width | Measured |
| Rear hole of each module, forward of the heel holes | 248 | same, p. 11; p. 7 agrees | Measured |
| Rear holes, side to side (modules at the ends) | 260 | same, p. 11 | Measured |
| Heel holes to the front edge | 30.6 | same, p. 11 | Measured |
| Heel plate hole pitch / distance between rows | 32.5 / 60 | same, p. 11 | Measured |
| Module width x length | 52 x 326 | same, p. 11 | Measured |
| Pad width, brake / throttle | 67 / 72.4 | same, p. 11 | Measured |
| Pad length, brake / throttle | 112 / 152 | same, p. 7 | Measured |
| Pivot, arm angle, module side heights | - | same, p. 7, heights scaled to the official 203.5 | Measured |
| Bolt size (M6), sheet thickness, load cell stack | - | pictures | Estimated |

Logitech publishes no hole spacing. The 275 x 248 above matches Fanatec's official pattern, but it is a measurement.
The simplified drawings on pages 8 and 9 of the guide place the rear hole differently and were not used.

## Fanatec ClubSport Pedals V3 (`csp3`)

Sources: [drilling template][v3-template], [manual][v3-manual], [product page][v3-page].
Modelled without the damper kit.

| Dimension | Value | Source | Kind |
| --- | --- | --- | --- |
| Holes, side to side x front to back | 275 x 248 | [drilling template][v3-template] | Official |
| Hole diameter | 8.5 | [drilling template][v3-template] | Official |
| Holes to each side / front edge / rear edge | 33 / 24 / 52 | [drilling template][v3-template] | Official |
| Width x depth, sums of the above | 341 x 324 | [drilling template][v3-template] | Official |
| Extra depth with the damper kit | 43 | [drilling template][v3-template] | Official |
| Screws go in from below, nut on top | - | [manual][v3-manual], p. 10 | Official |
| Pad width | 84 | [drilling template][v3-template] | Measured |
| Pedals, centre to centre | 117.5 | [drilling template][v3-template] | Measured |
| Cross tubes, forward of the heel holes | 131 and 288, diameter 16 | [drilling template][v3-template] | Measured |
| Height | 205 | front picture on the [product page][v3-page], scaled by the template | Estimated |
| Heel plate angle | 34.6 degrees | pictures | Estimated |
| Tube heights, side arches, springs, thicknesses | - | pictures | Estimated |

Fanatec lists 43 x 28 x 43 cm for this set. That looks like the box, so it was not used.
The model is 329 deep and 343.8 wide: the spring boxes and the screw heads stand out past the template's outline.

## Fanatec CSL Pedals (`cslp`)

Sources: [drilling template][csl-template], [manual][csl-manual], [product page][csl-page].

| Dimension | Value | Source | Kind |
| --- | --- | --- | --- |
| Width x depth x height | 360 x 343.73 x 219 | [manual][csl-manual] | Official |
| Heel holes, side to side | 275 | [drilling template][csl-template] | Official |
| Rear holes, forward of the heel holes | 248 | [drilling template][csl-template] | Official |
| Heel holes / rear holes | M6 thread / diameter 8 | [drilling template][csl-template] | Official |
| Heel bolt | M6 x (22 + plate thickness) | [manual][csl-manual] | Official |
| Heel holes to the front edge | 30.87 | [drilling template][csl-template] | Official |
| Rear hole to the module's rear screw row | 152 | [drilling template][csl-template] | Official |
| Heel plate hole pitch | 32.5 (the manual prints 30.85) | [drilling template][csl-template] | Official |
| Pedals and rear holes, side to side | 195, six pitches | [drilling template][csl-template] | Measured |
| Distance between heel plate rows | 68 | [drilling template][csl-template] | Measured |
| Module width | 51 | [drilling template][csl-template] | Measured |
| Pad width, brake / throttle | 70 / 50.4 | [drilling template][csl-template] | Measured |
| Pad length | 116 | [drilling template][csl-template] | Measured |
| Heel plate height | 29 | sketch in the [manual][csl-manual] | Estimated |
| Arm thickness, spring, foam, side plate outline | - | pictures | Estimated |

## Where the bolts land

Rig coordinates: x forward, y left, z up, at the top of the pedal plate in its default place. Every set is centred on y 290.
`s` runs along the plate, 0 at its forward edge, negative towards the driver.

| Rig | Row | s | x | z | y |
| --- | --- | --- | --- | --- | --- |
| `gt1` | Heel | -322.5 | 968.4 | 228.4 | 152.5 and 427.5 |
| `gt1` | Rear | -74.5 | 1215.7 | 246.5 | `rsp` 160 and 420, `csp3` 152.5 and 427.5, `cslp` 192.5 and 387.5 |
| `ws` | Heel | -345 | 813.3 | 126.2 | 152.5 and 427.5 |

On `ws` no two rows of slots are 248 apart (the nearest are 240 and 255), so the sets are held by the heel row only
and their rear bolts are hidden there.

[rs-spec]: https://support.logi.com/hc/en-ca/articles/33169977820695-Specification-RS-Pedals
[rs-guide]: https://www.logitech.com/content/dam/support/simulation/rs-pedals/rs-pedals-setup-guide-ap.pdf
[v3-template]: https://www3.corsair.com/Files/Fanatec/Documentation/CSP-V3_DrillingTemplate-A2.pdf
[v3-manual]: https://www3.corsair.com/Files/Fanatec/Documentation/CSP-V3_Manual.pdf
[v3-page]: https://www.fanatec.com/eu/en/p/pedals/csp_v3/clubsport-pedals-v3
[csl-template]: https://www.fanatec.com/au/de/explorer/documents/5/CSL-P_Drilling-Template-A2_04.pdf
[csl-manual]: https://www3.corsair.com/Files/Fanatec/Documentation/P1903-CSL-P-Manual-EN_01.pdf
[csl-page]: https://www.fanatec.com/eu/en/p/pedals/csl_p/csl-pedals
