<script setup lang="ts">
import { cafe } from '~/data/cafe'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t-2 border-copper bg-roast text-sand">
    <div
      class="mx-auto flex max-w-5xl flex-col gap-5 px-6 py-10 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8"
    >
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span class="font-display text-lg font-semibold tracking-[-0.015em] text-ivory">
          {{ cafe.name }}
        </span>
        <span class="text-xs text-sand">
          &copy; {{ currentYear }} {{ cafe.name }} &mdash; {{ cafe.subtitle }}
        </span>
      </div>

      <div class="flex items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.18em]">
        <span class="hidden text-sand sm:inline">
          {{ cafe.visit.addressLines[0] }}
        </span>
        <a
          href="#top"
          class="border border-ivory/25 px-3 py-1.5 text-ivory transition-colors duration-200 hover:border-copper hover:text-copper"
        >
          Back to top &uarr;
        </a>
      </div>
    </div>
  </footer>
</template>
