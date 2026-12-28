<script setup lang="ts">
const props = defineProps<{
  name: string
  store: string
  price: string
  picture: string
  on: boolean
  against: string[]
  loading: boolean
  ready: boolean
}>()
defineEmits<{ toggle: [] }>()

const countClick = () => window.goatcounter?.count({ path: 'shop: ' + props.name, title: props.name, event: true })
</script>

<template>
  <div class="row-span-2 grid grid-rows-subgrid gap-y-0">
    <button
      type="button"
      :aria-pressed="on"
      :aria-busy="loading"
      :disabled="!!against.length || !ready"
      class="relative flex min-h-31 w-full cursor-pointer flex-col justify-end rounded-2xl px-2.5 pt-20 pb-2.5 text-left outline-offset-2 outline-ink focus-visible:outline-3 disabled:cursor-not-allowed aria-pressed:bg-accent aria-busy:animate-pulse"
      :class="against.length ? 'bg-[#f8f8f9] text-faint' : 'bg-card'"
      @click="$emit('toggle')"
    >
      <img
        :src="picture"
        alt=""
        width="256"
        height="168"
        class="absolute top-2.5 left-[10%] h-[62px] w-4/5 object-contain"
        :class="{ 'opacity-30': against.length }"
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
      {{ name }}
    </button>
    <p v-if="against.length" class="px-2.5 py-[9px] text-[13px] text-soft">
      Not with {{ against[0] }}<template v-if="against.length > 1"> +{{ against.length - 1 }}</template>
    </p>
    <a
      v-else
      :href="store"
      target="_blank"
      rel="noopener"
      @click="countClick"
      @auxclick.middle="countClick"
      :aria-label="`${name}, ${price}, official store, opens in a new tab`"
      class="block px-2.5 py-[9px] text-[13px] text-soft underline underline-offset-3 -outline-offset-2 outline-ink hover:text-ink focus-visible:rounded-lg focus-visible:outline-3"
      >{{ price }}</a
    >
  </div>
</template>
