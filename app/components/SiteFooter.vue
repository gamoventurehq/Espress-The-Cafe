<script setup lang="ts">
import { cafe } from '~/data/cafe'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-rule bg-cream">
    <div
      class="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 text-sm text-stone sm:flex-row sm:items-center sm:justify-between sm:px-8"
    >
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span class="font-serif text-lg text-espresso">
          {{ cafe.name }}
        </span>
        <span class="text-xs text-stone">
          &copy; {{ currentYear }} {{ cafe.name }} &mdash; {{ cafe.subtitle }}
        </span>
      </div>

      <div class="flex items-center gap-6 text-xs uppercase tracking-[0.15em]">
        <span class="hidden sm:inline">
          {{ cafe.visit.addressLines[0] }}
        </span>
        <a
          href="#top"
          class="text-espresso transition-colors hover:text-crema"
        >
          Back to top &uarr;
        </a>
      </div>
    </div>
  </footer>
</template>
