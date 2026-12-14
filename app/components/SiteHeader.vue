<script setup lang="ts">
import { ref } from 'vue'
import { cafe } from '~/data/cafe'

const mobileOpen = ref(false)

function closeMenu() {
  mobileOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-40 border-t-2 border-t-copper border-b border-b-rule-dark bg-roast/95 backdrop-blur-md">
    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:h-20 sm:px-8">
      <a
        href="#top"
        class="group inline-flex items-center gap-3 text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
        @click="closeMenu"
      >
        <span class="font-display text-[1.55rem] font-semibold tracking-[-0.02em] text-ivory sm:text-[1.75rem]">
          {{ cafe.name }}
        </span>
        <span class="h-3.5 w-px bg-ivory/25" aria-hidden="true" />
        <span class="text-[10px] font-semibold uppercase tracking-[0.24em] text-sand">
          {{ cafe.subtitle }}
        </span>
      </a>

      <nav aria-label="Primary" class="hidden items-center gap-9 sm:flex">
        <a
          v-for="item in cafe.nav"
          :key="item.href"
          :href="item.href"
          class="text-xs font-medium uppercase tracking-[0.18em] text-sand transition-colors duration-200 hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
        >
          {{ item.label }}
        </a>
      </nav>

      <button
        type="button"
        class="inline-flex cursor-pointer items-center border border-ivory/25 bg-roast-elevated px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors duration-200 hover:border-copper hover:text-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper sm:hidden"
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
      class="border-t border-rule-dark bg-roast-elevated px-6 py-5 sm:hidden"
    >
      <ul class="flex flex-col divide-y divide-rule-dark">
        <li v-for="item in cafe.nav" :key="item.href">
          <a
            :href="item.href"
            class="block py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:text-copper"
            @click="closeMenu"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
