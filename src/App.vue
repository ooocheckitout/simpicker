<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import RigBuilder from './components/RigBuilder.vue'
import LandingPage from './components/LandingPage.vue'

// The builder has the parts in its address, the landing page has nothing there
const building = ref(location.hash.length > 1)
const follow = () => {
  building.value = location.hash.length > 1
}
window.addEventListener('hashchange', follow)
onBeforeUnmount(() => window.removeEventListener('hashchange', follow))
</script>

<template>
  <RigBuilder v-if="building" />
  <LandingPage v-else />
</template>
