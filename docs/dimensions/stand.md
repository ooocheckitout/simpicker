# Dimensions of the Wheel Stand 2.0, shifters and handbrake

Next Level Racing Wheel Stand 2.0, NLR-S023 (`ws`), MOZA HBP (`hbp`), HGP (`hgp`) and SGP (`sgp`). Read on 28 December 2026. The grades are those of [rigs.md](rigs.md). All values in mm.

## MOZA's hole patterns

From [MOZA's installation diagrams][moza].

| Part | Holes | Grade |
| --- | --- | --- |
| HBP | two Ø6.5 on the centre line, 125 apart | official, 5.8 |
| HBP | four Ø5.2 in a rectangle of 20 × 133, round the same centre | official, 5.8 |
| HGP | M5 threads, 8 deep: four at 90 across × 70 along, four that include 84 × 53, two at 40 across | official, 5.9 |
| HGP | slots 8.1 wide, 40 to 76 apart across, in two rows 123 apart | official, 5.9 |
| SGP | four, 20 × 125 | official, 5.11: the holes added to MOZA's table mount for the SGP |

## Wheel Stand 2.0

| Dimension | Value | Grade | Source |
| --- | --- | --- | --- |
| Length × width × height | 925 × 575 × 785 | official | [Next Level Racing][ws] |
| Pedal plate | 450 long, 384 wide. Lip down at the front, lip up at the driver's end | measured | [Manual][manual], pages 5 and 7 |
| Slot rows of the pedal plate, from its front edge | 49.5, 79.8, 151.2, 180.8, 264.6, 297.2, 350.6, 371.1, 398.9, 428.6 | measured | page 5 |
| Slots in a row | three, 87 long and 6.8 wide, 119 apart | measured | page 5 |
| Shifter plate | 144 × 122 | measured | pages 5 and 11 |
| Its holes, round their common centre | four of Ø6.6 at 58.6 × 58.6; eight short slots at 39 × 36 and 39 × 67.4; four L-shaped slots | measured | page 5 |
| Handbrake plate | 178 × 54 | measured | pages 5 and 11 |
| Its slots | two columns 29 apart, each slot 17 long; rows 117 and 133 apart | measured | page 5 |
| Shifter arm | 30 × 30 tube, 181 long | measured | pages 11 and 12 |

### How the plates were read

The manual is a PDF with vector drawings in a parallel projection, so proportions inside one drawing are exact. The scale is not given and had to be found:

- **Pedal plate**: three pairs of rows have the same distance, to within 0.1 mm. At Fanatec's 248 mm, the bar at the front of the stand is 546 mm wide. The official 575 mm then has to include the knobs at the sides. If the bar itself were 575 mm, no two rows would be 248 mm apart, although Next Level Racing calls the stand pre-drilled for Fanatec.
- **Shifter and handbrake plates**: scaled by the same bar in the drawing of step 14, the HGP's rows would be 72 apart and the outer slots of the handbrake plate 137. With the scale 3% smaller, both MOZA patterns fit: 70 and 133. Next Level Racing lists the HGP and HBP for its [Universal Handbrake Plate][plate], which fits this stand. So that scale was used. The fit of these two parts is therefore not independent proof.

### What fits

- **HBP**: by its four Ø5.2 holes.
- **HGP**: by its 90 × 70 threads, in the L-shaped slots.
- **SGP**: no. Its 125 mm fall between the rows at 117 and 133, and the shifter plate is too narrow. Next Level Racing does not list it either.
- **RS Pedals, ClubSport Pedals V3, CSL Pedals**: by all four bolts, in the rows at 151 and 399.

### Not corrected

- The model's frame is 575 wide at the bar, not 546, and its pedal plate 410 wide, not 384.
- The wheelbase plate seems to be the wrong way round: in the manual (steps 7 and 20) its long straight edge is towards the driver, in the model it is at the front. Its holes are estimated.

[moza]: https://support.mozaracing.com/en/support/solutions/articles/70000635191
[ws]: https://support.nextlevelracing.com/hc/en-us/articles/13018355222159
[manual]: https://cdn.nlr.sh/wp-content/uploads/2021/11/FINAL-WS2.0-INSTRUCTIONS-28102021-1.pdf
[plate]: https://support.nextlevelracing.com/hc/en-us/articles/13706246204559
