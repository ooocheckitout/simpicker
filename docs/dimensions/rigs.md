# Dimensions of the frames

Playseat Trophy (`trophy`), Playseat Challenge X (`challenge`), Fanatec ClubSport GT Cockpit (`cgt`) and Fanatec CSL Cockpit V1.5 (`cslc`). Read on 28 December 2026.

Every value has one of three grades:

- **official**: the maker states the number
- **measured**: read from an official picture, scaled by an official dimension. Pictures have some perspective, so expect ±10 mm, and ±20 mm far from the middle
- **estimated**: no official number and no reliable scale. It is a judgement, or it was chosen so that the parts in the catalog can be mounted

All shapes were built from these dimensions. No CAD data of the makers was used.

## Coordinates

Rig coordinates are those of `src/viewer.ts`, in mm: x forwards, y to the driver's left with the centre line at 290, z up from the floor. A mounting place is the front edge of a plate's top face (x, z) and its tilt in degrees; a positive tilt lowers the front.

| Frame | Rig x of its rear end | Wheelbase plate (x, z, tilt) | Pedal plate (x, z, tilt) | Seat (x, z, tilt) |
| --- | --- | --- | --- | --- |
| `trophy` | -90 | 764, 612, 5° | 1322, 135, -10° | has its own |
| `challenge` | -115 | 764, 704, 5° | 1281, 158, -13° | has its own |
| `cgt` | -89 | 764, 603, 5° | 1378, 218, -12° | 187.2, 53.8, -5.1° |
| `cslc` | 1 | 764, 668, 5° | 1287, 240, -14° | 56, 149, 0° |

The edge of the wheelbase place is a reference line: the metal plate reaches 24 to 85 mm further forward, and ends 137 mm behind the line on every frame, so that the step under the T300 and G29 clears it. All of these are adjustable on the real products. The positions are measured from the pictures, the tilts are chosen within the adjustment.

## Seat mounting holes

### `cgt`

Two upright brackets with rows of slots hold the seat by its side holes.

| Hole, each side | x | z | Grade |
| --- | --- | --- | --- |
| rear | 197 | 147 | measured |
| front | 488 | 165 | measured |

- Hole spacing: 290 mm, official. The two points above are 291.5 mm apart.
- Slots every 15 mm in height: rear z 117 to 177, front z 135 to 240. The spacing is estimated.
- Inner faces of the brackets: y = 64 and y = 516, so 452 mm apart. **Estimated**: Fanatec gives no width. It was set so that the widest part of the SLIDE R1 shell clears them.
- A seat with 290 mm side holes goes straight on. The model of the SLIDE R1 is shown without its own slide and side brackets here, because the cockpit's brackets replace them.

### `cslc`

Two slotted plates lie on four cylinder nuts on two cross rods. Fanatec bolts the seat to the plates from below, with M8.

| What | x | y | z | Grade |
| --- | --- | --- | --- | --- |
| Rear slots for the seat bolts | 35 to 115 | 125 and 455 | top face 149 | estimated |
| Front slots for the seat bolts | 321 to 401 | 125 and 455 | top face 149 | estimated |
| Cylinder nuts on the rods | 70 and 366 | 97 and 483 | | estimated |

So a seat fits with bolt holes 206 to 366 mm apart lengthwise. The nuts slide along the rods, so the real width is adjustable. The SLIDE R1 stands on its slide, 318 × 330 mm between the bolts.

### Mount for a seat model

`MOUNTS.seat` carries every seat. Its reference is the point in the middle between the rear bolts of the SLIDE R1, under its slide: x 52, z 140 on the GT1 Evo. `FRAMES.cgt.at.seat` and `FRAMES.cslc.at.seat` say where that point goes. A seat model drawn on the GT1 Evo with side holes at (70, 232) and (361.5, 224) lands in the holes of `cgt`; one with bolts at x 52 and 370 and its underside at z 140 lands on the plates of `cslc`.

## Playseat Trophy

| Dimension | Value | Grade | Source |
| --- | --- | --- | --- |
| Length × width × height | 1400 × 580 × 1000 mm | official | [Logitech G store][trophy], [Playseat FAQ][trophy-faq] |
| Frame material | high carbon steel; wheel and pedal plate aluminium | official | [Logitech G store][trophy] |
| Parts and how they join | | official, no dimensions | [Manual][trophy-manual] |
| Course of the tubes, seat profile, positions of the plates | | measured | [Side][trophy-side], [front][trophy-front], [top][trophy-top], [angle][trophy-angle] |
| Main tube diameter | 42 mm | estimated | |
| Tilt of the pedal plate | 10°, adjustable | estimated | |
| Wheelbase plate | 222 × 216 mm | length measured, width estimated | [Side][trophy-side] |
| Pedal plate, thin tubes, plate thicknesses, depth of the seat's sides | | estimated | |
| Holes in both plates | | estimated: placed where the catalog's parts have their threads | |

## Playseat Challenge X

| Dimension | Value | Grade | Source |
| --- | --- | --- | --- |
| Length × width × height | 1400 × 600 × 1050 mm | official | [Playseat][challenge-playseat]. The [Logitech G store][challenge] prints the height as "105 mm" |
| Material | carbon steel | official | [Playseat][challenge-playseat] |
| Parts and how they join | | official, no dimensions | [Manual][challenge-manual] |
| Course of the tubes, fabric profile, positions of the plates | | measured | [Side][challenge-side], [front][challenge-front], [top][challenge-top], [angle][challenge-angle] |
| Distance between the pedal rails | 210 mm | measured | [Top][challenge-top] |
| Wheelbase plate | 161 × 220 mm | measured | [Top][challenge-top] |
| Tube diameters | 28, 26, 25 and 22 mm | estimated | |
| Pedal carrier: flanges up to y ±132 and a cross strip | | estimated: made wider than in the picture (±110), so that the bolts of the T3PA and G29 pedals have metal under them | |
| Tilt of the pedal carrier | 13° | chosen, the picture shows about 18° | [Side][challenge-side] |
| Holes | | estimated | |

The model is 1393 × 608 × 1050 mm: the blue levers stick out 8 mm further than the stated width.

## Fanatec ClubSport GT Cockpit

| Dimension | Value | Grade | Source |
| --- | --- | --- | --- |
| Length × width × height | 1673.9 × 773.6 × 717.6 mm, feet screwed in, to the top of the tube, without the monitor mount | official | [Fanatec article][cgt-article] |
| The same, rounded | 1675 × 775 × 725 mm | official | [Fanatec store][cgt] |
| Main tube diameter | 50 mm | official | [Fanatec article][cgt-article] |
| Side holes of the seat | 290 mm apart | official | [Fanatec article][cgt-article] |
| Monitor mount | VESA 100 × 100 mm, included | official | [Fanatec article][cgt-article] |
| Course of the tubes, positions of the pedal box, seat brackets, wheelbase plate and feet | | measured in the side view, scaled by the length of 1675 mm | [Manual][cgt-manual] |
| How far the side frames lean inwards: tube centres 716 mm apart below, 464 mm at the top | | width below follows from the official width, the top is estimated | |
| Pedal plate | 394 × 408 mm | length measured, width estimated | [Manual][cgt-manual] |
| Wheelbase plate, brackets, panels, monitor mount, plate thicknesses | | estimated | |
| Holes and slots | | estimated: same kind of pattern as in the manual, placed for the catalog's parts | |

## Fanatec CSL Cockpit V1.5

Fanatec publishes no dimensions of the assembled cockpit. Shops give different ones, for example 1200 × 500 × 1600 mm, and those were not used.

| Dimension | Value | Grade | Source |
| --- | --- | --- | --- |
| Tilt of the wheelbase plate | 0 to 30° | official | [Fanatec store][cslc] |
| Distance range of the wheelbase plate | 80 mm, and three heights | official | [Fanatec store][cslc] |
| Holes in the wheelbase plate | 7 mm, for M6 | official | [Fanatec guide][cslc-bases] |
| Parts, bolts (M8, M10) and how they join | | official, no dimensions | [Manual][cslc-manual] |
| Scale of the side picture | 0.44 px/mm | **estimated**, from a rim taken as 300 mm | [Side][cslc-side] |
| Length of the frame | 1356 mm | estimated, from that scale | |
| Main tube diameter | 41 mm | estimated, from that scale | |
| Distance between the rear rails | 594 mm | estimated, proportions from the pictures | |
| Height of the wheelbase plate | 668 mm | estimated, from that scale | |
| Everything else | | estimated, proportions from the pictures | |

## What fits

| Part | `trophy` | `challenge` | `cgt` | `cslc` |
| --- | --- | --- | --- | --- |
| R5, R9, T300, G29, G923 | yes | yes | yes | yes |
| Simucube 3 | no | no | yes | yes |
| RS50 | yes | yes | yes | yes |
| ClubSport DD+, CSL DD | yes | no | yes | yes |
| CRP2, clutch | yes | no | yes | yes |
| SR-P Lite, T3PA-GT, G29 / G923 pedals | yes | yes | yes | yes |
| Shifters, handbrake | no | no | no | no |
| RS Pedals, ClubSport Pedals V3, CSL Pedals | yes | yes | yes | yes |
| SLIDE R1, GT Cockpit Seat | no | no | yes | yes |
| CSL Cockpit Seat | no | no | no | yes |
| Trays, mouse pad | no | no | no | no |

- **Playseat**: as in Playseat's [Fit Checker][fit]. It lists only the Simucube 2, which does not fit either frame. The Simucube 3 is not listed, so it counts as not fitting. For the Challenge X it says no to the CRP2. Playseat adds that it does not recommend direct drive on the Challenge X, although the R5 and R9 can be mounted.
- **Fanatec**: both take wheelbases and pedals of other makers, says Fanatec. No list names the parts in this catalog.
- **Shifters and handbrake**: Fanatec sells the mounts for its cockpits separately. The Trophy comes without one. The Challenge X has a bar for a shifter with a single row of holes; whether the four holes of a MOZA shifter match it is not known, so shifters are off.
- **Seat**: a Playseat is a seat. Trays and the mouse pad need the GT1 Evo's aluminium profiles.
- **GT Cockpit Seat** on `cgt`: the shell is wider than the 452 mm between the brackets near their upper front corners, by up to about 20 mm on each side in the model. Both widths are estimated. Fanatec sells the two for each other, so one of the estimates is off.
- **CSL Cockpit Seat** on `cslc`: its bolts miss the outer slots by about 7 mm sideways, and the heads of the cockpit's own bolts go up to 5 mm into the cushion. The real plates slide on their rods, the model has them fixed.
- **SR-P Lite** on `challenge` and `cslc`: the makers say it can be mounted, but not through which holes. Its bolts are not drawn there.

[trophy]: https://www.logitechg.com/en-eu/shop/p/playseat-trophy-sim-racing-seat
[trophy-faq]: https://www.playseat.com/en-nl/pages/faq-trophy
[trophy-manual]: https://www.playseat.com/cdn/shop/files/Trophy_Manual.pdf
[trophy-side]: https://resource.logitechg.com/d_transparent.gif/content/dam/gaming/en/products/trophy/playseat-gaming-chair/2025/gallery/playseat-trophy-profile-angle-gallery-5.png
[trophy-front]: https://resource.logitechg.com/d_transparent.gif/content/dam/gaming/en/products/trophy/playseat-gaming-chair/2025/gallery/playseat-trophy-front-angle-gallery-6.png
[trophy-top]: https://resource.logitechg.com/d_transparent.gif/content/dam/gaming/en/products/trophy/playseat-gaming-chair/2025/gallery/playseat-trophy-top-angle-gallery-8.png
[trophy-angle]: https://resource.logitechg.com/d_transparent.gif/content/dam/gaming/en/products/trophy/playseat-gaming-chair/2025/gallery/playseat-trophy-3qtr-right-angle-gallery-1.png
[challenge]: https://www.logitechg.com/en-eu/shop/p/playseat-challenge-x-sim-racing-seat
[challenge-playseat]: https://www.playseat.com/products/playseat-challenge-x
[challenge-manual]: https://www.playseat.com/cdn/shop/files/ChallengeXManual.pdf
[challenge-side]: https://resource.logitechg.com/d_transparent.gif/content/dam/gaming/en/products/playseat-challenge-x-sim-racing-seat/gallery/playseat-challenge-x-gallery-3.png
[challenge-front]: https://resource.logitechg.com/d_transparent.gif/content/dam/gaming/en/products/playseat-challenge-x-sim-racing-seat/gallery/playseat-challenge-x-gallery-6.png
[challenge-top]: https://resource.logitechg.com/d_transparent.gif/content/dam/gaming/en/products/playseat-challenge-x-sim-racing-seat/gallery/playseat-challenge-x-gallery-7.png
[challenge-angle]: https://resource.logitechg.com/d_transparent.gif/content/dam/gaming/en/products/playseat-challenge-x-sim-racing-seat/gallery/playseat-challenge-x-gallery-1.png
[fit]: https://www.playseat.com/en-nl/pages/fit-checker
[cgt]: https://www.fanatec.com/eu/en/p/cockpits/cs_gt_c_blk/clubsport-gt-cockpit-black
[cgt-article]: https://www.fanatec.com/eu/en/explorer/products/cockpit/fanatec-clubsport-gt-cockpit-essential-info/
[cgt-manual]: https://www.fanatec.com/eu/en/explorer/products/cockpit/clubsport-gt-cockpit-black/
[cslc]: https://www.fanatec.com/eu/en/p/cockpits/crd-9010009-ww/csl-cockpit-v1-5
[cslc-manual]: https://www.fanatec.com/eu/en/explorer/products/cockpit/csl-cockpit/
[cslc-bases]: https://www.fanatec.com/eu/en/explorer/products/cockpit/csl-cockpit-v15-with-third-party-bases/
[cslc-side]: https://assets.fanatec.com/image/upload/products/Cockpits/CRD-9010009-WW/CRD-9010009-WW-04.png
