<script setup lang="ts">
import { ref } from 'vue'
import { cafe } from '~/data/cafe'

const mobileOpen = ref(false)

function closeMenu() {
  mobileOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-rule">
    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:h-20 sm:px-8">
      <a
        href="#top"
        class="group inline-flex items-baseline gap-2.5 text-espresso focus:outline-none"
        @click="closeMenu"
      >
        <span class="font-serif text-2xl font-medium tracking-tight sm:text-[1.65rem]">
          {{ cafe.name }}
        </span>
        <span class="text-[11px] uppercase tracking-[0.18em] text-stone">
          {{ cafe.subtitle }}
        </span>
      </a>

      <nav aria-label="Primary" class="hidden items-center gap-9 sm:flex">
        <a
          v-for="item in cafe.nav"
          :key="item.href"
          :href="item.href"
          class="text-sm text-stone transition-colors duration-200 hover:text-espresso"
        >
          {{ item.label }}
        </a>
      </nav>

      <button
        type="button"
        class="inline-flex items-center text-xs uppercase tracking-[0.16em] text-espresso sm:hidden"
        :aria-expanded="mobileOpen"
        aria-controls="mobile-navigation"
        @click="mobileOpen = !mobileOpen"
      >
        {{ mobileOpen ? 'Close' : 'Menu' }}
      </button>
    </div>

    <nav
      v-if="mobileOpen"
      id="mobile-navigation"
      aria-label="Mobile"
      class="border-t border-rule bg-cream px-6 py-5 sm:hidden"
    >
      <ul class="flex flex-col gap-4">
        <li v-for="item in cafe.nav" :key="item.href">
          <a
            :href="item.href"
            class="block text-base text-espresso transition-colors hover:text-crema"
            @click="closeMenu"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
