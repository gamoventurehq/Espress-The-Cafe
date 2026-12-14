<script setup lang="ts">
import { cafe } from '~/data/cafe'
</script>

<template>
  <div
    aria-label="Roastery schedule and bar notes"
    class="overflow-hidden border-y border-copper/30 bg-roast-elevated py-3 text-sand select-none"
  >
    <div class="roast-ticker-track flex w-max items-center">
      <div
        v-for="copy in 2"
        :key="copy"
        class="flex shrink-0 items-center"
        :aria-hidden="copy === 2"
      >
        <span
          v-for="item in cafe.tickerItems"
          :key="`${copy}-${item}`"
          class="inline-flex items-center gap-5 pr-5 text-[11px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap"
        >
          <span>{{ item }}</span>
          <span class="h-1 w-1 bg-copper" aria-hidden="true" />
        </span>
      </div>
    </div>
  </div>
</template>
