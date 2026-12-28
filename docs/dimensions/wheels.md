# Steering wheels: dimensions of the models

Read on 28 December 2026. All values in mm.

- **official**: printed by the maker
- **measured**: taken from an official picture, scaled with an official dimension. Expect a few mm of error, more for parts nearer to or further from the camera than the scaled one
- **third party**: measured on the real part by somebody else
- **estimated**: no source. Chosen so that the parts fit together and look like the pictures

## Where they mate

All four mate where `es.glb` and `cs.glb` do. "Mating face" is the open rear end of the wheel's quick release.

| | Value | Kind |
| --- | --- | --- |
| Centre, rig coordinates, drawn on the R5 | x 588.8, y 290, z 794.0 | from `es.glb` |
| Axis | tilted 9.1 degrees, front up | from `es.glb` |
| On the R9 | 26.7 nearer to the driver along the plate, see `rims` in `carry()` | from `viewer.ts` |

"Depth" below counts from this face towards the driver.

## rsw: Logitech G RS Wheel Hub with RS Round Wheel

| Dimension | Value | Source | Kind |
| --- | --- | --- | --- |
| Rim diameter | 291 | [Logitech, RS50 System][rs50] | official |
| Rim depth | 36 | [Logitech, RS50 System][rs50] | official |
| Hub height, width, depth | 152, 237 (paddles at their widest), 120 | [Logitech, RS50 System][rs50], [RS Wheel Hub][hub] | official |
| Wheel bolts | 6 on a 70 circle | [front picture of the wheel][rsshop] | measured |
| Grip width, seen from the front | 28 | [front picture of the wheel][rsshop] | measured |
| Outlines of plate, pods, buttons, dials and paddles | see the model | [wheel][rsshop] and [hub][hubshop] pictures | measured |
| Quick release: metal ring 46, cone 64, collar 90 | diameters | [rear picture of the hub][hubshop] | measured |
| Quick release: depth of ring, cone and collar | 9, 27, 31 | | estimated |
| Quick release: bore | 40.8 wide, 34.5 deep | | the counterpart of the RS50's tube in [wheelbases.md](wheelbases.md) |
| Where the rim sits on the hub | middle of the rim at depth 109, front at 127 | | estimated |

The 120 of the hub is drawn from the mating face to the front of its foremost buttons. Logitech does not say between which points it is measured.

## Fanatec QR2 wheel side, on the other three

Fanatec publishes no drawing and no dimensions of it: only [pictures][qr2].

| Dimension | Value | Source | Kind |
| --- | --- | --- | --- |
| Depth | 76 | [MASKiracing, with a caliper, "about 76 mm"][mask] | third party |
| Collar 92, cone 82, front flange 86 with flats 76 apart | diameters | [pictures][qr2] | measured, scaled with the 76 |
| Square socket | 41 x 45 at the mouth, 38 deep, narrower inside | | the counterpart of the base side in [wheelbases.md](wheelbases.md), with about 0.5 clearance |
| Depth of the QR2 Lite | 76, as the QR2 | | estimated: both fit the same base side, and [Fanatec's comparison][lite] gives no length |

## p1v2: Fanatec CSL Steering Wheel P1 V2 (QR2 Lite)

| Dimension | Value | Source | Kind |
| --- | --- | --- | --- |
| Rim diameter | 300 | [Fanatec][p1] | official |
| Grip width, seen from the front | 29 | [front picture][p1] | measured |
| Outlines of plate, buttons, display and paddles | see the model | [front picture][p1] | measured |
| Grip depth | 32 | | estimated |
| Depth to the front plate | 118 | | estimated |

## csf1: Fanatec ClubSport Steering Wheel F1

| Dimension | Value | Source | Kind |
| --- | --- | --- | --- |
| Width | 270 | [Fanatec][f1]: "270 mm diameter" | official |
| Front plate | 5 thick | [Fanatec][f1] | official |
| Paddle plates | 3 thick | [Fanatec][f1] | official |
| Height | 168 in the picture, 166 in the model | [front picture][f1] | measured |
| Outlines of plate, grips, buttons, dials and paddles | see the model | [front picture][f1] | measured |
| Height of the shaft on the wheel | middle of the height | | estimated |
| Grip depth | 34 | | estimated |
| Depth to the front plate | 124 | | estimated |

## gtdx: Fanatec Gran Turismo DD Extreme steering wheel

| Dimension | Value | Source | Kind |
| --- | --- | --- | --- |
| Rim diameter | 300 | [Fanatec's guide][gtguide] | official |
| Screen | 2.7 inch | [Fanatec's guide][gtguide] | official, drawn from the picture |
| Grip width, seen from the front | 28 | [front picture][gt] | measured |
| Outlines of body, buttons, screen, frame and paddles | see the model | [front picture][gt] | measured |
| Grip depth | 32 | | estimated |
| Depth to the front of the body | 124 | | estimated |

## What they fit

| Wheel | Bases | Source |
| --- | --- | --- |
| rsw | RS50, sold with it. The hub also lists the PRO Racing Wheel and PRO Racing DD11 | [RS50 System][rs50], [RS Wheel Hub][hub] |
| p1v2 | ClubSport DD and DD+, CSL DD, Gran Turismo DD Pro, Podium DD1 and DD2, ClubSport V2 and V2.5, CSL Elite. Limits the ClubSport and Podium DD bases to about 8 Nm | [Fanatec][p1] |
| csf1, gtdx | ClubSport DD+, sold with it: "All Fanatec Steering Wheels (with QR2)". CSL DD | [Fanatec][f1], [Fanatec][gt], [Fanatec's help][qr2fit] |

The page of the ClubSport F1 does not name the CSL DD for this wheel. [Fanatec's help][qr2fit] settles it: "All QR2 Wheel-Side variants are compatible with all QR2 Base-Side variants." The CSL DD takes the Type-C base side.

[rs50]: https://support.logi.com/hc/en-us/articles/31708820115479-Specification-RS50-System-for-PC
[hub]: https://support.logi.com/hc/en-us/articles/24839444413975-Specification-RS-Wheel-Hub-for-PC
[rsshop]: https://www.logitechg.com/en-eu/shop/p/rs-round-wheel
[hubshop]: https://www.logitechg.com/en-eu/shop/p/rs-wheel-hub
[qr2]: https://www.fanatec.com/eu/en/p/sim-racing-accessories/qr2_ws/qr2-wheel-side
[lite]: https://www.fanatec.com/eu/en/explorer/products/steering-wheel/differences-between-qr2-lite-and-qr2-wheel-side/
[mask]: https://medium.com/sim-products-review/the-steering-position-does-not-change-with-qr2-603ad845ba14
[p1]: https://www.fanatec.com/eu/en/p/steering-wheels/csl_sw_p1_v2r_qr2l/csl-steering-wheel-p1-v2-qr2-lite
[qr2fit]: https://help.fanatec.com/hc/en-us/articles/30011253510289-Which-products-can-be-converted-to-QR2
[f1]: https://www.fanatec.com/eu/en/p/racing-wheels/cs_rw_f1_eu/clubsport-racing-wheel-f1-eu
[gt]: https://www.fanatec.com/eu/en/p/sim-racing-bundles/gt_dd_ext_eu/gran-turismo-dd-extreme-eu
[gtguide]: https://www.fanatec.com/eu/en/explorer/products/racing-wheels-wheel-bases/guide-to-the-fanatec-gran-turismo-dd-extreme/
