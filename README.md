# simpicker

Sim racing rig configurator in 3D. Add wheelbases, wheels, pedals, shifters, a seat and trays to a Sim-Lab GT1 Evo, Playseat or Fanatec cockpit or a Next Level Racing Wheel Stand 2.0, and slide the parts of the GT1 Evo along their real slots.

```sh
npm install
npm run dev
npm run build
```

- `src/catalog.ts`: the parts, their store links and prices, the total, and the steps of the builder
- `src/viewer.ts`: the 3D scene, dragging and collisions
- `src/fit.ts`: what goes with what. `node src/dev/fit.check.ts` checks it
- `src/link.ts`: the parts as a link. `node src/dev/link.check.ts` checks it
- `src/components/LandingPage.vue`: the start page with the popular rigs
- `src/components/RigBuilder.vue`: the builder, step by step
- `src/assets/rigs`: the pictures of whole rigs on the start page
- `src/assets/models`: one GLB per part, loaded when the part is picked
- `src/assets/pictures`: the card pictures

## Share links

In the builder the address always holds the parts on screen, as a code such as `#hL2kWN`. Without one it is the start page. The code holds the rig itself, so there is no server.

1. Every set of up to 10 parts has a number. Sets are in the order of their highest `id`, then the next one, and so on. A new part gets a higher `id`, so its sets come after all others and no number changes.
2. The number is scrambled, so rigs that differ by one part get codes that look nothing alike.
3. It is written in 47 letters and digits, without vowels and without `0`, `1` and `5`. The same parts always give the same code.

A code has 6 letters while all ids are below 48. With higher ones some rigs get 7. Old codes stay the same.

Never change an `id`, and never give the `id` of a removed part to a new one. Then old links keep working, also when parts are added, moved, renamed or removed. `node src/dev/link.check.ts` checks it.

A rig has at most one part of each of the nine steps, and the clutch: 10 parts. Another step needs a second kind of link, with a mark in front, next to this one.

## Models

The GLB files are the source of the shapes in this project. They are made elsewhere: any CAD or 3D tool that exports GLB will do. Vite gives each file a hashed URL, so browsers cache it until it changes.

A model must:

- be in metres with Y up, and stand where the part sits on the default GT1 Evo rig. `gt1.glb` shows that position
- have a name for every mesh that starts with the part, such as `r9_body`. The name also picks the material: `r9_shaft` is steel, `r9_rubber` is black. See `tones` in `src/viewer.ts`
- name its fasteners `bolts_`, such as `bolts_r9`
- have no materials and no `extras`, such as notes of the CAD tool. The app does not read them

Compress it before you commit it. 16 bits keep the positions exact enough for the contact tests:

```sh
npx @gltf-transform/cli meshopt part.glb src/assets/models/part.glb --quantize-position 16
```

### Update a part

1. Replace its file in `src/assets/models`.
2. If it looks different, open `/pictures.html` on the dev server and save its picture into `src/assets/pictures`.

### Add a part

1. Add `src/assets/models/<id>.glb`.
2. Add the part to `CATALOG`, with the next free `id` its brand and its regular store price, and to a step in `STEPS`, both in `src/catalog.ts`.
3. In `src/viewer.ts`, add what it hangs on to `HOME`.
4. If it plugs only into some wheelbases, such as a wheel or pedals without their own USB cable, add these to `BASES` in `src/fit.ts`. If some cockpits have no place for it, add it to `NOT` there.
5. Save its picture from `/pictures.html` as `src/assets/pictures/<id>.webp`.

A cockpit goes in `FRAMES` in `src/viewer.ts` instead of step 3: where its plates are. What it does not hold goes in `NOT`. `docs/dimensions/rigs.md` has the dimensions of the frames and their seat holes.
