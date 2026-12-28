# Open flaws of the models

Found on 28 December 2026 by comparing each model with the real product. Corrected flaws are left out, so the numbers have gaps. The full report is in the git history of this file.

Cause is one of: **model** (it differs from the real product), **unknown** (no source found).

### 1. The new rigs' holes were drawn to suit the catalog: wheelbase plates

- **Seen**: the notes say that the patterns are "placed for the catalog's parts". The slots for Fanatec bases were widened by 0.6 mm to take bolts drawn at the 78.4 mm of the R9 instead of 80.
- **Cause**: model. The rigs were drawn without a hole drawing from the makers, at the same time as the new pedals. So old parts pass and new parts fail, and neither result says anything about the real rig.
- **Solution**: redraw each mounting plate from the maker's manual or pictures, without looking at the parts. Then repeat the matrix. A part that misses then is a real finding.

### 4. Playseat Challenge X: main frame

- **Seen**: the main frame is too narrow. Its 600 mm include the arm for the shifter, but the official width does not.
- **Cause**: model.
- **Solution**: redraw the frame with 600 mm without the arm.

### 11. CRP2 and SR-P Lite: hole patterns

- **Seen**: their hole patterns meet no slots in the corrected plates, wherever they are placed. No bolts are drawn, so they only rest on the plate. Earlier they passed only because the holes had been drawn for them.
- **Cause**: unknown. The makers list the CRP2 for the Trophy, so it fits by some holes. Neither pedal model has a source for its hole pattern.
- **Solution**: find MOZA's hole drawings for both and correct the models.
- **Source found**: [MOZA's drawings][moza]. The CRP2 bracket (3.2) has 275 × 248 mm, the same as Fanatec, and another bracket (section 6) has 300.8 × 323.6 mm. The SR-P (3.5) has two holes 275 mm apart and three at 130 mm steps, in rows 263 mm apart. The models have 300.8 × 273 and 90 × 300 mm. With 275 × 248 mm the CRP2 should fit the stand and the plates that take Fanatec's pedals. Which of the SR-P's holes the Lite shares has to be checked.

### 14. Old parts have no source for their dimensions

- **Seen**: the notes cover the new parts, the Wheel Stand 2.0, HBP, HGP and the SGP's holes. The other old parts have none.
- **Cause**: unknown. The older models may be right, but nothing shows it.
- **Solution**: write notes for them.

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

1. Holes of the CRP2 and SR-P Lite (11), and the HGP on the GT1 Evo (16). Both have a source.
2. Wheelbase plates of the four new rigs and the stand (1, 18).
3. Main frame of the Challenge X (4).
4. Needs an owner's measurement: 15, 17.
5. Notes for the other old parts (14).

[moza]: https://support.mozaracing.com/en/support/solutions/articles/70000635191
[wsman]: https://cdn.nlr.sh/wp-content/uploads/2021/11/FINAL-WS2.0-INSTRUCTIONS-28102021-1.pdf
