<script setup lang="ts">
import { cafe } from '~/data/cafe'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t-2 border-copper bg-roast text-sand">
    <div class="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-8">
      <div class="flex items-center justify-between gap-4 border-b border-rule-dark pb-4">
        <div class="inline-flex items-baseline gap-2.5">
          <span class="font-display text-lg font-semibold tracking-[-0.015em] text-ivory">
            {{ cafe.name }}
          </span>
          <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-sand">
            {{ cafe.subtitle }}
          </span>
        </div>

        <a
          href="#top"
          class="shrink-0 border border-ivory/25 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory transition-[border-color,color,transform] duration-200 hover:border-copper hover:text-copper active:scale-[0.97]"
        >
          Top &uarr;
        </a>
      </div>

      <div class="mt-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] text-sand">
        <span>
          &copy; {{ currentYear }} {{ cafe.name }}, {{ cafe.subtitle }}
        </span>
        <span>
          {{ cafe.visit.addressLines[0] }} &middot; {{ cafe.visit.addressLines[2] }}
        </span>
      </div>
    </div>
  </footer>
</template>
