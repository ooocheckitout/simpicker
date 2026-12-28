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
| `challenge` | -115 | 764, 704, 5° | 1289, 162, -18° | has its own |
| `cgt` | -89 | 764, 603, 5° | 1378, 218, -12° | 185.9, 64.7, -5.5° |
| `cslc` | 1 | 764, 668, 5° | 1287, 240, -14° | 56, 149, 0° |

The edge of the wheelbase place is a reference line: the metal plate reaches 24 to 85 mm further forward, and ends 137 mm behind the line on every frame, so that the step under the T300 and G29 clears it. All of these are adjustable on the real products. The positions are measured from the pictures, the tilts are chosen within the adjustment.

## Seat mounting holes

### `cgt`

Two L-shaped brackets with two ribs each hold the seat by its side holes. Each stands on two slide rails beside the main tubes.

| Hole, each side | x | z | Grade |
| --- | --- | --- | --- |
| rear | 197 | 158 | measured |
| front | 486 | 178 | measured |

- Hole spacing: 290 mm, official.
- Slots every 20 mm in height, 5 at the rear and 8 at the front: measured in step 1A of the [manual][cgt-manual], scaled by its 40 mm washers. The spacing of the holes in the same drawing then comes out as 289 mm.
- Inner faces of the brackets: 452 mm apart at the rear hole. The brackets are bolted against the shell, so the seat decides this distance. The rails are 612 mm apart.
- The sides of the GT Cockpit Seat are flat and 448 mm apart at the rear holes and 464 mm at the front. The brackets turn by 1.6° to lie against them.
- Fanatec says that any seat with 290 mm side holes can be mounted. The shell of the SLIDE R1 is about 11 mm narrower on each side, so it needs spacers there. They are not drawn. Its drawn holes are 294 mm apart, not 290.

### `cslc`

Two plates with a flange stand on four posts on two cross rods. Fanatec bolts the seat to the plates first and then slides them along the rods, so their distance follows the seat.

| What | x | y, for the CSL Cockpit Seat | Grade |
| --- | --- | --- | --- |
| Slots for the seat bolts, 68 long, 296 apart | 38 to 106, 334 to 402 | 90 and 490 | measured in steps 16 to 18 of the [manual][cslc-manual], scaled by the seat's holes |
| Slots for the posts | the same | 56 and 524 | measured, same drawing |
| Plates | 399 × 55 | top face z 149 | measured, same drawing |

A seat fits with bolt holes 228 to 364 mm apart lengthwise. The SLIDE R1 stands on its slide, 318 × 330 mm between the bolts, so its plates are 35 mm further in on each side.

### Mount for a seat model

`MOUNTS.seat` carries every seat. Its reference is the point in the middle between the rear bolts of the SLIDE R1, under its slide: x 52, z 140 on the GT1 Evo. `FRAMES.cgt.at.seat` and `FRAMES.cslc.at.seat` say where that point goes. A seat model drawn on the GT1 Evo with side holes at (70, 232) and (361.5, 224) lands in the holes of `cgt`. The GT Cockpit Seat has its own place there, `FRAMES.cgt.gtseat`, because its holes are level with each other; one with bolts at x 52 and 370 and its underside at z 140 lands on the plates of `cslc`.

## Playseat Trophy

| Dimension | Value | Grade | Source |
| --- | --- | --- | --- |
| Length × width × height | 1400 × 580 × 1000 mm | official | [Logitech G store][trophy], [Playseat FAQ][trophy-faq] |
| Frame material | high carbon steel; wheel and pedal plate aluminium | official | [Logitech G store][trophy] |
| Parts and how they join | | official, no dimensions | [Manual][trophy-manual] |
| Course of the tubes, seat profile, positions of the plates | | measured | [Side][trophy-side], [front][trophy-front], [top][trophy-top], [angle][trophy-angle] |
| Main tube diameter | 42 mm | estimated | |
| Tilt of the pedal plate | 10°, adjustable | estimated | |
| Pedal plate | 408 × 389 mm; 349 mm between the notches at its ends | measured | [Tray][trophy-tray], see below |
| Slots of the pedal plate | 43, all across the plate or single holes | measured | [Tray][trophy-tray] |
| Wheelbase plate | 222 × 216 mm | length measured, width estimated | [Side][trophy-side] |
| Thin tubes, plate thicknesses, depth of the seat's sides | | estimated | |
| Holes in the wheelbase plate | | estimated: placed where the catalog's parts have their threads | |

## Playseat Challenge X

| Dimension | Value | Grade | Source |
| --- | --- | --- | --- |
| Length × width × height | 1400 × 600 × 1050 mm | official | [Playseat][challenge-playseat]. The [Logitech G store][challenge] prints the height as "105 mm" |
| Material | carbon steel | official | [Playseat][challenge-playseat] |
| Parts and how they join | | official, no dimensions | [Manual][challenge-manual] |
| Course of the tubes, fabric profile, positions of the plates | | measured | [Side][challenge-side], [front][challenge-front], [top][challenge-top], [angle][challenge-angle] |
| Distance between the pedal rails | 252 mm | measured, see below | [Top][challenge-top] |
| Wheelbase plate | 161 × 220 mm | measured | [Top][challenge-top] |
| Tube diameters | 28, 26, 25 and 22 mm | estimated | |
| Pedal carrier: two flanges, 239 mm long, from y ±88 to ±117, and two cross strips 181 mm apart | | measured | [Top][challenge-top], [side][challenge-side] |
| Slots in the flanges, from their front end | 32 and 202 mm, at y ±98 and ±113; half holes at the fold at 11, 118 and 224 mm | measured | [Top][challenge-top] |
| Tilt of the pedal carrier | 18° | measured | [Side][challenge-side] |
| Holes in the wheelbase plate | | estimated | |

The model is 1407 × 608 × 1050 mm: the blue levers stick out 8 mm further than the stated width.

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
| Pedal plate | 434 × 357 mm | measured | [Manual][cgt-manual], steps 7 and 8, see below |
| Slots of the pedal plate | 13 rows across the plate, 11 short cross slots, 6 slots along each side | measured | [Manual][cgt-manual], step 7 |
| Wheelbase plate, brackets, panels, monitor mount, plate thicknesses | | estimated | |
| Holes in the wheelbase plate | | estimated: same kind of pattern as in the manual, placed for the catalog's parts | |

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
| Distance between the rear rails | 594 mm | estimated, proportions from the pictures. The manual's step 17 suggests 619 to 638 mm; not corrected | |
| Height of the wheelbase plate | 668 mm | estimated, from that scale | |
| Pedal plates | two, 388 × 66 mm, end holes 367 mm apart | measured | [Manual][cslc-manual], step 7, see below |
| Slots of the pedal plates | two rows 38 mm apart. Inner row: 105, 71 and 105 mm long. Outer row: 40, 81, 81 and 40 mm | measured | [Manual][cslc-manual], step 7 |
| Everything else | | estimated, proportions from the pictures | |

## How the pedal plates were read

Slots were taken from the makers' pictures with the perspective removed. Expect ±2 mm between slots of one plate, and ±3% in its size.

- **`trophy`**: the four notches at the ends of the tray form a rectangle. Its size from the front and top views is about 350 × 377 to 390 mm. It was then set to 349 × 389 mm, because at that size three separate pairs of rows match Fanatec's official 275 × 248 mm.
- **`cgt`**: the six slots along each side have equal spacing, which gives the perspective. The side view gives a length of 394 mm, scaled by the outer frame. The plate lies about 36 cm behind that frame and so looks smaller. The scale was raised by 10%, where two rows match Fanatec's 248 mm. This step rests on Fanatec's pedals fitting Fanatec's own cockpit.
- **`cslc`**: the manual's drawing is isometric. The scale comes from its M8 washers, 16 mm wide. The plates slide on the angles; they are set 240 mm apart, so that their rows are 248 mm apart.
- **`challenge`**: scaled by the official width of 600 mm without the arm for the shifter, which the pictures show sticking out. The top and side views then agree on the length of the flanges (237 and 239 mm).

The main frame of the `challenge` model still counts that arm in its 600 mm, so its seat and legs are too narrow.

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
- **Seats on `cgt` and `cslc`**: see the mounting holes above. All seats clear the brackets and plates.
- **Pedals without bolts**: the makers' plates have no holes where these models have theirs, so no bolts are drawn: CRP2 and SR-P Lite on all four frames, and every set on `challenge`. The makers say that they can be mounted, but not through which holes.
- **Wide pedals**: the RS Pedals (382 mm) touch the walls of the pedal box on `cgt` (373 mm apart). The heel plates of the RS Pedals and CSL Pedals and the base of the CRP2 overlap the angles on `cslc` (349 mm apart), which stand 3 mm above the plates.

[trophy]: https://www.logitechg.com/en-eu/shop/p/playseat-trophy-sim-racing-seat
[trophy-faq]: https://www.playseat.com/en-nl/pages/faq-trophy
[trophy-manual]: https://www.playseat.com/cdn/shop/files/Trophy_Manual.pdf
[trophy-tray]: https://www.playseat.com/cdn/shop/files/Trophy-Solid.jpg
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
