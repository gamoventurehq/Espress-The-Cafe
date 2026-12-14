<script setup lang="ts">
import { onMounted } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

onMounted(() => {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh()
    })
  }
})
</script>

<template>
  <div id="top">
    <HeroSection />
    <RoastTicker />
    <AboutSection />
    <MenuSection />
    <VisitSection />
  </div>
</template>
