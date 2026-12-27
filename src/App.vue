<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'
import PartCard from './components/PartCard.vue'
import { CATALOG, PART_IDS, SHELVES, START, type PartId } from './catalog'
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
const notLoaded = shallowRef<PartId>()
const failed = shallowRef(false)
let gone = false

onMounted(async () => {
  try {
    const made = await createViewer(canvas.value!, (p) => (parts.value = p))
    if (gone) return made.dispose()
    viewer.value = made
    if (import.meta.env.DEV) Object.assign(window, { view: made }) // for checks from the console
  } catch (e) {
    failed.value = true
    console.error(e)
  }
})
async function toggle(id: PartId) {
  notLoaded.value = undefined
  try {
    await viewer.value?.toggle(id)
  } catch (e) {
    notLoaded.value = id
    console.error(e)
  }
}
onBeforeUnmount(() => {
  gone = true
  viewer.value?.dispose()
})
</script>

<template>
  <main class="flex h-dvh overflow-hidden bg-white text-sm/[1.2] font-semibold text-ink max-[759px]:flex-col">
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
        v-if="notLoaded"
        role="alert"
        class="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-2xl bg-white px-4 py-3"
      >
        {{ CATALOG[notLoaded].name }} could not be loaded. Try again.
      </p>
      <!-- nothing slides on the wheel stand -->
      <button
        v-if="viewer && parts.gt1.on"
        type="button"
        class="absolute top-4 left-4 h-11 cursor-pointer rounded-2xl bg-white px-4 outline-offset-2 outline-ink hover:bg-card focus-visible:outline-3 max-[759px]:top-2.5 max-[759px]:left-2.5"
        @click="viewer.reset()"
      >
        Reset
      </button>
    </section>
    <section
      aria-label="Add or remove parts"
      class="flex-[0_0_clamp(340px,30vw,440px)] overflow-y-auto px-8 pt-3 pb-8 [scrollbar-color:#c6cacf_transparent] [scrollbar-width:thin] max-[759px]:min-h-0 max-[759px]:flex-1 max-[759px]:px-3.5 max-[759px]:pt-0 max-[759px]:pb-5"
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
            :picture="PICTURES[`./assets/pictures/${id}.webp`]!"
            :ready="!!viewer"
            @toggle="toggle(id)"
          />
        </div>
      </template>
    </section>
  </main>
</template>
