# Fanatec seats: dimensions

Read on 28 December 2026. All in mm.

- **Official**: printed by Fanatec.
- **Measured**: read by us from an official picture or from the 3D view on the product page. Fanatec does not print these numbers.
- **Estimated**: judged by eye from the same pictures.

The 3D view is true to scale: in it the GT Cockpit Seat is 654 wide, and Fanatec prints 653.

## GT Cockpit Seat (`gtseat`)

| Dimension | Value | Source | Kind |
| --- | --- | --- | --- |
| Length x width x height | 635 x 653 x 920 | [product page][gt] | official |
| Height, dimension picture | 922 | [picture 4][gt4] | official |
| Base, length | 570 | [picture 4][gt4] | official |
| Base, width at the front, with cover | 557 | [picture 4][gt4] | official |
| Base, width at the rear | 448 | [picture 4][gt4] | official |
| Seat depth, inside | 445 | [picture 4][gt4] | official |
| Width inside at the shoulders | 484 | [picture 4][gt4] | official |
| Width inside at the hips | 406 | [picture 4][gt4] | official |
| Width inside at the front cushion | 423 | [picture 4][gt4] | official |
| Side mount, between the two holes of a side | 290 | [product page][gt], [manual][gtm] | official |
| Side mount, thread | 4 x M8 | [manual][gtm] | official |
| Bolts that join the two shells | 4 x M8x20 at the sides, 4 x M8x16 at the back | [manual][gtm] | official |
| Mounting holes above the lowest point | 45 | [pictures 2 and 4][gt4] | estimated, ±15 |
| Rear mounting hole to the rearmost point | 89 | [pictures 2 and 4][gt4] | estimated, ±15 |
| Outline from the side, shoulders, belt slots, side slots, band | | [3D view][gt] | measured, ±15 |

In the pictures the rear hole looks up to 20 higher than the front one. The model has them level.

The brackets of the ClubSport GT Cockpit come with that cockpit, not with the seat. On the GT1 Evo the model has plain side brackets on the sliders of the SLIDE seat. They are estimated, and are not a Fanatec product.

## CSL Cockpit Seat (`cslseat`)

Fanatec prints no dimensions of this seat.

| Dimension | Value | Source | Kind |
| --- | --- | --- | --- |
| Length x width x height | 677 x 526 x 837 | [3D view][csl], its overall size | measured |
| Mount | 4 bolts from below, with washers | [manual][cslm] | official |
| Between the holes, left to right | 400 | [3D view][csl] from below: 394 | measured, ±10 |
| Between the holes, front to rear | 300 | [3D view][csl] from below: 303, the drawing in the [manual][cslm]: 291 for a width of 400 | measured, ±10 |
| Front holes to the front edge | 105 | [3D view][csl] from below | measured, ±10 |
| Thread | M8 | | estimated |
| Outline from the side, widths, belt slots, cushion, seams | | [3D view][csl] | measured, ±15 |

## Do they fit the GT1 Evo?

The seat rails are 330 apart, middle to middle, with their slots on top.

- `gtseat`: yes. It has the same 290 side mount as the SLIDE seat, and needs side brackets and sliders.
- `cslseat`: no. Its bolts go in from below, about 400 apart, so they miss the slots by about 35 on each side. It needs an adapter. The model stands on the rails only to be seen there.

## Mounting holes in the rig's coordinates

x forward, y to the left, z up, as drawn on the GT1 Evo. The middle of both seats is y 290. The heights and the y of `gtseat` are estimated.

| | x | y | z |
| --- | --- | --- | --- |
| `gtseat`, axis along y | 72 and 362 | 66 and 514, the outside of the shell | 228 |
| `cslseat`, axis along z | 70 and 370 | 90 and 490 | 140, the underside of the seat |

[gt]: https://www.fanatec.com/eu/en/p/cockpits/crd-9010003-ww/gt-cockpit-seat-black
[gt4]: https://assets.fanatec.com/image/upload/c_fill,g_auto,f_auto,q_85,h_1000,w_1000/products/Accessories/Cockpit-Accessories/CRD-9010003-WW/CRD-9010003-WW-04.webp
[gtm]: https://www.fanatec.com/eu/en/explorer/products/cockpit/gt-cockpit-seat/
[csl]: https://www.fanatec.com/eu/en/p/cockpits/csl_c_seat/csl-cockpit-seat
[cslm]: https://www.fanatec.com/eu/en/explorer/products/cockpit/csl-c-seat/
