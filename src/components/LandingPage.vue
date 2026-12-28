<script setup lang="ts">
import { money, total, type PartId } from '../catalog'
import { write } from '../link'
import IconLine from './IconLine.vue'
import SiteHeader from './SiteHeader.vue'

const PICTURES = import.meta.glob<string>('../assets/rigs/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })
const picture = (name: string) => PICTURES[`../assets/rigs/${name}.webp`]

const PRESETS: { name: string; picture: string; video: string; views: string; parts: PartId[] }[] = [
  { name: 'Logitech G RS50', picture: 'rs50', video: 'dZ8-GiOxoyo', views: '16M', parts: ['trophy', 'rs50', 'rsw', 'rsp'] },
  { name: 'Logitech G923', picture: 'g923', video: 'jig6uShQkgk', views: '14M', parts: ['challenge', 'g923', 'lg'] },
  { name: 'Fanatec ClubSport F1', picture: 'f1', video: 'W0vudQd9tyU', views: '6.2M', parts: ['cgt', 'csdd', 'csf1', 'csp3', 'gtseat'] },
  { name: 'Fanatec CSL DD', picture: 'csl', video: 'H2f5WHbsOuI', views: '1.8M', parts: ['cslc', 'csldd', 'p1v2', 'cslp', 'cslseat'] },
  { name: 'Fanatec GT DD Extreme', picture: 'gtdd', video: 'Ef2X1jgXigE', views: '1.6M', parts: ['cgt', 'csdd', 'gtdx', 'csp3', 'gtseat'] },
  { name: 'Thrustmaster T300RS GT', picture: 't300', video: 'dp2MlINNL00', views: '1.5M', parts: ['ws', 't300', 't3pa'] },
  { name: 'MOZA R5 Bundle', picture: 'r5', video: 'Sb0LGX6ljuk', views: '222K', parts: ['ws', 'r5', 'es', 'lite'] },
  { name: 'Simucube 3 Sport', picture: 'sc3', video: 'DMsGUzJmmwE', views: '18K', parts: ['gt1', 'sc3sport', 'crp2', 'seat'] },
]
</script>

<template>
  <main class="min-h-dvh bg-[#e9ebed] text-sm/[1.2] font-semibold text-ink **:[a]:outline-offset-2 **:[a]:outline-ink **:[a]:focus-visible:outline-3">
    <SiteHeader />
    <div class="flex min-h-175 flex-wrap max-[759px]:h-176 max-[759px]:flex-col max-[759px]:flex-nowrap">
      <div
        class="flex flex-[1_1_320px] flex-col items-start justify-center gap-10 py-8 pl-16 max-[759px]:contents"
      >
        <h1 class="text-[80px]/none font-bold tracking-[-0.03em] max-[759px]:order-1 max-[759px]:mx-5 max-[759px]:mt-8 max-[759px]:text-[52px]">
          Build your<br />sim rig
        </h1>
        <a
          :href="'#' + write([])"
          class="flex h-16 min-w-40 items-center justify-center gap-3 rounded-full bg-accent px-8 text-lg font-bold hover:bg-[#ffd433] max-[759px]:order-3 max-[759px]:m-5"
        >
          Start <IconLine class="size-5" d="M5 12h14M13 6l6 6-6 6" />
        </a>
      </div>
      <div class="relative min-h-120 flex-[2_1_480px] max-[759px]:order-2 max-[759px]:min-h-0 max-[759px]:flex-[1_1_0]">
        <img :src="picture('hero')" alt="Complete sim rig" fetchpriority="high" class="absolute inset-0 size-full object-contain" />
      </div>
    </div>
    <section aria-labelledby="popular" class="bg-white px-16 pt-18 pb-20 max-[759px]:px-3.5 max-[759px]:pt-10 max-[759px]:pb-8">
      <h2 id="popular" class="mb-8 text-[40px]/[1.1] font-bold tracking-[-0.02em] max-[759px]:mb-5 max-[759px]:text-[28px]">
        Most popular
      </h2>
      <div class="grid grid-cols-3 gap-5 max-[759px]:grid-cols-2 max-[759px]:gap-2.5">
        <article v-for="p in PRESETS" :key="p.name" class="relative rounded-2xl bg-card">
          <a
            :href="'#' + write(p.parts)"
            class="flex h-full flex-col gap-4 rounded-2xl p-6 max-[759px]:gap-2.5 max-[759px]:px-3 max-[759px]:pt-12 max-[759px]:pb-3.5"
          >
            <img
              :src="picture(p.picture)"
              alt=""
              loading="lazy"
              width="800"
              height="672"
              class="h-75 w-full object-contain max-[759px]:h-30"
            />
            <span class="flex flex-1 items-baseline justify-between gap-x-3 gap-y-1.5 max-[759px]:flex-col">
              <span class="text-xl/[1.2] font-bold max-[759px]:text-[15px]">{{ p.name }}</span>
              <span class="text-base/[1.2] tabular-nums">{{ money(total(p.parts)) }}</span>
            </span>
          </a>
          <a
            :href="'https://www.youtube.com/watch?v=' + p.video"
            target="_blank"
            rel="noopener"
            :aria-label="`${p.name} video, ${p.views} views, opens in a new tab`"
            class="absolute top-1 right-1 flex h-11 items-center gap-1.5 rounded-2xl px-3"
          >
            <svg aria-hidden="true" class="size-3 fill-ink" viewBox="0 0 12 12"><path d="M2 1l9 5-9 5z" /></svg>
            {{ p.views }}
          </a>
        </article>
      </div>
    </section>
  </main>
</template>
