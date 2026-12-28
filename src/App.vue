<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useTemplateRef } from 'vue'
import PartCard from './components/PartCard.vue'
import { CATALOG, money, order, PART_IDS, PRICES_FROM, SHELVES, START, type PartId } from './catalog'
import { read, write } from './preset'
import { createViewer, type PartState, type Viewer } from './viewer'

const PICTURES = import.meta.glob<string>('./assets/pictures/*.webp', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
})

const canvas = useTemplateRef('canvas')
const viewer = shallowRef<Viewer>()
// The cards show the start kit at once and work as soon as its models are here
const parts = shallowRef(
  Object.fromEntries(
    PART_IDS.map((id) => [id, { on: START.includes(id), fits: true, loading: false }]),
  ) as Record<PartId, PartState>,
)
const lines = computed(() => order(PART_IDS.filter((id) => parts.value[id].on)))
const problem = ref('')
const failed = shallowRef(false)
let gone = false

// ---- Sharing. The address always holds the parts on screen
const sharePanel = useTemplateRef('sharePanel')
const copied = ref(false)
let opening = false

function sync() {
  history.replaceState(null, '', '#' + write(PART_IDS.filter((id) => parts.value[id].on)))
}
/** A phone has its own share sheet. Elsewhere the panel has a button to copy the link. */
async function share() {
  sync()
  if (matchMedia('(pointer: coarse)').matches && navigator.share)
    try {
      return await navigator.share({ title: 'My sim racing rig', url: location.href })
    } catch (e) {
      if ((e as Error).name === 'AbortError') return // the user closed the sheet
    }
  copied.value = false
  sharePanel.value?.showPopover()
}
async function copyLink() {
  await navigator.clipboard.writeText(location.href)
  copied.value = true
}
/** Shows the rig in the address: a shared link, or Back. */
async function openLink() {
  if (!viewer.value || !location.hash) return
  problem.value = ''
  const shared = read(location.hash.slice(1))
  if (!shared) return void (problem.value = 'This link is broken. Ask for a new one.')
  opening = true
  try {
    await viewer.value.open(shared)
    sync()
  } catch (e) {
    problem.value = 'The rig in this link could not be loaded. Reload the page to try again.'
    console.error(e)
  } finally {
    opening = false
  }
}
window.addEventListener('hashchange', openLink)

onMounted(async () => {
  try {
    const made = await createViewer(canvas.value!, (p) => {
      parts.value = p
      if (viewer.value && !opening) sync()
    })
    if (gone) return made.dispose()
    viewer.value = made
    if (import.meta.env.DEV) Object.assign(window, { view: made }) // for checks from the console
    await openLink()
  } catch (e) {
    failed.value = true
    console.error(e)
  }
})
async function toggle(id: PartId) {
  problem.value = ''
  try {
    await viewer.value?.toggle(id)
  } catch (e) {
    problem.value = `${CATALOG[id].name} could not be loaded. Try again.`
    console.error(e)
  }
}
onBeforeUnmount(() => {
  gone = true
  window.removeEventListener('hashchange', openLink)
  viewer.value?.dispose()
})
</script>

<template>
  <main class="[--side:clamp(340px,30vw,440px)] flex h-dvh overflow-hidden bg-white text-sm/[1.2] font-semibold text-ink max-[759px]:flex-col">
    <section
      aria-label="3D model"
      class="relative min-h-0 min-w-0 flex-1 bg-[#e9ebed] max-[759px]:flex-[0_0_52%]"
    >
      <canvas
        ref="canvas"
        role="img"
        aria-label="3D model of the cockpit. Drag to rotate, scroll or pinch to zoom, click the seat, a profile or a keyboard tray to select it, then drag it to move it."
        class="absolute inset-0 cursor-grab touch-none active:cursor-grabbing"
      />
      <p v-if="!viewer" role="status" class="absolute inset-0 grid place-items-center p-8 text-center">
        {{
          failed ? 'The 3D model could not be loaded. Reload the page to try again.' : 'Loading the 3D model…'
        }}
      </p>
      <p
        v-if="problem"
        role="alert"
        class="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-2xl bg-white px-4 py-3"
      >
        {{ problem }}
      </p>
      <div
        v-if="viewer"
        class="absolute top-4 right-4 flex gap-2 max-[759px]:top-2.5 max-[759px]:right-2.5 *:h-11 *:cursor-pointer *:rounded-2xl *:bg-white *:px-4 *:outline-offset-2 *:outline-ink *:hover:bg-card *:focus-visible:outline-3"
      >
        <!-- nothing slides on the wheel stand -->
        <button v-if="parts.gt1.on" type="button" @click="viewer.reset()">Reset</button>
        <button type="button" class="bg-accent! hover:bg-[#ffd433]!" @click="share">Share</button>
      </div>
      <div
        ref="sharePanel"
        popover
        role="dialog"
        aria-labelledby="share-title"
        class="inset-auto top-18 right-[calc(var(--side)+1rem)] rounded-2xl bg-white p-4 text-ink shadow-lg max-[759px]:top-16 max-[759px]:right-2.5"
      >
        <p id="share-title">Anyone with the link can see this rig</p>
        <button
          type="button"
          autofocus
          class="mt-3 h-11 w-full cursor-pointer rounded-2xl bg-ink text-white outline-offset-2 outline-ink hover:bg-[#33373c] focus-visible:outline-3"
          @click="copyLink"
        >
          <span aria-live="polite">{{ copied ? 'Copied' : 'Copy link' }}</span>
        </button>
      </div>
    </section>
    <section
      aria-label="Add or remove parts"
      class="flex-[0_0_var(--side)] overflow-y-auto px-8 pt-3 pb-8 [scrollbar-color:#c6cacf_transparent] [scrollbar-width:thin] max-[759px]:min-h-0 max-[759px]:flex-1 max-[759px]:px-3.5 max-[759px]:pt-0 max-[759px]:pb-5"
    >
      <template v-for="[title, ids] in SHELVES" :key="title">
        <h2
          class="mt-6 mb-2.5 border-t border-[#dfe2e5] pt-5 text-lg/[1.3] font-bold first:mt-2 first:border-0 first:pt-0 max-[759px]:mt-4.5 max-[759px]:mb-2 max-[759px]:pt-3.5"
        >
          {{ title }}
        </h2>
        <div class="grid grid-cols-3 gap-x-2.5 gap-y-1">
          <PartCard
            v-for="id in ids"
            :key="id"
            v-bind="parts[id]"
            :name="CATALOG[id].name"
            :store="CATALOG[id].store"
            :price="money(CATALOG[id].price)"
            :picture="PICTURES[`./assets/pictures/${id}.webp`]!"
            :ready="!!viewer"
            @toggle="toggle(id)"
          />
        </div>
      </template>
      <h2 class="mt-6 mb-2.5 border-t border-[#dfe2e5] pt-5 text-lg/[1.3] font-bold">Your rig</h2>
      <ul>
        <li v-for="line in lines" :key="line.store" class="flex items-baseline justify-between gap-4 py-1.5">
          <a
            :href="line.store"
            target="_blank"
            rel="noopener"
            class="min-w-0 underline underline-offset-3 outline-offset-2 outline-ink focus-visible:rounded-lg focus-visible:outline-3"
          >
            {{ line.names.join(' + ') }}
            <span class="block text-[13px] text-[#4a4f56]">{{ line.store.split('/')[2]!.replace('www.', '') }}</span>
          </a>
          <span class="whitespace-nowrap tabular-nums">{{ money(line.price) }}</span>
        </li>
      </ul>
      <p class="mt-2 flex items-baseline justify-between gap-4 border-t border-[#dfe2e5] pt-3 text-lg/[1.3] font-bold">
        Total <span class="text-right tabular-nums">{{ money(lines.reduce((sum, line) => sum + line.price, 0)) }}</span>
      </p>
      <p class="mt-2 text-[13px]/[1.4] font-normal text-[#4a4f56]">
        Regular store prices on {{ PRICES_FROM }}, with VAT, without discounts and shipping.
      </p>
    </section>
  </main>
</template>
