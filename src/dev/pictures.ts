// Draws the card pictures as download links. Open /pictures.html on the dev server, save them into src/assets/pictures
import * as T from 'three'
import { PART_IDS, START } from '../catalog'
import { createViewer } from '../viewer'

function addDownload(name: string, blob: Blob) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name
  link.textContent = name
  link.style.cssText = 'display: inline-block; margin: 0 16px 16px 0'
  if (blob.type.startsWith('image')) {
    const image = new Image(128)
    image.src = link.href
    image.style.display = 'block'
    link.prepend(image)
  }
  document.body.append(link)
}

const canvas = document.querySelector<HTMLCanvasElement>('#stage')!
const { inside } = await createViewer(canvas, () => {})
const { gl, scene, floor, meshes, OWN, need, add, apply, flat, d, x, y } = inside
await need(PART_IDS)

// Each part alone, seen from the start direction
START.forEach(add)
apply()
const W = 256,
  H = 168,
  eye = new T.OrthographicCamera(),
  origin = new T.Vector3()
gl.setPixelRatio(1)
gl.setSize(W, H)
scene.background = null
floor.visible = false
gl.shadowMap.enabled = false
for (const id of PART_IDS) {
  for (const m of meshes) m.visible = OWN[id].includes(m)
  const points = flat(OWN[id], origin),
    [l, r, b, t] = points.reduce(
      ([l, r, b, t], [px, py]) => [Math.min(l, px), Math.max(r, px), Math.min(b, py), Math.max(t, py)],
      [9, -9, 9, -9] as [number, number, number, number],
    )
  const u = Math.max((r - l) / W, (t - b) / H) * 0.53
  Object.assign(eye, { left: -u * W, right: u * W, top: u * H, bottom: -u * H, near: 0, far: 20 })
  eye.position
    .copy(d)
    .multiplyScalar(10)
    .addScaledVector(x, (l + r) / 2)
    .addScaledVector(y, (b + t) / 2)
  eye.lookAt(eye.position.clone().sub(d))
  eye.updateProjectionMatrix()
  gl.render(scene, eye)
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', 0.9))
  addDownload(`${id}.webp`, blob!)
}
document.title = 'Card pictures: ready'
