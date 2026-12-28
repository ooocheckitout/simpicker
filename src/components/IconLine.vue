<script setup lang="ts">
defineProps<{ d: string }>()
</script>

<template>
  <svg
    aria-hidden="true"
    class="flex-none"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.5"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path :d="d" />
  </svg>
</template>
