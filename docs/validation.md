# Validation of the models

Reviewed on 28 December 2026 at commit 64609eb. Flaws 2 to 10, 12 and 13 were corrected afterwards, and the whole matrix was tested again on the corrected models. The question was whether each model is true to the real product, not whether the parts can be made to fit.

## Method and limits

Each combination was opened in the running app and measured on the models themselves:

- **Bolts**: is there a hole in the plate under each drawn bolt, is it wide enough, does the bolt cross solid metal?
- **Contact**: the gap or overlap between the part and its mount.
- **Overlap**: every pair of parts that do not carry each other.
- **Axis and depth**: wheel to wheelbase.
- **Outer size**: against the maker's figure.

Flagged cases were also looked at by eye and compared with the makers' pictures and manuals.

Limits: moving parts were tested in their default position. Dimensions read from pictures are approximate. **A pass of a wheelbase on the four new rigs does not prove their wheelbase plates right**, because those holes were placed to suit the catalog's parts (flaw 1).

## Matrix

✓ correct in the model · ✗ flaw, with its number in the list · n no bolts drawn, so not proven · – not offered

### Rig × wheelbase

| | gt1 | ws | trophy | challenge | cgt | cslc |
| --- | --- | --- | --- | --- | --- | --- |
| R9, R5 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| T300, G29, G923 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| RS50 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| ClubSport DD+, CSL DD | ✓ | ✓ | ✓ | – | ✓ | ✓ |
| Simucube 3 Pro, Sport | ✓ | ✓ | – | – | ✓ | ✓ |

All 54 offered pairs sit flush, within 0.1 mm, and every bolt has a hole. On the four new rigs this is subject to flaw 1.

### Rig × pedals

| | gt1 | ws | trophy | challenge | cgt | cslc |
| --- | --- | --- | --- | --- | --- | --- |
| CRP2, with or without clutch | ✓ | n 11 | n 11 | – | n 11 | n 11, 15 |
| SR-P Lite | ✓ | n 11 | n 11 | n 11 | n 11 | n 11 |
| T3PA-GT | ✓ | ✓ | ✓ | n 4 | ✓ | ✓ |
| G29 / G923 pedals | ✓ | ✓ | ✓ | n 4 | ✓ | ✓ |
| RS Pedals | ✓ | ✓ | ✓ | n 4 | ✗ 15 | ✗ 15 |
| ClubSport Pedals V3 | ✓ | ✓ | ✓ | n 4 | ✓ | ✓ |
| CSL Pedals | ✓ | ✓ | ✓ | n 4 | ✓ | ✗ 15 |

All sit flush, and every drawn bolt goes through a hole. Fanatec's 248 mm helped to set the size of the plates on `ws`, `trophy` and `cgt`, so the V3's tick there is not independent.

The CRP2 and SR-P Lite pass on the GT1 Evo with hole patterns that differ from MOZA's drawings (flaw 11), so that tick does not prove the pattern.

### Rig × seat

| | gt1 | cgt | cslc | ws, trophy, challenge |
| --- | --- | --- | --- | --- |
| SLIDE R1 | ✓ | ✓, needs spacers | ✓ | – |
| GT Cockpit Seat | ✓ | ✓ | ✓ | – |
| CSL Cockpit Seat | – | – | ✓ | – |

### Rig × shifter and handbrake

| | gt1 | ws | the four new rigs |
| --- | --- | --- | --- |
| SGP shifter | ✓ | – 9 | – |
| HGP shifter | ✗ 16 | ✓ | – |
| HBP handbrake | ✓ | ✓ | – |
| HGP and HBP together | ✓ | ✗ 17 | – |

### Wheelbase × wheel

| | R9, R5 | RS50 | ClubSport DD+ | CSL DD |
| --- | --- | --- | --- | --- |
| ES, CS V2P | ✓ | – | – | – |
| RS Round Wheel | – | ✓ | – | – |
| ClubSport F1, GT DX | – | – | ✓ | ✓ |
| CSL P1 V2 | – | – | ✓ | ✓ |

All wheels are on the axis of the base, and no hub overlaps a base. The sockets were drawn as the counterpart of the bases, so this shows that the models agree, not that the hidden shape is exact. The T300, G29 and G923 have their own wheel. No wheel in the catalog fits the Simucube 3.

### Everything else

- **Parts that do not carry each other**: 8 full builds on each of the six rigs. The only overlap is flaw 17.
- **Trays and mouse pad**: not tested again, because nothing they touch has changed. In the first test they had no unintended overlap.
- **Outer sizes**: the corrected parts agree with the official figures within 5 mm, with two exceptions. The Challenge X is 8 mm too wide at its levers. The Wheel Stand 2.0 is 900 mm long where the maker says 925 (flaw 18).
- **Not checked against a maker's page**: ES, CS V2P, Simucube 3, T300, G29, G923, T3PA-GT, GT1 Evo, CRP2, SR-P Lite. The bottom holes of the R5 and R9 agree with MOZA's drawing; their other sizes were not checked.

## Flaws

Cause is one of: **model** (it differs from the real product), **rule** (the app's list of what fits), **unknown** (no source found).

### 1. The new rigs' holes were drawn to suit the catalog (pedal plates corrected, wheelbase plates open)

- **Seen**: the notes say that the patterns are "placed for the catalog's parts". The slots for Fanatec bases were widened by 0.6 mm to take bolts drawn at the 78.4 mm of the R9 instead of 80.
- **Cause**: model. The rigs were drawn without a hole drawing from the makers, at the same time as the new pedals. So old parts pass and new parts fail, and neither result says anything about the real rig.
- **Solution**: redraw each mounting plate from the maker's manual or pictures, without looking at the parts. Then repeat the matrix. A part that misses then is a real finding.

### 2. Playseat Trophy: pedal tray (corrected)

- **Seen**: the heel bolts of the RS Pedals, V3 and CSL Pedals (275 mm apart) go through solid metal. So do the rear bolts of the RS and CSL Pedals.
- **Cause**: model. In [Playseat's picture][trophy-plate] the long slots run **across** the tray, in about three broken rows over the width, with shorter slots and single holes between them. The model has slots running **front to back**. Slots across the tray leave the sideways spacing free, which explains why one tray takes many brands. Playseat's Fit Checker lists the V3 and CSL Pedals as fitting.
- **Solution**: redraw the tray's slots from that picture. Leave the pedals alone: the 275 × 248 mm of Fanatec's pattern is official.

### 3. ClubSport GT Cockpit: pedal plate (corrected)

- **Seen**: the rear bolts of the RS and CSL Pedals go through solid plate.
- **Cause**: model, the same mistake. [Fanatec's manual][cgt] shows nearly all slots running across the plate. The model has them front to back.
- **Solution**: redraw the slots from the manual's top view.

### 4. Playseat Challenge X: pedal carrier (corrected, holes unknown)

- **Seen**: the heel bolts of all three new sets are at or beyond the edge of the metal. The rear bolts of the RS and CSL Pedals go through solid metal.
- **Cause**: model. The carrier has the wrong shape. [The picture][challenge-top] shows two narrow slotted rails, about 200 mm apart at their outer edges, and two cross strips with one slot each. The model has two wide flanges, 264 mm apart at their outer edges, and one cross strip. The notes say it was widened so that the T3PA and G29 pedals have metal under them. Its tilt is 13° where the picture shows about 18°.
- **Solution**: redraw the carrier with its true width, two strips and 18°. Expect new misses: 275 mm is wider than the real rails. Playseat says that the V3 and CSL Pedals fit, but not by which holes. The T3PA and G29 pedals have to be checked again too. Where no holes are known, draw no bolts.

- **After the correction**: the flanges are 235 mm apart at their outer edges. No set in the catalog meets their slots. The T3PA-GT misses by about 5 mm on each side, which is close to the error of the measurement. The others miss by far more. So no bolts are drawn.
- **Still open**: the main frame is too narrow. Its 600 mm include the arm for the shifter, but the official width does not.

### 5. CSL Cockpit: pedal plate (corrected)

- **Seen**: of the rear bolts of the CSL Pedals, one is at a slot's edge and one is in solid metal. The set fits when moved 11 mm to the left.
- **Cause**: model. The slots run across, as in reality, but their lengths and gaps are estimated. Fanatec lists the CSL Pedals for this cockpit.
- **Solution**: redraw the slots from step 7 of [the manual][cslc]. If the bolts still miss, the pedals' sideways position is wrong, since the real set can be slid along the slots.

### 6. ClubSport GT Cockpit: seat brackets (corrected)

- **Seen**: the shell of the GT Cockpit Seat goes up to 23 mm into the brackets at the upper front. At the height of the bolts it fits. No seat bolts are drawn for either seat.
- **Cause**: model. Fanatec makes the two for each other. The brackets' spacing of 452 mm is an estimate, set so that another maker's seat clears it. The mount is also different: in [the seat's manual][cgtseat] each bracket is an L with two ribs, standing on a slide rail beside the main tube, with washers between bracket and seat. The model has the brackets on two crossbars that do not exist there.
- **Solution**: redraw the brackets, ribs and slide rails from the manual. Take the spacing from the seat's width at its bolt holes plus the washers. Check the seat's width against its pictures. Draw the four bolts. Then test the SLIDE R1 again: Fanatec does not name it, so it may turn out not to fit.
- **After the correction**: L-shaped brackets on slide rails, drawn from step 1A of the manual. The GT Cockpit Seat lies flat against them. The SLIDE R1 is about 11 mm narrower on each side and needs spacers, which are not drawn. Its own holes are drawn 294 mm apart instead of 290.

### 7. CSL Cockpit: seat plates (corrected)

- **Seen**: the four bolts of the CSL Cockpit Seat miss the slots by about 7 mm sideways and hit the plate and its posts. The heads of the cockpit's own bolts go 5 mm into the cushion.
- **Cause**: model. The seat is made for this cockpit. In [steps 16 to 18][cslc] the plates are first bolted to the seat and then slide on the two rods, so their spacing follows the seat. The model has them fixed at an estimated spacing.
- **Solution**: place the plates from the seat's hole spacing (400 ± 10 mm, measured), posts included. Check the height of the bolt heads below the cushion. Whether the posts are at the right distance along the plate has to be read from the manual.
- **After the correction**: the plates follow the seat's bolts, for all three seats. The heads of the bolts clear the cushion. The rear rails of the frame may be 25 to 44 mm too close together: the manual suggests 619 to 638 mm between their centres, the model has 594.

### 8. Wheel Stand 2.0: HBP handbrake (corrected)

- **Seen**: both bolts go through solid plate, between the slots.
- **Cause**: model, in the handbrake. [MOZA's drawing][moza] has two sets of holes: two on the centre line, 125 mm apart, and four in a rectangle of 20 × 133 mm. The model uses the first set. The stand's paired slots match the second.
- **Solution**: draw the four holes and use them on this stand. The handbrake then moves 9 mm along the plate. Measured: all four bolts pass.
- **After the correction**: four bolts in MOZA's 20 × 133 mm holes. The stand's handbrake plate was redrawn from its manual too.

### 9. Wheel Stand 2.0: SGP and HGP shifters (corrected)

- **Seen**: all four bolts of each go through solid plate. No position of either pattern fits the plate.
- **Cause**: unknown. The stand's plate and both shifters have no notes on where their holes come from. Next Level Racing lists the HGP and HBP, but not the SGP, for its separate Universal Handbrake Plate. A buyer reports that the SGP does not line up with a plate of another Next Level Racing cockpit. So the SGP may be a real incompatibility.
- **Solution**: get the plate's pattern from the stand's manual and the shifters' patterns from MOZA. Correct whichever is wrong. If the SGP still misses, stop offering it on this stand. Do not add holes.
- **After the correction**: the shifter plate comes from the stand's [manual][wsman]. The HGP fits by its 90 × 70 mm threads. The SGP's 125 mm fall between the plate's rows at 117 and 133 mm, so it is no longer offered on this stand. The scale of the plate was chosen within its error so that MOZA's patterns fit, see [stand.md](dimensions/stand.md).

### 10. Wheel hubs: quick release (corrected)

- **Seen**: the ClubSport F1, GT DX and P1 V2 overlap the Fanatec bases by 10.5 mm in depth and about 1 mm in height. The RS Round Wheel overlaps the RS50's shaft by about 5 to 8 mm. All of it is hidden inside the hub.
- **Cause**: model. The sockets are estimates: 27 mm deep for a coupler of 37.5 mm, and 43 mm wide "to clear the shafts of the R5 and R9", bases these wheels do not fit. The coupler was measured from Fanatec's drawings. For the RS50 both sides are estimates.
- **Solution**: draw the QR2 socket as the counterpart of the base's coupler, 40.6 × 45.2 × 37.5 mm. Keep the wheel's position. Do the same for the RS hub.
- **After the correction**: sockets 38 mm deep with about 0.5 mm clearance. No overlap on any base.

### 11. CRP2 and SR-P Lite: hole patterns (source found, not corrected)

- **Seen**: their hole patterns meet no slots in the corrected plates, wherever they are placed. No bolts are drawn, so they only rest on the plate. Earlier they passed only because the holes had been drawn for them.
- **Cause**: unknown. The makers list the CRP2 for the Trophy, so it fits by some holes. Neither pedal model has a source for its hole pattern.
- **Solution**: find MOZA's hole drawings for both and correct the models.
- **Source found**: [MOZA's drawings][moza]. The CRP2 bracket (3.2) has 275 × 248 mm, the same as Fanatec, and another bracket (section 6) has 300.8 × 323.6 mm. The SR-P (3.5) has two holes 275 mm apart and three at 130 mm steps, in rows 263 mm apart. The models have 300.8 × 273 and 90 × 300 mm. With 275 × 248 mm the CRP2 should fit the stand and the plates that take Fanatec's pedals. Which of the SR-P's holes the Lite shares has to be checked.

### 12. RS, V3 and CSL Pedals on the Wheel Stand 2.0 (corrected)

- **Seen**: only the two heel bolts are drawn. The plate has no two rows 248 mm apart.
- **Cause**: unknown. The plate's pattern has no source.
- **Solution**: check the row spacing in the stand's manual. Correct the plate if it differs. Otherwise two bolts are right.
- **After the correction**: the pedal plate comes from the stand's [manual][wsman]. It has three pairs of rows 248 mm apart, and all four bolts are drawn.

### 13. ClubSport F1 and GT DX on the CSL DD (corrected)

- **Seen**: the app allows them only on the ClubSport DD+.
- **Cause**: rule. It follows what Fanatec sells together, not what fits. Fanatec lists the CSL DD as a base for the QR2.
- **Solution**: allow both, after a check of each wheel's page.
- **After the correction**: both are offered. Fanatec's help says that [every QR2 wheel fits every QR2 base][qr2].

### 14. Old parts have no source for their dimensions (partly done)

- **Seen**: the notes cover only the new parts.
- **Cause**: unknown. The older models may be right, but nothing shows it. Flaws 9 and 12 cannot be settled without this.
- **Solution**: write notes for the older parts, first the Wheel Stand 2.0, SGP and HGP.
- **Done**: Wheel Stand 2.0, HBP, HGP and the SGP's holes, in [stand.md](dimensions/stand.md).

### 15. Wide pedals against the edges of two plates

- **Seen**: the heel of the RS Pedals (382 mm) goes about 5 mm into each wall of the GT Cockpit's pedal box. On the CSL Cockpit the heels of the RS and CSL Pedals and the base of the CRP2 overlap the side angles, which stand 3 mm above the plates.
- **Cause**: unknown. The overlap is within the error of the plates' size. Fanatec lists the CSL Pedals for the CSL Cockpit. For the RS Pedals it may be real.
- **Solution**: get one exact dimension of each plate, such as its width from an owner.

### 16. GT1 Evo: HGP shifter

- **Seen**: the HGP's four bolts sit in a pattern of 40 × 16.5 mm. They go through holes in MOZA's plate, but the shifter has no such threads.
- **Cause**: model. [MOZA's drawing][moza] (5.9) shows only two threads 40 mm apart. Its four threads are 90 × 70 mm.
- **Solution**: use the 90 × 70 mm threads. MOZA's plate in the model has four 6.2 mm holes at exactly that distance. The shifter then moves 27 mm forwards and 25 mm to the right, so the HBP beside it has to be checked again.

### 17. Wheel Stand 2.0: HGP and HBP together

- **Seen**: the housing on the side of the HBP goes about 5 mm into the HGP.
- **Cause**: unknown. The two plates are known to about 3%, which is as much as the overlap. It may be real.
- **Solution**: get one exact dimension of the stand's arm or plates from an owner.

### 18. Wheel Stand 2.0: frame and wheelbase plate

- **Seen**: the wheelbase plate seems to be the wrong way round. In the [manual][wsman] its long straight edge is towards the driver. The pedal plate is 410 mm wide instead of about 384, the bar at the front 575 instead of about 546, and the stand 900 mm long instead of 925.
- **Cause**: model.
- **Solution**: redraw them from the manual. The wheelbase plate belongs to flaw 1.

## Order of work

1. Done: flaws 2 to 10, 12 and 13, and the test of the whole matrix.
2. Holes of the CRP2 and SR-P Lite (11), and the HGP on the GT1 Evo (16). Both have a source.
3. Wheelbase plates of the four new rigs and the stand (1, 18).
4. Main frame of the Challenge X (4).
5. Needs an owner's measurement: 15, 17.
6. Notes for the other old parts (14).

[trophy-plate]: https://www.playseat.com/cdn/shop/files/Playseat-Mobile-Trophy-04.jpg
[challenge-top]: https://resource.logitechg.com/d_transparent.gif/content/dam/gaming/en/products/playseat-challenge-x-sim-racing-seat/gallery/playseat-challenge-x-gallery-7.png
[cgt]: https://www.fanatec.com/eu/en/explorer/products/cockpit/clubsport-gt-cockpit-black/
[cgtseat]: https://www.fanatec.com/eu/en/explorer/products/cockpit/gt-cockpit-seat/
[cslc]: https://www.fanatec.com/eu/en/explorer/products/cockpit/csl-cockpit/
[moza]: https://support.mozaracing.com/en/support/solutions/articles/70000635191
[wsman]: https://cdn.nlr.sh/wp-content/uploads/2021/11/FINAL-WS2.0-INSTRUCTIONS-28102021-1.pdf
[qr2]: https://help.fanatec.com/hc/en-us/articles/30011253510289-Which-products-can-be-converted-to-QR2
