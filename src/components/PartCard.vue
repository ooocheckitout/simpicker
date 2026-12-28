<script setup lang="ts">
import { CATALOG } from '../catalog'

defineProps<{
  name: string
  store: string
  price: string
  picture: string
  on: boolean
  fits: boolean
  loading: boolean
  ready: boolean
}>()
defineEmits<{ toggle: [] }>()
</script>

<template>
  <div>
    <button
      type="button"
      :aria-pressed="on"
      :aria-busy="loading"
      :disabled="!fits || !ready"
      :title="fits ? undefined : `Does not fit the ${CATALOG.ws.name}`"
      class="relative flex h-31 w-full cursor-pointer flex-col justify-end rounded-2xl px-2.5 pb-2.5 text-left outline-offset-2 outline-ink focus-visible:outline-3 disabled:cursor-not-allowed aria-pressed:bg-accent aria-busy:animate-pulse max-[759px]:h-28"
      :class="fits ? 'bg-card' : 'bg-[#f8f8f9] text-[#7b8087]'"
      @click="$emit('toggle')"
    >
      <img
        :src="picture"
        alt=""
        width="256"
        height="168"
        class="absolute top-2.5 left-[10%] h-[66px] w-4/5 object-contain max-[759px]:h-14"
        :class="{ 'opacity-30': !fits }"
      />
      <svg v-if="on" class="absolute top-2 right-2 size-5" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" class="fill-ink" />
        <path
          d="M7 12.5l3.4 3.4L17 9"
          fill="none"
          stroke="#fff"
          stroke-width="2.4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <svg
        v-else-if="fits"
        class="absolute top-2 right-2 size-5 stroke-ink"
        viewBox="0 0 24 24"
        fill="none"
        stroke-width="2.5"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path d="M5 12h14M12 5v14" />
      </svg>
      {{ name }}
    </button>
    <a
      :href="store"
      target="_blank"
      rel="noopener"
      :aria-label="`${name}, ${price}, official store, opens in a new tab`"
      class="block px-2.5 py-[9px] text-[13px] text-[#4a4f56] underline underline-offset-3 -outline-offset-2 outline-ink hover:text-ink focus-visible:rounded-lg focus-visible:outline-3"
      >{{ price }}</a
    >
  </div>
</template>
