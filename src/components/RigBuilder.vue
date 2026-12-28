<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue'
import { CATALOG, money, PART_IDS, STEP_NAMES, STEPS, total, type PartId, type Step } from '../catalog'
import { against, sound } from '../fit'
import { read, write } from '../link'
import type { Viewer } from '../viewer'
import IconLine from './IconLine.vue'
import PartCard from './PartCard.vue'
import SiteHeader from './SiteHeader.vue'

const PICTURES = import.meta.glob<string>('../assets/pictures/*.webp', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
})
const picture = (id: PartId) => PICTURES[`../assets/pictures/${id}.webp`]!
const names = (ids: PartId[]) => ids.map((id) => CATALOG[id].name)

const canvas = useTemplateRef('canvas')
const viewer = shallowRef<Viewer>()
const problem = ref('')
const failed = ref(false)
const BROKEN = 'This link is broken. Ask for a new one.'
const first = location.hash.slice(1),
  shared = read(first)
if (!shared) problem.value = BROKEN
const on = shallowRef<PartId[]>(sound(shared ?? []))
const loading = shallowRef<PartId[]>([])
let gone = false

const address = () => write(PART_IDS.filter((id) => on.value.includes(id)))
const sync = () => history.replaceState(null, '', '#' + address())
async function follow() {
  const link = location.hash.slice(1)
  if (!viewer.value || !link || link === address()) return
  problem.value = ''
  const parts = read(link)
  if (!parts) return void (problem.value = BROKEN)
  try {
    await viewer.value.open(parts)
    if (gone) return
    sync()
    go('Wheelbase')
  } catch (e) {
    problem.value = 'The rig in this link could not be loaded. Reload the page to try again.'
    console.error(e)
  }
}
window.addEventListener('hashchange', follow)

onMounted(async () => {
  try {
    const { createViewer } = await import('../viewer')
    if (gone) return
    const made = await createViewer(canvas.value!, on.value, (parts, coming) => {
      on.value = parts
      loading.value = coming
    })
    if (gone) return made.dispose()
    viewer.value = made
    if (import.meta.env.DEV) Object.assign(window, { view: made })
    if (location.hash.slice(1) !== first) await follow()
    else if (!problem.value) sync()
  } catch (e) {
    failed.value = true
    console.error(e)
  }
})
async function toggle(id: PartId) {
  problem.value = ''
  try {
    await viewer.value?.toggle(id)
    if (!gone) sync()
  } catch (e) {
    problem.value = `${CATALOG[id].name} could not be loaded. Try again.`
    console.error(e)
  }
}
onBeforeUnmount(() => {
  gone = true
  window.removeEventListener('hashchange', follow)
  viewer.value?.dispose()
})

const hasAR = document.createElement('a').relList.supports('ar')
const preparing = ref(false)
async function viewInRoom() {
  if (!viewer.value || preparing.value) return
  problem.value = ''
  preparing.value = true
  try {
    const url = URL.createObjectURL(await viewer.value.usdz())
    if (gone) return URL.revokeObjectURL(url)
    const link = document.createElement('a')
    link.rel = 'ar'
    link.href = url + '#allowsContentScaling=0'
    link.download = 'simpicker-rig.usdz'
    link.append(document.createElement('img'))
    link.hidden = true
    document.body.append(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 60_000)
  } catch (e) {
    problem.value = 'The rig could not be prepared for AR. Try again.'
    console.error(e)
  } finally {
    preparing.value = false
  }
}

const step = ref<Step>('Wheelbase')
const steps = computed(() =>
  STEP_NAMES.map((name, i) => {
    const ids: readonly PartId[] = STEPS[name],
      picked = ids.filter((id) => on.value.includes(id)),
      blocks = ids.map((id) => against(id, on.value))
    return {
      name,
      number: i + 1,
      picked,
      locked: !picked.length && blocks.every((by) => by.length) ? names([...new Set(blocks.flat())]).join(', ') : '',
    }
  }),
)
const next = computed(() => steps.value.slice(STEP_NAMES.indexOf(step.value) + 1).find((s) => !s.locked)?.name)
const building = computed(() => !!next.value && steps.value.some((s) => !s.picked.length && !s.locked))
const nav = useTemplateRef('nav'),
  shelf = useTemplateRef('shelf')
async function go(to: Step) {
  step.value = to
  menu.value = query.value = ''
  brands.value = []
  await nextTick()
  nav.value?.querySelector('[aria-current]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
  shelf.value?.scrollTo(0, 0)
}

const query = ref('')
const brands = ref<string[]>([])
const allBrands = computed(() => [...new Set(STEPS[step.value].map((id) => CATALOG[id].brand))].sort())
const cards = computed(() =>
  STEPS[step.value]
    .filter((id) => !brands.value.length || brands.value.includes(CATALOG[id].brand))
    .filter((id) => CATALOG[id].name.toLowerCase().includes(query.value.trim().toLowerCase()))
    .map((id: PartId) => ({ id, against: names(against(id, on.value)) }))
    .sort(
      (a, b) =>
        +!!a.against.length - +!!b.against.length || CATALOG[a.id].name.localeCompare(CATALOG[b.id].name, 'en', { numeric: true }),
    ),
)

const menu = ref<'' | 'brand' | 'total' | 'share' | 'ar'>('')
const open = (name: typeof menu.value) => {
  menu.value = menu.value === name ? '' : name
}
const close = (e: Event) => {
  if (!(e.target as Element).closest('[data-menu]')) menu.value = ''
}
const qr = shallowRef<{ size: number; path: string }>()
watch(
  () => menu.value === 'ar' && on.value.length > 0 && location.origin + location.pathname + '#' + address(),
  async (link) => {
    if (!link) return
    const { encode } = await import('uqr')
    const { size, data } = encode(link, { border: 2 })
    qr.value = {
      size,
      path: data.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : ''))).join(''),
    }
  },
)
const copied = ref(false)
async function share() {
  if (matchMedia('(pointer: coarse)').matches && navigator.share)
    try {
      return await navigator.share({ title: 'My sim racing rig', url: location.href })
    } catch (e) {
      if ((e as Error).name === 'AbortError') return
    }
  copied.value = false
  open('share')
}
async function copyLink() {
  await navigator.clipboard.writeText(location.href)
  copied.value = true
}
</script>

<template>
  <main
    class="flex h-dvh min-h-160 flex-col overflow-hidden bg-white text-sm/[1.2] font-semibold text-ink **:[button]:outline-offset-2 **:[button]:outline-ink **:[button]:focus-visible:outline-3"
    @pointerdown="close"
    @keydown.esc="menu = ''"
  >
    <SiteHeader />
    <div class="flex min-h-0 flex-1 max-[759px]:flex-col">
      <section aria-label="3D model" class="relative min-w-0 flex-1 bg-[#e9ebed] max-[759px]:flex-[0_0_228px]">
        <canvas
          ref="canvas"
          role="img"
          aria-label="3D model of the rig. Drag to rotate, scroll or pinch to zoom."
          class="absolute inset-0 cursor-grab touch-none active:cursor-grabbing"
        />
        <p v-if="!viewer" role="status" class="absolute inset-0 grid place-items-center p-8 text-center">
          {{ failed ? 'The 3D model could not be loaded. Reload the page to try again.' : 'Loading the 3D model…' }}
        </p>
        <svg
          v-if="viewer && !on.length"
          aria-hidden="true"
          viewBox="0 0 160 160"
          fill="none"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="pointer-events-none absolute inset-0 m-auto size-50 stroke-[#a9aeb5] max-[759px]:size-32"
        >
          <rect x="2" y="2" width="156" height="156" rx="28" stroke-width="2.5" stroke-dasharray="8 8" />
          <path d="M80 48l28 16v32l-28 16-28-16V64zM52 64l28 16 28-16M80 80v32" stroke-width="4" />
        </svg>
        <div v-if="viewer" data-menu class="absolute top-3 right-3 z-2 flex flex-col items-end gap-2">
          <button
            type="button"
            aria-label="View in my room"
            title="View in my room"
            :aria-busy="preparing"
            :aria-expanded="hasAR ? undefined : menu === 'ar'"
            :disabled="preparing || !on.length"
            class="grid size-11 cursor-pointer place-items-center rounded-2xl bg-white hover:bg-card disabled:cursor-not-allowed disabled:text-faint aria-busy:animate-pulse"
            @click="hasAR ? viewInRoom() : open('ar')"
          >
            <IconLine
              class="size-6.5 stroke-2"
              d="M2 7V4a2 2 0 0 1 2-2h3M17 2h3a2 2 0 0 1 2 2v3M22 17v3a2 2 0 0 1-2 2h-3M7 22H4a2 2 0 0 1-2-2v-3M12 6.5l5 2.75v5.5l-5 2.75-5-2.75v-5.5zM7 9.25l5 2.75 5-2.75M12 12v5.5"
            />
          </button>
          <div
            v-if="menu === 'ar' && on.length && qr"
            role="dialog"
            aria-label="View in my room"
            class="flex w-59 flex-col gap-2 rounded-2xl bg-white p-4 text-center shadow-menu"
          >
            <svg role="img" aria-label="QR code with the link to this rig" :viewBox="`0 0 ${qr.size} ${qr.size}`" shape-rendering="crispEdges">
              <path :d="qr.path" />
            </svg>
            Scan with an iPhone to see it in your room
          </div>
        </div>
        <p
          v-if="problem"
          role="alert"
          class="absolute bottom-6 left-1/2 w-max max-w-[calc(100%-1.75rem)] -translate-x-1/2 rounded-2xl bg-white px-4 py-3"
        >
          {{ problem }}
        </p>
      </section>
      <nav
        ref="nav"
        aria-label="Steps"
        class="relative flex w-33 flex-none flex-col gap-1 overflow-y-auto border-r border-line px-2 py-3 [scrollbar-width:none] max-[759px]:w-auto max-[759px]:flex-row max-[759px]:overflow-x-auto max-[759px]:overflow-y-hidden max-[759px]:border-0 max-[759px]:px-3.5 max-[759px]:py-2"
      >
        <button
          v-for="s in steps"
          :key="s.name"
          type="button"
          :aria-current="s.name === step ? 'step' : undefined"
          :disabled="!!s.locked"
          :title="s.locked ? 'Not with ' + s.locked : s.name"
          class="flex min-h-19 flex-[1_0_auto] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 -outline-offset-3! disabled:cursor-not-allowed disabled:text-faint aria-[current]:bg-card max-[759px]:min-h-17 max-[759px]:w-28 max-[759px]:flex-none max-[759px]:gap-0.5"
          @click="go(s.name)"
        >
          <img v-if="s.picked.length" :src="picture(s.picked[0]!)" alt="" class="h-11 w-18 object-contain max-[759px]:h-8" />
          <span v-else class="flex h-11 items-center text-xl text-faint max-[759px]:h-8">{{ s.number }}</span>
          <template v-if="s.picked.length">
            <span class="sr-only">{{ s.name }}:</span>
            <span v-for="name in names(s.picked)" :key="name" class="text-xs/[1.2]">{{ name }}</span>
          </template>
          <template v-else>{{ s.name }}</template>
        </button>
      </nav>
      <section :aria-label="step" class="flex min-h-0 min-w-0 flex-[0_0_440px] flex-col max-[759px]:flex-[1_1_0]">
        <h1 aria-live="polite" class="flex-none px-6 pt-6 pb-3 text-2xl/8 font-bold max-[759px]:sr-only">{{ step }}</h1>
        <div class="relative z-1 mx-6 mb-3 flex flex-none gap-2 max-[759px]:mx-3.5 max-[759px]:mt-1 max-[759px]:mb-2.5">
          <label class="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-2xl bg-card px-3.5 outline-ink has-focus-visible:outline-3">
            <IconLine class="size-4.5" d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M20 20l-4-4" />
            <input
              v-model="query"
              type="search"
              placeholder="Search"
              aria-label="Search"
              class="h-10 min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#5c626a] max-[759px]:text-base"
            />
          </label>
          <div data-menu>
            <button
              type="button"
              :aria-expanded="menu === 'brand'"
              class="flex h-11 cursor-pointer items-center gap-1.5 rounded-2xl pr-3 pl-4"
              :class="brands.length ? 'bg-ink text-white' : 'bg-card'"
              @click="open('brand')"
            >
              {{ brands.length > 1 ? `${brands.length} brands` : (brands[0] ?? 'Brand') }}
              <IconLine class="size-4.5" d="M7 10l5 5 5-5" />
            </button>
            <div
              v-if="menu === 'brand'"
              role="group"
              aria-label="Brands"
              class="absolute top-13 right-0 w-60 rounded-2xl bg-white p-2 shadow-menu"
            >
              <label v-for="b in allBrands" :key="b" class="flex h-11 cursor-pointer items-center justify-between px-3">
                {{ b }} <input v-model="brands" type="checkbox" :value="b" class="size-5 accent-ink outline-offset-2 outline-ink focus-visible:outline-3" />
              </label>
            </div>
          </div>
        </div>
        <div
          ref="shelf"
          class="grid min-h-0 flex-[1_1_0] auto-rows-max grid-cols-3 content-start gap-x-2.5 gap-y-0.5 overflow-y-auto px-6 pt-1 pb-4 [scrollbar-color:#c6cacf_transparent] [scrollbar-width:thin] max-[759px]:px-3.5 max-[759px]:pt-0.5 max-[759px]:pb-3"
        >
          <PartCard
            v-for="c in cards"
            :key="c.id"
            :on="on.includes(c.id)"
            :loading="loading.includes(c.id)"
            :against="c.against"
            :name="CATALOG[c.id].name"
            :store="CATALOG[c.id].store"
            :price="money(CATALOG[c.id].price)"
            :picture="picture(c.id)"
            :ready="!!viewer"
            @toggle="toggle(c.id)"
          />
          <p v-if="!cards.length" role="status" class="col-span-3 py-10 text-center text-soft">Nothing found</p>
        </div>
        <div class="relative flex flex-none items-center justify-between gap-4 border-t border-line px-6 py-4 max-[759px]:px-3.5 max-[759px]:py-2.5">
          <div data-menu class="flex flex-col">
            <button
              type="button"
              :aria-expanded="menu === 'total'"
              class="min-h-7 cursor-help text-left text-[13px] text-soft underline decoration-dotted underline-offset-4"
              @click="open('total')"
            >
              Total
            </button>
            <span class="text-xl/[1.2] font-bold tabular-nums">{{ money(total(on)) }}</span>
            <p
              v-if="menu === 'total'"
              role="status"
              class="absolute bottom-[calc(100%-4px)] left-3.5 max-w-85 rounded-2xl bg-ink px-4 py-3 text-[13px]/[1.4] text-white"
            >
              Regular store prices on 28 December 2026, with VAT, without discounts and shipping.
            </p>
          </div>
          <div data-menu>
            <button
              type="button"
              :aria-expanded="building ? undefined : menu === 'share'"
              class="flex h-14 cursor-pointer items-center gap-2.5 rounded-full bg-accent px-6 text-base font-bold hover:bg-[#ffd433]"
              @click="building ? go(next!) : share()"
            >
              {{ building ? 'Next' : 'Share' }}
              <IconLine v-if="building" class="size-5" d="M5 12h14M13 6l6 6-6 6" />
            </button>
            <div
              v-if="menu === 'share'"
              role="dialog"
              aria-label="Share"
              class="absolute right-3.5 bottom-[calc(100%-4px)] flex w-70 flex-col gap-3 rounded-2xl bg-white p-4 shadow-menu"
            >
              Anyone with the link can see this rig
              <button type="button" class="h-11 cursor-pointer rounded-2xl bg-ink text-white hover:bg-[#33373c]" @click="copyLink">
                <span aria-live="polite">{{ copied ? 'Copied' : 'Copy link' }}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>
